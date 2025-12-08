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
  
  const displayImage = product.variants 
    ? (selectedVariant === 'home' ? product.variants.home : product.variants.away)
    : product.image;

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
      <div className="flex items-center text-sm text-gray-500 mb-8 dark:text-gray-400">
        <Link to="/" className="hover:text-wc-green">Home</Link>
        <ChevronRight size={16} />
        <Link to={`/category/${product.category}`} className="hover:text-wc-green">{product.category}</Link>
        <ChevronRight size={16} />
        <span className="text-gray-900 dark:text-white font-bold">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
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
  let groupTeams: any[] = [];
  let confederationTeams: any[] = [];

  if (cat) {
    filteredProducts = products.filter(p => p.category === cat);
    title = cat;
  } else if (grp) {
    groupTeams = TEAMS_DB.filter(t => t.group === grp);
    const teamNames = groupTeams.map(t => t.name);
    filteredProducts = products.filter(p => teamNames.includes(p.team));
    title = `Group ${grp}`;
  } else if (conf) {
    confederationTeams = TEAMS_DB.filter(t => t.confederation === conf);
    filteredProducts = products.filter(p => p.confederation === conf);
    title = conf;
  }

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <h2 className="text-3xl font-black uppercase mb-8 font-display dark:text-white">{title || 'Products'}</h2>
      
      {/* Group Info Table */}
      {grp && groupTeams.length > 0 && (
        <div className="mb-12 bg-white dark:bg-zinc-800 rounded-xl shadow-lg border border-gray-100 dark:border-zinc-700 overflow-hidden">
           <div className="bg-wc-green p-4 text-white font-bold text-lg">Group {grp} Standings (Simulation)</div>
           <table className="w-full text-left">
              <thead>
                 <tr className="bg-gray-50 dark:bg-zinc-700 text-xs text-gray-500 uppercase">
                    <th className="p-4">Team</th>
                    <th className="p-4">Confederation</th>
                    <th className="p-4">Status</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-700">
                 {groupTeams.map(team => (
                    <tr key={team.name} className="dark:text-gray-300">
                       <td className="p-4 flex items-center gap-3">
                          <img src={team.flagUrl} alt={team.name} className="w-8 h-6 object-cover shadow-sm rounded-sm" />
                          <span className="font-bold">{team.name}</span>
                       </td>
                       <td className="p-4">{team.confederation}</td>
                       <td className="p-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-bold ${team.status === 'Host' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                            {team.status}
                          </span>
                       </td>
                    </tr>
                 ))}
              </tbody>
           </table>
        </div>
      )}

      {/* Confederation Info Grid */}
      {conf && confederationTeams.length > 0 && (
         <div className="mb-12">
            <h3 className="text-xl font-bold mb-4 dark:text-white">Qualified Teams</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
               {confederationTeams.map(team => (
                  <div key={team.name} className="bg-white dark:bg-zinc-800 p-3 rounded-lg shadow flex items-center gap-3 border border-gray-100 dark:border-zinc-700">
                     <img src={team.flagUrl} alt={team.name} className="w-8 h-6 object-cover rounded shadow-sm" />
                     <div>
                       <div className="text-sm font-bold dark:text-white leading-tight">{team.name}</div>
                       <div className="text-[10px] text-gray-500">Group {team.group}</div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      )}

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 dark:bg-zinc-800/50 rounded-xl border border-dashed border-gray-300 dark:border-zinc-700">
          <p className="text-gray-500 dark:text-gray-400 mb-4">No products found for this section yet.</p>
          <Link to="/" className="text-wc-green font-bold hover:underline">Return Home</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

const CartDrawer = () => {
  const { cart, removeFromCart, clearCart, isCartOpen, toggleCart, language } = useStore();
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={toggleCart} />
      <div className="relative w-full max-w-md bg-white dark:bg-zinc-900 h-full shadow-2xl flex flex-col animate-slide-in">
        <div className="p-6 flex items-center justify-between border-b border-gray-100 dark:border-zinc-800">
          <h2 className="text-xl font-black uppercase font-display dark:text-white">{TEXTS.cart[language]} ({cart.length})</h2>
          <button onClick={toggleCart} className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full dark:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-20 opacity-50">
              <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-zinc-700" />
              <p className="dark:text-gray-400">{TEXTS.empty_cart[language]}</p>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map(item => (
                <div key={`${item.id}-${item.size}-${item.selectedVariant}`} className="flex gap-4">
                  <div className="w-20 h-20 bg-gray-100 dark:bg-zinc-800 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-bold text-sm dark:text-white">{item.name}</h4>
                    <p className="text-xs text-gray-500 mb-1">Size: {item.size}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-wc-green">${item.price.toLocaleString()}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-xs text-gray-500">Qty: {item.quantity}</span>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 bg-gray-50 dark:bg-zinc-800/50 border-t border-gray-100 dark:border-zinc-800">
            <div className="flex justify-between items-center mb-6">
              <span className="font-bold text-gray-600 dark:text-gray-400">{TEXTS.total[language]}</span>
              <span className="text-2xl font-black dark:text-white">${total.toLocaleString()}</span>
            </div>
            <button 
              onClick={() => { toggleCart(); navigate('/checkout'); }}
              className="w-full bg-wc-green text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-green-600 transition-colors shadow-lg shadow-green-200 dark:shadow-none flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-5 h-5" /> {TEXTS.checkout[language]}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const SizeGuideModal = () => {
  const { activeSizeGuideCategory, closeSizeGuide, language } = useStore();
  if (!activeSizeGuideCategory) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeSizeGuide} />
      <div className="relative bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl max-w-2xl w-full p-8 animate-fade-in overflow-hidden">
        <button onClick={closeSizeGuide} className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full dark:text-white">
          <X className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-3 mb-6">
          <Ruler className="w-8 h-8 text-wc-green" />
          <h2 className="text-2xl font-black uppercase font-display dark:text-white">{TEXTS.brand_size_guide[language]}</h2>
        </div>
        <p className="text-gray-500 mb-6 dark:text-gray-400">{TEXTS.select_brand[language]}</p>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left dark:text-gray-300">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-zinc-800 dark:text-gray-400">
              <tr>
                <th className="px-6 py-3">Size</th>
                <th className="px-6 py-3">Chest (cm)</th>
                <th className="px-6 py-3">Waist (cm)</th>
                <th className="px-6 py-3">Hips (cm)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white border-b dark:bg-zinc-900 dark:border-zinc-800">
                <td className="px-6 py-4 font-bold">XS</td>
                <td className="px-6 py-4">82-87</td>
                <td className="px-6 py-4">71-75</td>
                <td className="px-6 py-4">82-86</td>
              </tr>
              <tr className="bg-white border-b dark:bg-zinc-900 dark:border-zinc-800">
                <td className="px-6 py-4 font-bold">S</td>
                <td className="px-6 py-4">88-94</td>
                <td className="px-6 py-4">76-82</td>
                <td className="px-6 py-4">87-93</td>
              </tr>
              <tr className="bg-white border-b dark:bg-zinc-900 dark:border-zinc-800">
                <td className="px-6 py-4 font-bold">M</td>
                <td className="px-6 py-4">95-102</td>
                <td className="px-6 py-4">83-90</td>
                <td className="px-6 py-4">94-101</td>
              </tr>
              <tr className="bg-white border-b dark:bg-zinc-900 dark:border-zinc-800">
                <td className="px-6 py-4 font-bold">L</td>
                <td className="px-6 py-4">103-111</td>
                <td className="px-6 py-4">91-99</td>
                <td className="px-6 py-4">102-110</td>
              </tr>
              <tr className="bg-white dark:bg-zinc-900">
                <td className="px-6 py-4 font-bold">XL</td>
                <td className="px-6 py-4">112-121</td>
                <td className="px-6 py-4">100-109</td>
                <td className="px-6 py-4">111-119</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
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
    if (await login(email, password)) {
      navigate('/admin'); // Redirect to admin/profile
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-zinc-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-zinc-800 p-10 rounded-2xl shadow-xl">
        <div className="text-center">
          <h2 className="text-3xl font-black text-gray-900 dark:text-white font-display uppercase">{TEXTS.login[language]}</h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Sign in to access your account</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <input
                type="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-4 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-wc-green focus:border-wc-green focus:z-10 sm:text-sm dark:bg-zinc-700 dark:border-zinc-600 dark:text-white"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <input
                type="password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-4 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-wc-green focus:border-wc-green focus:z-10 sm:text-sm dark:bg-zinc-700 dark:border-zinc-600 dark:text-white"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          <button type="submit" className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-wc-green hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-wc-green uppercase tracking-wider">
            {TEXTS.login[language]}
          </button>
        </form>
        <div className="text-center">
           <Link to="/signup" className="text-sm text-wc-green hover:underline">Don't have an account? Sign up</Link>
        </div>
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
    if (await register(email, name, password)) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-zinc-900 py-12 px-4">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-zinc-800 p-10 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-black text-center text-gray-900 dark:text-white font-display uppercase">{TEXTS.signup[language]}</h2>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            required
            className="w-full px-4 py-3 rounded-lg border dark:bg-zinc-700 dark:border-zinc-600 dark:text-white"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            required
            className="w-full px-4 py-3 rounded-lg border dark:bg-zinc-700 dark:border-zinc-600 dark:text-white"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            required
            className="w-full px-4 py-3 rounded-lg border dark:bg-zinc-700 dark:border-zinc-600 dark:text-white"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="w-full py-4 bg-wc-green text-white font-bold rounded-lg hover:bg-green-600 uppercase">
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
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [formData, setFormData] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    street: '', colonia: '', city: '', state: '', zip: '', phone: ''
  });

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto bg-white dark:bg-zinc-800 p-8 rounded-xl shadow-lg">
          <UserIcon className="w-16 h-16 mx-auto mb-4 text-wc-green" />
          <h2 className="text-2xl font-bold mb-2 dark:text-white">{TEXTS.login_required[language]}</h2>
          <p className="text-gray-500 mb-6">{TEXTS.login_desc[language]}</p>
          <div className="flex gap-4">
             <Link to="/login" className="flex-1 bg-wc-green text-white py-3 rounded-lg font-bold hover:bg-green-600 block">{TEXTS.login[language]}</Link>
             <Link to="/signup" className="flex-1 border border-wc-green text-wc-green py-3 rounded-lg font-bold hover:bg-green-50 block">{TEXTS.signup[language]}</Link>
          </div>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = () => {
    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      items: [...cart],
      total,
      status: 'Processing',
      shippingAddress: formData,
      paymentMethod,
      customerEmail: user.email
    };
    addOrder(newOrder);
    clearCart();
    navigate('/admin'); // Redirect to profile/orders
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-black uppercase mb-8 font-display dark:text-white">{TEXTS.checkout[language]}</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Shipping Form */}
          <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700">
            <h3 className="text-lg font-bold mb-4 flex items-center dark:text-white">
              <Truck className="w-5 h-5 mr-2 text-wc-green" /> {TEXTS.shipping_address[language]}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <input placeholder="First Name" className="p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
               <input placeholder="Last Name" className="p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
               <input placeholder="Street Address" className="md:col-span-2 p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={formData.street} onChange={e => setFormData({...formData, street: e.target.value})} />
               <input placeholder="Colonia" className="p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={formData.colonia} onChange={e => setFormData({...formData, colonia: e.target.value})} />
               <input placeholder="City" className="p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
               <input placeholder="State" className="p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} />
               <input placeholder="ZIP Code" className="p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={formData.zip} onChange={e => setFormData({...formData, zip: e.target.value})} />
               <input placeholder="Phone" className="p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700">
             <h3 className="text-lg font-bold mb-4 flex items-center dark:text-white">
                <CreditCard className="w-5 h-5 mr-2 text-wc-green" /> {TEXTS.payment_details[language]}
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
                  { id: 'mercadopago', label: 'MercadoPago', icon: Smartphone },
                  { id: 'oxxo', label: 'OXXO Pay', icon: Store }
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id as PaymentMethod)}
                    className={`p-4 border rounded-xl flex flex-col items-center justify-center gap-2 transition-all ${
                      paymentMethod === method.id 
                      ? 'border-wc-green bg-green-50 dark:bg-green-900/20 text-wc-green ring-1 ring-wc-green' 
                      : 'border-gray-200 dark:border-zinc-600 hover:border-wc-green dark:text-gray-300'
                    }`}
                  >
                    <method.icon className="w-6 h-6" />
                    <span className="font-bold text-sm">{method.label}</span>
                  </button>
                ))}
             </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 h-fit">
           <h3 className="text-lg font-bold mb-4 dark:text-white">Order Summary</h3>
           <div className="space-y-4 mb-6">
             {cart.map(item => (
               <div key={`${item.id}-${item.size}`} className="flex justify-between text-sm">
                 <span className="text-gray-600 dark:text-gray-400">{item.name} (x{item.quantity})</span>
                 <span className="font-bold dark:text-white">${(item.price * item.quantity).toLocaleString()}</span>
               </div>
             ))}
             <div className="border-t pt-4 flex justify-between font-bold text-lg dark:text-white">
               <span>Total</span>
               <span>${total.toLocaleString()}</span>
             </div>
           </div>
           <button 
             onClick={handlePlaceOrder}
             className="w-full bg-wc-green text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-green-600 transition-colors shadow-lg"
           >
             {TEXTS.place_order[language]}
           </button>
           <p className="text-xs text-center text-gray-400 mt-4 flex items-center justify-center">
             <ShieldCheck className="w-3 h-3 mr-1" /> {TEXTS.secure_badge[language]}
           </p>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { user, products, addProduct, updateProduct, removeProduct, siteConfig, updateHeroSlides, language } = useStore();
  const [activeTab, setActiveTab] = useState<'products' | 'cms' | 'orders'>('products');
  
  // Product Form State
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [pName, setPName] = useState('');
  const [pTeam, setPTeam] = useState('');
  const [pPrice, setPPrice] = useState(0);
  const [pDesc, setPDesc] = useState('');
  const [pBrand, setPBrand] = useState<Brand>(Brand.GENERIC);
  const [pCat, setPCat] = useState<Category>(Category.MEN);
  // Image states
  const [pImgHome, setPImgHome] = useState('');
  const [pImgAway, setPImgAway] = useState('');

  // Helper to load file to base64
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setter(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setEditId(null);
    setPName(''); setPTeam(''); setPPrice(0); setPDesc(''); 
    setPImgHome(''); setPImgAway('');
  };

  const handleEdit = (product: Product) => {
    setIsEditing(true);
    setEditId(product.id);
    setPName(product.name);
    setPTeam(product.team);
    setPPrice(product.price);
    setPDesc(product.description);
    setPBrand(product.brand);
    setPCat(product.category);
    // Load existing images
    setPImgHome(product.variants?.home || product.image);
    setPImgAway(product.variants?.away || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct inventory if new
    const defaultInv = { 
      home: { 'XS': 10, 'S': 20, 'M': 20, 'L': 20, 'XL': 10, 'XXL': 5 }, 
      away: { 'XS': 5, 'S': 10, 'M': 10, 'L': 10, 'XL': 5, 'XXL': 2 } 
    };

    const productData: Product = {
      id: editId || `prod-${Date.now()}`,
      name: pName,
      team: pTeam,
      price: Number(pPrice),
      description: pDesc,
      category: pCat,
      brand: pBrand,
      image: pImgHome, // Main image defaults to home
      variants: {
        home: pImgHome,
        away: pImgAway
      },
      inventory: isEditing ? (products.find(p => p.id === editId)?.inventory || defaultInv) : defaultInv,
      featured: false,
      bestSeller: false
    };

    if (isEditing) {
      updateProduct(productData);
    } else {
      addProduct(productData);
    }
    resetForm();
  };

  const generateAIInfo = async () => {
    if (!pName || !pTeam) {
      alert("Enter Name and Team first");
      return;
    }
    const desc = await generateProductDescription(pName, pTeam);
    setPDesc(desc);
  };

  if (!user) return <Navigate to="/login" />;

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-black uppercase font-display dark:text-white">
          {user.isAdmin ? TEXTS.admin_dashboard[language] : TEXTS.order_history[language]}
        </h1>
        {user.isAdmin && (
          <div className="flex gap-2 bg-white dark:bg-zinc-800 p-1 rounded-lg border border-gray-200 dark:border-zinc-700">
            <button onClick={() => setActiveTab('products')} className={`px-4 py-2 rounded-md font-bold text-sm ${activeTab === 'products' ? 'bg-wc-dark text-white' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-700'}`}>Inventory</button>
            <button onClick={() => setActiveTab('cms')} className={`px-4 py-2 rounded-md font-bold text-sm ${activeTab === 'cms' ? 'bg-wc-dark text-white' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-700'}`}>Site Editor</button>
            <button onClick={() => setActiveTab('orders')} className={`px-4 py-2 rounded-md font-bold text-sm ${activeTab === 'orders' ? 'bg-wc-dark text-white' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-700'}`}>Orders</button>
          </div>
        )}
      </div>

      {activeTab === 'products' && user.isAdmin && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Editor Form */}
          <div className="lg:col-span-1 bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-lg h-fit border border-gray-100 dark:border-zinc-700">
            <h3 className="font-bold text-xl mb-4 dark:text-white">{isEditing ? 'Edit Product' : TEXTS.add_product[language]}</h3>
            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Team</label>
                <input required placeholder="e.g. Mexico" className="w-full p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={pTeam} onChange={e => setPTeam(e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Product Name</label>
                <input required placeholder="e.g. Home Jersey 2026" className="w-full p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={pName} onChange={e => setPName(e.target.value)} />
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Brand</label>
                    <select className="w-full p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={pBrand} onChange={e => setPBrand(e.target.value as Brand)}>
                      {Object.values(Brand).map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Category</label>
                    <select className="w-full p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={pCat} onChange={e => setPCat(e.target.value as Category)}>
                      {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                 </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Home Kit Image</label>
                <input type="text" placeholder="Image URL" className="w-full p-3 border rounded mb-2 bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={pImgHome} onChange={e => setPImgHome(e.target.value)} />
                <div className="flex items-center gap-2">
                   <span className="text-xs text-gray-400">OR Upload:</span>
                   <input type="file" className="text-xs text-gray-500" onChange={e => handleFileUpload(e, setPImgHome)} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Away Kit Image (Optional)</label>
                <input type="text" placeholder="Image URL" className="w-full p-3 border rounded mb-2 bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={pImgAway} onChange={e => setPImgAway(e.target.value)} />
                <input type="file" className="text-xs text-gray-500" onChange={e => handleFileUpload(e, setPImgAway)} />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Price (MXN)</label>
                <input type="number" required placeholder="0.00" className="w-full p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={pPrice} onChange={e => setPPrice(Number(e.target.value))} />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-bold text-gray-500 uppercase">Description</label>
                  <button type="button" onClick={generateAIInfo} className="text-xs text-wc-green font-bold flex items-center hover:underline">
                    ✨ Auto-Generate
                  </button>
                </div>
                <textarea rows={3} className="w-full p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={pDesc} onChange={e => setPDesc(e.target.value)} />
              </div>

              <div className="flex gap-2 pt-4">
                <button type="submit" className="flex-1 bg-wc-green text-white py-3 rounded-lg font-bold hover:bg-green-600">{isEditing ? 'Save Changes' : 'Add Product'}</button>
                {isEditing && <button type="button" onClick={resetForm} className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 dark:border-zinc-600 dark:text-white">Cancel</button>}
              </div>
            </form>
          </div>

          {/* Product List */}
          <div className="lg:col-span-2 space-y-4">
            {products.map(product => (
              <div key={product.id} className="bg-white dark:bg-zinc-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 flex items-center gap-4">
                <img src={product.image} alt={product.name} className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                <div className="flex-grow">
                  <h4 className="font-bold dark:text-white">{product.name}</h4>
                  <p className="text-sm text-gray-500">{product.team} • ${product.price}</p>
                  <div className="text-xs text-gray-400 mt-1">Stock: {getTotalStock(product)}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(product)} className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-full dark:hover:bg-zinc-700">
                    <Edit size={18} />
                  </button>
                  <button onClick={() => removeProduct(product.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full dark:hover:bg-zinc-700">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'cms' && user.isAdmin && (
        <div className="grid grid-cols-1 gap-8">
           <h3 className="font-bold text-xl dark:text-white">Homepage Hero Slider</h3>
           {siteConfig.heroSlides.map((slide, idx) => (
             <div key={slide.id} className="bg-white dark:bg-zinc-800 p-6 rounded-xl border border-gray-100 dark:border-zinc-700">
                <h4 className="font-bold mb-4 dark:text-white">Slide {idx + 1}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Image URL</label>
                      <input 
                        className="w-full p-3 border rounded mb-2 bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" 
                        value={slide.url} 
                        onChange={(e) => {
                           const newSlides = [...siteConfig.heroSlides];
                           newSlides[idx].url = e.target.value;
                           updateHeroSlides(newSlides);
                        }} 
                      />
                      <input type="file" className="text-xs text-gray-500" onChange={(e) => {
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
                      }} />
                      <div className="mt-4 h-32 bg-gray-100 rounded overflow-hidden">
                         <img src={slide.url} className="w-full h-full object-cover" />
                      </div>
                   </div>
                   <div className="space-y-4">
                      <div>
                         <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Title (EN)</label>
                         <input className="w-full p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={slide.title.en} onChange={(e) => {
                            const newSlides = [...siteConfig.heroSlides];
                            newSlides[idx].title.en = e.target.value;
                            updateHeroSlides(newSlides);
                         }} />
                      </div>
                      <div>
                         <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Subtitle (EN)</label>
                         <input className="w-full p-3 border rounded bg-white text-gray-900 dark:bg-zinc-700 dark:border-zinc-600 dark:text-white" value={slide.subtitle.en} onChange={(e) => {
                            const newSlides = [...siteConfig.heroSlides];
                            newSlides[idx].subtitle.en = e.target.value;
                            updateHeroSlides(newSlides);
                         }} />
                      </div>
                   </div>
                </div>
             </div>
           ))}
        </div>
      )}

      {(activeTab === 'orders' || !user.isAdmin) && (
        <div className="space-y-4">
           {user.orders && user.orders.length > 0 ? (
             user.orders.map(order => (
               <div key={order.id} className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700">
                  <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 pb-4 border-b border-gray-100 dark:border-zinc-700">
                     <div>
                        <span className="font-bold text-lg dark:text-white">Order #{order.id}</span>
                        <div className="text-sm text-gray-500">{new Date(order.date).toLocaleDateString()}</div>
                     </div>
                     <div className="mt-2 md:mt-0">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                           order.status === 'Processing' ? 'bg-yellow-100 text-yellow-700' : 
                           order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                        }`}>
                           {order.status}
                        </span>
                     </div>
                  </div>
                  <div className="space-y-2">
                     {order.items.map(item => (
                        <div key={item.id} className="flex justify-between text-sm dark:text-gray-300">
                           <span>{item.name} (x{item.quantity})</span>
                           <span>${item.price.toLocaleString()}</span>
                        </div>
                     ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100 dark:border-zinc-700 flex justify-between font-bold dark:text-white">
                     <span>Total</span>
                     <span>${order.total.toLocaleString()}</span>
                  </div>
               </div>
             ))
           ) : (
             <div className="text-center py-20 text-gray-500 dark:text-gray-400">No orders found.</div>
           )}
        </div>
      )}
    </div>
  );
};

const Header = () => {
  const { language, setLanguage, toggleCart, cart, user, logout, isDarkMode, toggleDarkMode } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border-b border-gray-100 dark:border-zinc-800 transition-colors">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 text-gray-600 dark:text-white">
          <Menu className="w-6 h-6" />
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
           <Globe className="w-8 h-8 text-wc-green group-hover:rotate-180 transition-transform duration-700" />
           <div className="flex flex-col">
             <span className="font-black text-xl tracking-tighter leading-none dark:text-white font-display">MUNDIAL</span>
             <span className="text-xs font-bold text-wc-green tracking-widest leading-none">FIFA2026.COM</span>
           </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-bold text-sm uppercase tracking-wide text-gray-600 dark:text-gray-300">
          <Link to="/category/Men" className="hover:text-wc-green transition-colors">{TEXTS.nav_men[language]}</Link>
          <Link to="/category/Women" className="hover:text-wc-green transition-colors">{TEXTS.nav_women[language]}</Link>
          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-wc-green py-4">
              {TEXTS.nav_groups[language]} <ChevronDown className="w-4 h-4" />
            </button>
            <div className="absolute top-full left-0 w-48 bg-white dark:bg-zinc-800 shadow-xl rounded-b-xl border-t-2 border-wc-green opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0">
               <div className="grid grid-cols-2 p-4 gap-2">
                 {GROUPS_LIST.map(g => (
                    <Link key={g} to={`/group/${g}`} className="block p-2 hover:bg-gray-50 dark:hover:bg-zinc-700 rounded text-center">Group {g}</Link>
                 ))}
               </div>
            </div>
          </div>
          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-wc-green py-4">
              {TEXTS.nav_confed[language]} <ChevronDown className="w-4 h-4" />
            </button>
             <div className="absolute top-full left-0 w-48 bg-white dark:bg-zinc-800 shadow-xl rounded-b-xl border-t-2 border-wc-green opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all">
               <div className="p-2">
                 {[Confederation.UEFA, Confederation.CONMEBOL, Confederation.CONCACAF, Confederation.CAF, Confederation.AFC].map(c => (
                    <Link key={c} to={`/confederation/${c}`} className="block p-3 hover:bg-gray-50 dark:hover:bg-zinc-700 rounded text-xs">{c}</Link>
                 ))}
               </div>
            </div>
          </div>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button onClick={toggleDarkMode} className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full dark:text-white">
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <button 
            onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
            className="font-bold text-xs bg-gray-100 dark:bg-zinc-800 px-3 py-1 rounded-full hover:bg-gray-200 dark:text-white dark:hover:bg-zinc-700"
          >
            {language.toUpperCase()}
          </button>

          {user ? (
            <div className="relative group">
              <Link to="/admin" className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full block dark:text-white">
                <UserIcon className="w-5 h-5" />
              </Link>
              <div className="absolute top-full right-0 w-48 bg-white dark:bg-zinc-800 shadow-xl rounded-xl p-2 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all">
                <div className="px-4 py-2 border-b border-gray-100 dark:border-zinc-700 mb-2">
                  <p className="text-xs font-bold text-gray-500">Signed in as</p>
                  <p className="text-sm font-bold truncate dark:text-white">{user.email}</p>
                </div>
                <Link to="/admin" className="block px-4 py-2 hover:bg-gray-50 dark:hover:bg-zinc-700 rounded text-sm dark:text-gray-300">Dashboard</Link>
                <button onClick={logout} className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 rounded text-sm flex items-center gap-2">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="hidden md:block font-bold text-sm hover:text-wc-green dark:text-white">
              {TEXTS.login[language]}
            </Link>
          )}

          <button onClick={toggleCart} className="relative p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full dark:text-white">
            <ShoppingCart className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute top-0 right-0 bg-wc-green text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold border-2 border-white dark:border-zinc-900">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-zinc-900 border-t border-gray-100 dark:border-zinc-800 p-4">
           <nav className="flex flex-col space-y-4 font-bold text-gray-800 dark:text-gray-200">
              <Link to="/category/Men" onClick={() => setIsMobileMenuOpen(false)}>{TEXTS.nav_men[language]}</Link>
              <Link to="/category/Women" onClick={() => setIsMobileMenuOpen(false)}>{TEXTS.nav_women[language]}</Link>
              <div className="h-px bg-gray-100 dark:bg-zinc-800 my-2"></div>
              <p className="text-xs text-gray-400 uppercase">Groups</p>
              <div className="grid grid-cols-4 gap-2">
                {GROUPS_LIST.map(g => (
                   <Link key={g} to={`/group/${g}`} onClick={() => setIsMobileMenuOpen(false)} className="bg-gray-50 dark:bg-zinc-800 p-2 text-center rounded text-sm">{g}</Link>
                ))}
              </div>
              {!user && <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-wc-green">{TEXTS.login[language]}</Link>}
           </nav>
        </div>
      )}
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
               <Globe className="w-8 h-8 text-wc-green" />
               <div className="flex flex-col">
                 <span className="font-black text-xl tracking-tighter leading-none font-display">MUNDIAL</span>
                 <span className="text-xs font-bold text-wc-green tracking-widest leading-none">FIFA2026.COM</span>
               </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your premium destination for the biggest sporting event in history. United by football.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-wider mb-6">Shop</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/category/Men" className="hover:text-white">Men's Jerseys</Link></li>
              <li><Link to="/category/Women" className="hover:text-white">Women's Jerseys</Link></li>
              <li><Link to="/category/Kids" className="hover:text-white">Kids' Kits</Link></li>
              <li><Link to="/category/Accessories" className="hover:text-white">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider mb-6">Support</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/support/shipping" className="hover:text-white">Shipping & Returns</Link></li>
              <li><Link to="/support/faq" className="hover:text-white">FAQ</Link></li>
              <li><Link to="/support/contact" className="hover:text-white">Contact Us</Link></li>
              <li><Link to="/admin" className="hover:text-white">Track Order</Link></li>
            </ul>
          </div>

          <div>
             <h4 className="font-bold uppercase tracking-wider mb-6">Stay Connected</h4>
             <div className="flex gap-4">
               {/* Social placeholders */}
               <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-wc-green transition-colors cursor-pointer">
                 <span className="font-bold">IG</span>
               </div>
               <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-wc-green transition-colors cursor-pointer">
                 <span className="font-bold">X</span>
               </div>
             </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© 2024 mundialfifa2026.com. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
             <Link to="/terms" className="hover:text-white">Privacy Policy</Link>
             <Link to="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SupportPage = () => {
  const { topic } = useParams();
  return (
    <div className="container mx-auto px-4 py-20 min-h-screen">
      <h1 className="text-4xl font-black mb-8 capitalize dark:text-white">{topic || 'Support'}</h1>
      <div className="bg-white dark:bg-zinc-800 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700">
         <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
           We are here to help with your {topic}. Please contact our support team at <strong className="text-wc-green">support@mundialfifa2026.com</strong>
         </p>
         <p className="text-gray-500">
           Typical response time: 24 hours.
         </p>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <Header />
      <CartDrawer />
      <SizeGuideModal />
      <main className="flex-grow pt-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:cat" element={<ProductListingPage />} />
          <Route path="/group/:grp" element={<ProductListingPage />} />
          <Route path="/confederation/:conf" element={<ProductListingPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/support/:topic" element={<SupportPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}