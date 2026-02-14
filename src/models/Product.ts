import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
  productId: string;
  name: string;
  category: string;
  subCategory: string;
  price: number;
  discount: number;
  stockStatus: 'In Stock' | 'Out of Stock' | 'Limited Stock';
  minOrderQty: number;
  shortDescription: string;
  fullDescription: string;
  ingredients: string[];
  tasteType: 'Sweet' | 'Mild' | 'Strong' | 'Spicy';
  mainImage: string;
  galleryImages: string[];
  video?: string;
  customOptions: {
    name: string;
    price: number;
    available: boolean;
  }[];
  packagingType: string;
  deliveryAvailable: boolean;
  preparationTime: string;
  seoTitle: string;
  seoDescription: string;
  slug: string;
  showOnHomepage: boolean;
  featured: boolean;
  status: 'Active' | 'Inactive';
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>({
  productId: {
    type: String,
    unique: true,
    default: () => `PROD_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`
  },
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [100, 'Product name cannot exceed 100 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'Meetha Paan',
      'Sada Paan', 
      'Flavour Paan',
      'Chocolate Paan',
      'Special Paan',
      'Gulkand',
      'Supari',
      'Mouth Freshener'
    ]
  },
  subCategory: {
    type: String,
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  discount: {
    type: Number,
    default: 0,
    min: [0, 'Discount cannot be negative'],
    max: [100, 'Discount cannot exceed 100%']
  },
  stockStatus: {
    type: String,
    enum: ['In Stock', 'Out of Stock', 'Limited Stock'],
    default: 'In Stock'
  },
  minOrderQty: {
    type: Number,
    default: 1,
    min: [1, 'Minimum order quantity must be at least 1']
  },
  shortDescription: {
    type: String,
    required: [true, 'Short description is required'],
    maxlength: [200, 'Short description cannot exceed 200 characters']
  },
  fullDescription: {
    type: String,
    required: [true, 'Full description is required']
  },
  ingredients: [{
    type: String,
    trim: true
  }],
  tasteType: {
    type: String,
    enum: ['Sweet', 'Mild', 'Strong', 'Spicy'],
    required: [true, 'Taste type is required']
  },
  mainImage: {
    type: String,
    required: [true, 'Main image is required']
  },
  galleryImages: [{
    type: String
  }],
  video: {
    type: String
  },
  customOptions: [{
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    available: {
      type: Boolean,
      default: true
    }
  }],
  packagingType: {
    type: String,
    default: 'Standard Box'
  },
  deliveryAvailable: {
    type: Boolean,
    default: true
  },
  preparationTime: {
    type: String,
    default: '5-10 minutes'
  },
  seoTitle: {
    type: String,
    maxlength: [60, 'SEO title cannot exceed 60 characters']
  },
  seoDescription: {
    type: String,
    maxlength: [160, 'SEO description cannot exceed 160 characters']
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
    trim: true
  },
  showOnHomepage: {
    type: Boolean,
    default: false
  },
  featured: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active'
  }
}, {
  timestamps: true
});

// Create slug from name before saving
ProductSchema.pre('save', function(next) {
  if (this.isModified('name') || this.isNew) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    
    // Ensure slug is not empty
    if (!this.slug) {
      this.slug = this.productId.toLowerCase();
    }
  }
  
  if (!this.seoTitle) {
    this.seoTitle = this.name;
  }
  
  if (!this.seoDescription) {
    this.seoDescription = this.shortDescription;
  }
  
  next();
});

// Indexes for better performance
ProductSchema.index({ category: 1, status: 1 });
ProductSchema.index({ featured: 1, status: 1 });
ProductSchema.index({ showOnHomepage: 1, status: 1 });

export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);