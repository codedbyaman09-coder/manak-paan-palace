#!/usr/bin/env node

/**
 * Production Setup Script for Manak Paan Palace
 * Handles all production deployment setup tasks
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

console.log('🚀 Starting Production Setup for Manak Paan Palace...\n');

// Step 1: Install Dependencies
console.log('📦 Installing required dependencies...');
try {
  execSync('npm install razorpay stripe date-fns isomorphic-dompurify', { stdio: 'inherit' });
  console.log('✅ Dependencies installed successfully\n');
} catch (error) {
  console.error('❌ Failed to install dependencies:', error.message);
  process.exit(1);
}

// Step 2: Generate Strong JWT Secret
console.log('🔐 Generating strong JWT secret...');
const jwtSecret = crypto.randomBytes(32).toString('hex');
console.log('✅ JWT Secret generated:', jwtSecret);
console.log('⚠️  Please update your .env.local file with this secret\n');

// Step 3: Check Environment Variables
console.log('🔍 Checking environment configuration...');
const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  
  const requiredVars = [
    'MONGODB_URI',
    'JWT_SECRET',
    'ADMIN_EMAIL',
    'ADMIN_PASSWORD',
    'NEXT_PUBLIC_API_URL'
  ];
  
  const missingVars = requiredVars.filter(varName => !envContent.includes(varName));
  
  if (missingVars.length > 0) {
    console.log('⚠️  Missing environment variables:', missingVars.join(', '));
    console.log('📝 Please add these to your .env.local file\n');
  } else {
    console.log('✅ All required environment variables found\n');
  }
} else {
  console.log('⚠️  .env.local file not found');
  console.log('📝 Please copy .env.example to .env.local and configure\n');
}

// Step 4: Build Application
console.log('🏗️  Building application for production...');
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ Build completed successfully\n');
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}

// Step 5: Test Database Connection
console.log('🗄️  Testing database connection...');
try {
  execSync('npm run seed', { stdio: 'inherit' });
  console.log('✅ Database connection successful\n');
} catch (error) {
  console.error('❌ Database connection failed:', error.message);
  console.log('⚠️  Please check your MongoDB connection\n');
}

// Step 6: Check for Vercel CLI
console.log('🌐 Checking deployment tools...');
try {
  execSync('vercel --version', { stdio: 'pipe' });
  console.log('✅ Vercel CLI is installed');
} catch (error) {
  console.log('⚠️  Vercel CLI not found. Installing...');
  try {
    execSync('npm install -g vercel', { stdio: 'inherit' });
    console.log('✅ Vercel CLI installed successfully');
  } catch (installError) {
    console.log('❌ Failed to install Vercel CLI');
    console.log('💡 Please install manually: npm install -g vercel');
  }
}

console.log('\n🎉 Production Setup Complete!\n');

console.log('📋 Next Steps:');
console.log('1. Update .env.local with the generated JWT secret');
console.log('2. Configure payment gateway credentials (Razorpay/Stripe)');
console.log('3. Set up production MongoDB database');
console.log('4. Deploy using: vercel --prod');
console.log('5. Configure domain and SSL certificate');
console.log('6. Set up payment webhooks');
console.log('7. Test all payment flows\n');

console.log('🔗 Useful Commands:');
console.log('• Test locally: npm start -- -p 3001');
console.log('• Deploy to Vercel: vercel --prod');
console.log('• Check logs: vercel logs');
console.log('• View domains: vercel domains\n');

console.log('📞 Support:');
console.log('• Documentation: README.md');
console.log('• Setup Guide: SETUP_INSTRUCTIONS.md');
console.log('• Status: FINAL_STATUS.md\n');

console.log('✅ Ready for production deployment! 🚀');