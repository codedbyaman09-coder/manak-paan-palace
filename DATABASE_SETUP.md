# MongoDB Database Setup for Manak Paan Palace

This guide will help you set up the MongoDB database for the Manak Paan Palace e-commerce application.

## Prerequisites

1. **MongoDB installed and running**
   - Download from: https://www.mongodb.com/try/download/community
   - Make sure MongoDB service is running on port 27017

2. **MongoDB Shell (mongosh) installed**
   - Usually comes with MongoDB installation
   - Verify by running: `mongosh --version`

## Quick Setup

### Option 1: Using Batch File (Windows)
```bash
# Navigate to project directory
cd manak-paan-palace-new

# Run the setup script
setup-db.bat
```

### Option 2: Using Shell Script (Linux/Mac)
```bash
# Navigate to project directory
cd manak-paan-palace-new

# Make script executable (if needed)
chmod +x setup-db.sh

# Run the setup script
./setup-db.sh
```

### Option 3: Manual Setup using mongosh
```bash
# Navigate to project directory
cd manak-paan-palace-new

# Run the database setup script
mongosh --file setup-database.js
```

## What the Setup Script Does

1. **Creates Database**: `manak-paan-palace`
2. **Creates Collections**:
   - `users` - User accounts and profiles
   - `products` - Product catalog
   - `categories` - Product categories
   - `orders` - Customer orders
   - `cart` - Shopping cart items

3. **Creates Indexes** for better performance:
   - User email and phone (unique)
   - Product search and filtering
   - Order tracking
   - Cart management

4. **Inserts Sample Data**:
   - 4 product categories (Paan, Sweets, Snacks, Beverages)
   - 5 sample products
   - Admin user account
   - Sample customer account

## Default Accounts Created

### Admin Account
- **Email**: admin@manakpaanpalace.com
- **Password**: admin123
- **Role**: admin

### Customer Account
- **Email**: customer@example.com
- **Password**: customer123
- **Role**: customer

## Database Configuration

The database connection is configured in `.env.local`:
```
MONGODB_URI=mongodb://localhost:27017/manak-paan-palace
```

## Troubleshooting

### MongoDB Not Running
If you get connection errors:
1. Start MongoDB service:
   - **Windows**: `net start MongoDB`
   - **Linux/Mac**: `sudo systemctl start mongod`

### Port Issues
If MongoDB is running on a different port:
1. Update the `MONGODB_URI` in `.env.local`
2. Re-run the setup script

### Permission Issues
If you get permission errors:
1. Run command prompt/terminal as administrator
2. Ensure MongoDB has proper file permissions

## Verifying Setup

After running the setup, you can verify the database:

```bash
# Connect to MongoDB
mongosh

# Switch to the database
use manak-paan-palace

# Check collections
show collections

# Check sample data
db.categories.find()
db.products.find()
db.users.find()
```

## Next Steps

1. Start the Next.js development server:
   ```bash
   npm run dev
   ```

2. Visit the application:
   - **Frontend**: http://localhost:3000
   - **Admin Panel**: http://localhost:3000/admin

3. Login with the default admin credentials to access the admin panel.

## Production Notes

For production deployment:
1. Change default passwords
2. Update MongoDB URI for production database
3. Set strong JWT secrets
4. Configure proper authentication and authorization