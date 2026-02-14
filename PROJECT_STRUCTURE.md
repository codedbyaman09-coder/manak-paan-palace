# Manak Paan Palace - E-Commerce Platform

A premium e-commerce platform built with **Next.js 15**, **TypeScript**, **MongoDB**, **Tailwind CSS**, and integrated with **Razorpay**, **Stripe**, and **PayPal** payment gateways.

## Project Structure

```
manak-paan-palace/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── api/            # API routes
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Home page
│   │   └── globals.css     # Global styles
│   ├── components/         # React components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── home/           # Home page components
│   │   ├── products/       # Product components
│   │   └── ...
│   ├── lib/               # Utility functions
│   │   ├── auth.ts        # Authentication utilities
│   │   ├── mongodb.ts     # MongoDB connection
│   │   ├── payment.ts     # Payment processing
│   │   └── ...
│   ├── models/            # MongoDB models
│   │   ├── User.ts
│   │   ├── Product.ts
│   │   ├── Order.ts
│   │   └── Cart.ts
│   ├── types/             # TypeScript types
│   ├── utils/             # Helper functions
│   ├── constants/         # Application constants
│   └── middleware.ts      # Next.js middleware
├── public/                # Static assets
├── .env.local            # Local environment variables
├── .env.example          # Environment variables template
├── .eslintrc.json        # ESLint configuration
├── .prettierrc            # Prettier configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── postcss.config.js     # PostCSS configuration
├── tsconfig.json         # TypeScript configuration
├── next.config.js        # Next.js configuration
└── package.json          # Dependencies
```

## Features

✨ **Core Features:**
- User authentication (Login/Register)
- Product catalog with search and filtering
- Shopping cart functionality
- Order management
- Multiple payment gateways (Razorpay, Stripe, PayPal)
- Admin dashboard
- User account management
- Order tracking
- WhatsApp integration

🎨 **Design:**
- Responsive design
- Tailwind CSS styling
- Custom color scheme (Royal Green, Gold Premium, Cream White)
- Custom fonts (Playfair Display, Poppins)
- Mobile-friendly interface

🔒 **Security:**
- JWT-based authentication
- Password hashing with bcryptjs
- CORS configuration
- Security headers
- Input validation

## Prerequisites

- Node.js 18+ 
- MongoDB (Local or Atlas)
- npm or yarn

## Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd manak-paan-palace
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create `.env.local` file:**
Copy `.env.example` to `.env.local` and fill in your configuration:

```bash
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

# Payment Gateway Configuration
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret

STRIPE_PUBLIC_KEY=your-stripe-public-key
STRIPE_SECRET_KEY=your-stripe-secret-key

PAYPAL_CLIENT_ID=your-paypal-client-id
PAYPAL_CLIENT_SECRET=your-paypal-client-secret

# Production Configuration
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000
```

## Running the Project

### Development Mode
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm start
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix linting issues |
| `npm run type-check` | Check TypeScript types |
| `npm run clean` | Remove build artifacts |

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/verify` - Verify JWT token

### Products
- `GET /api/products` - Get all products
- `GET /api/products/[id]` - Get product by ID
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/[id]` - Update product (Admin only)
- `DELETE /api/products/[id]` - Delete product (Admin only)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart` - Update cart
- `DELETE /api/cart` - Remove item from cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/[id]` - Get order details

### Payment
- `POST /api/payment/create` - Create payment
- `POST /api/payment/verify` - Verify payment
- `POST /api/payment/webhook` - Payment webhook

## Database Schema

### User Model
```typescript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  password: String (hashed),
  role: "user" | "admin",
  createdAt: Date,
  updatedAt: Date
}
```

### Product Model
```typescript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  originalPrice: Number,
  category: String,
  image: String,
  images: [String],
  stock: Number,
  rating: Number,
  reviews: [{
    userId: ObjectId,
    rating: Number,
    comment: String,
    createdAt: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Order Model
```typescript
{
  _id: ObjectId,
  userId: ObjectId,
  items: [{
    productId: ObjectId,
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled",
  paymentStatus: "pending" | "completed" | "failed",
  paymentMethod: "razorpay" | "stripe" | "paypal" | "cod",
  deliveryAddress: {
    street: String,
    city: String,
    state: String,
    postalCode: String,
    country: String,
    phone: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

## Configuration Files

### Environment Variables
See `.env.example` for all required and optional variables.

### Tailwind CSS
Configured in `tailwind.config.js` with custom colors and fonts.

### TypeScript
Configuration in `tsconfig.json` with path aliases:
- `@/*` → `./src/*`

### ESLint
Configuration in `.eslintrc.json` following Next.js best practices.

## Deployment

### Vercel (Recommended)
```bash
npm run deploy
```

### Docker
```bash
docker build -t manak-paan-palace .
docker run -p 3000:3000 manak-paan-palace
```

## Troubleshooting

### Port Already in Use
```bash
npm run kill:port
npm run dev
```

### Database Connection Issues
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env.local`
- Verify network connectivity

### Build Errors
```bash
npm run clean
npm install
npm run build
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Commit with clear messages
4. Push to the repository
5. Create a pull request

## License

This project is proprietary software for Manak Paan Palace.

## Support

For support, contact: support@manakpaanpalace.com

---

**Last Updated:** January 2026
