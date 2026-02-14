const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

async function setupDatabase() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    
    // Connect to MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/manak-paan-palace';
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('🧹 Clearing existing data...');
    await mongoose.connection.db.dropDatabase();
    console.log('✅ Database cleared');

    // Create User model
    const UserSchema = new mongoose.Schema({
      userId: { type: String, unique: true, default: () => `USER_${Date.now()}_${Math.random().toString(36).substring(2, 11)}` },
      name: { type: String, required: true },
      email: { type: String, required: true, unique: true },
      phone: { type: String, required: true },
      password: { type: String, required: true },
      role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
      isActive: { type: Boolean, default: true },
      addresses: [{
        type: { type: String, enum: ['home', 'work', 'other'], default: 'home' },
        street: String,
        city: String,
        state: String,
        pincode: String,
        isDefault: { type: Boolean, default: false }
      }],
      preferences: {
        favoriteCategories: [String],
        spiceLevel: { type: String, enum: ['mild', 'medium', 'spicy'], default: 'medium' },
        notifications: { type: Boolean, default: true }
      },
      orderHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }],
      wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
      lastLogin: { type: Date, default: Date.now }
    }, { timestamps: true });

    const User = mongoose.model('User', UserSchema);

    // Create Product model
    const ProductSchema = new mongoose.Schema({
      productId: { type: String, unique: true, default: () => `PROD_${Date.now()}_${Math.random().toString(36).substring(2, 11)}` },
      name: { type: String, required: true },
      category: { type: String, required: true },
      subCategory: String,
      price: { type: Number, required: true },
      discount: { type: Number, default: 0 },
      stockStatus: { type: String, enum: ['In Stock', 'Out of Stock', 'Limited Stock'], default: 'In Stock' },
      minOrderQty: { type: Number, default: 1 },
      shortDescription: { type: String, required: true },
      fullDescription: { type: String, required: true },
      ingredients: [String],
      tasteType: { type: String, enum: ['Sweet', 'Mild', 'Strong', 'Spicy'], required: true },
      mainImage: { type: String, required: true },
      galleryImages: [String],
      video: String,
      customOptions: [{
        name: String,
        price: Number,
        available: { type: Boolean, default: true }
      }],
      packagingType: { type: String, default: 'Standard Box' },
      deliveryAvailable: { type: Boolean, default: true },
      preparationTime: { type: String, default: '5-10 minutes' },
      seoTitle: String,
      seoDescription: String,
      slug: { type: String, unique: true },
      showOnHomepage: { type: Boolean, default: false },
      featured: { type: Boolean, default: false },
      status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' }
    }, { timestamps: true });

    // Create slug from name
    ProductSchema.pre('save', function(next) {
      if (this.isModified('name') || this.isNew) {
        this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        if (!this.slug) this.slug = this.productId.toLowerCase();
      }
      if (!this.seoTitle) this.seoTitle = this.name;
      if (!this.seoDescription) this.seoDescription = this.shortDescription;
      next();
    });

    const Product = mongoose.model('Product', ProductSchema);

    // Create sample products
    console.log('📦 Creating sample products...');
    const products = [
      {
        name: 'Banarasi Meetha Paan',
        category: 'Meetha Paan',
        price: 25,
        discount: 10,
        shortDescription: 'Traditional sweet paan with authentic Banarasi flavors',
        fullDescription: 'Our signature Banarasi Meetha Paan is crafted with the finest betel leaves, premium gulkand, coconut, dates, and aromatic spices. This traditional delicacy offers a perfect balance of sweetness and freshness.',
        ingredients: ['Fresh Betel Leaf', 'Gulkand', 'Coconut', 'Dates', 'Cardamom', 'Fennel Seeds'],
        tasteType: 'Sweet',
        mainImage: '/images/products/banarasi-paan.jpg',
        galleryImages: ['/images/products/banarasi-paan-1.jpg', '/images/products/banarasi-paan-2.jpg'],
        featured: true,
        showOnHomepage: true
      },
      {
        name: 'Chocolate Paan',
        category: 'Chocolate Paan',
        price: 35,
        discount: 15,
        shortDescription: 'Modern chocolate-flavored paan for chocolate lovers',
        fullDescription: 'A delightful fusion of traditional paan with rich chocolate flavors. Made with premium chocolate, coconut, and sweet ingredients wrapped in fresh betel leaves.',
        ingredients: ['Fresh Betel Leaf', 'Dark Chocolate', 'Coconut', 'Dates', 'Cashews'],
        tasteType: 'Sweet',
        mainImage: '/images/products/chocolate-paan.jpg',
        galleryImages: ['/images/products/chocolate-paan-1.jpg'],
        featured: true,
        showOnHomepage: true
      },
      {
        name: 'Sada Paan',
        category: 'Sada Paan',
        price: 15,
        shortDescription: 'Simple and refreshing traditional paan',
        fullDescription: 'Classic Sada Paan prepared with fresh betel leaves, lime, catechu, and areca nut. Perfect for those who prefer the traditional taste.',
        ingredients: ['Fresh Betel Leaf', 'Lime', 'Catechu', 'Areca Nut'],
        tasteType: 'Mild',
        mainImage: '/images/products/sada-paan.jpg',
        showOnHomepage: true
      },
      {
        name: 'Fire Paan',
        category: 'Special Paan',
        price: 45,
        discount: 5,
        shortDescription: 'Spicy and flavorful paan for spice lovers',
        fullDescription: 'Our special Fire Paan is loaded with spices and offers an intense flavor experience. Perfect for those who love spicy food.',
        ingredients: ['Fresh Betel Leaf', 'Red Chili', 'Black Pepper', 'Cloves', 'Mint'],
        tasteType: 'Spicy',
        mainImage: '/images/products/fire-paan.jpg',
        featured: true
      },
      {
        name: 'Gulkand Paan',
        category: 'Flavour Paan',
        price: 30,
        shortDescription: 'Rose-flavored paan with premium gulkand',
        fullDescription: 'Delicious paan made with premium gulkand (rose petal jam), offering a unique floral taste and cooling effect.',
        ingredients: ['Fresh Betel Leaf', 'Premium Gulkand', 'Coconut', 'Fennel Seeds'],
        tasteType: 'Sweet',
        mainImage: '/images/products/gulkand-paan.jpg',
        showOnHomepage: true
      }
    ];

    await Product.insertMany(products);
    console.log('✅ Sample products created');

    // Create admin user
    console.log('👤 Creating admin user...');
    const adminPassword = await bcrypt.hash('admin123', 12);
    const admin = new User({
      userId: 'ADMIN_001',
      name: 'Admin User',
      email: 'admin@manakpaanpalace.com',
      phone: '9876543210',
      password: adminPassword,
      role: 'admin'
    });
    await admin.save();
    console.log('✅ Admin user created');

    // Create sample customer
    console.log('👤 Creating sample customer...');
    const customerPassword = await bcrypt.hash('customer123', 12);
    const customer = new User({
      userId: 'CUSTOMER_001',
      name: 'John Doe',
      email: 'customer@example.com',
      phone: '9876543211',
      password: customerPassword,
      role: 'customer',
      addresses: [{
        type: 'home',
        street: '123 Main Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        isDefault: true
      }],
      preferences: {
        favoriteCategories: ['Meetha Paan', 'Chocolate Paan'],
        spiceLevel: 'medium',
        notifications: true
      }
    });
    await customer.save();
    console.log('✅ Sample customer created');

    console.log('\n🎉 Database setup completed successfully!');
    console.log('📊 Summary:');
    console.log(`   - Products: ${await Product.countDocuments()}`);
    console.log(`   - Users: ${await User.countDocuments()}`);
    console.log('\n🔐 Login Credentials:');
    console.log('   Admin: admin@manakpaanpalace.com / admin123');
    console.log('   Customer: customer@example.com / customer123');

  } catch (error) {
    console.error('❌ Database setup failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

// Run setup
setupDatabase();