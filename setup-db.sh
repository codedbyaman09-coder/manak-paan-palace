#!/bin/bash

echo "Setting up MongoDB database for Manak Paan Palace..."
echo

# Check if MongoDB is running
echo "Checking MongoDB connection..."
if ! mongosh --eval "db.runCommand('ping')" --quiet > /dev/null 2>&1; then
    echo "Error: MongoDB is not running or not accessible."
    echo "Please start MongoDB service first."
    exit 1
fi

echo "MongoDB is running. Setting up database..."
echo

# Run the database setup script
mongosh --file setup-database.js

if [ $? -eq 0 ]; then
    echo
    echo "✅ Database setup completed successfully!"
    echo
    echo "Database: manak-paan-palace"
    echo "Admin Login: admin@manakpaanpalace.com / admin123"
    echo "Customer Login: customer@example.com / customer123"
    echo
else
    echo
    echo "❌ Database setup failed!"
    echo "Please check the error messages above."
    echo
fi