# Complete Setup Guide - Manak Paan Palace

## 📋 Pre-requisites

Before you start, ensure you have:
- **Node.js 18+** ([Download](https://nodejs.org/))
- **npm 9+** (comes with Node.js)
- **MongoDB** ([Local](https://www.mongodb.com/docs/manual/installation/) or [Atlas](https://www.mongodb.com/cloud/atlas))
- A code editor (VS Code recommended)

## 🚀 Quick Start (Windows)

### Option 1: Automatic Setup (Recommended)
```batch
# Run the setup script (Windows)
setup.bat

# Then answer the prompts or:
npm run dev
```

### Option 2: Manual Setup
```bash
# 1. Install dependencies
npm install

# 2. Copy environment file
copy .env.example .env.local

# 3. Edit .env.local with your configuration
# (See Configuration section below)

# 4. Run development server
npm run dev
```

## 🚀 Quick Start (macOS/Linux)

### Option 1: Automatic Setup
```bash
# Run the setup script (macOS/Linux)
chmod +x setup.sh
./setup.sh

# Then:
npm run dev
```

### Option 2: Manual Setup
```bash
# 1. Install dependencies
npm install

# 2. Copy environment file
cp .env.example .env.local

# 3. Edit .env.local with your configuration
# (See Configuration section below)

# 4. Run development server
npm run dev
```

## ⚙️ Configuration

### MongoDB Setup

#### Option A: Local MongoDB
1. **Install MongoDB** from [mongodb.com](https://www.mongodb.com/docs/manual/installation/)
2. **Start MongoDB:**
   - **Windows:** MongoDB should auto-start. If not, run: `mongod`
   - **macOS:** `brew services start mongodb-community`
   - **Linux:** `sudo systemctl start mongod`

3. **Create Database:**
   ```bash
   mongosh
   > use manak-paan-palace
   > db.createCollection("users")
   > exit
   ```

#### Option B: MongoDB Atlas (Cloud)
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Add your IP to Network Access

### Environment Variables

Edit `.env.local` with your configuration:

```bash
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/manak-paan-palace
# For Atlas: mongodb+srv://username:password@cluster.mongodb.net/manak-paan-palace

# JWT Configuration (Generate a strong secret!)
# You can use: openssl rand -hex 32
JWT_SECRET=97ab03c1b08d01008b9226ab83110004d3747bf0bfe0893137d578c4d82454a2

# Admin Configuration (CHANGE THESE!)
ADMIN_EMAIL=admin@manakpaanpalace.com
ADMIN_PASSWORD=admin123

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# WhatsApp Configuration (Optional)
NEXT_PUBLIC_WHATSAPP_NUMBER=+919876543210

# Payment Gateway Configuration (Optional for development)
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
RAZORPAY_WEBHOOK_SECRET=your-razorpay-webhook-secret

STRIPE_PUBLIC_KEY=your-stripe-public-key
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=your-stripe-webhook-secret

PAYPAL_CLIENT_ID=your-paypal-client-id
PAYPAL_CLIENT_SECRET=your-paypal-client-secret

# Email Configuration (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Production Configuration
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000
```

## ✅ Verification

After setup, verify everything is working:

```bash
# Check project setup
npm run setup

# Run type checking
npm run type-check

# Run linting
npm run lint
```

## 🌐 Running the Project

### Development Server
```bash
npm run dev
```
Opens [http://localhost:3000](http://localhost:3000)

### Production Build
```bash
npm run build
npm start
```

### Build Analysis
```bash
npm run analyze
```

## 📱 Common Tasks

### Clear Build Cache
```bash
npm run clean
npm run dev
```

### Fix Port Already in Use
```bash
npm run kill:port
npm run dev
```

### Generate Strong JWT Secret
```bash
# macOS/Linux
openssl rand -hex 32

# Windows (PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object {Get-Random -Maximum 256}))
```

### Seed Database with Sample Data
```bash
npm run seed
```

### Check TypeScript Errors
```bash
npm run type-check
```

### Fix Code Style Issues
```bash
npm run lint:fix
```

## 🐛 Troubleshooting

### Problem: MongoDB Connection Error
**Solution:**
1. Ensure MongoDB is running: `mongosh` (should connect)
2. Check `MONGODB_URI` in `.env.local`
3. For Atlas, ensure IP is whitelisted

### Problem: Port 3000 Already in Use
**Solution:**
```bash
npm run kill:port
npm run dev
```

### Problem: Module Not Found Errors
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Problem: TypeScript Errors
**Solution:**
```bash
npm run type-check
# Fix the errors shown, or update TypeScript:
npm install -D typescript@latest
```

### Problem: Cannot Find .env.local
**Solution:**
```bash
cp .env.example .env.local
# Edit the file with your configuration
```

## 📦 Project Structure

```
manak-paan-palace/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── api/            # API routes
│   │   ├── auth/           # Auth pages
│   │   ├── products/       # Products pages
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/         # React components
│   ├── lib/               # Core utilities
│   ├── models/            # MongoDB models
│   ├── types/             # TypeScript types
│   ├── utils/             # Helper functions
│   ├── constants/         # App constants
│   └── middleware.ts      # Next.js middleware
├── public/                # Static files
├── .env.local            # Environment variables (LOCAL)
├── .env.example          # Environment template
├── next.config.js        # Next.js config
├── tsconfig.json         # TypeScript config
├── tailwind.config.js    # Tailwind config
└── package.json          # Dependencies
```

## 🔗 Useful Links

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [MongoDB Documentation](https://www.mongodb.com/docs/)
- [Razorpay API](https://razorpay.com/docs/)
- [Stripe API](https://stripe.com/docs/api)
- [PayPal API](https://developer.paypal.com/docs/)

## 🆘 Need Help?

### Check logs
```bash
npm run dev
# Look for error messages in the terminal
```

### Verify setup
```bash
npm run setup
```

### Reset everything
```bash
npm run clean
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 🎯 Next Steps After Setup

1. **Update Admin Credentials** - Change default admin email/password
2. **Configure Payment Gateways** - Set up Razorpay, Stripe, or PayPal
3. **Add Products** - Use admin dashboard to add products
4. **Customize Design** - Modify colors in `tailwind.config.js`
5. **Deploy** - When ready, deploy to Vercel

## 📚 Additional Resources

- Check `PROJECT_STRUCTURE.md` for detailed project documentation
- Check `README.md` for feature overview
- Review API endpoints in `src/app/api/`

---

**Last Updated:** January 2026
**Support:** support@manakpaanpalace.com
