
export enum Category {
  TENT_MATERIAL = 'Tent Material',
  FURNITURE = 'Furniture',
  DECORATION = 'Decoration',
  CANVAS_TRIPAL = 'Canvas & Tripal',
  CROCKERY = 'Crockery'
}

export type ProductTag = 'Best Seller' | 'New Arrival' | 'Limited Stock' | null;

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  priceRange: string;
  image: string;
  isAvailable: boolean;
  specs?: string[];
  tag?: ProductTag;
}

export interface Inquiry {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  message: string;
  productInterest: string;
  status: 'new' | 'contacted' | 'resolved';
  createdAt: string;
}

export interface InspirationItem {
  id: string;
  src: string;
  title: string;
  category: 'Mehendi' | 'Haldi' | 'Outdoor' | 'Evening';
}

export interface HeroSlide {
  _id: string; // MongoDB ID
  image: string;
  title: string;
  subtitle: string;
}

export interface AnalyticsData {
  name: string;
  value: number;
}
