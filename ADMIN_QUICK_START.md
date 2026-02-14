# Admin Panel Quick Start Guide

## 🚀 Accessing Admin Panel

### Login
1. Navigate to: `http://localhost:3002/auth/login`
2. Enter admin credentials:
   - **Email:** admin@example.com (or your admin email)
   - **Password:** Your admin password
3. Click "Login"
4. Redirected to: `http://localhost:3002/admin`

## 📊 Admin Dashboard

The admin dashboard shows:
- **Total Products:** Count of all products in catalog
- **Total Orders:** Count of all customer orders
- **Active Features:** Available CRUD modules
- **Quick Action Buttons:** Fast access to common tasks

## 🛍️ Products Management

### View All Products
**Path:** `/admin/products`

- **Table Columns:**
  - Product image thumbnail
  - Product name and ID
  - Category
  - Price (with discount if applicable)
  - Stock status (In Stock, Limited, Out of Stock)
  - Status badges (Active, Inactive, Featured, Homepage)
  - Action buttons

- **Features:**
  - **Search:** Type product name in search box
  - **Filter:** Select category from dropdown
  - **Clear Filters:** Reset search and filters
  - **Pagination:** Navigate pages with 10 products per page

### Create New Product
**Button:** "Add New Product" (top right of products list)
**Path:** `/admin/products/new`

**Form Sections:**
1. **Basic Information:**
   - Product name (required)
   - Category (required)
   - Sub-category
   - Product type/Taste type
   
2. **Pricing:**
   - Price (required)
   - Discount percentage
   - Minimum order quantity
   - Stock status
   
3. **Description:**
   - Short description (required)
   - Full/detailed description
   - Ingredients list
   
4. **Media:**
   - Main image upload (required)
   - Gallery images (multiple)
   - Video upload (optional)
   - Or paste image/video URLs
   
5. **Display Options:**
   - Featured product (show in featured section)
   - Show on homepage
   - Status (Active/Inactive)
   
6. **Advanced:**
   - Custom options (add-ons with prices)
   - Packaging type
   - Delivery availability
   - Preparation time
   - SEO title and description

**To Create:**
1. Click "Add New Product"
2. Fill all required fields (marked with *)
3. Upload images/videos
4. Click "Create Product"
5. Confirm changes

### Edit Existing Product
**Location:** Product list table
**Button:** "Edit" link on each product row
**Path:** `/admin/products/[id]/edit`

**To Edit:**
1. Go to `/admin/products`
2. Click "Edit" button
3. Modify any fields
4. Click "Update Product"
5. Changes saved automatically

### Toggle Product Status
**Location:** Product list table
**Buttons:** "Activate" or "Deactivate" button

**To Toggle:**
1. Find product in list
2. Click "Deactivate" (if Active) or "Activate" (if Inactive)
3. Status updates immediately
4. Product hidden from customers if Inactive

### Delete Product
**Location:** Product list table
**Button:** "Delete" (red) on each product row

**To Delete:**
1. Find product in list
2. Click "Delete" button
3. Confirm deletion in popup
4. Product removed from catalog
5. Cannot be recovered (keep backups)

---

## 📦 Orders Management

### View All Orders
**Path:** `/admin/orders`

**Features:**
- List all customer orders
- Search by order ID or customer name
- Filter by order status
- View order items and customer info
- Update order status

**Order Statuses:**
- 🔵 **Placed:** Order received, awaiting confirmation
- ✅ **Confirmed:** Order confirmed, ready to prepare
- 👨‍🍳 **Preparing:** Currently being prepared
- 📦 **Ready:** Ready for delivery/pickup
- 🚚 **Delivered:** Order delivered to customer
- ❌ **Cancelled:** Order cancelled, may need refund

### Update Order Status
**Steps:**
1. Go to `/admin/orders`
2. Click on an order to view details
3. Select new status from dropdown
4. Status updates in real-time
5. Customer may receive notification

### Manage Refunds
**For Cancelled Orders:**
1. Change status to "Cancelled"
2. Process refund through payment gateway
3. Note refund details in order comments

---

## 👥 Customers Management

### View All Customers
**Path:** `/admin/customers`

**Information Displayed:**
- Customer name and email
- Phone number
- Address
- Total orders placed
- Total amount spent
- Last order date
- Account creation date
- Active/Inactive status

**Features:**
- **Search:** Find customers by name or email
- **Sort:** By name, orders count, amount spent, or join date
- **Filter:** Show active/inactive customers

### Analyze Customer Behavior
- View customer lifetime value
- See purchase frequency
- Track spending trends
- Contact high-value customers

---

## ⚙️ Settings Management

### Access Settings
**Path:** `/admin/settings`

### Configure Store Information
**Fields:**
- Store name
- Store email
- Phone number
- Operating hours
- Store description

### Configure Delivery Settings
**Fields:**
- Minimum order value for delivery
- Delivery charges (flat or zone-based)
- Free delivery above amount
- Available delivery zones
- Delivery time slots

### Regional Settings
- Currency (INR)
- Timezone (IST)
- Language preferences

**To Save Settings:**
1. Modify any field
2. Scroll down
3. Click "Save Settings" button
4. Confirmation message appears

---

## 👤 Profile Management

### Access Your Profile
**Path:** `/admin/profile`

### Update Personal Information
- Full name
- Email
- Phone
- Department
- Bio

### Change Password
**Steps:**
1. Scroll to "Change Password" section
2. Enter current password
3. Enter new password (min 6 characters)
4. Confirm new password
5. Click "Change Password"

---

## 📤 File Upload

### Upload Product Images
1. In Product Form, click "Choose Main Image"
2. Select image file or drag and drop
3. Image previews before upload
4. Shows "Uploading..." during upload
5. Displays uploaded image URL

**Supported Formats:**
- **Images:** JPEG, PNG, WebP, GIF
- **Videos:** MP4, WebM, MOV
- **Max Size:** 100MB

### Upload Gallery Images
1. Click "Add Gallery Images"
2. Select multiple images
3. Each image uploads separately
4. Shows preview thumbnails
5. Can remove and re-upload

### Upload Product Video
1. Click "Choose Video"
2. Select video file
3. Shows upload progress
4. Returns video URL
5. Can paste URL instead of uploading

---

## 🔐 Security

### Admin Authentication
- Must login with admin account
- JWT token stored in browser localStorage
- Token included in all admin API requests
- Session expires after inactivity

### Best Practices
- ✅ Don't share login credentials
- ✅ Use strong passwords (12+ characters)
- ✅ Change password regularly
- ✅ Logout when done with admin tasks
- ✅ Don't login on public computers

### Logout
**Steps:**
1. Click username/profile icon (top right)
2. Click "Logout"
3. Redirected to login page
4. Session cleared

---

## 🆘 Troubleshooting

### Can't Login
- Check if admin email is correct
- Verify password is correct
- Check if admin account exists in database
- Clear browser cache and retry

### Product Not Showing
- Check if product status is "Active"
- Verify product has all required fields
- Check category and filters
- Refresh page

### Image Won't Upload
- Check file size (max 100MB)
- Verify file format (JPEG, PNG, WebP, GIF)
- Try different image
- Check browser console for errors

### Order Status Won't Update
- Verify you're logged in as admin
- Check internet connection
- Try refreshing page
- Check API endpoints in browser console

### Settings Not Saving
- Click "Save Settings" button
- Check for validation errors
- Verify all required fields are filled
- Look for error message

---

## 📈 Best Practices

### Product Management
- ✅ Use clear, descriptive product names
- ✅ Add high-quality images (min 800x600)
- ✅ Keep descriptions accurate
- ✅ Set correct pricing and discounts
- ✅ Update stock status regularly
- ✅ Review ingredient lists for accuracy

### Order Management
- ✅ Update order status promptly
- ✅ Communicate with customers
- ✅ Process refunds within 7 days
- ✅ Keep order notes for reference

### Customer Relations
- ✅ Review customer contact info
- ✅ Note high-value customers
- ✅ Follow up on abandoned carts
- ✅ Reach out for repeat business

### General Admin
- ✅ Regular backup of settings
- ✅ Monitor inventory levels
- ✅ Review analytics regularly
- ✅ Keep admin passwords secure

---

## 🎯 Common Tasks

### Add Product to Homepage
1. Edit product
2. Scroll to "Display Options"
3. Check "Show on Homepage"
4. Click "Update Product"

### Mark Product as Featured
1. Edit product
2. Scroll to "Display Options"
3. Check "Featured Product"
4. Click "Update Product"

### Mark Product Out of Stock
1. Go to product list
2. Click "Edit"
3. Change "Stock Status" to "Out of Stock"
4. Click "Update Product"

### Deactivate Product Temporarily
1. Go to product list
2. Click "Deactivate" button
3. Product hidden from customers
4. Click "Activate" to restore

### Find Customer by Email
1. Go to Customers page
2. Type email in search box
3. Customer list filters automatically

### Update Multiple Order Statuses
1. View each order separately
2. Click on order
3. Change status
4. Status saves immediately
5. Repeat for other orders

---

## 📞 Support

For technical issues or questions:
1. Check error messages in browser
2. Review browser console (F12)
3. Check API responses in Network tab
4. Contact development team with error details

---

**Version:** 1.0  
**Last Updated:** January 2026  
**Status:** Production Ready
