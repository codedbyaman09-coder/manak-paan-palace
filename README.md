# Manak Paan Palace - Premium E-Commerce Website

A full-stack MERN e-commerce application for Manak Paan Palace, featuring a modern React frontend, robust Node.js/Express backend, and MongoDB database.

## 🌟 Features

### Frontend Features
- **Modern UI/UX**: Premium design with Royal Green & Gold color scheme
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Product Catalog**: Browse products by categories with filters
- **Shopping Cart**: Add/remove items with quantity management
- **User Authentication**: Register, login, and profile management
- **Order Management**: Place orders with WhatsApp integration
- **Admin Panel**: Complete product and order management system

### Backend Features
- **RESTful APIs**: Complete CRUD operations for all entities
- **JWT Authentication**: Secure user authentication and authorization
- **Role-based Access**: Customer and Admin role management
- **Order Processing**: Complete order lifecycle management
- **WhatsApp Integration**: Automated order notifications
- **Data Validation**: Comprehensive input validation and error handling

### Database Features
- **MongoDB**: Scalable NoSQL database with Mongoose ODM
- **Optimized Schemas**: Well-structured data models with relationships
- **Indexing**: Performance-optimized database queries
- **Data Seeding**: Sample data for development and testing

## 🛠️ Tech Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Playfair Display & Poppins**: Premium Google Fonts

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling

### Authentication & Security
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing
- **Input Validation**: Server-side validation

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd manak-paan-palace-new
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   
   Copy the `.env.local` file and update the values:
   ```bash
   cp .env.local .env.local.example
   ```
   
   Update the following variables in `.env.local`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/manak-paan-palace
   JWT_SECRET=your-super-secret-jwt-key-here-change-in-production
   ADMIN_EMAIL=admin@manakpaanpalace.com
   ADMIN_PASSWORD=admin123
   NEXT_PUBLIC_API_URL=http://localhost:3000/api
   NEXT_PUBLIC_WHATSAPP_NUMBER=+919876543210
   ```

4. **Database Setup**
   
   Make sure MongoDB is running, then seed the database:
   ```bash
   npm run seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Admin Panel: http://localhost:3000/admin

### Default Admin Credentials
- **Email**: admin@manakpaanpalace.com
- **Password**: admin123

## 📁 Project Structure

```
manak-paan-palace-new/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # Authentication endpoints
│   │   │   ├── products/      # Product CRUD operations
│   │   │   ├── cart/          # Shopping cart management
│   │   │   ├── orders/        # Order processing
│   │   │   └── admin/         # Admin-only endpoints
│   │   ├── admin/             # Admin panel pages
│   │   ├── products/          # Product pages
│   │   ├── cart/              # Shopping cart page
│   │   ├── orders/            # Order management
│   │   └── auth/              # Authentication pages
│   ├── components/            # Reusable React components
│   │   ├── home/              # Homepage components
│   │   ├── products/          # Product-related components
│   │   ├── admin/             # Admin panel components
│   │   └── common/            # Shared components
│   ├── lib/                   # Utility libraries
│   │   ├── mongodb.ts         # Database connection
│   │   └── auth.ts            # Authentication utilities
│   ├── models/                # MongoDB/Mongoose models
│   │   ├── Product.ts         # Product schema
│   │   ├── User.ts            # User schema
│   │   ├── Order.ts           # Order schema
│   │   └── Cart.ts            # Cart schema
│   └── scripts/               # Utility scripts
│       └── seed.ts            # Database seeding script
├── public/                    # Static assets
│   └── images/                # Product and UI images
├── .env.local                 # Environment variables
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── README.md                  # Project documentation
```

## 🎨 Design System

### Colors
- **Royal Green**: #0D4D37 (Primary brand color)
- **Gold Premium**: #D4A857 (Accent color)
- **Cream White**: #FFF8E7 (Background)
- **Dark Black**: #0A0A0A (Text)

### Typography
- **Headings**: Playfair Display (Serif)
- **Body Text**: Poppins (Sans-serif)

### Components
- **Buttons**: Primary, Secondary, and Outline variants
- **Cards**: Product cards with hover effects
- **Forms**: Consistent input styling with validation
- **Navigation**: Responsive header with mobile menu

## 📱 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Product Endpoints
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/[id]` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/[id]` - Update product (Admin only)
- `DELETE /api/products/[id]` - Delete product (Admin only)

### Cart Endpoints
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart` - Update cart item
- `DELETE /api/cart` - Clear cart

### Order Endpoints
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create new order
- `GET /api/orders/[id]` - Get single order
- `PUT /api/orders/[id]` - Update order (Admin only)
- `DELETE /api/orders/[id]` - Cancel order

### Admin Endpoints
- `GET /api/admin/orders` - Get all orders (Admin only)

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run seed` - Seed database with sample data

### Code Style
- **TypeScript**: Strict type checking enabled
- **ESLint**: Code linting with Next.js configuration
- **Prettier**: Code formatting (recommended)

## 🚀 Deployment

### Environment Variables for Production
```env
MONGODB_URI=your-production-mongodb-uri
JWT_SECRET=your-production-jwt-secret
ADMIN_EMAIL=your-admin-email
ADMIN_PASSWORD=your-secure-admin-password
NEXT_PUBLIC_API_URL=https://your-domain.com/api
NEXT_PUBLIC_WHATSAPP_NUMBER=your-whatsapp-number
```

### Build and Deploy
```bash
npm run build
npm run start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and queries:
- Email: info@manakpaanpalace.com
- Phone: +91 98765 43210
- WhatsApp: +91 98765 43210

## 🙏 Acknowledgments

- Design inspiration from premium food brands
- Icons from Heroicons
- Fonts from Google Fonts
- Images from Unsplash (for development)

---

**Manak Paan Palace** - India's Premium Paan Brand 🌿#   m a n a k - p a a n - p a l a c e  
 