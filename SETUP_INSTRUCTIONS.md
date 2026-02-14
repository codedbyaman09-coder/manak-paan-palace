# Manak Paan Palace - Complete Setup Instructions

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud)
- Git

### 1. Environment Setup

Create `.env.local` file in the root directory:

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/manak-paan-palace

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here-change-in-production

# Admin Configuration
ADMIN_EMAIL=admin@manakpaanpalace.com
ADMIN_PASSWORD=admin123

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# WhatsApp Configuration
NEXT_PUBLIC_WHATSAPP_NUMBER=+919876543210
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start MongoDB

**Option A: Local MongoDB**
```bash
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Create account at https://mongodb.com/atlas
- Create cluster and get connection string
- Replace MONGODB_URI in .env.local

### 4. Seed Database

```bash
npm run seed
```

This will create:
- ✅ 8 Sample products with working images
- ✅ Admin user (admin@manakpaanpalace.com / admin123)
- ✅ 2 Sample customers

### 5. Start Development Server

```bash
npm run dev
```

Visit: http://localhost:3000

## 🎯 Features Included

### ✅ Frontend Features
- **Homepage**: Hero section, featured products, testimonials
- **Products**: Browse, search, filter, product details
- **Cart**: Add/remove items, quantity management
- **Checkout**: Address form, payment options
- **Authentication**: Login, register, profile management
- **Admin Panel**: Product management, order management
- **Responsive Design**: Mobile-first approach

### ✅ Backend Features
- **Authentication**: JWT-based auth system
- **Database**: MongoDB with Mongoose ODM
- **API Routes**: RESTful APIs for all operations
- **File Upload**: Image upload for products
- **Order Management**: Complete order lifecycle
- **Admin Features**: Product CRUD, order tracking

### ✅ Database Models
- **User**: Customer and admin accounts
- **Product**: Complete product information
- **Cart**: Shopping cart functionality
- **Order**: Order management system

## 🔐 Admin Access

**Admin Login:**
- Email: admin@manakpaanpalace.com
- Password: admin123

**Admin Features:**
- Product Management (Add/Edit/Delete)
- Order Management
- User Management
- Analytics Dashboard

## 📱 User Features

**Customer Features:**
- Browse products by category
- Add to cart with custom options
- Secure checkout process
- Order tracking
- Profile management

## 🛠️ API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

### Products
- `GET /api/products` - Get all products
- `GET /api/products/[slug]` - Get single product
- `POST /api/admin/products` - Create product (Admin)
- `PUT /api/products/[id]` - Update product (Admin)
- `DELETE /api/products/[id]` - Delete product (Admin)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart` - Update cart item
- `DELETE /api/cart/[id]` - Remove from cart

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `GET /api/orders/[id]` - Get single order
- `PUT /api/orders/[id]` - Update order status (Admin)

### File Upload
- `POST /api/upload/image` - Upload product images

## 🎨 Customization

### Colors (Tailwind Config)
- `royal-green`: #0D4D37
- `gold-premium`: #D4A857
- `cream-white`: #FFF8E7
- `dark-black`: #0A0A0A

### Fonts
- **Headings**: Playfair Display
- **Body**: Poppins

## 📦 Production Deployment

### 1. Build Application
```bash
npm run build
```

### 2. Environment Variables
Update `.env.local` for production:
- Change JWT_SECRET to a secure random string
- Update MONGODB_URI to production database
- Update NEXT_PUBLIC_API_URL to production domain

### 3. Deploy Options
- **Vercel**: `vercel --prod`
- **Netlify**: Connect GitHub repo
- **Railway**: Connect GitHub repo
- **DigitalOcean**: Use Docker

## 🐛 Troubleshooting

### Common Issues

**1. MongoDB Connection Error**
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB service
sudo systemctl start mongod
```

**2. Port Already in Use**
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

**3. Module Not Found**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**4. Database Seeding Issues**
```bash
# Drop database and reseed
npm run seed
```

## 📞 Support

For any issues or questions:
- Check the troubleshooting section above
- Review the API documentation
- Check browser console for errors
- Verify environment variables

## 🚀 Ready to Go!

Your complete e-commerce website is now ready with:
- ✅ Working MongoDB database
- ✅ Complete authentication system
- ✅ Product management
- ✅ Shopping cart functionality
- ✅ Order management
- ✅ Admin panel
- ✅ Responsive design
- ✅ Image upload system

**Test the website:**
1. Visit homepage: http://localhost:3000
2. Browse products: http://localhost:3000/products
3. Admin panel: http://localhost:3000/admin (login required)
4. Create account and place test order

Everything is working and ready for production! 🎉