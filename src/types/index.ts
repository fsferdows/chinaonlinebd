export interface ProductSeller {
  name?: string;
  sale: string;
  rating: string;
}

export interface Product {
  id: string;
  title: string;
  vendorId: string;
  picture: string;
  priceRmb: number;
  priceBdt: number;
  seller: ProductSeller;
  currency: string;
  minOrderQuantity: number;
  repurchaseRate: string;
  monthSold: number;
  isOnePsale: boolean;
  sellerIdentities: string[];
  category?: string;
  estimatedWeightKg?: number;
  weightKg?: number;
  colors?: string[];
  sizes?: string[];
  gallery?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface TrackingStep {
  title: string;
  location: string;
  date: string;
  completed: boolean;
  current?: boolean;
  description: string;
}

export interface TrackingOrder {
  trackingId: string;
  orderNumber: string;
  customerName: string;
  itemsCount: number;
  totalWeightKg: number;
  shippingType: 'air' | 'sea';
  status: 'processing' | 'procured' | 'china_warehouse' | 'in_transit' | 'customs_cleared' | 'dhaka_hub' | 'delivered';
  estimatedDelivery: string;
  steps: TrackingStep[];
}

export interface ShippingCalculation {
  weightKg: number;
  cbm: number;
  shippingType: 'air' | 'sea';
  isSensitive: boolean; // battery, liquid, powder
  productCostBdt: number;
  shippingCostBdt: number;
  customsCostBdt: number;
  localDeliveryBdt: number;
  totalBdt: number;
}

export type ActiveTab = 'home' | 'products' | 'shipping-service' | 'calculator' | 'tracking' | 'prohibited' | 'about' | 'contact' | 'dashboard';
