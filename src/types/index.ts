export type CategoryId =
  | 'floor-care'
  | 'bathroom-care'
  | 'kitchen-care'
  | 'laundry-care'
  | 'dish-care'
  | 'surface-cleaners'
  | 'air-fresheners'
  | 'disinfectants'
  | 'home-essentials'
  | 'new-arrivals';

export interface Category {
  id: CategoryId;
  name: string;
  count: number;
  iconName: string;
  image: string;
  description: string;
  badge?: string;
}

export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: CategoryId;
  categoryName: string;
  shortDescription: string;
  description: string;
  mrp: number;
  price: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  size: string;
  variants?: { size: string; price: number; mrp: number }[];
  inStock: boolean;
  stockCount: number;
  image: string;
  gallery: string[];
  badge?: string; // 'BESTSELLER' | 'NEW' | 'FLASH DEAL' | 'ECO CHOICE' | 'TRENDING'
  keyBenefits: string[];
  howToUse: string[];
  ingredients: string[];
  safetyInfo: string;
  specs: Record<string, string>;
  isTrending?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isDealOfDay?: boolean;
  isUnder199?: boolean;
  isUnder99?: boolean;
}

export interface ComboKit {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  mrp: number;
  price: number;
  savings: number;
  image: string;
  badge: string;
  productsIncluded: {
    productId: string;
    productName: string;
    quantity: number;
    size: string;
  }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedPrice?: number;
}

export interface Address {
  id: string;
  label: 'Home' | 'Work' | 'Other';
  name: string;
  phone: string;
  flatNo: string;
  area: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
  selectedAddressId?: string;
  kamlavasPoints: number;
  avatarUrl?: string;
}

export type OrderStatus =
  | 'Order Placed'
  | 'Order Confirmed'
  | 'Packed'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  items: {
    productId: string;
    name: string;
    size: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  totalAmount: number;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  deliveryAddress: Address;
  paymentMethod: string;
  estimatedDelivery: string;
  trackingSteps: {
    title: OrderStatus;
    completed: boolean;
    timestamp?: string;
  }[];
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'flat';
  discountValue: number;
  minOrderValue: number;
  description: string;
  expiresAt: string;
}

export interface FilterState {
  searchQuery: string;
  categories: CategoryId[];
  priceRange: [number, number];
  minRating: number;
  inStockOnly: boolean;
  onSaleOnly: boolean;
  sortBy: 'recommended' | 'popular' | 'price-low' | 'price-high' | 'rating' | 'newest';
}

export interface CleaningPlanInput {
  homeSize: '1BHK' | '2BHK' | '3BHK' | '4BHK+';
  occupants: number;
  bathrooms: number;
  kitchenUsage: 'Light' | 'Moderate' | 'Heavy';
  hasPets: boolean;
  cleaningFrequency: 'Daily' | 'Alternate Days' | 'Weekly';
}

export interface CleaningPlanResult {
  kitName: string;
  recommendedItems: { product: Product; quantity: number }[];
  totalMonthlyCost: number;
  mrpTotal: number;
  totalSavings: number;
}

export interface HomeCareScoreResult {
  overallScore: number;
  surfaceScore: number;
  freshnessScore: number;
  hygieneScore: number;
  summary: string;
  recommendedProducts: Product[];
}
