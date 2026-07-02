export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  rating: number;
  reviewCount: number;
  stock: number;
  images: string[];
  specs: Record<string, string>;
  features: string[];
  description: string;
  isFlashDeal?: boolean;
  flashDiscount?: number; // percentage
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedStorage?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
}

export interface UserAddress {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  zipCode: string;
  country: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  shippingAddress: UserAddress;
  paymentMethod: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Returned';
  trackingNumber: string;
}

export interface Coupon {
  code: string;
  discountPercentage: number;
  description: string;
  minAmount?: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
  suggestedProducts?: Product[];
}
