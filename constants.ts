import { Category, Product, InspirationItem } from "./types";

export const BUSINESS_INFO = {
  name: "Janta Stores",
  owner: "Proprietor",
  address: "Station Road, Bhaga, Dhanbad, Jharkhand – 828301",
  phone: "+91 94311 00000",
  email: "info@jantastores.com",
  workingHours: "10:00 AM - 08:00 PM (Monday to Saturday)",
  tagline:
    "Your Trusted Partner for Wholesale Event & Decoration Goods since 1995",
  whatsappMessage:
    "Hello Janta Stores, I am interested in your wholesale decoration products. Please share more details.",
} as const;

export const API_BASE_URL = 'http://localhost:5000/api';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Imperial Shamiyana Cloth",
    category: Category.TENT_MATERIAL,
    description:
      "Luxurious velvet-finish cloth with intricate zari borders. Perfect for grand wedding pandals.",
    priceRange: "₹85 - ₹250 per meter",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    tag: "Best Seller",
    specs: ["UV Resistant", "Zari Embroidered", "Vibrant Royal Red"],
  },
  {
    id: "2",
    name: "Maharaja Jaimala Sofa",
    category: Category.FURNITURE,
    description:
      "Gold-leaf finished hand-carved teak wood sofa with ivory upholstery.",
    priceRange: "₹22,000 - ₹55,000",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    tag: "New Arrival",
    specs: ["Teak Wood", "Custom Polishing Available", "Heavy Duty"],
  },
  {
    id: "3",
    name: "Marigold Floral Panels",
    category: Category.DECORATION,
    description:
      "High-density artificial marigold panels for Haldi and Mehendi backdrops.",
    priceRange: "₹650 - ₹1,500 per panel",
    image:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    tag: "Best Seller",
    specs: ["Washable", "Lightweight", "Weatherproof"],
  },
  {
    id: "4",
    name: "Fiber Banquet Table",
    category: Category.FURNITURE,
    description:
      "High-strength polymer tables designed for bulk catering and event durability.",
    priceRange: "₹1,500 - ₹3,200",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    specs: ["Foldable Legs", "Heavy Load Capacity", "Stain Resistant"],
  },
  {
    id: "5",
    name: "Outdoor Canopy Tripal",
    category: Category.CANVAS_TRIPAL,
    description:
      "Premium GSM waterproof tarpaulins for all-weather outdoor events.",
    priceRange: "₹4,500 - ₹15,000 per roll",
    image:
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    tag: "Limited Stock",
    specs: ["100% Waterproof", "Anti-Tear Technology", "5 Year Warranty"],
  },
  {
    id: "6",
    name: "Crystal Chandelier Decor",
    category: Category.DECORATION,
    description:
      "Modern acrylic crystal chandeliers for entrance and stage ceiling decor.",
    priceRange: "₹2,500 - ₹8,000",
    image:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    tag: "New Arrival",
    specs: ["LED Integrated", "Easy Hang Hook", "Shatterproof"],
  },
];

export const INSPIRATION_GALLERY: InspirationItem[] = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200",
    title: "Royal Haldi Setup",
    category: "Haldi",
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200",
    title: "Moroccan Mehendi Theme",
    category: "Mehendi",
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200",
    title: "Starlight Outdoor Banquet",
    category: "Outdoor",
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1200",
    title: "Sunset Garden Pandal",
    category: "Outdoor",
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&q=80&w=1200",
    title: "Grand Evening Ballroom",
    category: "Evening",
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200",
    title: "Minimalist Haldi Decor",
    category: "Haldi",
  },
];
