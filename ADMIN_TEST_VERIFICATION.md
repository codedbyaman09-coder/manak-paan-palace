# Admin CRUD Operations - Test Verification Guide

## Testing Checklist

### ✅ PRODUCTS - CRUD Operations

#### CREATE (Add New Product)
- [ ] **Path:** Navigate to `/admin/products` → Click "Add New Product"
- [ ] **Form Fields:**
  - [ ] Product name input (required)
  - [ ] Category dropdown (required)
  - [ ] Sub-category field
  - [ ] Price input (required, positive number)
  - [ ] Discount percentage field
  - [ ] Stock status dropdown
  - [ ] Short description textarea
  - [ ] Full description editor
  - [ ] Ingredients array
  - [ ] Taste type field
  - [ ] Main image upload button
  - [ ] Gallery images upload button
  - [ ] Video upload button
  - [ ] Featured checkbox
  - [ ] Homepage checkbox
  - [ ] Status toggle (Active/Inactive)
  - [ ] Create button
  
- [ ] **File Upload:**
  - [ ] Click "Choose Main Image"
  - [ ] Select image file (PNG, JPG, WebP, GIF)
  - [ ] Image previews after selection
  - [ ] Shows "Uploading..." during upload
  - [ ] Returns image URL
  - [ ] Drag and drop works
  
- [ ] **Form Submission:**
  - [ ] Fill all required fields
  - [ ] Click "Create Product"
  - [ ] Show success message
  - [ ] Redirect to products list
  - [ ] New product appears in list
  
- [ ] **Validation:**
  - [ ] Submit with missing required field → shows error
  - [ ] Enter negative price → shows error
  - [ ] Submit with invalid image → shows error

#### READ (View Products)
- [ ] **Products List Page:**
  - [ ] Navigate to `/admin/products`
  - [ ] Table displays all products
  - [ ] Shows product name, category, price, stock, status
  - [ ] Product images display correctly
  - [ ] Pagination works (10 items per page)
  - [ ] Page numbers visible and clickable
  
- [ ] **Search Functionality:**
  - [ ] Type in search box
  - [ ] List filters by product name/description
  - [ ] Search across all pages
  - [ ] "Clear Filters" button works
  
- [ ] **Category Filter:**
  - [ ] Select category from dropdown
  - [ ] Shows only selected category products
  - [ ] "All Categories" option works
  - [ ] Filter combined with search works
  
- [ ] **Pagination:**
  - [ ] Click "Next" button → loads next page
  - [ ] Click "Previous" button → loads prev page
  - [ ] "Previous" disabled on first page
  - [ ] "Next" disabled on last page
  - [ ] Page counter shows correct page number
  
- [ ] **Product Details Modal/Page:**
  - [ ] Click product to view full details
  - [ ] Shows all product information
  - [ ] Images display correctly
  - [ ] Description shows correctly

#### UPDATE (Edit Product)
- [ ] **Edit Button:**
  - [ ] Find product in list
  - [ ] Click "Edit" button
  - [ ] Redirects to `/admin/products/[id]/edit`
  - [ ] Form pre-populated with product data
  
- [ ] **Edit Fields:**
  - [ ] Modify product name
  - [ ] Change price/discount
  - [ ] Update description
  - [ ] Change category
  - [ ] Update images
  - [ ] Toggle featured/homepage
  - [ ] Update stock status
  
- [ ] **Status Toggle:**
  - [ ] Find Active product
  - [ ] Click "Deactivate" button
  - [ ] Status changes to Inactive
  - [ ] Click "Activate" button
  - [ ] Status changes to Active
  - [ ] No page reload required
  
- [ ] **Save Changes:**
  - [ ] Click "Update Product"
  - [ ] Show success message
  - [ ] Redirect to products list
  - [ ] Changes reflected in list
  - [ ] All fields updated correctly

#### DELETE (Remove Product)
- [ ] **Delete Button:**
  - [ ] Find product in list
  - [ ] Click "Delete" button
  - [ ] Confirmation dialog appears
  - [ ] Click "OK" to confirm
  - [ ] Show success message
  - [ ] Product removed from list
  - [ ] Product no longer searchable
  
- [ ] **Delete Confirmation:**
  - [ ] Click "Cancel" on confirmation → product remains
  - [ ] Click "OK" on confirmation → product deleted

---

### ✅ ORDERS - CRUD Operations

#### READ (View Orders)
- [ ] **Orders List Page:**
  - [ ] Navigate to `/admin/orders`
  - [ ] Table displays all orders
  - [ ] Shows order ID, customer name, date, status, total
  - [ ] Order items visible in expandable section
  
- [ ] **Filter by Status:**
  - [ ] Select "Placed" → shows only Placed orders
  - [ ] Select "Confirmed" → shows Confirmed orders
  - [ ] Select "Preparing" → shows Preparing orders
  - [ ] Select "Ready" → shows Ready orders
  - [ ] Select "Delivered" → shows Delivered orders
  - [ ] Select "Cancelled" → shows Cancelled orders
  - [ ] Select "All" → shows all orders
  
- [ ] **Search Orders:**
  - [ ] Search by order ID
  - [ ] Search by customer name
  - [ ] Search by phone number
  - [ ] Results filter in real-time

#### UPDATE (Change Order Status)
- [ ] **Status Update Dropdown:**
  - [ ] Click on order to view details
  - [ ] Status dropdown visible
  - [ ] Select new status from dropdown
  - [ ] Status updates immediately
  - [ ] Order list reflects change
  - [ ] No page reload required
  
- [ ] **Status Workflow:**
  - [ ] Can change Placed → Confirmed
  - [ ] Can change Confirmed → Preparing
  - [ ] Can change Preparing → Ready
  - [ ] Can change Ready → Delivered
  - [ ] Can change any status → Cancelled
  
- [ ] **Order Details:**
  - [ ] Show all order items
  - [ ] Display customer information
  - [ ] Show delivery address
  - [ ] Show payment information
  - [ ] Show order totals

#### CREATE (Manual Order) - Future Feature
- [ ] Not yet implemented
- [ ] Orders currently created by customers through checkout

---

### ✅ CUSTOMERS - READ Operations

#### READ (View Customers)
- [ ] **Customers List:**
  - [ ] Navigate to `/admin/customers`
  - [ ] Table displays all customers
  - [ ] Shows name, email, phone, address
  - [ ] Shows total orders, total spent, last order date
  - [ ] Shows account creation date
  - [ ] Shows active/inactive status
  
- [ ] **Search Customers:**
  - [ ] Search by customer name
  - [ ] Search by email address
  - [ ] Results filter in real-time
  
- [ ] **Sort Customers:**
  - [ ] Sort by name (A-Z)
  - [ ] Sort by total orders (high to low)
  - [ ] Sort by amount spent (high to low)
  - [ ] Sort by join date (newest first)
  - [ ] Click again to reverse sort order
  
- [ ] **Customer Information:**
  - [ ] View customer name and email
  - [ ] View customer phone number
  - [ ] View customer address
  - [ ] See purchase history count
  - [ ] See customer lifetime value
  - [ ] See last purchase date

#### UPDATE (Customer Info) - Limited
- [ ] Customer status toggle (active/inactive)
- [ ] Update contact information (future enhancement)

---

### ✅ SETTINGS - CRUD Operations

#### READ (View Settings)
- [ ] **Settings Page:**
  - [ ] Navigate to `/admin/settings`
  - [ ] Load current store settings
  - [ ] All fields pre-populated with values
  
#### UPDATE (Configure Settings)
- [ ] **Store Information:**
  - [ ] Edit store name
  - [ ] Edit store email
  - [ ] Edit store phone
  - [ ] Edit operating hours
  - [ ] Edit store description
  
- [ ] **Address Settings:**
  - [ ] Edit street address
  - [ ] Edit city
  - [ ] Edit state
  - [ ] Edit pincode
  - [ ] Edit delivery zones
  
- [ ] **Delivery Settings:**
  - [ ] Set minimum order value
  - [ ] Set delivery charges
  - [ ] Set free delivery threshold
  - [ ] Configure delivery zones
  
- [ ] **Regional Settings:**
  - [ ] View currency (INR)
  - [ ] View timezone (IST)
  
- [ ] **Save Settings:**
  - [ ] Click "Save Settings" button
  - [ ] Show success message
  - [ ] Settings persist on refresh

---

### ✅ FILE UPLOAD - Operations

#### Image Upload
- [ ] **Click Upload Button:**
  - [ ] Button opens file dialog
  - [ ] Can select image file
  - [ ] Shows file type validation
  - [ ] Only image formats accepted
  
- [ ] **File Upload Process:**
  - [ ] Shows "Uploading..." message
  - [ ] Progress indicator during upload
  - [ ] Upload completes successfully
  - [ ] Returns image URL
  
- [ ] **Image Preview:**
  - [ ] Uploaded image displays as thumbnail
  - [ ] Can remove and re-upload
  - [ ] Image appears in form
  - [ ] Multiple images can be uploaded (gallery)
  
- [ ] **Supported Formats:**
  - [ ] JPEG/JPG accepted
  - [ ] PNG accepted
  - [ ] WebP accepted
  - [ ] GIF accepted
  - [ ] Other formats rejected
  
- [ ] **File Size Limits:**
  - [ ] Files under 100MB accepted
  - [ ] Files over 100MB rejected
  - [ ] Shows error for large files

#### Video Upload
- [ ] **Click Upload Video Button:**
  - [ ] Opens file dialog
  - [ ] Only video formats accepted
  
- [ ] **Supported Formats:**
  - [ ] MP4 accepted
  - [ ] WebM accepted
  - [ ] MOV accepted
  - [ ] Other formats rejected

---

### ✅ AUTHENTICATION & AUTHORIZATION

#### Admin Login
- [ ] **Login Flow:**
  - [ ] Navigate to `/auth/login`
  - [ ] Enter admin email
  - [ ] Enter admin password
  - [ ] Click "Login"
  - [ ] Redirected to `/admin`
  - [ ] Token stored in localStorage
  
#### Admin Verification
- [ ] **Protected Routes:**
  - [ ] Try accessing `/admin` without login → redirects to login
  - [ ] Try accessing `/admin/products` without login → redirects to login
  - [ ] Login and verify access granted
  
- [ ] **Non-Admin Users:**
  - [ ] Login as regular customer
  - [ ] Try accessing `/admin` → denied or redirected
  
#### Token Verification
- [ ] **API Requests:**
  - [ ] All admin API calls include Authorization header
  - [ ] Token format: `Bearer {token}`
  - [ ] Expired token returns 401 error
  - [ ] Invalid token returns 403 error

---

### ✅ NAVIGATION & UI

#### Admin Menu/Sidebar
- [ ] **Menu Items:**
  - [ ] Dashboard link works
  - [ ] Products link works
  - [ ] Orders link works
  - [ ] Customers link works
  - [ ] Settings link works
  - [ ] Profile link works
  - [ ] Analytics link works (if available)
  
- [ ] **Active Indicator:**
  - [ ] Current page highlighted in menu
  - [ ] Highlight updates when navigating
  - [ ] Highlight shows correct parent menu
  
- [ ] **Logout:**
  - [ ] Click logout button
  - [ ] Redirects to login page
  - [ ] Session cleared
  - [ ] Cannot access admin pages without relogin

#### Dashboard
- [ ] **CRUDOverview Component:**
  - [ ] Shows all CRUD modules
  - [ ] Statistics cards display
  - [ ] Quick action buttons visible
  - [ ] Feature list displays
  - [ ] Feature documentation shows
  
- [ ] **Quick Actions:**
  - [ ] "Add Product" button works
  - [ ] "View Products" button works
  - [ ] "View Orders" button works
  - [ ] "View Customers" button works

---

### ✅ API ENDPOINTS - All Methods

#### Products API
```
✅ GET    /api/admin/products           - Fetch all products (admin)
✅ GET    /api/products/:id             - Fetch single product (public)
✅ POST   /api/admin/products           - Create product (admin)
✅ PUT    /api/products/:id             - Update product (admin)
✅ DELETE /api/products/:id             - Delete product (admin)
✅ GET    /api/products                 - List products (public)
```

#### Orders API
```
✅ GET    /api/admin/orders             - Fetch all orders (admin)
✅ GET    /api/orders                   - Fetch user orders (user)
✅ POST   /api/orders                   - Create order (user)
✅ PUT    /api/orders/:id               - Update order status (admin)
✅ GET    /api/orders/:id               - Fetch order details (user/admin)
```

#### Customers API
```
✅ GET    /api/admin/customers          - Fetch all customers (admin)
✅ GET    /api/admin/customers/:id      - Fetch customer details (admin)
✅ PUT    /api/admin/customers/:id      - Update customer (admin)
```

#### Upload API
```
✅ POST   /api/upload                   - Upload file (authenticated)
✅ POST   /api/upload/image             - Upload image variant
```

#### Settings API
```
✅ GET    /api/admin/settings           - Fetch settings (admin)
✅ PUT    /api/admin/settings           - Update settings (admin)
✅ POST   /api/admin/change-password    - Change password (admin)
```

---

## Test Execution Plan

### Step 1: Setup
- [ ] Start development server: `npm run dev`
- [ ] Open browser: `http://localhost:3002`
- [ ] Clear browser cache and localStorage

### Step 2: Authentication
- [ ] Test admin login at `/auth/login`
- [ ] Verify token in localStorage
- [ ] Test accessing protected routes

### Step 3: Products CRUD
- [ ] Test creating product with images
- [ ] Test reading/listing products
- [ ] Test editing product details
- [ ] Test toggling product status
- [ ] Test deleting product
- [ ] Test search and filter

### Step 4: Orders CRUD
- [ ] Test viewing orders list
- [ ] Test filtering by status
- [ ] Test searching orders
- [ ] Test updating order status

### Step 5: Customers CRUD
- [ ] Test viewing customers list
- [ ] Test searching customers
- [ ] Test sorting customers

### Step 6: Settings
- [ ] Test loading settings
- [ ] Test updating settings
- [ ] Test saving changes

### Step 7: File Upload
- [ ] Test uploading product images
- [ ] Test uploading gallery images
- [ ] Test uploading video
- [ ] Test file validation

### Step 8: Navigation
- [ ] Test all menu items
- [ ] Test pagination
- [ ] Test filters and search
- [ ] Test logout

---

## Performance Testing

### Load Times
- [ ] Products list loads in < 2 seconds
- [ ] Search results update within 1 second
- [ ] Image upload completes in < 5 seconds
- [ ] Status updates reflect immediately
- [ ] Page navigation is smooth

### Error Handling
- [ ] Network errors show user-friendly messages
- [ ] Validation errors display clearly
- [ ] Upload failures show error reason
- [ ] 401/403 errors redirect to login

---

## Browser Compatibility
- [ ] Chrome/Chromium ✅
- [ ] Firefox ✅
- [ ] Safari ✅
- [ ] Edge ✅
- [ ] Mobile browsers (iOS/Android) ✅

---

## Sign-off

- **Tested by:** _________________
- **Date:** _________________
- **All tests passed:** Yes / No
- **Issues found:** _________________

---

**Test Document Version:** 1.0  
**Last Updated:** January 2026  
**Status:** Active
