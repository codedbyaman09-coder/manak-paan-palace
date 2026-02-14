'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';

interface AnalyticsData {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  revenueGrowth: number;
  ordersGrowth: number;
  customersGrowth: number;
  topProducts: Array<{
    name: string;
    sales: number;
    revenue: number;
  }>;
  recentOrders: Array<{
    orderId: string;
    customerName: string;
    amount: number;
    status: string;
    createdAt: string;
  }>;
  dailyRevenue: Array<{
    date: string;
    revenue: number;
    orders: number;
  }>;
  // Accounting Data
  accounting: {
    totalIncome: number;
    totalExpenses: number;
    grossProfit: number;
    netProfit: number;
    profitMargin: number;
    cashFlow: number;
    accountsReceivable: number;
    accountsPayable: number;
  };
  ledgerEntries: Array<{
    id: string;
    date: string;
    description: string;
    account: string;
    debit: number;
    credit: number;
    balance: number;
    type: 'income' | 'expense' | 'asset' | 'liability';
  }>;
  profitLoss: {
    revenue: number;
    costOfGoodsSold: number;
    grossProfit: number;
    operatingExpenses: {
      rent: number;
      utilities: number;
      salaries: number;
      marketing: number;
      other: number;
      total: number;
    };
    operatingIncome: number;
    otherIncome: number;
    otherExpenses: number;
    netIncome: number;
  };
}

export default function AdminAnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dateRange, setDateRange] = useState('7d');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'accounting' | 'profitloss' | 'ledger'>('dashboard');

  useEffect(() => {
    fetchAnalytics();
  }, [dateRange]);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem('auth-token');
      const response = await fetch(`/api/admin/analytics?range=${dateRange}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setAnalytics(data.analytics);
      } else {
        setError('Failed to fetch analytics');
      }
    } catch (error) {
      setError('Error fetching analytics');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return 'text-green-600';
    if (growth < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const getGrowthIcon = (growth: number) => {
    if (growth > 0) {
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17l9.2-9.2M17 17V7H7" />
        </svg>
      );
    }
    if (growth < 0) {
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 7l-9.2 9.2M7 7v10h10" />
        </svg>
      );
    }
    return (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
      </svg>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-royal-green"></div>
      </div>
    );
  }

  if (error || !analytics) {
    return (
      <div className="p-6">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error || 'Failed to load analytics'}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Analytics & Accounting Dashboard</h1>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-transparent w-auto"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-8">
        <nav className="flex space-x-8">
          {[
            { id: 'dashboard', name: 'Dashboard', icon: '📊' },
            { id: 'accounting', name: 'Accounting', icon: '💰' },
            { id: 'profitloss', name: 'Profit & Loss', icon: '📈' },
            { id: 'ledger', name: 'Ledger', icon: '📋' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 py-2 px-4 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-royal-green text-royal-green'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(analytics.totalRevenue)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
              </div>
              <div className={`flex items-center mt-2 ${getGrowthColor(analytics.revenueGrowth)}`}>
                {getGrowthIcon(analytics.revenueGrowth)}
                <span className="ml-1 text-sm font-medium">
                  {analytics.revenueGrowth > 0 ? '+' : ''}{analytics.revenueGrowth.toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-2xl font-bold text-gray-900">{analytics.totalOrders}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
              </div>
              <div className={`flex items-center mt-2 ${getGrowthColor(analytics.ordersGrowth)}`}>
                {getGrowthIcon(analytics.ordersGrowth)}
                <span className="ml-1 text-sm font-medium">
                  {analytics.ordersGrowth > 0 ? '+' : ''}{analytics.ordersGrowth.toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Customers</p>
                  <p className="text-2xl font-bold text-gray-900">{analytics.totalCustomers}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
              </div>
              <div className={`flex items-center mt-2 ${getGrowthColor(analytics.customersGrowth)}`}>
                {getGrowthIcon(analytics.customersGrowth)}
                <span className="ml-1 text-sm font-medium">
                  {analytics.customersGrowth > 0 ? '+' : ''}{analytics.customersGrowth.toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Products</p>
                  <p className="text-2xl font-bold text-gray-900">{analytics.totalProducts}</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
              </div>
              <div className="flex items-center mt-2 text-gray-600">
                <span className="text-sm font-medium">Active products</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Top Products */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Products</h3>
              <div className="space-y-4">
                {analytics.topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-royal-green text-white rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-500">{product.sales} sales</p>
                      </div>
                    </div>
                    <div className="text-sm font-medium text-gray-900">
                      {formatCurrency(product.revenue)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Orders</h3>
              <div className="space-y-4">
                {analytics.recentOrders.map((order, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{order.orderId}</p>
                      <p className="text-sm text-gray-500">{order.customerName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        {formatCurrency(order.amount)}
                      </p>
                      <p className="text-sm text-gray-500">{order.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Revenue Chart (Simple Bar Chart) */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Revenue</h3>
            <div className="space-y-3">
              {analytics.dailyRevenue.map((day, index) => {
                const maxRevenue = Math.max(...analytics.dailyRevenue.map(d => d.revenue));
                const width = maxRevenue > 0 ? (day.revenue / maxRevenue) * 100 : 0;
                
                return (
                  <div key={index} className="flex items-center">
                    <div className="w-20 text-sm text-gray-600">
                      {format(new Date(day.date), 'MMM dd')}
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="bg-gray-200 rounded-full h-4 relative">
                        <div
                          className="bg-royal-green h-4 rounded-full transition-all duration-300"
                          style={{ width: `${width}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="w-24 text-right">
                      <div className="text-sm font-medium text-gray-900">
                        {formatCurrency(day.revenue)}
                      </div>
                      <div className="text-xs text-gray-500">
                        {day.orders} orders
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* Accounting Tab */}
      {activeTab === 'accounting' && (
        <div className="space-y-8">
          {/* Financial Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Income</p>
                  <p className="text-2xl font-bold text-green-600">
                    {formatCurrency(analytics.accounting?.totalIncome || 0)}
                  </p>
                </div>
                <div className="text-green-500">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow border-l-4 border-red-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Expenses</p>
                  <p className="text-2xl font-bold text-red-600">
                    {formatCurrency(analytics.accounting?.totalExpenses || 0)}
                  </p>
                </div>
                <div className="text-red-500">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Net Profit</p>
                  <p className={`text-2xl font-bold ${(analytics.accounting?.netProfit || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(analytics.accounting?.netProfit || 0)}
                  </p>
                </div>
                <div className={(analytics.accounting?.netProfit || 0) >= 0 ? 'text-green-500' : 'text-red-500'}>
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
              <div className="mt-2">
                <span className="text-sm text-gray-500">
                  Profit Margin: {(analytics.accounting?.profitMargin || 0).toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow border-l-4 border-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Cash Flow</p>
                  <p className={`text-2xl font-bold ${(analytics.accounting?.cashFlow || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(analytics.accounting?.cashFlow || 0)}
                  </p>
                </div>
                <div className="text-purple-500">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Accounts Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Accounts Receivable</h3>
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {formatCurrency(analytics.accounting?.accountsReceivable || 0)}
              </div>
              <p className="text-sm text-gray-600">Amount owed by customers</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Accounts Payable</h3>
              <div className="text-3xl font-bold text-orange-600 mb-2">
                {formatCurrency(analytics.accounting?.accountsPayable || 0)}
              </div>
              <p className="text-sm text-gray-600">Amount owed to suppliers</p>
            </div>
          </div>
        </div>
      )}

      {/* Profit & Loss Tab */}
      {activeTab === 'profitloss' && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Profit & Loss Statement</h3>
          
          <div className="space-y-6">
            {/* Revenue Section */}
            <div className="border-b pb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-gray-900">Revenue</span>
                <span className="font-semibold text-green-600">
                  {formatCurrency(analytics.profitLoss?.revenue || 0)}
                </span>
              </div>
            </div>

            {/* Cost of Goods Sold */}
            <div className="border-b pb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-gray-900">Cost of Goods Sold</span>
                <span className="font-semibold text-red-600">
                  ({formatCurrency(analytics.profitLoss?.costOfGoodsSold || 0)})
                </span>
              </div>
            </div>

            {/* Gross Profit */}
            <div className="border-b pb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-gray-900">Gross Profit</span>
                <span className={`font-bold ${(analytics.profitLoss?.grossProfit || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(analytics.profitLoss?.grossProfit || 0)}
                </span>
              </div>
            </div>

            {/* Operating Expenses */}
            <div className="border-b pb-4">
              <div className="mb-4">
                <span className="font-semibold text-gray-900">Operating Expenses</span>
              </div>
              <div className="ml-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-700">Rent</span>
                  <span className="text-red-600">({formatCurrency(analytics.profitLoss?.operatingExpenses?.rent || 0)})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Utilities</span>
                  <span className="text-red-600">({formatCurrency(analytics.profitLoss?.operatingExpenses?.utilities || 0)})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Salaries</span>
                  <span className="text-red-600">({formatCurrency(analytics.profitLoss?.operatingExpenses?.salaries || 0)})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Marketing</span>
                  <span className="text-red-600">({formatCurrency(analytics.profitLoss?.operatingExpenses?.marketing || 0)})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Other Expenses</span>
                  <span className="text-red-600">({formatCurrency(analytics.profitLoss?.operatingExpenses?.other || 0)})</span>
                </div>
                <div className="flex justify-between font-semibold border-t pt-2">
                  <span className="text-gray-900">Total Operating Expenses</span>
                  <span className="text-red-600">({formatCurrency(analytics.profitLoss?.operatingExpenses?.total || 0)})</span>
                </div>
              </div>
            </div>

            {/* Operating Income */}
            <div className="border-b pb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-gray-900">Operating Income</span>
                <span className={`font-bold ${(analytics.profitLoss?.operatingIncome || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(analytics.profitLoss?.operatingIncome || 0)}
                </span>
              </div>
            </div>

            {/* Other Income/Expenses */}
            <div className="border-b pb-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-700">Other Income</span>
                <span className="text-green-600">{formatCurrency(analytics.profitLoss?.otherIncome || 0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Other Expenses</span>
                <span className="text-red-600">({formatCurrency(analytics.profitLoss?.otherExpenses || 0)})</span>
              </div>
            </div>

            {/* Net Income */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-bold text-xl text-gray-900">Net Income</span>
                <span className={`font-bold text-xl ${(analytics.profitLoss?.netIncome || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(analytics.profitLoss?.netIncome || 0)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ledger Tab */}
      {activeTab === 'ledger' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">General Ledger</h3>
            <p className="text-sm text-gray-600">All accounting entries with debit and credit details</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Account</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Debit</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Credit</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Balance</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {(analytics.ledgerEntries || []).map((entry) => (
                  <tr key={entry.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {format(new Date(entry.date), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{entry.description}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{entry.account}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right">
                      {entry.debit > 0 ? (
                        <span className="text-red-600 font-medium">{formatCurrency(entry.debit)}</span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right">
                      {entry.credit > 0 ? (
                        <span className="text-green-600 font-medium">{formatCurrency(entry.credit)}</span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium">
                      <span className={entry.balance >= 0 ? 'text-green-600' : 'text-red-600'}>
                        {formatCurrency(Math.abs(entry.balance))}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        entry.type === 'income' ? 'bg-green-100 text-green-800' :
                        entry.type === 'expense' ? 'bg-red-100 text-red-800' :
                        entry.type === 'asset' ? 'bg-blue-100 text-blue-800' :
                        'bg-orange-100 text-orange-800'
                      }`}>
                        {entry.type}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {(!analytics.ledgerEntries || analytics.ledgerEntries.length === 0) && (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No ledger entries</h3>
              <p className="mt-1 text-sm text-gray-500">No accounting entries have been recorded yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}