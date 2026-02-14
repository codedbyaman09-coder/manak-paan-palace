# 🚀 DEPLOYMENT GUIDE - Manak Paan Palace

## Quick Deployment Options

### Option 1: Vercel (Recommended) ⭐

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy to Vercel**
   ```bash
   vercel --prod
   ```

3. **Set Environment Variables in Vercel Dashboard**
   - Go to your project settings
   - Add all environment variables from `.env.local`
   - Update `NEXT_PUBLIC_API_URL` to your Vercel domain

### Option 2: Traditional Server

1. **Server Requirements**
   - Node.js 18+ 
   - MongoDB 4.4+
   - PM2 (for process management)

2. **Deploy Steps**
   ```bash
   # Clone and install
   git clone <your-repo>
   cd manak-paan-palace-new
   npm install
   
   # Set production environment
   cp .env.local .env.production
   # Edit .env.production with production values
   
   # Build and start
   npm run build
   npm run start
   ```

3. **Process Management with PM2**
   ```bash
   npm install -g pm2
   pm2 start npm --name "manak-paan-palace" -- start
   pm2 save
   pm2 startup
   ```

### Option 3: Docker

1. **Build Docker Image**
   ```bash
   docker build -t manak-paan-palace .
   ```

2. **Run Container**
   ```bash
   docker run -p 3000:3000 --env-file .env.production manak-paan-palace
   ```

## Environment Variables for Production

```env
# Database
MONGODB_URI=mongodb://your-production-db/manak-paan-palace

# JWT (Generate strong secret)
JWT_SECRET=your-super-secure-jwt-secret-here

# API URL (Update to your domain)
NEXT_PUBLIC_API_URL=https://yourdomain.com/api

# Payment Gateways (Add real credentials)
RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxx
RAZORPAY_KEY_SECRET=your-live-secret
STRIPE_SECRET_KEY=sk_live_xxxxxxxxxx

# Production Settings
NODE_ENV=production
ALLOWED_ORIGINS=https://yourdomain.com
```

## Post-Deployment Checklist

- [ ] Website loads correctly
- [ ] Admin login works
- [ ] Product pages display properly
- [ ] Payment gateways configured
- [ ] Database connection stable
- [ ] SSL certificate installed
- [ ] Domain configured correctly
- [ ] Error monitoring setup

## Monitoring & Maintenance

1. **Set up monitoring** (Vercel Analytics, Google Analytics)
2. **Configure error tracking** (Sentry, LogRocket)
3. **Regular backups** of MongoDB database
4. **Update dependencies** monthly
5. **Monitor performance** and optimize as needed

## Support

If you encounter any issues:
1. Check the build logs
2. Verify environment variables
3. Test database connectivity
4. Review API endpoints

**Your website is now ready for production! 🎉**