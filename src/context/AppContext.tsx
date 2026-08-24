import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Product, Category, ComboKit, CartItem, User, Address, Order, OrderStatus, Coupon } from '../types';
import { PRODUCTS as INITIAL_PRODUCTS, CATEGORIES, COMBO_KITS, COUPONS, DEFAULT_USER, INITIAL_ORDERS } from '../data/mockData';


interface ToastMessage {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'warning';
}

interface AppContextType {
  // Products & Categories
  products: Product[];
  categories: Category[];
  comboKits: ComboKit[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, size?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  totalSavings: number;
  deliveryFee: number;
  appliedCoupon: Coupon | null;
  couponDiscount: number;
  grandTotal: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  // Wishlist
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Delivery Location
  selectedLocation: Address;
  setSelectedLocation: (addr: Address) => void;
  pincode: string;
  setPincode: (pin: string) => void;
  isLocationModalOpen: boolean;
  setIsLocationModalOpen: (open: boolean) => void;

  // Navigation & Drawers
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  
  // Auth & User
  user: User | null;
  isLoggedIn: boolean;
  loginAsDemo: () => void;
  logout: () => void;

  // Orders
  orders: Order[];
  createOrder: (paymentMethod: string) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Admin Coupons
  coupons: Coupon[];
  addCoupon: (coupon: Coupon) => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial state from LocalStorage where available
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('kamlavas_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('kamlavas_cart');
    return saved ? JSON.parse(saved) : [
      { product: INITIAL_PRODUCTS[0], quantity: 2, selectedSize: '1 L' },
      { product: INITIAL_PRODUCTS[4], quantity: 1, selectedSize: '500 ml' },
    ];
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('kamlavas_wishlist');
    return saved ? JSON.parse(saved) : [INITIAL_PRODUCTS[1].id, INITIAL_PRODUCTS[3].id];
  });

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('kamlavas_user');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('kamlavas_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem('kamlavas_coupons');
    return saved ? JSON.parse(saved) : COUPONS;
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<Address>(DEFAULT_USER.addresses[0]);
  const [pincode, setPincode] = useState<string>('600017');
  const [isLocationModalOpen, setIsLocationModalOpen] = useState<boolean>(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('kamlavas_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('kamlavas_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('kamlavas_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('kamlavas_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('kamlavas_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('kamlavas_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('kamlavas_coupons', JSON.stringify(coupons));
  }, [coupons]);

  // Toast Helpers
  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Product Operations
  const addProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Added product "${newProduct.name}"`, 'success');
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)));
    showToast(`Updated "${updatedProduct.name}"`, 'info');
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    showToast('Product removed from catalog', 'warning');
  };

  // Cart Calculations
  const subtotal = cart.reduce((sum, item) => {
    const price = item.selectedPrice || item.product.price;
    return sum + price * item.quantity;
  }, 0);

  const totalSavings = cart.reduce((sum, item) => {
    const price = item.selectedPrice || item.product.price;
    const mrp = item.product.mrp;
    return sum + Math.max(0, (mrp - price) * item.quantity);
  }, 0);

  const freeDeliveryThreshold = 399;
  const deliveryFee = subtotal >= freeDeliveryThreshold || cart.length === 0 ? 0 : 35;

  let couponDiscount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      couponDiscount = Math.round((subtotal * appliedCoupon.discountValue) / 100);
    } else {
      couponDiscount = appliedCoupon.discountValue;
    }
  }

  const grandTotal = Math.max(0, subtotal - couponDiscount + deliveryFee);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Cart Functions
  const addToCart = (product: Product, quantity = 1, size?: string) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += quantity;
        return newCart;
      }
      return [...prevCart, { product, quantity, selectedSize: size || product.size }];
    });
    showToast(`Added "${product.name}" to cart! 🛒`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
    showToast('Item removed from cart', 'info');
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code: string) => {
    const formattedCode = code.trim().toUpperCase();
    const found = coupons.find((c) => c.code === formattedCode);

    if (!found) {
      return { success: false, message: 'Invalid coupon code.' };
    }

    if (subtotal < found.minOrderValue) {
      return {
        success: false,
        message: `Add ₹${found.minOrderValue - subtotal} more to apply code ${found.code}.`,
      };
    }

    setAppliedCoupon(found);
    showToast(`Applied coupon ${found.code}! Saved ₹${found.discountType === 'flat' ? found.discountValue : Math.round((subtotal * found.discountValue) / 100)}`, 'success');
    return { success: true, message: 'Coupon applied successfully!' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon code removed', 'info');
  };

  // Wishlist Functions
  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from wishlist', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to wishlist ❤️', 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlistIds.includes(productId);

  // User & Auth
  const loginAsDemo = () => {
    setUser(DEFAULT_USER);
    setIsAuthModalOpen(false);
    showToast('Signed in successfully as Suhasini Sharma!', 'success');
  };

  const logout = () => {
    setUser(null);
    showToast('Signed out of account', 'info');
  };

  // Order Functions
  const createOrder = (paymentMethod: string): Order => {
    const orderId = `KML${Math.floor(10000 + Math.random() * 90000)}`;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newOrder: Order = {
      id: orderId,
      date: formattedDate,
      status: 'Order Confirmed',
      subtotal,
      discount: couponDiscount,
      deliveryFee,
      tax: Math.round(subtotal * 0.05),
      totalAmount: grandTotal,
      deliveryAddress: selectedLocation,
      paymentMethod,
      estimatedDelivery: 'Today by 7:30 PM - 8:00 PM (Express 30 Mins)',
      items: cart.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        size: item.selectedSize || item.product.size,
        price: item.selectedPrice || item.product.price,
        quantity: item.quantity,
        image: item.product.image,
      })),
      trackingSteps: [
        { title: 'Order Placed', completed: true, timestamp: 'Just now' },
        { title: 'Order Confirmed', completed: true, timestamp: 'Just now' },
        { title: 'Packed', completed: false },
        { title: 'Out for Delivery', completed: false },
        { title: 'Delivered', completed: false },
      ],
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    showToast(`Order ${orderId} placed successfully! 🎉`, 'success');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        
        const stepsOrder: OrderStatus[] = [
          'Order Placed',
          'Order Confirmed',
          'Packed',
          'Out for Delivery',
          'Delivered',
        ];
        const statusIdx = stepsOrder.indexOf(status);

        const updatedSteps = order.trackingSteps.map((step, idx) => ({
          ...step,
          completed: idx <= statusIdx,
          timestamp: idx <= statusIdx ? (step.timestamp || 'Updated') : undefined,
        }));

        return {
          ...order,
          status,
          trackingSteps: updatedSteps,
        };
      })
    );
    showToast(`Order #${orderId} status updated to "${status}"`, 'info');
  };

  const addCoupon = (newCoupon: Coupon) => {
    setCoupons((prev) => [newCoupon, ...prev]);
    showToast(`Coupon ${newCoupon.code} created!`, 'success');
  };

  return (
    <AppContext.Provider
      value={{
        products,
        categories: CATEGORIES,
        comboKits: COMBO_KITS,
        addProduct,
        updateProduct,
        deleteProduct,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        subtotal,
        totalSavings,
        deliveryFee,
        appliedCoupon,
        couponDiscount,
        grandTotal,
        applyCoupon,
        removeCoupon,
        wishlistIds,
        toggleWishlist,
        isInWishlist,
        selectedLocation,
        setSelectedLocation,
        pincode,
        setPincode,
        isLocationModalOpen,
        setIsLocationModalOpen,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        user,
        isLoggedIn: !!user,
        loginAsDemo,
        logout,
        orders,
        createOrder,
        updateOrderStatus,
        coupons,
        addCoupon,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
