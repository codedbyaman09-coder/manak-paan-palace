/**
 * Application constants
 */

export const SITE_NAME = 'Manak Paan Palace';
export const SITE_DESCRIPTION = 'Premium E-Commerce Website for Manak Paan Palace';
export const SITE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    VERIFY: '/api/auth/verify',
  },
  PRODUCTS: {
    LIST: '/api/products',
    GET: (id: string) => `/api/products/${id}`,
    CREATE: '/api/products',
    UPDATE: (id: string) => `/api/products/${id}`,
    DELETE: (id: string) => `/api/products/${id}`,
  },
  ORDERS: {
    LIST: '/api/orders',
    GET: (id: string) => `/api/orders/${id}`,
    CREATE: '/api/orders',
  },
  CART: {
    GET: '/api/cart',
    ADD: '/api/cart',
    UPDATE: '/api/cart',
    REMOVE: '/api/cart',
  },
  PAYMENT: {
    CREATE: '/api/payment/create',
    VERIFY: '/api/payment/verify',
  },
};

export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
} as const;

export const PAYMENT_METHODS = {
  RAZORPAY: 'razorpay',
  STRIPE: 'stripe',
  PAYPAL: 'paypal',
  COD: 'cod',
} as const;

export const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
} as const;

export const COLORS = {
  PRIMARY: '#0D4D37', // royal-green
  SECONDARY: '#D4A857', // gold-premium
  BACKGROUND: '#FFF8E7', // cream-white
  TEXT: '#0A0A0A', // dark-black
} as const;

export const ITEMS_PER_PAGE = 12;
export const MAX_UPLOAD_SIZE = 5 * 1024 * 1024; // 5MB
