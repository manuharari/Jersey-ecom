
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, Navigate, useParams, useLocation } from 'react-router-dom';
import { useStore } from './store';
import { Product, Category, Brand, HeroSlide, Order, Confederation, PaymentMethod, ProductInventory, ProductSize } from './types';
import { 
  Flame, Ruler, ShoppingCart, X, ArrowRight, ShieldCheck, Mail, 
  Menu, User as UserIcon, LogOut, Package, Settings, Trash2, 
  Edit, Plus, Search, Moon, Sun, Globe, Check, ChevronDown, Save, RotateCcw, Upload, Repeat,
  Star, Truck, ChevronRight, CreditCard, Store, Smartphone
} from 'lucide-react';
import { GROUPS_LIST, TEAMS_DB, TEXTS } from './constants';
import { generateProductDescription } from './services/geminiService';

// --- Helper Functions ---

const getTotalStock = (product: Product): number => {
  let total = 0;
  if (!product.inventory) return 0;
  
  // Sum home inventory
  if (product.inventory.home) {
    Object.values(product.inventory.home).forEach(qty => total += qty);
  }
  // Sum away inventory
  if (product.inventory.away) {
    Object.values(product.inventory.away).forEach(qty => total += qty);
  }
  return total;
};

const getSpecificStock = (product: Product, variant: 'home' | 'away', size: string): number => {
  if (!product.inventory) return 0;
  return product.inventory[variant]?.[size] || 0;
};

// --- Components ---

const HeroCarousel = () => {
  const { siteConfig, language } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % siteConfig.heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [siteConfig.heroSlides.length]);

  if (!siteConfig.heroSlides.length) return null;

  return (
    <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-gray-900 z-0">
      {siteConfig.heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
          <img
            src={slide.url}
            alt={slide.title[language]}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-20 text-white container mx-auto">
            <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase tracking-tight font-display drop-shadow-lg transform transition-all duration-700 translate-y-0">
              {slide.title[language]}
            </h2>
            <p className="text-lg md:text-2xl font-light mb-8 max-w-2xl text-gray-200 drop-shadow-md">
              {slide.subtitle[language]}
            </p>
            <Link 
              to="/category/Men" 
              className="inline-flex items-center bg-wc-green text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-green-700 transition-colors shadow-lg hover:shadow-wc-green/50"
            >
              {TEXTS.hero_cta[language]} <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      ))}
      
      {/* Indicators */}
      <div className="absolute bottom-8 right-8 md:right-12 z-30 flex gap-2">
        {siteConfig.heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'bg-wc-green w-8' : 'bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, openSizeGuide, language } = useStore();
  const [selectedVariant, setSelectedVariant] = useState<'home' | 'away'>('home');

  const totalStock = getTotalStock(product);
  
  // Determine which image to show based on variant
  // If variants exist, use them. Fallback to main image if variant missing.
  const displayImage = product.variants 
    ? (selectedVariant === 'home' ? product.variants.home : product.variants.away)
    : product.image;

  // Fallback if the specific variant image is empty string
  const finalImage = displayImage || product.image;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (totalStock > 0) {
      const productToAdd = { 
        ...product, 
        name: `${product.name} (${selectedVariant === 'home' ? 'Home' : 'Away'})`,
        image: finalImage,
        selectedVariant: selectedVariant
      };
      // Default to 'M' or first available size for quick add, though detail page is better
      addToCart(productToAdd, 'M'); 
    }
  };

  return (
    <Link to={`/product/${product.id}`} className="group bg-white dark:bg-zinc-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-zinc-700 flex flex-col h-full z-10 relative block">
      <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-zinc-900">
        {product.bestSeller && (
          <div className="absolute top-4 left-4 z-10 bg-wc-gold text-black text-xs font-bold px-3 py-1 rounded-full flex items-center shadow-lg">
            <Flame className="w-3 h-3 mr-1 fill-current" /> BEST SELLER
          </div>
        )}
        {totalStock <= 5 && totalStock > 0 && (
          <div className="absolute top-4 right-4 z-10 bg-wc-red text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            LOW STOCK: {totalStock}
          </div>
        )}
        {totalStock === 0 && (
          <div className="absolute inset-0 z-20 bg-black/60 flex items-center justify-center backdrop-blur-sm">
            <span className="text-white font-bold text-xl uppercase tracking-widest border-2 border-white px-6 py-2">Sold Out</span>
          </div>
        )}
        
        <img
          src={finalImage}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Variant Toggle on Card - prevent default to stop navigation */}
        {product.variants && product.variants.away && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex bg-white/90 dark:bg-black/80 rounded-full p-1 shadow-lg z-20 transition-opacity">
            <button 
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSelectedVariant('home'); }}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${selectedVariant === 'home' ? 'bg-wc-green text-white' : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'}`}
            >
              Home
            </button>
            <button 
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSelectedVariant('away'); }}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${selectedVariant === 'away' ? 'bg-wc-green text-white' : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'}`}
            >
              Away
            </button>
          </div>
        )}

        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            openSizeGuide(product.category);
          }}
          className="absolute top-4 right-4 bg-white/90 dark:bg-black/80 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-wc-green hover:text-white z-30"
          title="Size Guide"
        >
          <Ruler className="w-5 h-5" />
        </button>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-bold text-wc-green uppercase tracking-wider">{product.team}</span>
          <span className="text-xs text-gray-400 dark:text-gray-500">{product.brand}</span>
        </div>
        <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white leading-tight font-display">
          {product.name}
          {product.variants && <span className="text-xs font-normal text-gray-500 ml-2">({selectedVariant === 'home' ? 'Home' : 'Away'})</span>}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2 flex-grow">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-zinc-700">
          <span className="text-xl font-bold text-gray-900 dark:text-white">${product.price.toLocaleString()}</span>
          <button
            onClick={handleAddToCart}
            disabled={totalStock === 0}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-colors z-30 relative ${
              totalStock > 0
                ? 'bg-wc-dark text-white hover:bg-wc-green dark:bg-white dark:text-black dark:hover:bg-wc-green dark:hover:text-white'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-zinc-700 dark:text-zinc-500'
            }`}
          >
            <ShoppingCart className="w-4 h-4" /> {TEXTS.add_to_cart[language]}
          </button>
        </div>
      </div>
    </Link>
  );
};

// --- Page Components ---

const ProductDetailPage = () => {
  const { id } = useParams();
  const { products, addToCart, openSizeGuide, language } = useStore();
  const [selectedVariant, setSelectedVariant] = useState<'home' | 'away'>('home');
  const [selectedSize, setSelectedSize] = useState('M');
  
  const product = products.find(p => p.id === id);

  if (!product) return <div className="p-20 text-center dark:text-white">Product not found</div>;

  const displayImage = product.variants 
    ? (selectedVariant === 'home' ? product.variants.home : product.variants.away)
    : product.image;
    
  const finalImage = displayImage || product.image;

  // Stock check for specific variant and size
  const specificStock = getSpecificStock(product, selectedVariant, selectedSize);

  const handleAddToCart = () => {
     if (specificStock > 0) {
      const productToAdd = { 
        ...product, 
        name: `${product.name} (${selectedVariant === 'home' ? 'Home' : 'Away'})`,
        image: finalImage,
        selectedVariant: selectedVariant
      };
      addToCart(productToAdd, selectedSize); 
    }
  };

  const sizes: ProductSize[] = product.category === Category.ACCESSORIES ? ['ONESIZE'] : ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-gray-500 mb-8 dark:text-gray-400">
        <Link to="/" className="hover:text-wc-green">Home</Link>
        <ChevronRight size={16} />
        <Link to={`/category/${product.category}`} className="hover:text-wc-green">{product.category}</Link>
        <ChevronRight size={16} />
        <span className="text-gray-900 dark:text-white font-bold">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 dark:bg-zinc-800 rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-zinc-700 relative">
            <img src={finalImage} alt={product.name} className="w-full h-full object-cover" />
            {product.bestSeller && (
              <div className="absolute top-6 left-6 bg-wc-gold text-black text-sm font-bold px-4 py-2 rounded-full flex items-center shadow-lg">
                <Flame className="w-4 h-4 mr-2 fill-current" /> BEST SELLER
              </div>
            )}
          </div>
          {product.variants && (
             <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setSelectedVariant('home')}
                  className={`rounded-xl overflow-hidden border-2 transition-all ${selectedVariant === 'home' ? 'border-wc-green ring-2 ring-wc-green ring-opacity-50' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <img src={product.variants.home} className="w-full h-32 object-cover" alt="Home" />
                  <div className="bg-gray-100 dark:bg-zinc-800 text-center text-xs font-bold py-2 dark:text-white">HOME KIT</div>
                </button>
                {product.variants.away && (
                  <button 
                    onClick={() => setSelectedVariant('away')}
                    className={`rounded-xl overflow-hidden border-2 transition-all ${selectedVariant === 'away' ? 'border-wc-green ring-2 ring-wc-green ring-opacity-50' : 'border-transparent opacity-70 hover:opacity-100'}`}
                  >
                    <img src={product.variants.away} className="w-full h-32 object-cover" alt="Away" />
                    <div className="bg-gray-100 dark:bg-zinc-800 text-center text-xs font-bold py-2 dark:text-white">AWAY KIT</div>
                  </button>
                )}
             </div>
          )}
        </div>

        {/* Details */}
        <div>
           <div className="flex items-center justify-between mb-2">
             <span className="text-wc-green font-bold uppercase tracking-wider text-sm">{product.brand}</span>
             <div className="flex text-wc-gold">
               <Star size={16} fill="currentColor" />
               <Star size={16} fill="currentColor" />
               <Star size={16} fill="currentColor" />
               <Star size={16} fill="currentColor" />
               <Star size={16} fill="currentColor" />
               <span className="text-gray-400 text-xs ml-2 dark:text-gray-500">(24 reviews)</span>
             </div>
           </div>
           
           <h1 className="text-3xl md:text-5xl font-black font-display text-gray-900 dark:text-white mb-4 leading-tight">
             {product.name}
             {product.variants && <span className="block text-xl text-gray-400 font-normal mt-2">{selectedVariant === 'home' ? 'Home Edition' : 'Away Edition'}</span>}
           </h1>

           <p className="text-2xl font-bold text-gray-900 dark:text-white mb-6">${product.price.toLocaleString()} MXN</p>

           <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8 text-lg">
             {product.description}
           </p>

           <div className="mb-8">
             <div className="flex justify-between items-center mb-3">
               <span className="font-bold dark:text-white">Select Size</span>
               <button onClick={() => openSizeGuide(product.category)} className="text-wc-green text-sm font-bold flex items-center hover:underline">
                 <Ruler size={16} className="mr-1" /> Size Guide
               </button>
             </div>
             <div className="flex gap-3 flex-wrap">
               {sizes.map(size => {
                 const stock = getSpecificStock(product, selectedVariant, size);
                 const disabled = stock === 0;
                 return (
                   <button
                     key={size}
                     onClick={() => !disabled && setSelectedSize(size)}
                     disabled={disabled}
                     className={`w-12 h-12 md:w-14 md:h-14 rounded-lg font-bold flex flex-col items-center justify-center transition-all border-2 relative ${
                       selectedSize === size 
                       ? 'bg-wc-dark text-white border-wc-dark scale-110 dark:bg-wc-green dark:border-wc-green' 
                       : disabled 
                         ? 'bg-gray-100 text-gray-300 border-transparent cursor-not-allowed dark:bg-zinc-800 dark:text-zinc-600'
                         : 'bg-white text-gray-600 border-gray-200 hover:border-wc-dark dark:bg-zinc-900 dark:text-gray-300 dark:border-zinc-700 dark:hover:border-wc-green'
                     }`}
                   >
                     <span>{size}</span>
                     {/* Stock indicator dots could go here, but disabling is clearer */}
                   </button>
                 );
               })}
             </div>
             <div className="mt-2 text-sm">
                {specificStock > 0 ? (
                  <span className={`${specificStock < 5 ? 'text-wc-red font-bold' : 'text-green-600'}`}>
                    {specificStock < 5 ? `Only ${specificStock} left!` : 'In Stock'}
                  </span>
                ) : (
                  <span className="text-red-500 font-bold">Out of Stock</span>
                )}
             </div>
           </div>

           <div className="flex gap-4 mb-8">
             <button 
               onClick={handleAddToCart}
               disabled={specificStock === 0}
               className={`flex-grow py-4 rounded-xl font-bold uppercase tracking-widest shadow-lg transition-all flex items-center justify-center gap-2 ${
                 specificStock > 0 
                 ? 'bg-wc-green text-white hover:bg-green-600 shadow-green-200 dark:shadow-none' 
                 : 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
               }`}
             >
               <ShoppingCart size={20} /> {specificStock > 0 ? TEXTS.add_to_cart[language] : 'Out of Stock'}
             </button>
           </div>

           {/* Shipping Info */}
           <div className="space-y-4 border-t border-gray-100 dark:border-zinc-700 pt-6">
             <div className="flex items-start gap-4">
               <div className="bg-gray-100 dark:bg-zinc-800 p-2 rounded-full">
                 <Truck size={20} className="text-wc-dark dark:text-white" />
               </div>
               <div>
                 <h4 className="font-bold text-sm dark:text-white">Free Shipping</h4>
                 <p className="text-sm text-gray-500">On all orders over $2,500 MXN. Estimated delivery 3-5 business days.</p>
               </div>
             </div>
             <div className="flex items-start gap-4">
               <div className="bg-gray-100 dark:bg-zinc-800 p-2 rounded-full">
                 <RotateCcw size={20} className="text-wc-dark dark:text-white" />
               </div>
               <div>
                 <h4 className="font-bold text-sm dark:text-white">Easy Returns</h4>
                 <p className="text-sm text-gray-500">30-day return policy for unworn items with tags attached.</p>
               </div>
             </div>
             <div className="flex items-start gap-4">
               <div className="bg-gray-100 dark:bg-zinc-800 p-2 rounded-full">
                 <ShieldCheck size={20} className="text-wc-dark dark:text-white" />
               </div>
               <div>
                 <h4 className="font-bold text-sm dark:text-white">Fan Certified Product</h4>
                 <p className="text-sm text-gray-500">Premium quality guaranteed for every fan.</p>
               </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const HomePage = () => {
  const { products, language } = useStore();
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);

  return (
    <>
      <HeroCarousel />
      
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-black uppercase tracking-tight font-display dark:text-white">
            {TEXTS.featured[language]}
          </h2>
          <div className="h-1 flex-grow mx-6 bg-gray-100 dark:bg-zinc-800 rounded-full hidden md:block"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <section className="bg-wc-dark text-white py-20 dark:bg-black relative overflow-hidden">
         {/* Pattern Overlay */}
         <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <ShieldCheck className="w-16 h-16 text-wc-green mx-auto mb-6" />
          <h2 className="text-4xl font-black mb-4 uppercase font-display">{TEXTS.newsletter_title[language]}</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto text-lg">{TEXTS.newsletter_desc[language]}</p>
          <div className="flex flex-col md:flex-row max-w-md mx-auto gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="flex-grow px-6 py-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-wc-green"
            />
            <button className="bg-wc-green px-8 py-4 rounded-lg font-bold hover:bg-green-600 transition-colors uppercase tracking-wider">
              {TEXTS.subscribe[language]}
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

const ProductListingPage = () => {
  const { cat, grp, conf } = useParams();
  const { products, language } = useStore();

  let filteredProducts = products;
  let title = '';

  if (cat) {
    filteredProducts = products.filter(p => p.category === cat);
    title = cat;
  } else if (grp) {
    filteredProducts = products.filter(p => TEAMS_DB.find(t => t.name === p.team)?.group === grp);
    title = `Group ${grp}`;
  } else if (conf) {
    filteredProducts = products.filter(p => p.confederation === conf);
    title = conf;
  }

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <h2 className="text-3xl font-black uppercase mb-8 font-display dark:text-white">{title || 'Products'}</h2>
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 dark:bg-zinc-800/50 rounded-xl border border-dashed border-gray-300 dark:border-zinc-700">
          <p className="text-gray-500 dark:text-gray-400 text-xl">No products found in this collection yet.</p>
          <Link to="/" className="mt-4 inline-block text-wc-green font-bold hover:underline">Return Home</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, language } = useStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
    navigate('/checkout'); // Redirect to checkout usually, or profile
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-zinc-900 px-4">
      <div className="bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-xl max-w-md w-full border border-gray-100 dark:border-zinc-700">
        <h2 className="text-2xl font-bold mb-6 text-center font-display dark:text-white">{TEXTS.login[language]}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white focus:ring-2 focus:ring-wc-green outline-none"
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white focus:ring-2 focus:ring-wc-green outline-none"
              required 
            />
          </div>
          <button type="submit" className="w-full bg-wc-dark dark:bg-wc-green text-white py-4 rounded-lg font-bold hover:bg-opacity-90 transition-colors">
            {TEXTS.login[language]}
          </button>
        </form>
        <p className="mt-4 text-center text-sm dark:text-gray-400">
          New here? <Link to="/signup" className="text-wc-green font-bold hover:underline">Create account</Link>
        </p>
      </div>
    </div>
  );
};

const SignupPage = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const { register, language } = useStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await register(email, name, password);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-zinc-900 px-4">
      <div className="bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-xl max-w-md w-full border border-gray-100 dark:border-zinc-700">
        <h2 className="text-2xl font-bold mb-6 text-center font-display dark:text-white">{TEXTS.signup[language]}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
           <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white focus:ring-2 focus:ring-wc-green outline-none"
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white focus:ring-2 focus:ring-wc-green outline-none"
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white focus:ring-2 focus:ring-wc-green outline-none"
              required 
            />
          </div>
          <button type="submit" className="w-full bg-wc-green text-white py-4 rounded-lg font-bold hover:bg-green-600 transition-colors">
            {TEXTS.signup[language]}
          </button>
        </form>
      </div>
    </div>
  );
};

const CheckoutPage = () => {
  const { cart, user, language, addOrder, clearCart } = useStore();
  const navigate = useNavigate();
  const [address, setAddress] = useState({
    firstName: '', lastName: '', street: '', colonia: '', city: '', state: '', zip: '', phone: ''
  });
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>('card');

  if (!user) return <Navigate to="/login" />;
  if (cart.length === 0) return <div className="p-20 text-center dark:text-white">Cart is empty. <Link to="/" className="text-wc-green font-bold hover:underline">Go shop</Link></div>;

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handlePlaceOrder = () => {
    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      items: [...cart],
      total,
      status: 'Processing',
      shippingAddress: address,
      paymentMethod: selectedPayment,
      customerEmail: user.email
    };
    addOrder(newOrder);
    clearCart();
    navigate('/profile');
  };

  const PaymentOption = ({ method, label, icon: Icon }: { method: PaymentMethod, label: string, icon: React.ElementType }) => (
    <button 
      onClick={() => setSelectedPayment(method)}
      className={`p-4 border-2 rounded-lg flex flex-col items-center justify-center gap-2 transition-all ${
        selectedPayment === method 
        ? 'border-wc-green bg-green-50 text-wc-green dark:bg-green-900/20' 
        : 'border-gray-200 dark:border-zinc-600 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-700'
      }`}
    >
      <Icon size={24} />
      <span className="font-bold text-sm">{label}</span>
    </button>
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-black mb-8 dark:text-white">{TEXTS.checkout[language]}</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 dark:text-white">
              <span className="bg-wc-green text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span> 
              {TEXTS.shipping_address[language]}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <input placeholder="First Name" className="p-3 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white" value={address.firstName} onChange={e => setAddress({...address, firstName: e.target.value})} />
              <input placeholder="Last Name" className="p-3 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white" value={address.lastName} onChange={e => setAddress({...address, lastName: e.target.value})} />
              <input placeholder="Street Address" className="col-span-2 p-3 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white" value={address.street} onChange={e => setAddress({...address, street: e.target.value})} />
              <input placeholder="Colonia" className="p-3 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white" value={address.colonia} onChange={e => setAddress({...address, colonia: e.target.value})} />
              <input placeholder="City" className="p-3 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white" value={address.city} onChange={e => setAddress({...address, city: e.target.value})} />
              <input placeholder="Phone" className="col-span-2 p-3 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white" value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} />
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 dark:text-white">
               <span className="bg-wc-green text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
               {TEXTS.payment_details[language]}
            </h3>
            <div className="grid grid-cols-3 gap-4">
               <PaymentOption method="card" label="Credit/Debit" icon={CreditCard} />
               <PaymentOption method="oxxo" label="OXXO Pay" icon={Store} />
               <PaymentOption method="mercadopago" label="MercadoPago" icon={Smartphone} />
            </div>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-zinc-800/50 p-8 rounded-xl h-fit">
          <h3 className="text-xl font-bold mb-6 dark:text-white">Order Summary</h3>
          <div className="space-y-4 mb-6">
            {cart.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                   <div className="bg-white p-1 rounded border dark:border-zinc-600 dark:bg-zinc-700"><img src={item.image} className="w-10 h-10 object-cover" alt="" /></div>
                   <div>
                      <p className="font-bold text-sm dark:text-white">{item.name}</p>
                      <p className="text-xs text-gray-500">Size: {item.size} | Qty: {item.quantity}</p>
                   </div>
                </div>
                <span className="font-bold dark:text-white">${(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 dark:border-zinc-700 pt-4 flex justify-between items-center text-xl font-black mb-8 dark:text-white">
            <span>Total</span>
            <span>${total.toLocaleString()} MXN</span>
          </div>
          <button onClick={handlePlaceOrder} className="w-full bg-wc-green text-white py-4 rounded-lg font-bold hover:bg-green-600 shadow-lg shadow-green-200 dark:shadow-none transition-colors">
            {TEXTS.place_order[language]}
          </button>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { products, addProduct, removeProduct, updateProduct, siteConfig, updateHeroSlides, language, user } = useStore();
  const [activeTab, setActiveTab] = useState<'inventory' | 'cms'>('inventory');
  
  // State for adding/editing product
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Default inventory state
  const defaultInventory: ProductInventory = { home: {}, away: {} };
  
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '', price: 0, category: Category.MEN, brand: Brand.ADIDAS, description: '', image: '', team: '', confederation: Confederation.CONCACAF, variants: { home: '', away: '' },
    inventory: defaultInventory
  });
  
  // Separate states for home/away images to allow easy editing
  const [homeImage, setHomeImage] = useState('');
  const [awayImage, setAwayImage] = useState('');

  // AI Generation
  const [isGenerating, setIsGenerating] = useState(false);
  
  if (!user?.isAdmin) return <Navigate to="/" />;

  const handleAiGenerate = async () => {
    if (!newProduct.name || !newProduct.team) return;
    setIsGenerating(true);
    const desc = await generateProductDescription(newProduct.name, newProduct.team);
    setNewProduct(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  const handleSaveProduct = () => {
    if (newProduct.name && newProduct.price) {
      // Construct final product with updated variants logic
      const productData = {
        ...newProduct,
        image: homeImage, // Default image is home image
        variants: {
          home: homeImage,
          away: awayImage 
        }
      };

      if (editingId) {
         updateProduct({ ...productData, id: editingId } as Product);
         setEditingId(null);
      } else {
         addProduct({ ...productData, id: `prod-${Date.now()}` } as Product);
      }
      // Reset
      resetForm();
    }
  };

  const resetForm = () => {
    setNewProduct({ name: '', price: 0, category: Category.MEN, brand: Brand.ADIDAS, description: '', image: '', team: '', confederation: Confederation.CONCACAF, variants: { home: '', away: '' }, inventory: defaultInventory });
    setHomeImage('');
    setAwayImage('');
    setEditingId(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'home' | 'away') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (type === 'home') setHomeImage(reader.result as string);
        else setAwayImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditClick = (product: Product) => {
    setNewProduct(product);
    // Populate local state for images
    setHomeImage(product.variants?.home || product.image || '');
    setAwayImage(product.variants?.away || '');
    setEditingId(product.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateInventory = (variant: 'home' | 'away', size: string, qty: number) => {
    setNewProduct(prev => ({
      ...prev,
      inventory: {
        ...prev.inventory!,
        [variant]: {
          ...prev.inventory![variant],
          [size]: qty
        }
      }
    }));
  };

  const sizes: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'ONESIZE'];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h2 className="text-3xl font-black uppercase font-display dark:text-white">{TEXTS.admin_dashboard[language]}</h2>
        <div className="flex gap-2">
           <button onClick={() => setActiveTab('inventory')} className={`px-4 py-2 rounded-lg font-bold ${activeTab === 'inventory' ? 'bg-wc-dark text-white' : 'bg-gray-100 text-gray-600'}`}>Inventory</button>
           <button onClick={() => setActiveTab('cms')} className={`px-4 py-2 rounded-lg font-bold ${activeTab === 'cms' ? 'bg-wc-dark text-white' : 'bg-gray-100 text-gray-600'}`}>Website Editor</button>
        </div>
      </div>

      {activeTab === 'inventory' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
             {products.map(p => {
               const stock = getTotalStock(p);
               return (
                 <div key={p.id} className="bg-white dark:bg-zinc-800 p-4 rounded-lg shadow border border-gray-100 dark:border-zinc-700 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <img src={p.image} className="w-12 h-12 rounded object-cover" alt={p.name} />
                      <div>
                        <h4 className="font-bold dark:text-white">{p.name}</h4>
                        <p className="text-sm text-gray-500">Total Stock: {stock} | ${p.price}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleEditClick(p)} className="p-2 text-blue-600 hover:bg-blue-50 rounded"><Edit className="w-5 h-5" /></button>
                      <button onClick={() => removeProduct(p.id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-5 h-5" /></button>
                    </div>
                 </div>
               );
             })}
          </div>
          <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow h-fit border border-gray-100 dark:border-zinc-700 sticky top-24">
            <div className="flex justify-between items-center mb-4">
               <h3 className="font-bold text-xl dark:text-white">{editingId ? 'Edit Product' : TEXTS.add_product[language]}</h3>
               {editingId && <button onClick={resetForm} className="text-sm text-red-500 flex items-center gap-1"><X size={14}/> Cancel</button>}
            </div>
            <div className="space-y-3">
              <input className="w-full p-2 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white" placeholder="Name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
              <input className="w-full p-2 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white" placeholder="Team" value={newProduct.team} onChange={e => setNewProduct({...newProduct, team: e.target.value})} />
              <div className="flex gap-2">
                 <input className="w-1/2 p-2 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white" type="number" placeholder="Price" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} />
                 {/* Stock is now detailed below */}
              </div>
              <div className="flex gap-2">
                <select 
                  className="w-1/2 p-2 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white"
                  value={newProduct.category}
                  onChange={e => setNewProduct({...newProduct, category: e.target.value as Category})}
                >
                   {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select 
                  className="w-1/2 p-2 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white"
                  value={newProduct.brand}
                  onChange={e => setNewProduct({...newProduct, brand: e.target.value as Brand})}
                >
                   {Object.values(Brand).map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>

              {/* Stock Matrix */}
              <div className="border-t border-b border-gray-200 dark:border-zinc-700 py-3 my-2">
                 <h4 className="text-xs font-bold uppercase mb-2 dark:text-white">Stock Inventory Matrix</h4>
                 <div className="grid grid-cols-4 gap-2 mb-2">
                   <div className="col-span-4 text-xs font-bold text-wc-green">Home Kit Stock</div>
                   {sizes.slice(0, 6).map(size => (
                     <div key={`home-${size}`} className="flex flex-col">
                        <span className="text-[10px] text-gray-500 dark:text-gray-400">{size}</span>
                        <input 
                          type="number" 
                          className="p-1 border text-sm rounded w-full dark:bg-zinc-700 dark:border-zinc-600 dark:text-white"
                          value={newProduct.inventory?.home?.[size] || 0}
                          onChange={(e) => updateInventory('home', size, parseInt(e.target.value))}
                        />
                     </div>
                   ))}
                 </div>
                 <div className="grid grid-cols-4 gap-2">
                   <div className="col-span-4 text-xs font-bold text-blue-500">Away Kit Stock</div>
                   {sizes.slice(0, 6).map(size => (
                     <div key={`away-${size}`} className="flex flex-col">
                        <span className="text-[10px] text-gray-500 dark:text-gray-400">{size}</span>
                        <input 
                          type="number" 
                          className="p-1 border text-sm rounded w-full dark:bg-zinc-700 dark:border-zinc-600 dark:text-white"
                          value={newProduct.inventory?.away?.[size] || 0}
                          onChange={(e) => updateInventory('away', size, parseInt(e.target.value))}
                        />
                     </div>
                   ))}
                 </div>
              </div>
              
              {/* Image Input Section */}
              <div className="space-y-4 pt-2 border-t dark:border-zinc-700">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Home Kit Image (Main)</label>
                  <div className="flex gap-2 mb-2">
                     <input className="flex-grow p-2 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white text-sm" placeholder="URL..." value={homeImage} onChange={e => setHomeImage(e.target.value)} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">OR</span>
                    <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 dark:bg-zinc-700 dark:hover:bg-zinc-600 px-3 py-1 rounded text-xs flex items-center gap-1 dark:text-white text-gray-900">
                      <Upload size={12} /> Upload File
                      <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'home')} className="hidden" />
                    </label>
                  </div>
                  {homeImage && (
                    <div className="mt-2">
                       <img src={homeImage} alt="Preview" className="h-16 w-16 object-cover rounded border dark:border-zinc-600" />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Away Kit Image (Optional)</label>
                  <div className="flex gap-2 mb-2">
                     <input className="flex-grow p-2 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white text-sm" placeholder="URL..." value={awayImage} onChange={e => setAwayImage(e.target.value)} />
                  </div>
                   <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">OR</span>
                    <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 dark:bg-zinc-700 dark:hover:bg-zinc-600 px-3 py-1 rounded text-xs flex items-center gap-1 dark:text-white text-gray-900">
                      <Upload size={12} /> Upload File
                      <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'away')} className="hidden" />
                    </label>
                  </div>
                  {awayImage && (
                    <div className="mt-2">
                       <img src={awayImage} alt="Preview" className="h-16 w-16 object-cover rounded border dark:border-zinc-600" />
                    </div>
                  )}
                </div>
              </div>

              <textarea className="w-full p-2 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white h-24" placeholder="Description" value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} />
              
              <button 
                onClick={handleAiGenerate}
                disabled={isGenerating || !newProduct.name || !newProduct.team}
                className="w-full text-xs bg-purple-100 text-purple-700 py-2 rounded font-bold flex items-center justify-center gap-1 hover:bg-purple-200 disabled:opacity-50"
              >
                {isGenerating ? 'Thinking...' : '✨ Auto-Generate Description with Gemini'}
              </button>
              
              <button 
                onClick={handleSaveProduct} 
                className={`w-full text-white py-3 rounded font-bold transition-colors flex items-center justify-center gap-2 ${editingId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-wc-green hover:bg-green-600'}`}
              >
                {editingId ? <><Save size={18} /> Update Product</> : <><Plus size={18} /> Add Product</>}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <h3 className="text-xl font-bold dark:text-white">Hero Slider Configuration</h3>
          {siteConfig.heroSlides.map((slide, idx) => (
             <div key={slide.id} className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow flex flex-col md:flex-row gap-6 items-start border border-gray-100 dark:border-zinc-700">
                <div className="w-full md:w-64 space-y-2">
                   <img src={slide.url} className="w-full h-32 object-cover rounded bg-gray-100" alt="Slide" />
                   <div className="text-xs font-bold text-gray-500">Image Source</div>
                   <input 
                      className="w-full p-2 border border-gray-300 rounded text-xs bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white" 
                      placeholder="URL..."
                      value={slide.url} 
                      onChange={(e) => {
                        const newSlides = [...siteConfig.heroSlides];
                        newSlides[idx].url = e.target.value;
                        updateHeroSlides(newSlides);
                      }} 
                   />
                   <div className="flex items-center gap-2">
                     <span className="text-xs text-gray-400">OR</span>
                     <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 dark:bg-zinc-700 dark:hover:bg-zinc-600 px-3 py-1 rounded text-xs flex items-center gap-1 w-full justify-center dark:text-white text-gray-900">
                        <Upload size={12} /> Upload
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                const newSlides = [...siteConfig.heroSlides];
                                newSlides[idx].url = reader.result as string;
                                updateHeroSlides(newSlides);
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                     </label>
                   </div>
                </div>
                <div className="flex-grow space-y-4 w-full">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-gray-500 uppercase">English Title</label>
                        <input className="w-full p-2 border border-gray-300 rounded font-bold bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white" value={slide.title.en} onChange={(e) => {
                          const newSlides = [...siteConfig.heroSlides];
                          newSlides[idx].title.en = e.target.value;
                          updateHeroSlides(newSlides);
                        }} />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-500 uppercase">Spanish Title</label>
                        <input className="w-full p-2 border border-gray-300 rounded font-bold bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white" value={slide.title.es} onChange={(e) => {
                          const newSlides = [...siteConfig.heroSlides];
                          newSlides[idx].title.es = e.target.value;
                          updateHeroSlides(newSlides);
                        }} />
                      </div>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                         <label className="text-xs font-bold text-gray-500 uppercase">English Subtitle</label>
                         <input className="w-full p-2 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white" value={slide.subtitle.en} onChange={(e) => {
                            const newSlides = [...siteConfig.heroSlides];
                            newSlides[idx].subtitle.en = e.target.value;
                            updateHeroSlides(newSlides);
                          }} />
                      </div>
                      <div>
                         <label className="text-xs font-bold text-gray-500 uppercase">Spanish Subtitle</label>
                         <input className="w-full p-2 border border-gray-300 rounded bg-white text-gray-900 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white" value={slide.subtitle.es} onChange={(e) => {
                            const newSlides = [...siteConfig.heroSlides];
                            newSlides[idx].subtitle.es = e.target.value;
                            updateHeroSlides(newSlides);
                          }} />
                      </div>
                   </div>
                </div>
             </div>
          ))}
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded text-sm text-blue-800 dark:text-blue-300 flex items-center gap-2">
             <RotateCcw size={16} />
             <span>Changes to sliders are saved automatically.</span>
          </div>
        </div>
      )}
    </div>
  );
};

const SupportPage = () => {
  const { topic } = useParams();
  const { language } = useStore();
  
  const content = {
    'order-status': {
      title: 'Order Status',
      body: 'To check your order status, please visit your profile page or check the email confirmation sent to you upon purchase. Tracking numbers are typically generated within 24-48 hours of shipment.'
    },
    'size-guide': {
      title: 'Size Guide',
      body: 'We offer a dynamic size guide on each product page. Simply click the ruler icon on any product card or the "Size Guide" link on the product details page. Our sizes range from XS to XXL.'
    },
    'returns': {
      title: 'Returns & Exchanges',
      body: 'We accept returns within 30 days of purchase for items that are unworn, unwashed, and have original tags attached. Customized jerseys (with specific player names or numbers) are final sale unless defective.'
    }
  };

  const info = content[topic as keyof typeof content] || { title: 'Support', body: 'How can we help you today? Please contact support@mundialfifa2026.com.' };

  return (
    <div className="container mx-auto px-4 py-16 min-h-[60vh]">
      <div className="max-w-2xl mx-auto bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-zinc-700">
        <h1 className="text-3xl font-black mb-6 dark:text-white font-display uppercase">{info.title}</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
          {info.body}
        </p>
        <div className="mt-8 pt-8 border-t border-gray-100 dark:border-zinc-700">
           <Link to="/" className="text-wc-green font-bold flex items-center gap-2 hover:underline">
             <ArrowRight size={16} className="rotate-180" /> Back to Store
           </Link>
        </div>
      </div>
    </div>
  );
};

const Header = () => {
  const { cart, toggleCart, language, setLanguage, isDarkMode, toggleDarkMode, user, logout } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header className="sticky top-0 z-[100] bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-gray-100 dark:border-zinc-800">
        <div className="bg-wc-dark text-white text-[10px] md:text-xs py-2 text-center font-bold tracking-widest uppercase">
          Free shipping on all qualified orders over $2500 MXN
        </div>
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          
          {/* Left: Logo */}
          <div className="flex items-center gap-4 md:gap-6">
            <button className="lg:hidden p-2 dark:text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
               <Menu />
            </button>
            <Link to="/" className="flex items-center gap-2 group" onClick={() => setIsMobileMenuOpen(false)}>
              <div className="bg-gradient-to-br from-wc-green to-teal-600 text-white p-2 rounded-lg transform group-hover:rotate-3 transition-transform">
                <Globe size={24} strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-lg md:text-xl font-black tracking-tighter leading-none dark:text-white">MUNDIAL<span className="text-wc-green">26</span></h1>
                <p className="text-[10px] font-bold text-gray-400 tracking-[0.2em] uppercase hidden md:block">Fan Store</p>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-8 ml-8">
              <div className="relative group">
                <button className="font-bold text-sm uppercase tracking-wide hover:text-wc-green py-6 dark:text-gray-300 flex items-center gap-1">Shop <ChevronDown size={12}/></button>
                <div className="absolute top-full left-0 w-48 bg-white dark:bg-zinc-800 shadow-xl rounded-b-xl border-t-2 border-wc-green opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                  <div className="py-2">
                    {['Men', 'Women', 'Kids', 'Accessories'].map((cat) => (
                      <Link key={cat} to={`/category/${cat}`} className="block px-6 py-3 text-sm font-bold hover:bg-gray-50 dark:hover:bg-zinc-700 dark:text-gray-200">
                        {TEXTS[`nav_${cat.toLowerCase()}` as keyof typeof TEXTS]?.[language] || cat}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="relative group">
                <button className="font-bold text-sm uppercase tracking-wide hover:text-wc-green py-6 dark:text-gray-300 flex items-center gap-1">Groups <ChevronDown size={12}/></button>
                <div className="absolute top-full left-0 w-64 bg-white dark:bg-zinc-800 shadow-xl rounded-b-xl border-t-2 border-wc-green opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 grid grid-cols-4 p-4 gap-2">
                  {GROUPS_LIST.map(g => (
                    <Link key={g} to={`/group/${g}`} className="flex items-center justify-center w-10 h-10 rounded bg-gray-50 hover:bg-wc-green hover:text-white font-bold transition-colors dark:bg-zinc-700 dark:text-white">
                      {g}
                    </Link>
                  ))}
                </div>
              </div>

               <div className="relative group">
                <button className="font-bold text-sm uppercase tracking-wide hover:text-wc-green py-6 dark:text-gray-300 flex items-center gap-1">Confederations <ChevronDown size={12}/></button>
                <div className="absolute top-full left-0 w-56 bg-white dark:bg-zinc-800 shadow-xl rounded-b-xl border-t-2 border-wc-green opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                  {Object.values(Confederation).map(c => (
                     <Link key={c} to={`/confederation/${c}`} className="block px-6 py-3 text-sm font-bold hover:bg-gray-50 dark:hover:bg-zinc-700 dark:text-gray-200">{c}</Link>
                  ))}
                </div>
              </div>
            </nav>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <button onClick={() => setLanguage(language === 'en' ? 'es' : 'en')} className="font-bold text-xs bg-gray-100 dark:bg-zinc-800 dark:text-white px-3 py-1 rounded-full hover:bg-gray-200 transition-colors">
              {language.toUpperCase()}
            </button>
            
            <button onClick={toggleDarkMode} className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full dark:text-white transition-colors">
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {user ? (
              <div className="relative group hidden md:block">
                 <button className="flex items-center gap-2 font-bold text-sm dark:text-white hover:text-wc-green">
                   <UserIcon size={20} />
                   <span className="hidden md:inline">{user.name}</span>
                 </button>
                 <div className="absolute top-full right-0 w-48 bg-white dark:bg-zinc-800 shadow-xl rounded-xl border border-gray-100 dark:border-zinc-700 mt-2 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    {user.isAdmin && <Link to="/admin" className="block px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-zinc-700 rounded dark:text-white font-bold">Admin Dashboard</Link>}
                    <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-zinc-700 rounded dark:text-white">Order History</Link>
                    <button onClick={logout} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 rounded font-bold">Log Out</button>
                 </div>
              </div>
            ) : (
              <Link to="/login" className="hidden md:flex items-center gap-2 font-bold text-sm hover:text-wc-green dark:text-white">
                <UserIcon size={20} /> {TEXTS.login[language]}
              </Link>
            )}

            <button onClick={toggleCart} className="relative p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors group">
              <ShoppingCart size={24} className="group-hover:text-wc-green dark:text-white" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-wc-red text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white dark:border-zinc-900 animate-bounce">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
           <div className="lg:hidden absolute top-full left-0 w-full bg-white dark:bg-zinc-900 border-t border-gray-100 dark:border-zinc-800 shadow-2xl overflow-y-auto max-h-[calc(100vh-80px)] p-4 pb-20 animate-slideDown">
              <div className="space-y-6">
                <div>
                   <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Categories</h4>
                   <div className="space-y-2">
                    {['Men', 'Women', 'Kids', 'Accessories'].map((cat) => (
                      <Link key={cat} to={`/category/${cat}`} className="block py-2 text-lg font-bold dark:text-white" onClick={() => setIsMobileMenuOpen(false)}>
                        {TEXTS[`nav_${cat.toLowerCase()}` as keyof typeof TEXTS]?.[language] || cat}
                      </Link>
                    ))}
                   </div>
                </div>
                <div>
                   <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Confederations</h4>
                   <div className="grid grid-cols-2 gap-2">
                      {Object.values(Confederation).map(c => (
                         <Link key={c} to={`/confederation/${c}`} className="block py-2 text-sm font-bold text-gray-600 dark:text-gray-300" onClick={() => setIsMobileMenuOpen(false)}>{c}</Link>
                      ))}
                   </div>
                </div>
                <div className="pt-4 border-t border-gray-100 dark:border-zinc-800">
                   {user ? (
                     <>
                       <div className="flex items-center gap-3 mb-4">
                         <div className="w-10 h-10 bg-wc-green rounded-full flex items-center justify-center text-white font-bold">{user.name[0]}</div>
                         <div>
                           <p className="font-bold dark:text-white">{user.name}</p>
                           <p className="text-xs text-gray-500">{user.email}</p>
                         </div>
                       </div>
                       {user.isAdmin && <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-wc-green font-bold">Admin Dashboard</Link>}
                       <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 dark:text-white">Order History</Link>
                       <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="block w-full text-left py-2 text-red-500 font-bold">Log Out</button>
                     </>
                   ) : (
                      <div className="flex flex-col gap-3">
                        <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="w-full bg-gray-100 dark:bg-zinc-800 dark:text-white py-3 rounded-lg text-center font-bold">Login</Link>
                        <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)} className="w-full bg-wc-dark text-white py-3 rounded-lg text-center font-bold">Sign Up</Link>
                      </div>
                   )}
                </div>
              </div>
           </div>
        )}
    </header>
  );
};

const CartDrawer = () => {
  const { cart, removeFromCart, toggleCart, isCartOpen, language, user } = useStore();
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={toggleCart} />
      <div className="relative w-full max-w-md bg-white dark:bg-zinc-900 h-full shadow-2xl flex flex-col animate-slideIn">
        <div className="p-6 border-b border-gray-100 dark:border-zinc-800 flex items-center justify-between">
          <h2 className="text-xl font-black uppercase font-display dark:text-white">{TEXTS.cart[language]} ({cart.length})</h2>
          <button onClick={toggleCart} className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full dark:text-white"><X size={24} /></button>
        </div>
        
        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <ShoppingCart size={48} className="mx-auto mb-4 opacity-20" />
              <p>{TEXTS.empty_cart[language]}</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.id}-${item.size}-${item.selectedVariant || 'default'}`} className="flex gap-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-gray-50" />
                <div className="flex-grow">
                  <h4 className="font-bold text-sm mb-1 dark:text-white">{item.name}</h4>
                  <p className="text-xs text-gray-500 mb-2">Size: {item.size} | Qty: {item.quantity}</p>
                  <p className="font-bold text-wc-green">${item.price.toLocaleString()}</p>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 self-start"><X size={16} /></button>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-gray-50 dark:bg-zinc-800 border-t border-gray-100 dark:border-zinc-700">
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-500 font-bold uppercase text-sm">{TEXTS.total[language]}</span>
            <span className="text-2xl font-black dark:text-white">${total.toLocaleString()}</span>
          </div>
          <button 
            onClick={() => {
              toggleCart();
              navigate(user ? '/checkout' : '/login');
            }}
            disabled={cart.length === 0}
            className="w-full bg-wc-dark dark:bg-wc-green text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {TEXTS.checkout[language]}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

const App = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-900 transition-colors duration-300">
      <Header />
      <CartDrawer />
      
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          
          <Route path="/product/:id" element={<ProductDetailPage />} />
          
          <Route path="/category/:cat" element={<ProductListingPage />} />
          <Route path="/group/:grp" element={<ProductListingPage />} />
          <Route path="/confederation/:conf" element={<ProductListingPage />} />
          
          <Route path="/support/:topic" element={<SupportPage />} />
          
          <Route path="/profile" element={
             <div className="container mx-auto px-4 py-12 min-h-screen">
               <h2 className="text-3xl font-black mb-6 dark:text-white">Order History</h2>
               <div className="bg-gray-50 dark:bg-zinc-800 p-8 rounded-xl text-center">
                  <Package size={48} className="mx-auto mb-4 text-gray-400" />
                  <p className="dark:text-gray-400 text-lg font-bold">No orders yet</p>
                  <p className="text-sm text-gray-500 mb-4">Once you checkout, your gear will appear here.</p>
                  <Link to="/" className="text-wc-green font-bold hover:underline">Start Shopping</Link>
               </div>
             </div>
          } />
        </Routes>
      </main>

      <footer className="bg-wc-dark text-white py-12 border-t border-white/10 mt-auto">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-black text-xl mb-4 font-display">MUNDIAL<span className="text-wc-green">26</span></h3>
            <p className="text-gray-400 text-sm">Premium destination for World Cup 2026 gear. Mexico, USA, Canada.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase text-sm tracking-wider text-gray-300">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/category/Men" className="hover:text-white">Men's Jerseys</Link></li>
              <li><Link to="/category/Women" className="hover:text-white">Women's Kits</Link></li>
              <li><Link to="/category/Kids" className="hover:text-white">Youth</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase text-sm tracking-wider text-gray-300">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/support/order-status" className="hover:text-white">Order Status</Link></li>
              <li><Link to="/support/size-guide" className="hover:text-white">Size Guide</Link></li>
              <li><Link to="/support/returns" className="hover:text-white">Returns</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase text-sm tracking-wider text-gray-300">Secure Payment</h4>
            <div className="flex gap-2 opacity-50">
               <div className="w-10 h-6 bg-white rounded"></div>
               <div className="w-10 h-6 bg-white rounded"></div>
               <div className="w-10 h-6 bg-white rounded"></div>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-xs text-gray-500">
          © 2026 mundialfifa2026.com. All rights reserved. Fan store. Not affiliated with the organizers.
        </div>
      </footer>
    </div>
  );
};

export default App;
