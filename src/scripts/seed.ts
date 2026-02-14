import mongoose from 'mongoose';
import Product from '../models/Product';
import User from '../models/User';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/manak-paan-palace';

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
}

async function seedProducts() {
  console.log('🌱 Seeding products...');

  const products = [
    {
      name: "Classic Meetha Paan",
      category: "Meetha Paan",
      subCategory: "Traditional",
      price: 25,
      discount: 0,
      stockStatus: "In Stock",
      minOrderQty: 1,
      shortDescription: "Traditional sweet paan with premium gulkand and coconut",
      fullDescription: "Our signature meetha paan is prepared with the finest betel leaves, premium gulkand, fresh coconut, and a blend of traditional spices. This classic recipe has been perfected over generations to deliver the authentic taste of traditional Indian paan.",
      ingredients: ["Fresh Betel Leaves", "Premium Gulkand", "Fresh Coconut", "Cardamom", "Fennel Seeds", "Rose Petals"],
      tasteType: "Sweet",
      mainImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center",
      galleryImages: ["https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop", "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop"],
      customOptions: [
        { name: "Extra Gulkand", price: 5, available: true },
        { name: "Extra Coconut", price: 3, available: true }
      ],
      packagingType: "Premium Box",
      deliveryAvailable: true,
      preparationTime: "5-7 minutes",
      showOnHomepage: true,
      featured: true,
      status: "Active"
    },
    {
      name: "Royal Chocolate Paan",
      category: "Chocolate Paan",
      subCategory: "Premium",
      price: 45,
      discount: 10,
      stockStatus: "In Stock",
      minOrderQty: 1,
      shortDescription: "Luxurious chocolate paan with Belgian chocolate and dry fruits",
      fullDescription: "Indulge in our royal chocolate paan made with premium Belgian chocolate, fresh betel leaves, and a selection of finest dry fruits. This innovative creation combines traditional paan-making with modern flavors for a truly unique experience.",
      ingredients: ["Fresh Betel Leaves", "Belgian Chocolate", "Almonds", "Cashews", "Dates", "Coconut", "Cardamom"],
      tasteType: "Sweet",
      mainImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=center",
      galleryImages: ["https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop", "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop"],
      customOptions: [
        { name: "Extra Chocolate", price: 10, available: true },
        { name: "Mixed Dry Fruits", price: 8, available: true }
      ],
      packagingType: "Luxury Box",
      deliveryAvailable: true,
      preparationTime: "7-10 minutes",
      showOnHomepage: true,
      featured: true,
      status: "Active"
    },
    {
      name: "Fresh Sada Paan",
      category: "Sada Paan",
      subCategory: "Traditional",
      price: 15,
      discount: 0,
      stockStatus: "In Stock",
      minOrderQty: 2,
      shortDescription: "Simple and refreshing plain paan with basic ingredients",
      fullDescription: "Our fresh sada paan is perfect for those who prefer the natural taste of betel leaves with minimal ingredients. Made with fresh leaves, lime, and traditional spices for a refreshing experience.",
      ingredients: ["Fresh Betel Leaves", "Lime", "Catechu", "Slaked Lime", "Cardamom"],
      tasteType: "Mild",
      mainImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop&crop=center",
      galleryImages: ["https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop"],
      customOptions: [
        { name: "Extra Lime", price: 2, available: true }
      ],
      packagingType: "Standard Box",
      deliveryAvailable: true,
      preparationTime: "3-5 minutes",
      showOnHomepage: false,
      featured: false,
      status: "Active"
    },
    {
      name: "Signature Fire Paan",
      category: "Special Paan",
      subCategory: "Signature",
      price: 60,
      discount: 15,
      stockStatus: "Limited Stock",
      minOrderQty: 1,
      shortDescription: "Our exclusive fire paan with special spices and unique preparation",
      fullDescription: "Experience the thrill of our signature fire paan, prepared with a secret blend of spices and served with a dramatic presentation. This exclusive creation is available only at Manak Paan Palace.",
      ingredients: ["Premium Betel Leaves", "Secret Spice Blend", "Gulkand", "Coconut", "Special Herbs", "Edible Silver"],
      tasteType: "Spicy",
      mainImage: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=400&fit=crop&crop=center",
      galleryImages: ["https://images.unsplash.com/photo-1574484284002-952d92456975?w=300&h=300&fit=crop", "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop"],
      customOptions: [
        { name: "Extra Spice", price: 5, available: true },
        { name: "Silver Coating", price: 15, available: true }
      ],
      packagingType: "Signature Box",
      deliveryAvailable: false,
      preparationTime: "10-15 minutes",
      showOnHomepage: true,
      featured: true,
      status: "Active"
    },
    {
      name: "Mint Fresh Paan",
      category: "Flavour Paan",
      subCategory: "Refreshing",
      price: 30,
      discount: 0,
      stockStatus: "In Stock",
      minOrderQty: 1,
      shortDescription: "Refreshing mint paan with cooling herbs and spices",
      fullDescription: "Beat the heat with our refreshing mint paan, loaded with fresh mint leaves, cooling herbs, and a perfect blend of spices. Ideal for hot summer days or after spicy meals.",
      ingredients: ["Fresh Betel Leaves", "Mint Leaves", "Fennel Seeds", "Coconut", "Gulkand", "Cooling Herbs"],
      tasteType: "Mild",
      mainImage: "https://images.unsplash.com/photo-1628191081676-8f40d4ce6c44?w=400&h=400&fit=crop&crop=center",
      galleryImages: ["https://images.unsplash.com/photo-1628191081676-8f40d4ce6c44?w=300&h=300&fit=crop"],
      customOptions: [
        { name: "Extra Mint", price: 3, available: true },
        { name: "Ice Crystals", price: 5, available: true }
      ],
      packagingType: "Cool Box",
      deliveryAvailable: true,
      preparationTime: "5-7 minutes",
      showOnHomepage: true,
      featured: false,
      status: "Active"
    },
    {
      name: "Premium Gulkand",
      category: "Gulkand",
      subCategory: "Premium",
      price: 120,
      discount: 0,
      stockStatus: "In Stock",
      minOrderQty: 1,
      shortDescription: "Pure rose petal gulkand made with organic roses",
      fullDescription: "Our premium gulkand is made from handpicked organic rose petals, slowly cooked with pure sugar to create this traditional delicacy. Perfect for making paan or enjoying as a sweet treat.",
      ingredients: ["Organic Rose Petals", "Pure Sugar", "Natural Preservatives"],
      tasteType: "Sweet",
      mainImage: "https://images.unsplash.com/photo-1587736804099-c180c7b70a2c?w=400&h=400&fit=crop&crop=center",
      galleryImages: ["https://images.unsplash.com/photo-1587736804099-c180c7b70a2c?w=300&h=300&fit=crop"],
      customOptions: [],
      packagingType: "Glass Jar",
      deliveryAvailable: true,
      preparationTime: "Ready to serve",
      showOnHomepage: false,
      featured: false,
      status: "Active"
    },
    {
      name: "Mixed Supari",
      category: "Supari",
      subCategory: "Traditional",
      price: 80,
      discount: 5,
      stockStatus: "In Stock",
      minOrderQty: 1,
      shortDescription: "Premium quality mixed supari with various flavors",
      fullDescription: "Our mixed supari collection includes various flavored and plain supari pieces, perfect for after-meal refreshment. Made from high-quality areca nuts with natural flavoring.",
      ingredients: ["Areca Nuts", "Natural Flavors", "Food Colors", "Preservatives"],
      tasteType: "Mild",
      mainImage: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=400&fit=crop&crop=center",
      galleryImages: ["https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=300&h=300&fit=crop"],
      customOptions: [
        { name: "Sweet Flavor", price: 10, available: true },
        { name: "Spicy Flavor", price: 10, available: true }
      ],
      packagingType: "Sealed Pouch",
      deliveryAvailable: true,
      preparationTime: "Ready to serve",
      showOnHomepage: false,
      featured: false,
      status: "Active"
    },
    {
      name: "Coconut Special Paan",
      category: "Special Paan",
      subCategory: "Coconut",
      price: 35,
      discount: 0,
      stockStatus: "In Stock",
      minOrderQty: 1,
      shortDescription: "Special paan loaded with fresh coconut and tropical flavors",
      fullDescription: "Our coconut special paan is a tropical delight featuring fresh coconut, coconut milk powder, and a blend of spices that complement the natural sweetness of coconut.",
      ingredients: ["Fresh Betel Leaves", "Fresh Coconut", "Coconut Milk Powder", "Gulkand", "Cardamom", "Fennel"],
      tasteType: "Sweet",
      mainImage: "https://images.unsplash.com/photo-1520637836862-4d197d17c90a?w=400&h=400&fit=crop&crop=center",
      galleryImages: ["https://images.unsplash.com/photo-1520637836862-4d197d17c90a?w=300&h=300&fit=crop"],
      customOptions: [
        { name: "Extra Coconut", price: 5, available: true },
        { name: "Coconut Flakes", price: 3, available: true }
      ],
      packagingType: "Premium Box",
      deliveryAvailable: true,
      preparationTime: "5-7 minutes",
      showOnHomepage: true,
      featured: true,
      status: "Active"
    }
  ];

  try {
    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️ Cleared existing products');

    // Insert new products one by one to avoid slug conflicts
    const createdProducts = [];
    for (const productData of products) {
      const product = new Product(productData);
      await product.save();
      createdProducts.push(product);
    }
    
    console.log(`✅ Created ${createdProducts.length} products`);

    return createdProducts;
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    throw error;
  }
}

async function seedUsers() {
  console.log('🌱 Seeding users...');

  const users = [
    {
      name: "Admin User",
      email: process.env.ADMIN_EMAIL || "admin@manakpaanpalace.com",
      phone: "9876543210",
      password: process.env.ADMIN_PASSWORD || "admin123",
      role: "admin",
      addresses: [
        {
          type: "work",
          street: "123 Paan Street, Food Market",
          city: "Mumbai",
          state: "Maharashtra",
          pincode: "400001",
          landmark: "Near Central Market",
          isDefault: true
        }
      ],
      preferences: {
        favoriteCategories: ["Meetha Paan", "Special Paan"],
        spiceLevel: "medium",
        notifications: true
      },
      isActive: true
    },
    {
      name: "Rajesh Kumar",
      email: "rajesh.kumar@example.com",
      phone: "9876543211",
      password: "customer123",
      role: "customer",
      addresses: [
        {
          type: "home",
          street: "456 Customer Lane",
          city: "Mumbai",
          state: "Maharashtra",
          pincode: "400002",
          landmark: "Near Metro Station",
          isDefault: true
        }
      ],
      preferences: {
        favoriteCategories: ["Meetha Paan", "Chocolate Paan"],
        spiceLevel: "mild",
        notifications: true
      },
      isActive: true
    },
    {
      name: "Priya Sharma",
      email: "priya.sharma@example.com",
      phone: "9876543212",
      password: "customer123",
      role: "customer",
      addresses: [
        {
          type: "home",
          street: "789 Residential Area",
          city: "Delhi",
          state: "Delhi",
          pincode: "110001",
          landmark: "Near Shopping Mall",
          isDefault: true
        }
      ],
      preferences: {
        favoriteCategories: ["Flavour Paan", "Special Paan"],
        spiceLevel: "medium",
        notifications: true
      },
      isActive: true
    }
  ];

  try {
    // Clear existing users
    await User.deleteMany({});
    console.log('🗑️ Cleared existing users');

    // Insert new users one by one
    const createdUsers = [];
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
      createdUsers.push(user);
    }
    
    console.log(`✅ Created ${createdUsers.length} users`);

    return createdUsers;
  } catch (error) {
    console.error('❌ Error seeding users:', error);
    throw error;
  }
}

async function main() {
  try {
    console.log('🚀 Starting database seeding...');
    
    await connectDB();
    
    const products = await seedProducts();
    const users = await seedUsers();
    
    console.log('\n📊 Seeding Summary:');
    console.log(`✅ Products: ${products.length}`);
    console.log(`✅ Users: ${users.length}`);
    console.log('\n🎉 Database seeding completed successfully!');
    
    console.log('\n📝 Admin Credentials:');
    console.log(`Email: ${process.env.ADMIN_EMAIL || 'admin@manakpaanpalace.com'}`);
    console.log(`Password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

// Run the seeding script
if (require.main === module) {
  main();
}

export default main;