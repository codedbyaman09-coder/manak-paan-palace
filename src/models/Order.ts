import mongoose, { Document, Schema } from 'mongoose';

export interface IOrderItem {
  productId: string; // Store as string ID, not ObjectId reference
  name: string;
  quantity: number;
  price: number;
  customOptions: {
    name: string;
    price: number;
  }[];
}

export interface IDeliveryAddress {
  street: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  phone: string;
  name: string;
}

export interface IOrder extends Document {
  orderId: string;
  userId: mongoose.Types.ObjectId;
  items: IOrderItem[];
  totalAmount: number;
  deliveryAddress: IDeliveryAddress;
  paymentMethod: 'cod' | 'online' | 'razorpay' | 'stripe' | 'paypal';
  paymentStatus: 'Pending' | 'Paid' | 'Failed' | 'Refunded';
  paymentId?: string;
  status: 'Pending' | 'Confirmed' | 'Preparing' | 'Ready' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  specialInstructions?: string;
  estimatedDeliveryTime: Date;
  actualDeliveryTime?: Date;
  cancelReason?: string;
  refundAmount?: number;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>({
  productId: {
    type: String, // Store as string, not ObjectId reference
    required: true
  },
  name: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  price: {
    type: Number,
    required: true,
    min: 0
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
    }
  }]
});

const DeliveryAddressSchema = new Schema<IDeliveryAddress>({
  name: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  street: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  state: {
    type: String,
    required: true
  },
  pincode: {
    type: String,
    required: true
  },
  landmark: String
});

const OrderSchema = new Schema<IOrder>({
  orderId: {
    type: String,
    unique: true,
    required: true
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: {
    type: [OrderItemSchema],
    required: true,
    validate: {
      validator: function(items: IOrderItem[]) {
        return items.length > 0;
      },
      message: 'Order must have at least one item'
    }
  },
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  deliveryAddress: {
    type: DeliveryAddressSchema,
    required: true
  },
  paymentMethod: {
    type: String,
    enum: ['cod', 'online', 'razorpay', 'stripe', 'paypal'],
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid', 'Failed', 'Refunded'],
    default: 'Pending'
  },
  paymentId: String,
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Preparing', 'Ready', 'Out for Delivery', 'Delivered', 'Cancelled'],
    default: 'Pending'
  },
  specialInstructions: {
    type: String,
    maxlength: 500
  },
  estimatedDeliveryTime: {
    type: Date,
    required: true
  },
  actualDeliveryTime: Date,
  cancelReason: String,
  refundAmount: {
    type: Number,
    min: 0
  }
}, {
  timestamps: true,
  collection: 'orders'
});

// Indexes for better query performance
// Note: Compound index on userId and createdAt covers both fields
OrderSchema.index({ userId: 1, createdAt: -1 }, { background: true });
OrderSchema.index({ status: 1 }, { background: true });
OrderSchema.index({ paymentStatus: 1 }, { background: true });

// Virtual for order age in minutes
OrderSchema.virtual('orderAgeMinutes').get(function() {
  return Math.floor((Date.now() - this.createdAt.getTime()) / (1000 * 60));
});

// Virtual for delivery status
OrderSchema.virtual('isDelivered').get(function() {
  return this.status === 'Delivered';
});

// Virtual for can cancel
OrderSchema.virtual('canCancel').get(function() {
  return ['Pending', 'Confirmed'].includes(this.status);
});

const Order = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);

export default Order;