# Gallery Management - Admin CRUD Operations

## Overview

The Gallery Management module provides complete CRUD (Create, Read, Update, Delete) operations for managing gallery items in the Manak Paan Palace admin panel. This allows admins to upload, organize, and manage showcase images with descriptions and categories.

---

## 📊 Features

### ✅ **Create Gallery Items**
- Add new gallery images with title, description, and category
- Automatic image validation
- Set display order for gallery items
- Organize by category: Paan, Ingredients, Process, Store, Varieties

### ✅ **Read Gallery Items**
- View all gallery items in paginated table format
- Search by title or description
- Filter by category
- View item metadata (order, status, creation date)

### ✅ **Update Gallery Items**
- Edit existing gallery items
- Update image URL, title, description, category, and order
- Change active/inactive status
- Real-time updates without page refresh

### ✅ **Delete Gallery Items**
- Remove gallery items with confirmation
- Permanent deletion from database
- Immediate list refresh after deletion

---

## 🛠️ Technical Architecture

### Database Model (Gallery.ts)

```typescript
interface IGallery extends Document {
  title: string;                          // Gallery item title
  description: string;                    // Detailed description
  imageUrl: string;                       // Image URL/path
  category: 'paan' | 'ingredients' | 'process' | 'store' | 'varieties';
  order: number;                          // Display order (0-indexed)
  isActive: boolean;                      // Active/Inactive toggle
  createdAt: Date;                        // Auto-created timestamp
  updatedAt: Date;                        // Auto-updated timestamp
}
```

**Validation Rules:**
- Title: Required, minimum 3 characters
- Description: Required, minimum 10 characters
- Image URL: Required, must be valid URL
- Category: Required, must be one of predefined values
- Order: Optional, defaults to 0

**Indexes:**
- `{ category: 1, isActive: 1, order: 1 }` - For fast category/status filtering
- `{ createdAt: -1 }` - For sorting by creation date

---

## 🔌 API Endpoints

### Base URL
```
/api/admin/gallery
```

### 1. GET - Fetch Gallery Items

**Endpoint:** `GET /api/admin/gallery`

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number for pagination |
| limit | number | 10 | Items per page |
| category | string | - | Filter by category |
| search | string | - | Search in title/description |

**Example Request:**
```bash
GET /api/admin/gallery?page=1&limit=10&category=paan&search=banarasi
```

**Response (200 OK):**
```json
{
  "items": [
    {
      "_id": "67a1b2c3d4e5f6g7h8i9j0k1",
      "title": "Banarasi Meetha Paan",
      "description": "Traditional sweet paan with premium ingredients",
      "imageUrl": "/uploads/gallery/banarasi-paan.jpg",
      "category": "paan",
      "order": 1,
      "isActive": true,
      "createdAt": "2024-01-20T10:30:00Z",
      "updatedAt": "2024-01-20T10:30:00Z"
    }
  ],
  "total": 15,
  "pages": 2,
  "currentPage": 1
}
```

---

### 2. POST - Create Gallery Item

**Endpoint:** `POST /api/admin/gallery`

**Headers:**
```
Authorization: Bearer {JWT_TOKEN}
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Chocolate Paan",
  "description": "Rich chocolate flavored paan for chocolate lovers",
  "imageUrl": "/uploads/gallery/chocolate-paan.jpg",
  "category": "paan",
  "order": 2
}
```

**Response (201 Created):**
```json
{
  "_id": "67a1b2c3d4e5f6g7h8i9j0k2",
  "title": "Chocolate Paan",
  "description": "Rich chocolate flavored paan for chocolate lovers",
  "imageUrl": "/uploads/gallery/chocolate-paan.jpg",
  "category": "paan",
  "order": 2,
  "isActive": true,
  "createdAt": "2024-01-20T11:45:00Z",
  "updatedAt": "2024-01-20T11:45:00Z"
}
```

**Error Response (400 Bad Request):**
```json
{
  "error": "Title is required"
}
```

---

### 3. PUT - Update Gallery Item

**Endpoint:** `PUT /api/admin/gallery`

**Headers:**
```
Authorization: Bearer {JWT_TOKEN}
Content-Type: application/json
```

**Request Body:**
```json
{
  "id": "67a1b2c3d4e5f6g7h8i9j0k1",
  "title": "Banarasi Meetha Paan - Updated",
  "description": "Updated description",
  "imageUrl": "/uploads/gallery/banarasi-paan-updated.jpg",
  "category": "paan",
  "order": 1,
  "isActive": true
}
```

**Response (200 OK):**
```json
{
  "_id": "67a1b2c3d4e5f6g7h8i9j0k1",
  "title": "Banarasi Meetha Paan - Updated",
  "description": "Updated description",
  "imageUrl": "/uploads/gallery/banarasi-paan-updated.jpg",
  "category": "paan",
  "order": 1,
  "isActive": true,
  "createdAt": "2024-01-20T10:30:00Z",
  "updatedAt": "2024-01-20T12:00:00Z"
}
```

**Error Response (404 Not Found):**
```json
{
  "error": "Gallery item not found"
}
```

---

### 4. DELETE - Remove Gallery Item

**Endpoint:** `DELETE /api/admin/gallery?id={itemId}`

**Headers:**
```
Authorization: Bearer {JWT_TOKEN}
```

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | string | Yes | MongoDB ObjectId of item |

**Example Request:**
```bash
DELETE /api/admin/gallery?id=67a1b2c3d4e5f6g7h8i9j0k1
```

**Response (200 OK):**
```json
{
  "message": "Gallery item deleted successfully"
}
```

**Error Response (404 Not Found):**
```json
{
  "error": "Gallery item not found"
}
```

---

## 📱 Admin UI - Gallery Management Page

### Location
```
/admin/gallery
```

### Page Features

#### 1. **Search & Filter Bar**
- Search by title or description
- Filter by category (Paan, Ingredients, Process, Store, Varieties)
- Add new item button

#### 2. **Gallery Items Table**
Columns:
- **Title** - Item title (searchable)
- **Category** - Category badge with color coding
- **Order** - Display sequence number
- **Status** - Active/Inactive toggle
- **Actions** - Edit and Delete buttons

#### 3. **Add/Edit Form**
Fields:
- **Title** (required, min 3 chars)
- **Category** (dropdown)
- **Description** (required, min 10 chars, textarea)
- **Image URL** (required)
- **Display Order** (optional, default 0)

Actions:
- Create/Update button
- Cancel button

#### 4. **Pagination**
- Page indicator
- Previous/Next navigation
- Disabled when at first/last page

---

## 🚀 Usage Guide

### Adding a Gallery Item

1. Navigate to **Admin Panel** > **Gallery** (🖼️)
2. Click **➕ Add New Item** button
3. Fill in the form:
   - **Title**: "Fire Paan"
   - **Category**: Select "paan"
   - **Description**: "Spicy and flavorful fire paan experience"
   - **Image URL**: "/uploads/gallery/fire-paan.jpg"
   - **Display Order**: 3
4. Click **Create Item**
5. Success message appears, table refreshes

### Editing a Gallery Item

1. Find the item in the table
2. Click the **✏️** (edit) button
3. Form loads with current data
4. Update desired fields
5. Click **Update Item**
6. Success message appears, table refreshes

### Deleting a Gallery Item

1. Find the item in the table
2. Click the **🗑️** (delete) button
3. Confirm deletion in dialog
4. Item removed from database
5. Success message appears, table refreshes

### Searching Gallery Items

1. Type in the search box at top
2. Results filter in real-time
3. Matches title or description
4. Clear search to show all items

### Filtering by Category

1. Select category from dropdown
2. Table shows only items in that category
3. Select "All Categories" to show all
4. Combine with search for advanced filtering

---

## 🔐 Security Features

### Authentication
- ✅ JWT token verification required
- ✅ Admin role requirement enforced via `requireAdmin()` middleware
- ✅ Unauthorized access returns 401/403

### Validation
- ✅ Input validation on all fields
- ✅ URL format validation for imageUrl
- ✅ String trimming to prevent whitespace issues
- ✅ Required field enforcement

### Data Protection
- ✅ Mongoose schema validation
- ✅ Index constraints for data integrity
- ✅ Timestamp tracking (createdAt/updatedAt)
- ✅ Soft-delete capability via isActive flag

---

## 🔗 Integration with Dashboard

The Gallery Management module is integrated with the admin dashboard:

### CRUDOverview Component Updates
- ✅ Gallery item count displayed in stat card
- ✅ Gallery module added to CRUD modules grid
- ✅ Quick action button for gallery management
- ✅ Feature documentation updated

### Navigation Integration
- ✅ Gallery menu item in admin sidebar (🖼️)
- ✅ Easy access from all admin pages
- ✅ Active page highlighting

---

## 📊 Database Schema

### Collection Name: `galleries`

### Indexes
```javascript
// Composite index for fast filtering
db.galleries.createIndex({ category: 1, isActive: 1, order: 1 });

// Index for sorting by creation date
db.galleries.createIndex({ createdAt: -1 });
```

### Sample Data
```javascript
{
  "_id": ObjectId("67a1b2c3d4e5f6g7h8i9j0k1"),
  "title": "Banarasi Meetha Paan",
  "description": "Traditional sweet paan with premium ingredients",
  "imageUrl": "/uploads/gallery/banarasi-paan.jpg",
  "category": "paan",
  "order": 1,
  "isActive": true,
  "createdAt": ISODate("2024-01-20T10:30:00Z"),
  "updatedAt": ISODate("2024-01-20T10:30:00Z")
}
```

---

## ⚙️ Configuration

### Environment Variables
```env
MONGODB_URI=mongodb://localhost:27017/manak-paan-palace
JWT_SECRET=your-secret-key
```

### API Timeouts
- Default request timeout: 30s
- Upload timeout: 60s

---

## 🧪 Testing Checklist

### Create Operations
- [ ] Add gallery item with all fields
- [ ] Test with missing required fields
- [ ] Verify validation messages
- [ ] Check database entry created

### Read Operations
- [ ] View all gallery items
- [ ] Test pagination (page 1, 2, etc.)
- [ ] Search by title
- [ ] Search by description
- [ ] Filter by category
- [ ] Combine search + filter

### Update Operations
- [ ] Edit item title
- [ ] Edit item description
- [ ] Update image URL
- [ ] Change category
- [ ] Modify display order
- [ ] Toggle active status

### Delete Operations
- [ ] Delete single item
- [ ] Confirm deletion dialog
- [ ] Verify item removed from DB
- [ ] Check deletion permission

### Security
- [ ] Verify admin auth required
- [ ] Test without JWT token
- [ ] Test with invalid token
- [ ] Test with non-admin user

---

## 🐛 Troubleshooting

### Issue: "Gallery item not found" on Edit
**Solution**: Item ID might be invalid. Refresh page and try again.

### Issue: Images not uploading
**Solution**: Ensure image URL is correctly formatted and accessible.

### Issue: Search not working
**Solution**: Clear cache and refresh. Search is case-insensitive.

### Issue: Pagination not showing
**Solution**: Ensure total items exceed page limit (default 10).

### Issue: API returning 401
**Solution**: JWT token may be expired. Login again.

---

## 📋 API Response Codes

| Code | Status | Meaning |
|------|--------|---------|
| 200 | OK | Successful GET/PUT/DELETE |
| 201 | Created | Successful POST |
| 400 | Bad Request | Validation error |
| 401 | Unauthorized | No JWT token |
| 403 | Forbidden | Not admin user |
| 404 | Not Found | Item doesn't exist |
| 500 | Internal Error | Server error |

---

## 🔄 Workflow Examples

### Complete CRUD Flow

```
1. ADMIN LOGIN
   POST /api/auth/login
   ↓ (Receive JWT Token)

2. CREATE GALLERY ITEM
   POST /api/admin/gallery
   { title, description, imageUrl, category, order }
   ↓ (Success: Item created)

3. READ GALLERY ITEMS
   GET /api/admin/gallery?page=1&limit=10
   ↓ (Returns paginated list)

4. UPDATE ITEM
   PUT /api/admin/gallery
   { id, title, description, ... }
   ↓ (Success: Item updated)

5. DELETE ITEM
   DELETE /api/admin/gallery?id={id}
   ↓ (Success: Item deleted)
```

---

## 📚 Related Documentation

- [Admin Panel Overview](./README_ADMIN.md)
- [API Endpoints Guide](./ADMIN_CRUD_GUIDE.md)
- [Database Schema Reference](./DATABASE_SCHEMA.md)
- [Authentication & Authorization](./AUTH_GUIDE.md)

---

## 👤 Support

For issues or questions regarding Gallery Management:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review the [Testing Checklist](#-testing-checklist)
3. Contact admin support with:
   - Error message or screenshot
   - Steps to reproduce
   - Browser/OS information

---

**Last Updated:** January 24, 2026  
**Version:** 1.0.0  
**Status:** ✅ Production Ready
