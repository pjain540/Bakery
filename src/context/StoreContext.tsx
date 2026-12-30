"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  CartGiftOptions,
  CartItem,
  CustomCakeConfig,
  Order,
  Product,
  Reminder,
  SavedAddress,
  UserProfile,
} from "@/types";
import { COUPONS, DEFAULT_USER } from "@/data/collections";
import { PRODUCTS } from "@/data/products";

interface StoreContextValue {
  // Cart
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "cartItemId">) => void;
  updateCartQty: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  discountAmount: number;
  giftWrap: boolean;
  setGiftWrap: (v: boolean) => void;
  giftOptions: CartGiftOptions;
  setGiftOptions: (opts: CartGiftOptions) => void;
  deliveryCharge: number;
  cartTotal: number;

  // Wishlist & Compare & Recently Viewed
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  recentlyViewed: string[];
  markViewed: (productId: string) => void;
  compareIds: string[];
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;

  // Custom Cake Designs
  savedDesigns: CustomCakeConfig[];
  saveCustomDesign: (design: CustomCakeConfig) => void;
  removeSavedDesign: (id: string) => void;

  // Auth & User & Orders
  isAuthenticated: boolean;
  user: UserProfile;
  loginDemo: (name?: string, email?: string) => void;
  logoutDemo: () => void;
  addAddress: (addr: Omit<SavedAddress, "id">) => void;
  removeAddress: (id: string) => void;
  addReminder: (rem: Omit<Reminder, "id">) => void;
  removeReminder: (id: string) => void;
  redeemLoyaltyPoints: (pointsCost: number, rewardTitle: string) => boolean;
  orders: Order[];
  placeOrder: (params: {
    deliveryAddress: string;
    paymentMethod: string;
    estimatedDelivery: string;
  }) => Order;
  advanceOrderStatus: (orderId: string) => void;

  // Active Subscription
  activeSubscription: string | null;
  selectSubscription: (planId: string) => void;

  // UI Overlays
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (p: Product | null) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isSurpriseOpen: boolean;
  setIsSurpriseOpen: (open: boolean) => void;
  isCompareOpen: boolean;
  setIsCompareOpen: (open: boolean) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const INITIAL_ORDERS: Order[] = [
  {
    id: "CC-2026-8841",
    date: "30 Dec 2026, 11:20 AM",
    statusStep: 2,
    total: 4600,
    items: [
      {
        cartItemId: "init-1",
        productId: "prod-1",
        name: "Valrhona Noir Truffle Cake",
        image: "/images/cake-belgian-truffle.jpg",
        variantLabel: "1 kg (Serves 8–12)",
        price: 4600,
        quantity: 1,
        dietary: "Eggless",
      },
    ],
    deliveryAddress: "14th Road, Pali Hill, Bandra West, Mumbai 400050",
    paymentMethod: "UPI Demo (GPay)",
    estimatedDelivery: "Today, 6:30 PM – 7:30 PM",
  },
  {
    id: "CC-2026-7912",
    date: "18 Dec 2026, 02:15 PM",
    statusStep: 5,
    total: 2250,
    items: [
      {
        cartItemId: "init-2",
        productId: "prod-2",
        name: "Royal Rasmalai Tres Leches",
        image: "/images/fusion-rasmalai-cake.jpg",
        variantLabel: "0.5 kg (Serves 5–6)",
        price: 2250,
        quantity: 1,
        dietary: "Eggless",
      },
    ],
    deliveryAddress: "14th Road, Pali Hill, Bandra West, Mumbai 400050",
    paymentMethod: "Card Demo (•••• 4242)",
    estimatedDelivery: "Delivered on 18 Dec 2026",
  },
];

const DEFAULT_GIFT_OPTIONS: CartGiftOptions = {
  isGift: false,
  packaging: "Signature Ivory Box",
  greetingCard: "Minimalist Gold",
  message: "",
  recipientName: "",
  scheduledDate: "",
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftOptions, setGiftOptions] = useState<CartGiftOptions>(DEFAULT_GIFT_OPTIONS);

  const [wishlist, setWishlist] = useState<string[]>(["prod-2", "prod-4"]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(["prod-1", "prod-2", "prod-3"]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [savedDesigns, setSavedDesigns] = useState<CustomCakeConfig[]>([]);

  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [user, setUser] = useState<UserProfile>(DEFAULT_USER);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [activeSubscription, setActiveSubscription] = useState<string | null>(null);

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSurpriseOpen, setIsSurpriseOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("creme_crust_state_v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.cart) setCart(parsed.cart);
        if (parsed.wishlist) setWishlist(parsed.wishlist);
        if (parsed.recentlyViewed) setRecentlyViewed(parsed.recentlyViewed);
        if (parsed.savedDesigns) setSavedDesigns(parsed.savedDesigns);
        if (typeof parsed.isAuthenticated === "boolean") setIsAuthenticated(parsed.isAuthenticated);
        if (parsed.user) setUser(parsed.user);
        if (parsed.orders) setOrders(parsed.orders);
        if (parsed.activeSubscription) setActiveSubscription(parsed.activeSubscription);
        if (parsed.giftOptions) setGiftOptions(parsed.giftOptions);
        if (typeof parsed.giftWrap === "boolean") setGiftWrap(parsed.giftWrap);
        if (parsed.appliedCoupon) setAppliedCoupon(parsed.appliedCoupon);
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        "creme_crust_state_v1",
        JSON.stringify({
          cart,
          wishlist,
          recentlyViewed,
          savedDesigns,
          isAuthenticated,
          user,
          orders,
          activeSubscription,
          giftOptions,
          giftWrap,
          appliedCoupon,
        })
      );
    } catch {
      // Ignore quota errors
    }
  }, [
    hydrated,
    cart,
    wishlist,
    recentlyViewed,
    savedDesigns,
    isAuthenticated,
    user,
    orders,
    activeSubscription,
    giftOptions,
    giftWrap,
    appliedCoupon,
  ]);

  const addToCart = (item: Omit<CartItem, "cartItemId">) => {
    setCart((prev) => {
      const existing = prev.find(
        (c) =>
          c.productId === item.productId &&
          c.variantLabel === item.variantLabel &&
          c.dietary === item.dietary &&
          !item.isCustomCake
      );
      if (existing) {
        return prev.map((c) =>
          c.cartItemId === existing.cartItemId ? { ...c, quantity: c.quantity + item.quantity } : c
        );
      }
      return [...prev, { ...item, cartItemId: `${item.productId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` }];
    });
    showToast(`Added ${item.name} to your bag`);
  };

  const updateCartQty = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.cartItemId === cartItemId ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((c) => c.cartItemId !== cartItemId));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setGiftWrap(false);
    setGiftOptions(DEFAULT_GIFT_OPTIONS);
  };

  const cartCount = useMemo(() => cart.reduce((acc, i) => acc + i.quantity, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((acc, i) => acc + i.price * i.quantity, 0), [cart]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    const found = COUPONS.find((c) => c.code === appliedCoupon);
    if (!found || cartSubtotal < found.minOrder) return 0;
    if (found.discountPercent) return Math.round((cartSubtotal * found.discountPercent) / 100);
    if (found.flatDiscount) return found.flatDiscount;
    return 0;
  }, [appliedCoupon, cartSubtotal]);

  const giftWrapCost = giftWrap || giftOptions.isGift ? 190 : 0;
  const deliveryCharge = cartSubtotal === 0 ? 0 : cartSubtotal >= 2500 ? 0 : 150;
  const cartTotal = Math.max(0, cartSubtotal - discountAmount + giftWrapCost + deliveryCharge);

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    const found = COUPONS.find((c) => c.code === clean);
    if (!found) return { ok: false, message: "Invalid coupon code. Try INDULGE10 or FESTIVE500." };
    if (cartSubtotal < found.minOrder) {
      return { ok: false, message: `Minimum order of ₹${found.minOrder.toLocaleString("en-IN")} required.` };
    }
    setAppliedCoupon(found.code);
    showToast(`Coupon ${found.code} applied`);
    return { ok: true, message: found.description };
  };

  const removeCoupon = () => setAppliedCoupon(null);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? "Removed from Wishlist" : "Saved to Wishlist");
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const markViewed = (productId: string) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 8));
  };

  const toggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) return prev.filter((id) => id !== productId);
      if (prev.length >= 3) {
        showToast("Compare up to 3 desserts at once");
        return prev;
      }
      showToast("Added to comparison");
      return [...prev, productId];
    });
  };

  const clearCompare = () => setCompareIds([]);

  const saveCustomDesign = (design: CustomCakeConfig) => {
    const entry: CustomCakeConfig = {
      ...design,
      id: design.id || `design-${Date.now()}`,
      createdAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    };
    setSavedDesigns((prev) => [entry, ...prev]);
    showToast("Custom cake design saved to your Atelier profile");
  };

  const removeSavedDesign = (id: string) => {
    setSavedDesigns((prev) => prev.filter((d) => d.id !== id));
  };

  const loginDemo = (name?: string, email?: string) => {
    setIsAuthenticated(true);
    if (name || email) {
      setUser((prev) => ({
        ...prev,
        name: name || prev.name,
        email: email || prev.email,
      }));
    }
    showToast("Signed in to Crème & Crust Atelier (Demo)");
  };

  const logoutDemo = () => {
    setIsAuthenticated(false);
    showToast("Signed out of demo account");
  };

  const addAddress = (addr: Omit<SavedAddress, "id">) => {
    setUser((prev) => ({
      ...prev,
      addresses: [...prev.addresses, { ...addr, id: `addr-${Date.now()}` }],
    }));
    showToast("Address saved");
  };

  const removeAddress = (id: string) => {
    setUser((prev) => ({
      ...prev,
      addresses: prev.addresses.filter((a) => a.id !== id),
    }));
  };

  const addReminder = (rem: Omit<Reminder, "id">) => {
    setUser((prev) => ({
      ...prev,
      reminders: [...prev.reminders, { ...rem, id: `rem-${Date.now()}` }],
    }));
    showToast("Celebration reminder saved");
  };

  const removeReminder = (id: string) => {
    setUser((prev) => ({
      ...prev,
      reminders: prev.reminders.filter((r) => r.id !== id),
    }));
  };

  const redeemLoyaltyPoints = (pointsCost: number, rewardTitle: string) => {
    if (user.points < pointsCost) {
      showToast("Insufficient Atelier points");
      return false;
    }
    setUser((prev) => ({
      ...prev,
      points: prev.points - pointsCost,
      loyaltyHistory: [
        {
          id: `lh-${Date.now()}`,
          date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
          description: `Redeemed ${rewardTitle}`,
          points: -pointsCost,
          type: "redeemed",
        },
        ...prev.loyaltyHistory,
      ],
    }));
    showToast(`Redeemed ${rewardTitle}!`);
    return true;
  };

  const placeOrder = ({
    deliveryAddress,
    paymentMethod,
    estimatedDelivery,
  }: {
    deliveryAddress: string;
    paymentMethod: string;
    estimatedDelivery: string;
  }) => {
    const newOrder: Order = {
      id: `CC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      statusStep: 0,
      total: cartTotal,
      items: [...cart],
      deliveryAddress,
      paymentMethod,
      estimatedDelivery,
      giftOptions: giftOptions.isGift ? giftOptions : undefined,
    };
    const earnedPoints = Math.round(cartTotal / 10);
    setOrders((prev) => [newOrder, ...prev]);
    setUser((prev) => ({
      ...prev,
      points: prev.points + earnedPoints,
      loyaltyHistory: [
        {
          id: `lh-${Date.now()}`,
          date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
          description: `Order ${newOrder.id}`,
          points: earnedPoints,
          type: "earned",
        },
        ...prev.loyaltyHistory,
      ],
    }));
    clearCart();
    return newOrder;
  };

  const advanceOrderStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, statusStep: Math.min(5, o.statusStep + 1) } : o))
    );
  };

  const selectSubscription = (planId: string) => {
    setActiveSubscription(planId);
    showToast("Atelier Subscription selected (Demo)");
  };

  const value: StoreContextValue = {
    cart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    cartCount,
    cartSubtotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    discountAmount,
    giftWrap,
    setGiftWrap,
    giftOptions,
    setGiftOptions,
    deliveryCharge,
    cartTotal,
    wishlist,
    toggleWishlist,
    isWishlisted,
    recentlyViewed,
    markViewed,
    compareIds,
    toggleCompare,
    clearCompare,
    savedDesigns,
    saveCustomDesign,
    removeSavedDesign,
    isAuthenticated,
    user,
    loginDemo,
    logoutDemo,
    addAddress,
    removeAddress,
    addReminder,
    removeReminder,
    redeemLoyaltyPoints,
    orders,
    placeOrder,
    advanceOrderStatus,
    activeSubscription,
    selectSubscription,
    isCartOpen,
    setIsCartOpen,
    quickViewProduct,
    setQuickViewProduct,
    isSearchOpen,
    setIsSearchOpen,
    isSurpriseOpen,
    setIsSurpriseOpen,
    isCompareOpen,
    setIsCompareOpen,
    toast,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
