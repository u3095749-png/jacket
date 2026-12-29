import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_PRODUCTS } from '../data/initialProducts';
import { CartItem, JacketCategory, Order, Product } from '../types';

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  
  // Navigation & Filtering
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string; // 'all' or JacketCategory
  setSelectedCategory: (cat: string) => void;
  selectedFilterTab: 'all' | 'new' | 'bestsellers' | 'trending' | 'exclusive';
  setSelectedFilterTab: (tab: 'all' | 'new' | 'bestsellers' | 'trending' | 'exclusive') => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  sizeFilter: string; // '' or 'S' | 'M' | 'L' | 'XL' | 'XXL'
  setSizeFilter: (s: string) => void;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
  setSortBy: (sort: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest') => void;
  
  // Modals & Panels
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  isVideoModalOpen: boolean;
  setIsVideoModalOpen: (open: boolean) => void;
  isSizeGuideOpen: boolean;
  setIsSizeGuideOpen: (open: boolean) => void;
  is3DViewerOpen: boolean;
  setIs3DViewerOpen: (open: boolean) => void;
  productFor3D: Product | null;
  setProductFor3D: (p: Product | null) => void;
  open3DViewer: (product?: Product) => void;
  
  // Product Detail / Quick View
  selectedProduct: Product | null;
  setSelectedProduct: (p: Product | null) => void;

  // Cart operations
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  updateCartQuantity: (productId: string, size: string, color: string, newQty: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  clearCart: () => void;
  cartTotalCount: number;
  cartSubtotal: number;
  promoCode: string;
  applyPromoCode: (code: string) => boolean;
  discountAmount: number;
  deliveryCharges: number;
  cartFinalTotal: number;

  // Wishlist operations
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  moveWishlistToCart: (productId: string) => void;

  // Checkout & Orders
  placeOrder: (orderInput: {
    customerName: string;
    phone: string;
    email: string;
    city: string;
    address: string;
    paymentMethod: 'cod' | 'whatsapp';
    orderNotes?: string;
  }) => Order;

  // Admin actions
  addProduct: (newProduct: Omit<Product, 'id'>) => void;
  updateProduct: (updatedProduct: Product) => void;
  deleteProduct: (productId: string) => void;
  resetToDefaultCatalog: () => void;

  // Notification Toast
  toast: { message: string; id: number } | null;
  showToast: (message: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const LOCAL_STORAGE_KEYS = {
  PRODUCTS: 'velora_jackets_products_v1',
  CART: 'velora_jackets_cart_v1',
  WISHLIST: 'velora_jackets_wishlist_v1',
  ORDERS: 'velora_jackets_orders_v1',
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial products from localStorage or defaults
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.PRODUCTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Error loading products from localStorage', e);
    }
    return INITIAL_PRODUCTS;
  });

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.CART);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading cart from localStorage', e);
    }
    return [];
  });

  // Wishlist (IDs)
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.WISHLIST);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading wishlist from localStorage', e);
    }
    return [];
  });

  // Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.ORDERS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading orders from localStorage', e);
    }
    return [];
  });

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFilterTab, setSelectedFilterTab] = useState<'all' | 'new' | 'bestsellers' | 'trending' | 'exclusive'>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [sizeFilter, setSizeFilter] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest'>('featured');

  // Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [is3DViewerOpen, setIs3DViewerOpen] = useState(false);
  const [productFor3D, setProductFor3D] = useState<Product | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const open3DViewer = (prod?: Product) => {
    setProductFor3D(prod || products[0] || null);
    setIs3DViewerOpen(true);
  };

  // Promo code
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  // Toast
  const [toast, setToast] = useState<{ message: string; id: number } | null>(null);

  const showToast = (message: string) => {
    setToast({ message, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3200);
  };

  // Sync state to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.error('Failed to save products to localStorage', e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch (e) {
      console.error('Failed to save wishlist to localStorage', e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch (e) {
      console.error('Failed to save orders to localStorage', e);
    }
  }, [orders]);

  // Cart Calculations
  const cartTotalCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const discountAmount = Math.round((cartSubtotal * discountPercent) / 100);
  // Free delivery for orders above 10,000 PKR, else 450 PKR
  const deliveryCharges = cartSubtotal > 10000 || cartSubtotal === 0 ? 0 : 450;
  const cartFinalTotal = Math.max(0, cartSubtotal - discountAmount + deliveryCharges);

  const applyPromoCode = (code: string): boolean => {
    const clean = code.trim().toUpperCase();
    if (clean === 'VELORA10' || clean === 'VIP10') {
      setPromoCode(clean);
      setDiscountPercent(10);
      showToast('10% VIP Luxury Discount Applied!');
      return true;
    }
    if (clean === 'ROYAL15') {
      setPromoCode(clean);
      setDiscountPercent(15);
      showToast('15% Royal Haute Couture Discount Applied!');
      return true;
    }
    showToast('Invalid promo code. Try VELORA10');
    return false;
  };

  const addToCart = (product: Product, size: string, color: string, quantity = 1) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size && item.selectedColor === color
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { product, selectedSize: size, selectedColor: color, quantity }];
      }
    });

    showToast(`Added "${product.name}" (${size}) to shopping bag`);
  };

  const updateCartQuantity = (productId: string, size: string, color: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedSize === size && item.selectedColor === color
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.selectedSize === size && item.selectedColor === color)
      )
    );
    showToast('Removed item from shopping bag');
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed jacket from Wishlist');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved jacket to Wishlist 🧡');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const moveWishlistToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    const defaultSize = product.sizes[0] || 'L';
    const defaultColor = product.colors[0]?.name || 'Standard';
    addToCart(product, defaultSize, defaultColor, 1);
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  const placeOrder = (orderInput: {
    customerName: string;
    phone: string;
    email: string;
    city: string;
    address: string;
    paymentMethod: 'cod' | 'whatsapp';
    orderNotes?: string;
  }): Order => {
    const newOrder: Order = {
      id: `VL-${Math.floor(100000 + Math.random() * 900000)}`,
      ...orderInput,
      items: [...cart],
      subtotal: cartSubtotal,
      discount: discountAmount,
      promoCode: promoCode || undefined,
      deliveryCharges,
      total: cartFinalTotal,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'Processing',
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  // Admin Methods
  const addProduct = (newProd: Omit<Product, 'id'>) => {
    const created: Product = {
      ...newProd,
      id: `velora-${Date.now()}`,
    };
    setProducts((prev) => [created, ...prev]);
    showToast('New luxury jacket published to catalog!');
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    showToast(`Updated "${updated.name}"`);
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    showToast('Product removed from catalog');
  };

  const resetToDefaultCatalog = () => {
    setProducts(INITIAL_PRODUCTS);
    localStorage.setItem(LOCAL_STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    showToast('Catalog restored to default Velora luxury collection');
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        orders,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedFilterTab,
        setSelectedFilterTab,
        priceRange,
        setPriceRange,
        sizeFilter,
        setSizeFilter,
        sortBy,
        setSortBy,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isAdminOpen,
        setIsAdminOpen,
        isVideoModalOpen,
        setIsVideoModalOpen,
        isSizeGuideOpen,
        setIsSizeGuideOpen,
        is3DViewerOpen,
        setIs3DViewerOpen,
        productFor3D,
        setProductFor3D,
        open3DViewer,
        selectedProduct,
        setSelectedProduct,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartTotalCount,
        cartSubtotal,
        promoCode,
        applyPromoCode,
        discountAmount,
        deliveryCharges,
        cartFinalTotal,
        toggleWishlist,
        isInWishlist,
        moveWishlistToCart,
        placeOrder,
        addProduct,
        updateProduct,
        deleteProduct,
        resetToDefaultCatalog,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
