
export enum Category {
  MEN = 'Men',
  WOMEN = 'Women',
  KIDS = 'Kids',
  ACCESSORIES = 'Accessories'
}

export enum Brand {
  ADIDAS = 'Adidas',
  NIKE = 'Nike',
  PUMA = 'Puma',
  LECOQ = 'Le Coq Sportif',
  MARATHON = 'Marathon',
  GENERIC = 'Generic'
}

export enum Confederation {
  CONCACAF = 'CONCACAF',
  UEFA = 'UEFA',
  CONMEBOL = 'CONMEBOL',
  CAF = 'CAF',
  AFC = 'AFC',
  OFC = 'OFC',
  TBD = 'TBD'
}

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'ONESIZE';

export interface ProductInventory {
  home: Record<string, number>; // e.g. { 'S': 10, 'M': 5 }
  away: Record<string, number>;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  variants?: {
    home: string;
    away: string;
  };
  inventory: ProductInventory; // Replaces simple stock number
  group?: string; 
  confederation?: Confederation;
  team: string;
  description: string;
  featured?: boolean;
  bestSeller?: boolean;
  brand: Brand;
}

export interface HeroSlide {
  id: string;
  url: string;
  title: { en: string; es: string };
  subtitle: { en: string; es: string };
}

export interface SiteConfig {
  heroSlides: HeroSlide[];
  logoText: string;
}

export interface CartItem extends Product {
  quantity: number;
  size: string;
  selectedVariant?: 'home' | 'away';
}

export interface Address {
  firstName: string;
  lastName: string;
  street: string;
  colonia: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
}

export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export type PaymentMethod = 'card' | 'mercadopago' | 'oxxo' | 'spei';

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  shippingAddress: Address;
  paymentMethod: PaymentMethod;
  paymentReference?: string;
  customerEmail: string;
}

export interface User {
  email: string;
  name: string;
  isAdmin: boolean;
  savedCart?: CartItem[];
  shippingInfo?: Address;
  receiveReminders?: boolean;
  orders?: Order[];
}

export interface TeamData {
  name: string;
  confederation: Confederation;
  group?: string; 
  status?: string; // e.g., "Host", "Qualified"
  flagUrl?: string;
}

export type Language = 'en' | 'es';

export interface Translation {
  [key: string]: {
    en: string;
    es: string;
  }
}