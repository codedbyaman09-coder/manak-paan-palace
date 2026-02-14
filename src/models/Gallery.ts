import mongoose, { Schema, Document } from 'mongoose';

export interface IGallery extends Document {
  title: string;
  description: string;
  imageUrl: string;
  category: 'paan' | 'ingredients' | 'process' | 'store' | 'varieties';
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GallerySchema = new Schema<IGallery>(
  {
    title: {
      type: String,
      required: [true, 'Gallery item title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters long']
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters long']
    },
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required']
    },
    category: {
      type: String,
      enum: ['paan', 'ingredients', 'process', 'store', 'varieties'],
      default: 'paan',
      required: [true, 'Category is required']
    },
    order: {
      type: Number,
      default: 0,
      min: 0
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Index for faster queries
GallerySchema.index({ category: 1, isActive: 1, order: 1 });
GallerySchema.index({ createdAt: -1 });

export default mongoose.models.Gallery || mongoose.model<IGallery>('Gallery', GallerySchema);
