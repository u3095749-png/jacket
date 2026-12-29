export type JacketCategory = 'leather' | 'puffer' | 'varsity' | 'denim' | 'hooded' | 'coat';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: JacketCategory;
  categoryLabel: string;
  price: number; // in PKR
  originalPrice: number; // in PKR
  discountPercent: number;
  rating: number;
  reviewsCount: number;
  image: string;
  gallery: string[];
  badge?: string; // e.g. "Limited Edition", "Best Seller", "New Arrival"
  isTrending?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isExclusive?: boolean;
  isMostPopular?: boolean;
  description: string;
  story: string;
  features: string[];
  material: string;
  lining: string;
  hardware: string;
  fit: string;
  sizes: ('S' | 'M' | 'L' | 'XL' | 'XXL')[];
  colors: ProductColor[];
  inStock: boolean;
  stockCount: number;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  deliveryCharges: number;
  total: number;
  paymentMethod: 'cod' | 'whatsapp';
  orderNotes?: string;
  createdAt: string;
  status: 'Processing' | 'Confirmed' | 'Shipped' | 'Delivered';
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  jacketPurchased: string;
  comment: string;
  verified: boolean;
  avatar?: string;
}

export interface CategoryInfo {
  id: JacketCategory;
  name: string;
  tagline: string;
  image: string;
  highlight?: boolean;
  itemCount: number;
}
