import type {
  BagItem,
  CategoryTile,
  LookbookItem,
  Product,
  ReviewItem,
} from '../types';

export const ASSETS = {
  hero: '/src/assets/images/hero_streetwear_1798439388751.jpg',
  monolith: '/src/assets/images/editorial_monolith_1798439388815.jpg',
  hoodieBlack: '/src/assets/images/prod_hoodie_black_1798439389028.jpg',
  jacketCargo: '/src/assets/images/prod_jacket_cargo_1798439389841.jpg',
  pantsWide: '/src/assets/images/prod_pants_wide_1798439390559.jpg',
  tshirtOffwhite: '/src/assets/images/prod_tshirt_offwhite_1798439390450.jpg',
} as const;

export const FREE_SHIPPING_THRESHOLD = 1499;
export const STANDARD_SHIPPING_FEE = 99;
export const PROMO_CODE = 'VYRO10';
export const PROMO_DISCOUNT_RATE = 0.1;

export const CATEGORIES: CategoryTile[] = [
  {
    name: 'Hoodies',
    startingPrice: 899,
    img: ASSETS.hoodieBlack,
    imgPositionClass: 'object-center',
  },
  {
    name: 'Sweatshirts',
    startingPrice: 799,
    img: ASSETS.monolith,
    imgPositionClass: 'object-[64%_22%]',
  },
  {
    name: 'Jackets',
    startingPrice: 1299,
    img: ASSETS.jacketCargo,
    imgPositionClass: 'object-center',
  },
  {
    name: 'Pants',
    startingPrice: 699,
    img: ASSETS.pantsWide,
    imgPositionClass: 'object-center',
  },
  {
    name: 'T-Shirts',
    startingPrice: 399,
    img: ASSETS.tshirtOffwhite,
    imgPositionClass: 'object-center',
  },
  {
    name: 'Shirts',
    startingPrice: 599,
    img: ASSETS.hero,
    imgPositionClass: 'object-[50%_24%]',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'vyr-01',
    name: 'Obsidian Boxy Hoodie',
    category: 'Hoodies',
    price: 1299,
    mrp: 1499,
    rating: 4.9,
    reviewCount: 418,
    img: ASSETS.hoodieBlack,
    imgPositionClass: 'object-center',
    colors: ['Jet Black', 'Charcoal'],
    tag: 'Best Seller',
    isCapsule: true,
    fabric: '420 GSM Loopback French Terry Cotton',
    fit: 'Boxy, Dropped Shoulder',
    description:
      'Cut with a structured double-layered hood and zero external branding. Pre-shrunk heavyweight cotton brushed softly inside for crisp evenings across Indian metros.',
    care: ['Machine wash cold inside out', 'Do not tumble dry', 'Dry flat in shade'],
    origin: 'Crafted in Tiruppur, India',
  },
  {
    id: 'vyr-02',
    name: 'Sandstone Drop-Shoulder Hoodie',
    category: 'Hoodies',
    price: 1399,
    mrp: 1499,
    rating: 4.8,
    reviewCount: 204,
    img: ASSETS.hero,
    imgPositionClass: 'object-[50%_28%]',
    colors: ['Warm Beige', 'Off White'],
    tag: 'New Arrival',
    isCapsule: true,
    fabric: '420 GSM Combed Organic Cotton',
    fit: 'Relaxed Architectural Fit',
    description:
      'Tailored with extended ribbed cuffs and a clean kangaroo seam. Garment-dyed for a rich matte stone finish that pairs naturally with dark wide trousers.',
    care: ['Cold gentle cycle with mild detergent', 'Avoid bleach', 'Warm iron reverse side'],
    origin: 'Crafted in Tiruppur, India',
  },
  {
    id: 'vyr-03',
    name: 'Slate Heavyweight Crewneck',
    category: 'Sweatshirts',
    price: 999,
    mrp: 1299,
    rating: 4.8,
    reviewCount: 312,
    img: ASSETS.monolith,
    imgPositionClass: 'object-[64%_24%]',
    colors: ['Charcoal', 'Jet Black'],
    tag: 'Trending',
    isCapsule: true,
    fabric: '380 GSM Brushed Fleece Cotton',
    fit: 'Boxy Cropped Hem',
    description:
      'Built around a wide high-recovery neck rib that holds its silhouette wash after wash. Effortless standalone layer or crisp mid-layer beneath structured outerwear.',
    care: ['Machine wash cold', 'Wash dark colors separately', 'Dry flat'],
    origin: 'Crafted in Ludhiana, India',
  },
  {
    id: 'vyr-04',
    name: 'Stealth Utility Bomber Jacket',
    category: 'Jackets',
    price: 2199,
    mrp: 2499,
    rating: 4.9,
    reviewCount: 167,
    img: ASSETS.jacketCargo,
    imgPositionClass: 'object-center',
    colors: ['Jet Black'],
    tag: 'Limited',
    isCapsule: true,
    fabric: 'Matte Water-Repellent Cotton-Nylon Twill',
    fit: 'Structured Regular Boxy',
    description:
      'Part of the Monolith Capsule 04 archive. Features dual-way matte zippers, deep angular chest welt pockets, and breathable viscose-twill interior lining.',
    care: ['Dry clean recommended', 'Spot clean with damp cloth', 'Store on wide hanger'],
    origin: 'Crafted in New Delhi, India',
  },
  {
    id: 'vyr-05',
    name: 'Pleated Wide-Leg Trousers',
    category: 'Pants',
    price: 1099,
    mrp: 1299,
    rating: 4.9,
    reviewCount: 389,
    img: ASSETS.pantsWide,
    imgPositionClass: 'object-center',
    colors: ['Charcoal', 'Jet Black'],
    tag: 'Best Seller',
    fabric: '310 GSM Breathable Cotton-Twill Blend',
    fit: 'High-Rise, Double-Pleated Wide Leg',
    description:
      'Engineered to break cleanly over chunky leather sneakers or minimal boots. Deep front pleats create effortless movement without losing tailored structure.',
    care: ['Machine wash cold delicate', 'Line dry', 'Low steam press along crease'],
    origin: 'Crafted in Mumbai, India',
  },
  {
    id: 'vyr-06',
    name: '280 GSM Heavyweight Boxy Tee',
    category: 'T-Shirts',
    price: 599,
    mrp: 799,
    rating: 4.7,
    reviewCount: 641,
    img: ASSETS.tshirtOffwhite,
    imgPositionClass: 'object-center',
    colors: ['Off White', 'Jet Black'],
    tag: 'Essential',
    fabric: '280 GSM Super-Combed Compact Jersey',
    fit: 'Oversized Boxy Fit',
    description:
      'Our everyday foundation tee knitted tightly for an opaque matte drape even in off-white. Reinforced 1.25-inch collar rib resists curling.',
    care: ['Machine wash cold', 'Tumble dry low', 'Do not iron directly on print'],
    origin: 'Crafted in Tiruppur, India',
  },
  {
    id: 'vyr-07',
    name: 'Minimalist Camp Overshirt',
    category: 'Shirts',
    price: 899,
    mrp: 999,
    rating: 4.8,
    reviewCount: 145,
    img: ASSETS.hero,
    imgPositionClass: 'object-[50%_38%]',
    colors: ['Jet Black', 'Warm Beige'],
    tag: 'New Arrival',
    fabric: '220 GSM Washed Linen-Cotton Slub',
    fit: 'Relaxed Layering Cut',
    description:
      'Designed for warm coastal afternoons and air-conditioned studio interiors. Concealed matte corozo buttons maintain a quiet, uninterrupted front line.',
    care: ['Cold gentle wash', 'Hang dry while damp', 'Warm steam iron'],
    origin: 'Crafted in Jaipur, India',
  },
  {
    id: 'vyr-08',
    name: 'Core Relaxed Cargo Pants',
    category: 'Pants',
    price: 1199,
    mrp: 1299,
    rating: 4.7,
    reviewCount: 229,
    img: ASSETS.monolith,
    imgPositionClass: 'object-[42%_68%]',
    colors: ['Jet Black', 'Charcoal'],
    tag: 'Trending',
    fabric: '295 GSM Ripstop Cotton Twill',
    fit: 'Relaxed Straight with Adjustable Hem',
    description:
      'Architectural gusseted utility pockets sit flat against the thigh to keep the silhouette sharp. Concealed bungee hem cords switch easily between wide and tapered.',
    care: ['Machine wash cold', 'Wash inside out', 'Do not bleach'],
    origin: 'Crafted in Bengaluru, India',
  },
];

export const INITIAL_BAG: BagItem[] = [
  {
    id: 'vyr-01',
    name: 'Obsidian Boxy Hoodie',
    price: 1299,
    size: 'L',
    color: 'Jet Black',
    qty: 1,
    img: ASSETS.hoodieBlack,
    imgPositionClass: 'object-center',
  },
  {
    id: 'vyr-06',
    name: '280 GSM Heavyweight Boxy Tee',
    price: 599,
    size: 'M',
    color: 'Off White',
    qty: 1,
    img: ASSETS.tshirtOffwhite,
    imgPositionClass: 'object-center',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Arjun Mehta',
    city: 'Mumbai',
    productName: 'Obsidian Boxy Hoodie',
    size: 'L',
    rating: 5,
    quote:
      'The Obsidian Boxy Hoodie feels substantial without being stiff. Easily beats international high-street brands at ₹1,299.',
  },
  {
    id: 'rev-2',
    author: 'Kabir Malhotra',
    city: 'New Delhi',
    productName: 'Pleated Wide-Leg Trousers',
    size: 'M',
    rating: 5,
    quote:
      'Wide-leg pleated trousers drape cleanly over sneakers. Delivered to South Delhi in 48 hours via express shipping.',
  },
  {
    id: 'rev-3',
    author: 'Rohan Deshmukh',
    city: 'Bengaluru',
    productName: '280 GSM Heavyweight Boxy Tee',
    size: 'M',
    rating: 5,
    quote:
      'Minimalist, breathable, and zero loud logos. My go-to uniform for studio days and late-night coffee runs.',
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'look-1',
    productId: 'vyr-08',
    caption: 'Monolith Cargo & Knit',
    handle: '@arjun.studio',
    img: ASSETS.monolith,
    imgPositionClass: 'object-[40%_30%]',
  },
  {
    id: 'look-2',
    productId: 'vyr-01',
    caption: 'Obsidian Studio Fleece',
    handle: '@kabir.m',
    img: ASSETS.hoodieBlack,
    imgPositionClass: 'object-center',
  },
  {
    id: 'look-3',
    productId: 'vyr-04',
    caption: 'Stealth Utility Layer',
    handle: '@dev.nair',
    img: ASSETS.jacketCargo,
    imgPositionClass: 'object-center',
  },
  {
    id: 'look-4',
    productId: 'vyr-05',
    caption: 'Pleated Tailored Drape',
    handle: '@rohan.d',
    img: ASSETS.pantsWide,
    imgPositionClass: 'object-center',
  },
];

export const INDIAN_STATES = [
  'Maharashtra',
  'Delhi',
  'Karnataka',
  'Tamil Nadu',
  'Telangana',
  'Gujarat',
  'West Bengal',
  'Rajasthan',
  'Uttar Pradesh',
  'Kerala',
  'Haryana',
  'Punjab',
  'Goa',
];

export function formatINR(amount: number): string {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}
