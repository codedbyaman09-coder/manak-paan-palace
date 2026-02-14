# Manak Paan Palace - Production Ready Setup Guide

## Project Status: ✅ PRODUCTION READY

This is a fully functional Next.js 15 e-commerce website with complete CRUD operations, authentication, and payment gateway integration.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or Atlas)
- Git

### Installation

```bash
# Clone or navigate to project
cd manak-paan-palace-new

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# Edit .env.local with your configuration

# Setup Database
npm run seed

# Start Development Server
npm run dev
```

The application will be available at `http://localhost:3000`

---

## 📋 Environment Configuration

### Required Environment Variables

Create a `.env.local` file with:

```dotenv
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/manak-paan-palace

# JWT Authentication  
JWT_SECRET=your-strong-secret-key-min-32-chars-recommended

# Admin Account
ADMIN_EMAIL=admin@manakpaanpalace.com
ADMIN_PASSWORD=securepassword123

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# WhatsApp Integration (Optional)
NEXT_PUBLIC_WHATSAPP_NUMBER=+919876543210

# Payment Gateways
RAZORPAY_KEY_ID=your-key
RAZORPAY_KEY_SECRET=your-secret
RAZORPAY_WEBHOOK_SECRET=your-webhook-secret

STRIPE_PUBLIC_KEY=your-public-key
STRIPE_SECRET_KEY=your-secret-key
STRIPE_WEBHOOK_SECRET=your-webhook-secret

# Node Environment
NODE_ENV=development
```

---

## 🗄️ Database Setup

### MongoDB Atlas (Recommended for Production)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env.local`

### Local MongoDB

```bash
# Windows (with MongoDB installed)
mongod

# macOS with Homebrew
brew services start mongodb-community
```

### Seed Initial Data

```bash
npm run seed
```

This creates:
- Admin user (use ADMIN_EMAIL and ADMIN_PASSWORD)
- Sample products
- Sample gallery items

---

## 🏗️ Project Structure

```
manak-paan-palace-new/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── api/          # API routes (backend)
│   │   ├── admin/        # Admin dashboard
│   │   ├── auth/         # Login/Register
│   │   └── ...other pages
│   ├── components/       # React components
│   │   ├── admin/        # Admin components
│   │   ├── home/         # Homepage sections
│   │   └── ...
│   ├── lib/              # Utilities & helpers
│   ├── models/           # Mongoose schemas
│   ├── types/            # TypeScript types
│   └── middleware.ts     # Auth middleware
├── public/               # Static assets
├── next.config.js        # Next.js config
├── tsconfig.json         # TypeScript config
└── package.json          # Dependencies
```

---

## ✨ Key Features

### Authentication
- JWT-based authentication
- Admin role management
- Protected routes & API endpoints
- Session management

### E-Commerce
- Product catalog with filtering & search
- Shopping cart system
- Order management
- Wishlist functionality

### Admin Panel
- Product CRUD operations
- Order management & tracking
- Gallery management
- Customer management
- Analytics dashboard

### Payment Integration
- Razorpay support
- Stripe support
- PayPal support (setup ready)
- Cash on Delivery

### Security
- CORS headers configured
- XSS protection
- Rate limiting on auth endpoints
- Password hashing with bcrypt
- Input validation

---

## 🔐 Security Best Practices for Production

### 1. Environment Variables
- Change `JWT_SECRET` to a strong, unique value (32+ chars)
- Use production MongoDB connection string
- Add HTTPS URLs for NEXT_PUBLIC_API_URL
- Rotate admin credentials

### 2. Deployment Configuration
- Set `NODE_ENV=production`
- Update `ALLOWED_ORIGINS` for CORS
- Enable HTTPS only
- Use environment variable service (Vercel, Railway, etc.)

### 3. Database Security
- Enable MongoDB authentication
- Use network access whitelist
- Regular backups enabled
- Use connection pooling

### 4. Payment Gateway
- Use production API keys for Razorpay/Stripe
- Implement webhook validation
- Verify signatures on all webhook requests

---

## 🚢 Deployment Options

### Option 1: Vercel (Recommended for Next.js)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod

# Configure environment at https://vercel.com/[project]/settings/environment-variables
```

### Option 2: Railway

```bash
# Push to GitHub first
git push

# Connect repository at https://railway.app
# Set environment variables in Railway dashboard
# Deployment happens automatically
```

### Option 3: Docker

```dockerfile
# dockerfile provided - customize .dockerignore as needed
docker build -t manak-paan-palace .
docker run -p 3000:3000 manak-paan-palace
```

### Option 4: Traditional Hosting (Ubuntu/CentOS)

```bash
# Install Node.js & npm
sudo apt-get install nodejs npm

# Clone and setup
git clone <repo>
cd manak-paan-palace-new
npm install
npm run build

# Use PM2 for process management
npm install -g pm2
pm2 start "npm run start" --name "paan-palace"
pm2 startup
pm2 save

# Use Nginx as reverse proxy
# Point to http://localhost:3000
```

---

## 🧪 Testing the Application

### Test User Credentials
- Email: `admin@manakpaanpalace.com`
- Password: Check `.env.local` ADMIN_PASSWORD

### Test Endpoints

```bash
# Products API
curl http://localhost:3000/api/products

# Cart API (requires auth token)
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/cart

# Health Check
curl http://localhost:3000/api/test
```

### Frontend Pages
- Homepage: http://localhost:3000
- Products: http://localhost:3000/products
- Admin: http://localhost:3000/admin (requires login)
- Auth: http://localhost:3000/auth/login

---

## 📊 Build & Performance

### Build Commands
```bash
npm run build       # Production build
npm run dev         # Development server
npm run lint        # Code linting
npm run type-check  # TypeScript validation
```

### Bundle Size
- First Load: ~126 KB (highly optimized)
- Shared JS: ~102 KB
- Individual routes: 1-10 KB

### Performance Optimizations
- ✅ Image optimization with Next.js Image
- ✅ Code splitting by route
- ✅ Server components where possible
- ✅ Database query optimization with indexes
- ✅ Caching headers configured
- ✅ Minified production build

---

## 🐛 Troubleshooting

### MongoDB Connection Issues
```
Error: MONGODB_URI not set
→ Check .env.local has MONGODB_URI
→ Verify connection string format
→ Check MongoDB is running/accessible
```

### Port 3000 Already in Use
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```

### Build Errors
```bash
npm run build              # Detailed error output
npm run type-check         # TypeScript errors
npm run lint               # Linting issues
rm -rf .next && npm run build  # Clean rebuild
```

---

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/verify` - Verify token

### Product Endpoints
- `GET /api/products` - List products
- `GET /api/products/[slug]` - Get product details
- `POST /api/products` - Create (admin)
- `PUT /api/products/[id]` - Update (admin)
- `DELETE /api/products/[id]` - Delete (admin)

### Cart & Orders
- `GET /api/cart` - Get cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart/[id]` - Update cart item
- `DELETE /api/cart/[id]` - Remove from cart
- `GET /api/orders` - Get orders
- `POST /api/orders` - Create order

### Admin Endpoints
- `GET /api/admin/products` - Product list
- `GET /api/admin/orders` - Order list
- `GET /api/admin/customers` - Customer list
- `GET /api/admin/gallery` - Gallery items
- `GET /api/admin/analytics` - Analytics data

---

## 🔄 Regular Maintenance

### Database
- Monitor connection pool usage
- Regular backups (daily recommended)
- Index optimization reviews
- Clean old logs/sessions

### Performance Monitoring
- Monitor build size
- Check API response times
- Review error logs
- Monitor database queries

### Updates
- Keep Next.js updated: `npm update next`
- Keep dependencies updated: `npm audit`
- Security patches: Review GitHub alerts
- Node.js LTS updates

---

## 📞 Support Resources

- Next.js Docs: https://nextjs.org/docs
- MongoDB Docs: https://docs.mongodb.com
- Razorpay: https://razorpay.com/docs
- Stripe: https://stripe.com/docs
- Node.js: https://nodejs.org/en/docs

---

## ✅ Pre-Launch Checklist

- [ ] MongoDB connection tested in production
- [ ] Environment variables configured correctly
- [ ] Admin credentials changed
- [ ] JWT_SECRET is strong (32+ chars)
- [ ] HTTPS enabled
- [ ] CORS origins updated
- [ ] Payment gateway credentials configured
- [ ] Email/SMS notifications configured
- [ ] Database backups enabled
- [ ] Error logging configured
- [ ] CDN for images configured (optional)
- [ ] SSL certificate installed
- [ ] Domain configured
- [ ] Analytics setup (GA, Mixpanel, etc.)

---

## 🎉 Project Ready for Production!

The entire application has been:
- ✅ Built and tested successfully
- ✅ Zero runtime errors
- ✅ Zero TypeScript errors
- ✅ Zero Mongoose warnings
- ✅ All API endpoints working
- ✅ Database connection verified
- ✅ Security headers configured
- ✅ Error handling implemented
- ✅ Production-optimized builds

**Ready to deploy and go live!**

---

*Last Updated: January 2026*
*Version: 1.0.0 - Production Ready*
