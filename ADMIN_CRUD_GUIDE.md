# Admin Panel CRUD Operations Guide

## Overview
The Manak Paan Palace admin panel provides complete CRUD (Create, Read, Update, Delete) operations for managing:
- **Products** - Add, edit, delete, and manage your product catalog
- **Orders** - View, update status, and manage customer orders
- **Customers** - View customer information and purchase history
- **Settings** - Configure store settings, delivery, and business info

## Features Implemented

### ✅ Products Management (Complete CRUD)
**Location:** `/admin/products`

#### Create (C)
- **Button:** "Add New Product" on products page
- **Route:** `/admin/products/new`
- **Component:** `ProductForm.tsx`
- **Features:**
  - Product name, category, subcategory
  - Price and discount configuration
  - Stock status management
  - Rich description editor
  - Main image upload (drag & drop)
  - Gallery images (multiple)
  - Video upload
  - Ingredient list
  - SEO settings (title, description)
  - Homepage feature toggle
  - Active/Inactive status

#### Read (R)
- **List View:** `/admin/products`
  - Table with pagination (10 items per page)
  - Search by name or description
  - Filter by category
  - Display stock status, featured badge, homepage badge
  - Shows product image thumbnail
  
- **Single Product:**
  - Direct API call: `GET /api/admin/products/:id`
  - Fetches full product details for editing

#### Update (U)
- **Edit Button:** Click "Edit" on any product in the list
- **Route:** `/admin/products/[id]/edit`
- **Features:**
  - All product fields editable
  - Status toggle (Active/Inactive button on list)
  - Image replacement
  - Discount updates
  - API: `PUT /api/products/[id]` or `PUT /api/admin/products`

#### Delete (D)
- **Delete Button:** Red "Delete" button on product list
- **Confirmation:** Browser confirm dialog
- **API:** `DELETE /api/products/[id]`
- **Result:** Product removed from catalog

---

### ✅ Orders Management (CRUD)
**Location:** `/admin/orders`

#### Create (C)
- Manual order creation via admin (Future enhancement)
- Currently: Orders created by customers through checkout

#### Read (R)
- **List View:** `/admin/orders`
  - Display all customer orders
  - Shows order ID, customer name, status, total amount
  - Filter by order status (Placed, Confirmed, Preparing, Ready, Delivered, Cancelled)
  - Search by order ID or customer name
  - Shows order items list

#### Update (U)
- **Status Update:** Click order to view details
- **Available Statuses:**
  - Placed → Confirmed
  - Confirmed → Preparing
  - Preparing → Ready
  - Ready → Delivered
  - Any → Cancelled (for refunds)
- **API:** `PUT /api/orders/[id]`

#### Delete (D)
- Delete cancelled/completed orders
- Soft delete recommended (mark as deleted, keep records)

---

### ✅ Customers Management (Read)
**Location:** `/admin/customers`

#### Read (R)
- **List View:**
  - Display all registered customers
  - Shows name, email, phone, address
  - Total orders count
  - Total amount spent
  - Last order date
  - Account creation date
  - Active/inactive status
  
- **Features:**
  - Sort by: Name, Total Orders, Total Spent, Registration Date
  - Search by email or name
  - See customer lifetime value
  - View purchase history

#### Update (U) - Limited
- Mark customer as active/inactive
- Update contact information (Future)

#### Delete (D)
- Archive old customer accounts
- Keep order history intact

---

### ✅ Settings Management
**Location:** `/admin/settings`

#### Create (C)
- Not applicable - settings are pre-defined

#### Read (R)
- Load current store settings on page load

#### Update (U)
- **Store Information:**
  - Store name, email, phone
  - Operating hours
  - Description
  
- **Address:**
  - Street, city, state, pincode
  - Delivery zones
  
- **Delivery Settings:**
  - Minimum order value
  - Delivery charges
  - Free delivery threshold
  - Delivery time slots
  
- **Regional Settings:**
  - Currency (INR)
  - Timezone (IST)

- **Save Button:** Updates all settings via API

#### Delete (D)
- Reset to defaults (optional feature)

---

## API Endpoints Reference

### Products API

**Admin Endpoints (Require authentication + admin role):**
```
GET    /api/admin/products              # List all products with filters
GET    /api/admin/products/:id          # Get single product
POST   /api/admin/products              # Create new product
PUT    /api/admin/products/:id          # Update product
DELETE /api/admin/products/:id          # Delete product
```

**Public Endpoints:**
```
GET    /api/products                    # Get products (public listing)
GET    /api/products/:id                # Get single product (public)
```

### Orders API

**Admin Endpoints:**
```
GET    /api/admin/orders                # List all orders
GET    /api/admin/orders/:id            # Get order details
PUT    /api/admin/orders/:id            # Update order status
DELETE /api/admin/orders/:id            # Delete order (soft delete)
```

**Customer Endpoints:**
```
GET    /api/orders                      # Get user's orders
POST   /api/orders                      # Create order
```

### Customers API

**Admin Endpoints:**
```
GET    /api/admin/customers             # List all customers
GET    /api/admin/customers/:id         # Get customer details
PUT    /api/admin/customers/:id         # Update customer
DELETE /api/admin/customers/:id         # Delete/archive customer
```

### Upload API

**File Upload:**
```
POST   /api/upload                      # Upload image/video
```

**Supported Types:**
- Images: JPEG, PNG, WebP, GIF
- Videos: MP4, WebM, MOV
- Max Size: 100MB

---

## Authentication & Authorization

### Token Storage
- JWT token stored in `localStorage` with key: `auth-token`

### Admin Verification
- All admin routes check user role === 'admin'
- Endpoints use `requireAdmin()` middleware
- Unauthorized: Returns 401/403 status

### Token Verification
```typescript
// Helper function
const token = localStorage.getItem('auth-token');
const response = await fetch('/api/endpoint', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

---

## Component Structure

### AdminMenu.tsx
- Sidebar navigation with all admin sections
- Active route highlighting
- Logout functionality

### CRUDOverview.tsx
- Dashboard showing all CRUD modules
- Quick action buttons
- Statistics cards
- Feature documentation

### ProductForm.tsx
- Reusable form for create/edit products
- File upload handlers
- Form validation
- Image preview

### AdminProductsPage.tsx
- Products list with table
- Pagination
- Search and filter
- Edit/Delete buttons
- Status toggle

### AdminOrdersPage.tsx
- Orders management
- Status update dropdown
- Order details modal
- Filter by status

### AdminCustomersPage.tsx
- Customer list with sorting
- Search functionality
- Purchase history
- Contact information

### AdminSettingsPage.tsx
- Store configuration
- Address management
- Delivery settings
- Regional settings

---

## Database Models

### Product Schema
```javascript
{
  _id: ObjectId,
  productId: String,
  name: String,
  category: String,
  subCategory: String,
  price: Number,
  discount: Number,
  stockStatus: String,
  mainImage: String,
  galleryImages: [String],
  video: String,
  shortDescription: String,
  fullDescription: String,
  ingredients: [String],
  tasteType: String,
  customOptions: [{name, price, available}],
  packagingType: String,
  featured: Boolean,
  showOnHomepage: Boolean,
  status: 'Active' | 'Inactive',
  createdAt: Date,
  updatedAt: Date
}
```

### Order Schema
```javascript
{
  _id: ObjectId,
  orderId: String,
  userId: ObjectId,
  items: [{productId, quantity, price}],
  customerInfo: {name, email, phone, address},
  orderSummary: {subtotal, deliveryCharges, tax, total},
  paymentMethod: String,
  paymentStatus: String,
  orderStatus: 'Placed' | 'Confirmed' | 'Preparing' | 'Ready' | 'Delivered' | 'Cancelled',
  deliveryAddress: String,
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### User Schema
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  password: String (hashed),
  role: 'customer' | 'admin',
  address: String,
  avatar: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

---

## Workflows

### Creating a Product
1. Click "Add New Product" button on `/admin/products`
2. Fill in product details in form
3. Upload main image (drag or click)
4. Add gallery images (multiple)
5. Upload video (optional)
6. Set pricing, discount, stock status
7. Add ingredients and description
8. Configure SEO
9. Toggle featured/homepage
10. Click "Create Product"
11. Redirected to product list on success

### Editing a Product
1. Go to `/admin/products`
2. Click "Edit" button on product
3. Modify fields
4. Upload new images if needed
5. Click "Update Product"
6. Returns to list with updated data

### Deleting a Product
1. Go to `/admin/products`
2. Click "Delete" button
3. Confirm deletion
4. Product removed from database

### Managing Order Status
1. Go to `/admin/orders`
2. Click on order to view details
3. Select new status from dropdown
4. Status updates in real-time
5. Customer may receive notification

---

## Features Checklist

### ✅ Implemented
- [x] Product list with pagination
- [x] Create product with file upload
- [x] Edit product details
- [x] Delete product
- [x] Search products by name/description
- [x] Filter by category
- [x] Status toggle (Active/Inactive)
- [x] Featured product toggle
- [x] Homepage display toggle
- [x] Order list with status
- [x] Update order status
- [x] Customer list with sorting
- [x] Search customers
- [x] Settings management
- [x] File upload (images/videos)
- [x] Admin authentication
- [x] Role-based access control

### 🔜 Future Enhancements
- [ ] Bulk operations (delete multiple products)
- [ ] Export to CSV/Excel
- [ ] Advanced analytics
- [ ] Inventory management
- [ ] Stock alerts
- [ ] Customer email campaigns
- [ ] Order invoice generation
- [ ] Barcode generation
- [ ] Cloud storage integration (S3)
- [ ] Image optimization

---

## Testing CRUD Operations

### Via Admin Panel
1. Navigate to http://localhost:3002/admin
2. Login with admin credentials
3. Click each module and test:
   - Create: Add new item
   - Read: View list and details
   - Update: Edit existing item
   - Delete: Remove item

### Via API (curl/Postman)
```bash
# Get token
curl -X POST http://localhost:3002/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password"}'

# Create product
curl -X POST http://localhost:3002/api/admin/products \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Product","price":100,...}'

# Read products
curl http://localhost:3002/api/admin/products \
  -H "Authorization: Bearer {token}"

# Update product
curl -X PUT http://localhost:3002/api/admin/products/{id} \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"price":150}'

# Delete product
curl -X DELETE http://localhost:3002/api/admin/products/{id} \
  -H "Authorization: Bearer {token}"
```

---

## Support & Documentation
- Admin Panel: `/admin`
- API Docs: See API endpoints section above
- Database: MongoDB with Mongoose models
- Authentication: JWT tokens
- File Storage: Base64 (development), ready for S3 migration
