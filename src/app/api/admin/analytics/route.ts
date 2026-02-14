import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import User from '@/models/User';
import Product from '@/models/Product';
import { requireAdmin } from '@/lib/auth';

export const runtime = 'nodejs';

export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    requireAdmin(request);

    const { searchParams } = new URL(request.url);
    const range = searchParams.get('range') || '7d';
    
    // Calculate date range
    const days = parseInt(range.replace('d', '').replace('y', range === '1y' ? '365' : ''));
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // Get basic metrics
    const [totalOrders, totalCustomers, totalProducts] = await Promise.all([
      Order.countDocuments(),
      User.countDocuments({ role: { $ne: 'admin' } }),
      Product.countDocuments()
    ]);

    // Get total revenue
    const revenueResult = await Order.aggregate([
      { $match: { paymentStatus: 'Paid' } },
      { $group: { _id: null, total: { $sum: '$orderSummary.total' } } }
    ]);
    const totalRevenue = revenueResult[0]?.total || 0;

    // Get growth metrics (comparing with previous period)
    const previousStartDate = new Date(startDate);
    previousStartDate.setDate(previousStartDate.getDate() - days);

    const [currentPeriodRevenue, previousPeriodRevenue] = await Promise.all([
      Order.aggregate([
        { 
          $match: { 
            createdAt: { $gte: startDate },
            paymentStatus: 'Paid'
          } 
        },
        { $group: { _id: null, total: { $sum: '$orderSummary.total' } } }
      ]),
      Order.aggregate([
        { 
          $match: { 
            createdAt: { $gte: previousStartDate, $lt: startDate },
            paymentStatus: 'Paid'
          } 
        },
        { $group: { _id: null, total: { $sum: '$orderSummary.total' } } }
      ])
    ]);

    const currentRevenue = currentPeriodRevenue[0]?.total || 0;
    const previousRevenue = previousPeriodRevenue[0]?.total || 0;
    const revenueGrowth = previousRevenue > 0 ? ((currentRevenue - previousRevenue) / previousRevenue) * 100 : 0;

    // Get orders growth
    const [currentOrders, previousOrders] = await Promise.all([
      Order.countDocuments({ createdAt: { $gte: startDate } }),
      Order.countDocuments({ createdAt: { $gte: previousStartDate, $lt: startDate } })
    ]);
    const ordersGrowth = previousOrders > 0 ? ((currentOrders - previousOrders) / previousOrders) * 100 : 0;

    // Get customers growth
    const [currentCustomers, previousCustomers] = await Promise.all([
      User.countDocuments({ 
        role: { $ne: 'admin' },
        createdAt: { $gte: startDate }
      }),
      User.countDocuments({ 
        role: { $ne: 'admin' },
        createdAt: { $gte: previousStartDate, $lt: startDate }
      })
    ]);
    const customersGrowth = previousCustomers > 0 ? ((currentCustomers - previousCustomers) / previousCustomers) * 100 : 0;

    // Get top products
    const topProductsData = await Order.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.productName',
          sales: { $sum: '$items.quantity' },
          revenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } }
        }
      },
      { $sort: { revenue: -1 } },
      { $limit: 5 },
      {
        $project: {
          name: '$_id',
          sales: 1,
          revenue: 1,
          _id: 0
        }
      }
    ]);

    // Get recent orders
    const recentOrdersData = await Order.find({ createdAt: { $gte: startDate } })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('orderId customerInfo orderSummary orderStatus createdAt');

    const recentOrders = recentOrdersData.map(order => ({
      orderId: order.orderId,
      customerName: order.customerInfo.name,
      amount: order.orderSummary.total,
      status: order.orderStatus,
      createdAt: order.createdAt.toISOString()
    }));

    // Get daily revenue for chart
    const dailyRevenueData = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate },
          paymentStatus: 'Paid'
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
            day: { $dayOfMonth: '$createdAt' }
          },
          revenue: { $sum: '$orderSummary.total' },
          orders: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
    ]);

    const dailyRevenue = dailyRevenueData.map(item => ({
      date: new Date(item._id.year, item._id.month - 1, item._id.day).toISOString(),
      revenue: item.revenue,
      orders: item.orders
    }));

    // Fill missing days with zero values
    const filledDailyRevenue = [];
    const currentDate = new Date(startDate);
    const endDate = new Date();
    
    while (currentDate <= endDate) {
      const dateStr = currentDate.toISOString().split('T')[0];
      const existingData = dailyRevenue.find(d => d.date.split('T')[0] === dateStr);
      
      filledDailyRevenue.push({
        date: currentDate.toISOString(),
        revenue: existingData?.revenue || 0,
        orders: existingData?.orders || 0
      });
      
      currentDate.setDate(currentDate.getDate() + 1);
    }

    // Calculate accounting data (like Tally)
    const totalIncome = totalRevenue;
    
    // Sample expense calculations (you can modify these based on your business logic)
    const costOfGoodsSold = totalRevenue * 0.4; // 40% of revenue as COGS
    const operatingExpenses = {
      rent: 25000, // Monthly rent
      utilities: 8000, // Electricity, water, etc.
      salaries: 50000, // Staff salaries
      marketing: 15000, // Marketing expenses
      other: 12000, // Other miscellaneous expenses
      total: 0
    };
    operatingExpenses.total = operatingExpenses.rent + operatingExpenses.utilities + 
                             operatingExpenses.salaries + operatingExpenses.marketing + 
                             operatingExpenses.other;

    const totalExpenses = costOfGoodsSold + operatingExpenses.total;
    const grossProfit = totalIncome - costOfGoodsSold;
    const operatingIncome = grossProfit - operatingExpenses.total;
    const otherIncome = totalRevenue * 0.02; // 2% other income
    const otherExpenses = totalRevenue * 0.01; // 1% other expenses
    const netProfit = operatingIncome + otherIncome - otherExpenses;
    const profitMargin = totalIncome > 0 ? (netProfit / totalIncome) * 100 : 0;
    const cashFlow = netProfit; // Simplified cash flow
    
    // Accounts receivable (pending payments)
    const pendingOrdersResult = await Order.aggregate([
      { $match: { paymentStatus: { $in: ['Pending', 'Processing'] } } },
      { $group: { _id: null, total: { $sum: '$orderSummary.total' } } }
    ]);
    const accountsReceivable = pendingOrdersResult[0]?.total || 0;
    
    // Accounts payable (estimated supplier dues)
    const accountsPayable = costOfGoodsSold * 0.3; // 30% of COGS as payable

    const accounting = {
      totalIncome,
      totalExpenses,
      grossProfit,
      netProfit,
      profitMargin,
      cashFlow,
      accountsReceivable,
      accountsPayable
    };

    // Generate sample ledger entries (in a real app, these would come from actual transactions)
    const ledgerEntries = [
      {
        id: '1',
        date: new Date().toISOString(),
        description: 'Sales Revenue',
        account: 'Revenue',
        debit: 0,
        credit: totalRevenue,
        balance: totalRevenue,
        type: 'income' as const
      },
      {
        id: '2',
        date: new Date().toISOString(),
        description: 'Cost of Goods Sold',
        account: 'COGS',
        debit: costOfGoodsSold,
        credit: 0,
        balance: -costOfGoodsSold,
        type: 'expense' as const
      },
      {
        id: '3',
        date: new Date().toISOString(),
        description: 'Rent Expense',
        account: 'Rent',
        debit: operatingExpenses.rent,
        credit: 0,
        balance: -operatingExpenses.rent,
        type: 'expense' as const
      },
      {
        id: '4',
        date: new Date().toISOString(),
        description: 'Salary Expense',
        account: 'Salaries',
        debit: operatingExpenses.salaries,
        credit: 0,
        balance: -operatingExpenses.salaries,
        type: 'expense' as const
      },
      {
        id: '5',
        date: new Date().toISOString(),
        description: 'Accounts Receivable',
        account: 'A/R',
        debit: accountsReceivable,
        credit: 0,
        balance: accountsReceivable,
        type: 'asset' as const
      },
      {
        id: '6',
        date: new Date().toISOString(),
        description: 'Accounts Payable',
        account: 'A/P',
        debit: 0,
        credit: accountsPayable,
        balance: -accountsPayable,
        type: 'liability' as const
      }
    ];

    // Profit & Loss statement data
    const profitLoss = {
      revenue: totalIncome,
      costOfGoodsSold,
      grossProfit,
      operatingExpenses,
      operatingIncome,
      otherIncome,
      otherExpenses,
      netIncome: netProfit
    };

    const analytics = {
      totalRevenue,
      totalOrders,
      totalCustomers,
      totalProducts,
      revenueGrowth,
      ordersGrowth,
      customersGrowth,
      topProducts: topProductsData,
      recentOrders,
      dailyRevenue: filledDailyRevenue,
      accounting,
      ledgerEntries,
      profitLoss
    };

    return NextResponse.json({
      success: true,
      analytics
    });

  } catch (error: any) {
    console.error('Analytics fetch error:', error);
    
    if (error.message === 'Authentication required' || error.message === 'Admin access required') {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Failed to fetch analytics' },
      { status: 500 }
    );
  }
}