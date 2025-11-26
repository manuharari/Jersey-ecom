import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { CartItem, Language, Product, User, Order, Category, HeroSlide, SiteConfig, ProductInventory } from './types';
import { PRODUCTS as INITIAL_PRODUCTS, CAROUSEL_IMAGES } from './constants';

interface StoreContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  
  // Product Management
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  removeProduct: (id: string) => void;

  // Content Management (CMS)
  siteConfig: SiteConfig;
  updateHeroSlides: (slides: HeroSlide[]) => void;

  // Cart Management
  cart: CartItem[];
  addToCart: (product: Product & { selectedVariant?: 'home' | 'away' }, size: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  toggleCart: () => void;

  // Auth & User
  user: User | null;
  login: (email: string, password?: string) => Promise<boolean>;
  register: (email: string, name: string, password?: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  addOrder: (order: Order) => void;

  // UI State
  activeSizeGuideCategory: Category | null;
  openSizeGuide: (category: Category) => void;
  closeSizeGuide: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>({
    heroSlides: CAROUSEL_IMAGES,
    logoText: 'mundialfifa2026.com'
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeSizeGuideCategory, setActiveSizeGuideCategory] = useState<Category | null>(null);

  // Apply dark mode class to html element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Simulate Auto-Save Cart to User Profile
  useEffect(() => {
    if (user && cart.length > 0) {
      console.log(`Auto-saving cart for ${user.email}...`);
    }
  }, [cart, user]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  // --- Product Actions ---
  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const removeProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // --- Content Actions ---
  const updateHeroSlides = (slides: HeroSlide[]) => {
    setSiteConfig(prev => ({ ...prev, heroSlides: slides }));
  };

  // --- Cart Actions ---
  const addToCart = (product: Product & { selectedVariant?: 'home' | 'away' }, size: string) => {
    setCart(prev => {
      // Check existing item with same ID, Size AND Variant
      const variant = product.selectedVariant || 'home';
      const existing = prev.find(item => item.id === product.id && item.size === size && (item.selectedVariant || 'home') === variant);
      
      if (existing) {
        return prev.map(item => 
          item.id === product.id && item.size === size && (item.selectedVariant || 'home') === variant
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, size, selectedVariant: variant }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  // --- Auth Actions ---
  const login = async (email: string): Promise<boolean> => {
    // Simple mock login. In reality, check backend.
    const isAdmin = email.toLowerCase().includes('admin');
    
    const mockUser: User = {
      email,
      name: email.split('@')[0],
      isAdmin: isAdmin,
      savedCart: [], 
      receiveReminders: true,
      orders: [] 
    };
    setUser(mockUser);
    return true;
  };

  const register = async (email: string, name: string): Promise<boolean> => {
    // Simple mock register
    const newUser: User = {
      email,
      name,
      isAdmin: false,
      receiveReminders: true,
      orders: []
    };
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    setCart([]); 
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  const addOrder = (order: Order) => {
    if (user) {
      const updatedOrders = [order, ...(user.orders || [])];
      setUser({ ...user, orders: updatedOrders });
    }
    
    // Reduce Stock for specific variant and size
    order.items.forEach(item => {
      setProducts(currentProducts => 
        currentProducts.map(p => {
          if (p.id === item.id) {
            const variant = item.selectedVariant || 'home';
            const size = item.size;
            
            // Safety check for inventory existence
            const currentStock = p.inventory?.[variant]?.[size] || 0;
            const newStock = Math.max(0, currentStock - item.quantity);
            
            return {
              ...p,
              inventory: {
                ...p.inventory,
                [variant]: {
                  ...p.inventory[variant],
                  [size]: newStock
                }
              }
            };
          }
          return p;
        })
      );
    });
  };

  const openSizeGuide = (category: Category) => {
    setActiveSizeGuideCategory(category);
  };

  const closeSizeGuide = () => {
    setActiveSizeGuideCategory(null);
  };

  return (
    <StoreContext.Provider value={{ 
      language, setLanguage, isDarkMode, toggleDarkMode,
      products, addProduct, updateProduct, removeProduct,
      siteConfig, updateHeroSlides,
      cart, addToCart, removeFromCart, clearCart, isCartOpen, toggleCart,
      user, login, register, logout, updateUser, addOrder,
      activeSizeGuideCategory, openSizeGuide, closeSizeGuide
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};