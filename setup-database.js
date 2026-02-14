// MongoDB Database Setup Script for Manak Paan Palace
// Run this script with: mongosh --file setup-database.js

// Connect to the database
use('manak-paan-palace');

// Drop existing collections if they exist (for fresh setup)
db.users.drop();
db.products.drop();
db.categories.drop();
db.orders.drop();
db.cart.drop();

print("Creating collections and indexes...");

// Create Users collection with indexes
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "phone": 1 }, { unique: true, sparse: true });
db.users.createIndex({ "createdAt": 1 });

// Create Products collection with indexes
db.products.createIndex({ "name": "text", "description": "text" });
db.products.createIndex({ "category": 1 });
db.products.createIndex({ "price": 1 });
db.products.createIndex({ "isActive": 1 });
db.products.createIndex({ "createdAt": 1 });

// Create Categories collection with indexes
db.categories.createIndex({ "name": 1 }, { unique: true });
db.categories.createIndex({ "slug": 1 }, { unique: true });

// Create Orders collection with indexes
db.orders.createIndex({ "userId": 1 });
db.orders.createIndex({ "status": 1 });
db.orders.createIndex({ "createdAt": 1 });
db.orders.createIndex({ "orderNumber": 1 }, { unique: true });

// Create Cart collection with indexes
db.cart.createIndex({ "userId": 1 });
db.cart.createIndex({ "sessionId": 1 });
db.cart.createIndex({ "createdAt": 1 });

print("Inserting sample data...");

// Insert sample categories
db.categories.insertMany([
  {
    _id: ObjectId(),
    name: "Paan",
    slug: "paan",
    description: "Traditional and flavored paan varieties",
    image: "/uploads/categories/paan.jpg",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Sweets",
    slug: "sweets",
    description: "Traditional Indian sweets and desserts",
    image: "/uploads/categories/sweets.jpg",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Snacks",
    slug: "snacks",
    description: "Crispy and tasty snacks",
    image: "/uploads/categories/snacks.jpg",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Beverages",
    slug: "beverages",
    description: "Refreshing drinks and beverages",
    image: "/uploads/categories/beverages.jpg",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Get category IDs for products
const paanCategory = db.categories.findOne({ slug: "paan" })._id;
const sweetsCategory = db.categories.findOne({ slug: "sweets" })._id;
const snacksCategory = db.categories.findOne({ slug: "snacks" })._id;
const beveragesCategory = db.categories.findOne({ slug: "beverages" })._id;

// Insert sample products
db.products.insertMany([
  {
    _id: ObjectId(),
    name: "Banarasi Paan",
    slug: "banarasi-paan",
    description: "Traditional Banarasi paan with authentic flavors",
    price: 25,
    originalPrice: 30,
    category: paanCategory,
    images: ["/uploads/products/banarasi-paan.jpg"],
    ingredients: ["Betel leaf", "Areca nut", "Lime", "Catechu", "Cardamom"],
    isVegetarian: true,
    isActive: true,
    stock: 100,
    rating: 4.5,
    reviewCount: 25,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Chocolate Paan",
    slug: "chocolate-paan",
    description: "Modern twist with chocolate flavor",
    price: 35,
    originalPrice: 40,
    category: paanCategory,
    images: ["/uploads/products/chocolate-paan.jpg"],
    ingredients: ["Betel leaf", "Chocolate", "Coconut", "Dates"],
    isVegetarian: true,
    isActive: true,
    stock: 80,
    rating: 4.7,
    reviewCount: 18,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Gulab Jamun",
    slug: "gulab-jamun",
    description: "Soft and sweet gulab jamun in sugar syrup",
    price: 120,
    originalPrice: 150,
    category: sweetsCategory,
    images: ["/uploads/products/gulab-jamun.jpg"],
    ingredients: ["Milk solids", "Sugar", "Cardamom", "Rose water"],
    isVegetarian: true,
    isActive: true,
    stock: 50,
    rating: 4.8,
    reviewCount: 42,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Samosa",
    slug: "samosa",
    description: "Crispy triangular pastry with spiced filling",
    price: 15,
    originalPrice: 20,
    category: snacksCategory,
    images: ["/uploads/products/samosa.jpg"],
    ingredients: ["Flour", "Potatoes", "Peas", "Spices"],
    isVegetarian: true,
    isActive: true,
    stock: 200,
    rating: 4.3,
    reviewCount: 67,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Masala Chai",
    slug: "masala-chai",
    description: "Traditional spiced tea with aromatic herbs",
    price: 20,
    originalPrice: 25,
    category: beveragesCategory,
    images: ["/uploads/products/masala-chai.jpg"],
    ingredients: ["Tea leaves", "Milk", "Cardamom", "Ginger", "Cinnamon"],
    isVegetarian: true,
    isActive: true,
    stock: 150,
    rating: 4.6,
    reviewCount: 89,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Create admin user with properly hashed password
// Password: admin123 - hashed with bcrypt salt rounds 12
db.users.insertOne({
  _id: ObjectId(),
  userId: "USER_ADMIN_001",
  name: "Admin User",
  email: "admin@manakpaanpalace.com",
  password: "$2a$12$zAfxrPOIMJwfhOyr2FHy5ehVjq5sFVobQIWK761A7qtD0RQCMEcOa", // "admin123" hashed
  phone: "9876543210",
  role: "admin",
  isActive: true,
  addresses: [],
  preferences: {
    favoriteCategories: [],
    spiceLevel: "medium",
    notifications: true
  },
  orderHistory: [],
  wishlist: [],
  lastLogin: new Date(),
  createdAt: new Date(),
  updatedAt: new Date()
});

// Create sample customer user with properly hashed password
// Password: customer123 - hashed with bcrypt salt rounds 12
db.users.insertOne({
  _id: ObjectId(),
  userId: "USER_CUSTOMER_001",
  name: "John Doe",
  email: "customer@example.com",
  password: "$2a$12$G02RBbmgXMWqsw9U2G9h0O1N67WDRnU1Nt1npHT0WhApeXGpnLany", // "customer123" hashed
  phone: "9876543211",
  role: "customer",
  isActive: true,
  addresses: [
    {
      type: "home",
      street: "123 Main Street",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
      isDefault: true
    }
  ],
  preferences: {
    favoriteCategories: ["Meetha Paan", "Chocolate Paan"],
    spiceLevel: "medium",
    notifications: true
  },
  orderHistory: [],
  wishlist: [],
  lastLogin: new Date(),
  createdAt: new Date(),
  updatedAt: new Date()
});

print("Database setup completed successfully!");
print("Collections created: users, products, categories, orders, cart");
print("Sample data inserted for categories, products, and users");
print("Admin credentials: admin@manakpaanpalace.com / admin123");
print("Customer credentials: customer@example.com / customer123");