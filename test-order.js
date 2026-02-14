// Test script to create a sample order
const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

// Import models
const connectDB = require('./src/lib/mongodb.ts').default;
const Order = require('./src/models/Order.ts').default;
const User = require('./src/models/User.ts').default;
const Product = require('./src/models/Product.ts').default;

async function createTestOrder() {
  try {
    await connectDB();
    console.log('Connected to MongoDB');

    // Find a customer user
    const customer = await User.findOne({ role: 'customer' });
    if (!customer) {
      console.log('No customer found');
      return;
    }

    // Find a product
    const product = await Product.findOne();
    if (!product) {
      console.log('No product found');
      return;
    }

    // Create test order
    const order = new Order({
      orderId: `ORD_${Date.now()}_TEST`,
      userId: customer._id,
      items: [{
        productId: product._id.toString(),
        name: product.name,
        quantity: 2,
        price: product.price,
        customOptions: []
      }],
      totalAmount: product.price * 2,
      deliveryAddress: {
        name: customer.name,
        phone: customer.phone || '9876543210',
        street: '123 Test Street',
        city: 'Delhi',
        state: 'Delhi',
        pincode: '110001'
      },
      paymentMethod: 'cod',
      paymentStatus: 'Pending',
      status: 'Pending',
      specialInstructions: 'Test order',
      estimatedDeliveryTime: new Date(Date.now() + 45 * 60 * 1000)
    });

    await order.save();
    console.log('✅ Test order created:', order.orderId);

    // Add to user's order history
    await User.findByIdAndUpdate(customer._id, {
      $push: { orderHistory: order._id }
    });

    console.log('✅ Order added to user history');

  } catch (error) {
    console.error('❌ Error creating test order:', error);
  } finally {
    mongoose.connection.close();
  }
}

createTestOrder();