export type DietaryTag = "Eggless" | "Regular" | "Sugar-Free" | "Gluten-Friendly" | "Nut-Free";

export type ProductCategory =
  | "Celebration Cakes"
  | "Birthday Cakes"
  | "Wedding Cakes"
  | "Designer Cakes"
  | "Cupcakes"
  | "French Pastries"
  | "Brownies"
  | "Cookies"
  | "Cheesecakes"
  | "Chocolates"
  | "Macarons"
  | "Indian Fusion Desserts"
  | "Premium Gift Hampers"
  | "Eggless Collection";

export interface ProductVariant {
  label: string;
  weight: string;
  price: number;
  servings: string;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  occasion?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  tags: string[];
  flavour: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: "Bestseller" | "New Arrival" | "Limited Edition" | "Freshly Baked" | "Chef's Signature";
  dietary: DietaryTag[];
  images: string[];
  description: string;
  story: string;
  ingredients: string[];
  allergens: string[];
  storage: string;
  variants: ProductVariant[];
  stockToday?: number;
  isFreshToday?: boolean;
  isIndianFusion?: boolean;
  is360Enabled?: boolean;
  reviews: ProductReview[];
}

export interface CategoryItem {
  id: string;
  slug: string;
  name: ProductCategory;
  tagline: string;
  image: string;
  count: number;
}

export interface CartGiftOptions {
  isGift: boolean;
  packaging: "Signature Ivory Box" | "Royal Burgundy Velvet" | "Gold Foil Keepsake";
  greetingCard: "Minimalist Gold" | "Festive Lotus" | "Floral Blush" | "Handwritten Parchment";
  message: string;
  recipientName: string;
  scheduledDate: string;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  image: string;
  variantLabel: string;
  price: number;
  quantity: number;
  dietary?: DietaryTag;
  customNote?: string;
  isCustomCake?: boolean;
  customSpecs?: CustomCakeConfig;
}

export interface CustomCakeConfig {
  id?: string;
  name?: string;
  shape: "Round" | "Square" | "Heart" | "Tiered";
  size: "0.5 kg" | "1 kg" | "1.5 kg" | "2 kg" | "3 kg";
  flavour:
    | "Chocolate"
    | "Vanilla"
    | "Red Velvet"
    | "Butterscotch"
    | "Black Forest"
    | "Rasmalai"
    | "Gulab Jamun"
    | "Biscoff"
    | "Pineapple";
  frosting: string;
  filling: string;
  colorTheme: string;
  toppings: string[];
  customText: string;
  dietary: "Eggless" | "Regular";
  referenceImageName?: string;
  referenceImagePreview?: string;
  estimatedPrice: number;
  createdAt?: string;
}

export interface AIDesignConcept {
  id: string;
  title: string;
  occasion: string;
  styleNote: string;
  palette: string[];
  tiers: string;
  flavourPairing: string;
  estimatedPrice: number;
  image: string;
}

export interface FestivalCollection {
  slug: string;
  name: string;
  tagline: string;
  dateWindow: string;
  heroImage: string;
  accentColor: string;
  bgTint: string;
  promoBanner: string;
  description: string;
  featuredProductIds: string[];
  hamperHighlight: {
    title: string;
    price: number;
    items: string[];
    image: string;
  };
}

export interface Order {
  id: string;
  date: string;
  statusStep: number; // 0 to 5
  total: number;
  items: CartItem[];
  deliveryAddress: string;
  paymentMethod: string;
  estimatedDelivery: string;
  giftOptions?: CartGiftOptions;
}

export interface SavedAddress {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  line1: string;
  city: string;
  pincode: string;
  isDefault?: boolean;
}

export interface Reminder {
  id: string;
  title: string;
  person: string;
  date: string;
  occasion: "Birthday" | "Anniversary" | "Festival";
}

export interface LoyaltyTransaction {
  id: string;
  date: string;
  description: string;
  points: number;
  type: "earned" | "redeemed";
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  tier: "Ivory Member" | "Gold Connoisseur" | "Royal Atelier";
  points: number;
  addresses: SavedAddress[];
  reminders: Reminder[];
  loyaltyHistory: LoyaltyTransaction[];
}

export interface Coupon {
  code: string;
  discountPercent?: number;
  flatDiscount?: number;
  minOrder: number;
  description: string;
}
