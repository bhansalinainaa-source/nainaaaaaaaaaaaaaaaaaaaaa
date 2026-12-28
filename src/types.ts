export type CategoryName =
  | 'All'
  | 'Hoodies'
  | 'Sweatshirts'
  | 'Jackets'
  | 'Pants'
  | 'T-Shirts'
  | 'Shirts';

export type GarmentSize = 'S' | 'M' | 'L' | 'XL';

export type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryName, 'All'>;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  img: string;
  imgPositionClass?: string;
  colors: string[];
  tag: string;
  isCapsule?: boolean;
  fabric: string;
  fit: string;
  description: string;
  care: string[];
  origin: string;
}

export interface CategoryTile {
  name: Exclude<CategoryName, 'All'>;
  startingPrice: number;
  img: string;
  imgPositionClass?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  city: string;
  productName: string;
  size: GarmentSize;
  quote: string;
  rating: number;
}

export interface LookbookItem {
  id: string;
  productId: string;
  caption: string;
  handle: string;
  img: string;
  imgPositionClass?: string;
}

export interface BagItem {
  id: string;
  name: string;
  price: number;
  size: GarmentSize;
  color: string;
  qty: number;
  img: string;
  imgPositionClass?: string;
}

export interface PlacedOrder {
  orderId: string;
  date: string;
  items: BagItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  paymentMethod: 'UPI' | 'Card' | 'COD';
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  status: 'Confirmed' | 'Preparing Dispatch';
}

export type InfoModalTopic = 'shipping' | 'track' | 'privacy' | 'terms' | null;
