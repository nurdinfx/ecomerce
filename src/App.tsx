import React, { useState, useEffect } from 'react';
import { Product, CartItem, Order, Coupon } from './types';
import { products as initialProducts, coupons as initialCoupons, mockReviews } from './data';
import AdminPanel from './components/AdminPanel';
import AIAssistant from './components/AIAssistant';
import ProductViewer360 from './components/ProductViewer360';
import CustomerDashboard from './components/CustomerDashboard';
import Checkout from './components/Checkout';
import { ControlPanel } from './components/ControlPanel';

import { 
  Sparkles, Search, Mic, ShoppingBag, Heart, User, Settings, 
  HelpCircle, ChevronRight, Star, SlidersHorizontal, ArrowUpDown, 
  X, Check, Plus, Minus, Trash2, ArrowLeftRight, Clock, MapPin, 
  Smartphone, Laptop, Gamepad2, Compass, Shield, Globe2, Moon, Sun, 
  ChevronDown, Flame, Award, HelpCircle as FaqIcon
} from 'lucide-react';

export default function App() {
  // Global States
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [language, setLanguage] = useState<'EN' | 'FR' | 'DE' | 'AR'>('EN');
  const [currency, setCurrency] = useState<'USD' | 'EUR' | 'AED'>('USD');
  const [currencySymbol, setCurrencySymbol] = useState('$');

  // Products and Marketing States
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Filtering & Sorting States
  const [searchQuery, setSearchQuery] = useState('');
  const [isVoiceListening, setIsVoiceListening] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(5000);
  const [selectedRam, setSelectedRam] = useState<string>('All');
  const [selectedStorage, setSelectedStorage] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('rating');

  // Dialogs & Drawers States
  const [activeQuickView, setActiveQuickView] = useState<Product | null>(null);
  const [comparingProducts, setComparingProducts] = useState<Product[]>([]);
  const [active360Product, setActive360Product] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Quick View configuration options
  const [selectedColor, setSelectedColor] = useState('Titanium Gray');
  const [selectedStorageSize, setSelectedStorageSize] = useState('512GB');

  // Flash deals countdown timer (ticks every second)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 24, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Sync currency symbol
  useEffect(() => {
    if (currency === 'USD') setCurrencySymbol('$');
    else if (currency === 'EUR') setCurrencySymbol('€');
    else if (currency === 'AED') setCurrencySymbol('د.إ ');
  }, [currency]);

  // Convert prices dynamically
  const formatPrice = (usdAmount: number) => {
    let converted = usdAmount;
    if (currency === 'EUR') converted = usdAmount * 0.92;
    else if (currency === 'AED') converted = usdAmount * 3.67;
    return `${currencySymbol}${Math.round(converted).toLocaleString()}`;
  };

  // Helper additions
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id 
          ? { ...item, quantity: item.quantity + quantity } 
          : item
        );
      }
      return [...prev, { product, quantity, selectedColor, selectedStorage: selectedStorageSize }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const nextQty = item.quantity + delta;
        return nextQty > 0 ? { ...item, quantity: nextQty } : item;
      }
      return item;
    }));
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // Compare products helper (max 3)
  const toggleComparison = (product: Product) => {
    setComparingProducts(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      if (prev.length >= 3) {
        alert('You can compare a maximum of 3 specimens at once.');
        return prev;
      }
      return [...prev, product];
    });
  };

  // Speech-to-text Web Speech Recognition
  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this environment/iframe.');
      return;
    }
    
    setIsVoiceListening(true);
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = language === 'EN' ? 'en-US' : 'en-US';

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      setIsVoiceListening(false);
    };

    recognition.onend = () => {
      setIsVoiceListening(false);
    };

    recognition.onerror = () => {
      setIsVoiceListening(false);
    };

    recognition.start();
  };

  // Cart financial summaries
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const discount = appliedCoupon ? Math.round(subtotal * (appliedCoupon.discountPercentage / 100)) : 0;
  const shipping = subtotal > 1000 || subtotal === 0 ? 0 : 45; // Free over $1000
  const tax = Math.round((subtotal - discount) * 0.08); // 8% dynamic tax
  const total = subtotal - discount + shipping + tax;

  // Filter lists based on widgets states
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesBrand = selectedBrand === 'All' || product.brand === selectedBrand;
    const matchesPrice = product.price <= priceRange;
    
    // Spec specs filters
    const matchesRam = selectedRam === 'All' || (product.specs.RAM && product.specs.RAM.includes(selectedRam));
    const matchesStorage = selectedStorage === 'All' || (product.specs.Storage && product.specs.Storage.includes(selectedStorage));

    return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesRam && matchesStorage;
  });

  // Sort list
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className={`min-h-screen font-sans transition-all duration-500 ${
      theme === 'dark' ? 'bg-[#020617] text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* GLOW DECORATIVE BLURS (AWWWARDS STYLING) */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-600/20 blur-[120px] pointer-events-none"></div>
        <div className="absolute top-[30%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-orange-500/10 blur-[120px] pointer-events-none"></div>
      </div>

      {/* FIXED FLOATING CONTROL BAR (ADMIN & CHAT TRICKLE INGRESS) */}
      <ControlPanel 
        setIsAdminOpen={setIsAdminOpen} 
        setIsDashboardOpen={setIsDashboardOpen} 
      />

      {/* CHAT LAUNCHER WIDGET */}
      <button 
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 p-4 bg-gradient-to-tr from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-full shadow-2xl transition-all scale-100 hover:scale-110 z-40 flex items-center gap-2 group print:hidden"
        title="Open Aero Concierge AI Chatbot"
      >
        <Sparkles className="w-6 h-6 animate-pulse" />
        <span className="text-sm font-bold font-accent max-w-0 overflow-hidden group-hover:max-w-[120px] transition-all duration-300">
          Aero AI Assistant
        </span>
      </button>

      {/* HEADER NAVIGATION */}
      <header className={`sticky top-0 z-30 border-b transition-all duration-300 backdrop-blur-xl ${
        theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-900/5 border-slate-900/10 text-slate-900'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center font-bold text-lg text-white shadow-lg shadow-blue-500/20">
              Æ
            </div>
            <div>
              <span className="font-bold font-display tracking-tight text-lg text-white block">AERO</span>
              <span className="text-[9px] font-mono tracking-widest text-blue-400 uppercase block">Elite Electronics</span>
            </div>
          </div>

          {/* Search bar with speech mic */}
          <div className="flex-1 max-w-lg relative hidden md:block">
            <input 
              type="text" 
              placeholder="Search Aero specimens, laptops, 200MP systems..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className={`w-full py-2.5 pl-11 pr-12 rounded-xl text-xs font-medium transition-all ${
                theme === 'dark' 
                  ? 'bg-white/5 border-white/10 text-slate-100 focus:border-blue-500 focus:bg-white/10' 
                  : 'bg-slate-900/5 border-slate-900/10 text-slate-800 focus:border-blue-600 focus:bg-slate-900/10'
              } outline-none border`}
            />
            <Search className="w-4.5 h-4.5 text-slate-400 absolute left-4 top-3" />
            <button 
              onClick={handleVoiceSearch}
              className={`absolute right-3.5 top-2 p-1 rounded-md transition-all ${
                isVoiceListening ? 'text-red-400 bg-red-500/10 animate-pulse' : 'text-slate-400 hover:text-blue-400'
              }`}
              title="Voice Search"
            >
              <Mic className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Actions Controls (Theme, Language, Currency, Cart, Wishlist) */}
          <div className="flex items-center gap-4">
            
            {/* Theme switcher */}
            <button 
              onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
              className={`p-2 rounded-xl transition-all ${
                theme === 'dark' ? 'hover:bg-slate-900 text-yellow-400' : 'hover:bg-slate-100 text-slate-600'
              }`}
              title={theme === 'dark' ? 'Switch to Light theme' : 'Switch to Dark theme'}
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Currency switcher dropdown */}
            <div className="relative group text-xs font-mono font-bold">
              <button className="flex items-center gap-1 text-slate-400 hover:text-white transition-all">
                {currency}
                <ChevronDown className="w-3 h-3" />
              </button>
              <div className="absolute right-0 top-6 w-24 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden hidden group-hover:block text-[10px]">
                {['USD', 'EUR', 'AED'].map(curr => (
                  <button 
                    key={curr} 
                    onClick={() => setCurrency(curr as any)}
                    className="w-full text-left px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    {curr}
                  </button>
                ))}
              </div>
            </div>

            {/* Language switcher dropdown */}
            <div className="relative group text-xs font-mono font-bold">
              <button className="flex items-center gap-1 text-slate-400 hover:text-white transition-all">
                <Globe2 className="w-4 h-4" />
                {language}
              </button>
              <div className="absolute right-0 top-6 w-24 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden hidden group-hover:block text-[10px]">
                {['EN', 'FR', 'DE', 'AR'].map(lang => (
                  <button 
                    key={lang} 
                    onClick={() => setLanguage(lang as any)}
                    className="w-full text-left px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Wishlist Icon with count badge */}
            <button 
              onClick={() => {
                if (wishlist.length === 0) alert('Your luxury wishlist is currently empty. Click hearts on products to save them!');
                else {
                  alert(`You have saved ${wishlist.length} premium products: \n` + wishlist.map(p => `- ${p.name}`).join('\n'));
                }
              }}
              className="p-2 text-slate-400 hover:text-pink-500 rounded-xl transition-all relative"
            >
              <Heart className="w-4.5 h-4.5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-pink-500"></span>
              )}
            </button>

            {/* Cart Icon with count badge */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="p-2.5 bg-gradient-to-tr from-slate-900 to-slate-850 hover:bg-slate-800 border border-slate-800/60 rounded-xl text-slate-200 hover:text-white flex items-center gap-2 transition-all relative group"
            >
              <ShoppingBag className="w-4.5 h-4.5 text-blue-400 group-hover:scale-110 transition-all" />
              <span className="text-xs font-bold font-mono text-slate-200">{cart.length}</span>
              {cart.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* CORE HERO SECTION (AWWWARDS-WORTHY PARALLAX METRIC LAYOUT) */}
      <section className="relative overflow-hidden pt-12 pb-20 border-b border-slate-800/40">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero left details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
              <span className="text-[10px] font-mono font-bold tracking-wider text-blue-400 uppercase">Interactive Hardware Matrix Enabled</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-extrabold font-display leading-[1.1] tracking-tight text-white">
              The Absolute <br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-orange-400 bg-clip-text text-transparent">
                Pinnacle of Electronics
              </span>
            </h1>

            <p className="text-sm text-slate-400 max-w-xl leading-relaxed">
              Experience hand-crafted mobile Titanium Grade 5 alloys, forced carbon composite laptop structures, German-assembled brass camera sensors, and 4K 120Hz micro-OLED displays. Grounded fully in artificial intelligence, designed for pure mechanical perfection.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => {
                  const el = document.getElementById('inventory-showcase');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-xs rounded-xl hover:brightness-110 transition-all shadow-lg flex items-center gap-2 group"
              >
                Explore Specimens <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-all" />
              </button>
              
              <button 
                onClick={() => setIsChatOpen(true)}
                className="px-6 py-3.5 bg-slate-900 border border-slate-800 text-slate-200 font-semibold text-xs rounded-xl hover:bg-slate-800 transition-all flex items-center gap-2"
              >
                Consult AI Concierge
              </button>
            </div>

            {/* Decorative statistics banner */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-800/40">
              <div>
                <span className="text-2xl font-bold font-mono text-white block">100%</span>
                <span className="text-[9px] text-slate-500 font-mono block">MATERIAL REVIEWS</span>
              </div>
              <div>
                <span className="text-2xl font-bold font-mono text-white block">&lt; 12h</span>
                <span className="text-[9px] text-slate-500 font-mono block">GLOBAL ASSEMBLIES</span>
              </div>
              <div>
                <span className="text-2xl font-bold font-mono text-white block">4.96</span>
                <span className="text-[9px] text-slate-500 font-mono block">VIP SATISFACTION INDEX</span>
              </div>
            </div>
          </div>

          {/* Hero right: Showcase product box (Interactive Carousel / Slider) */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 rounded-3xl blur-3xl pointer-events-none"></div>
            
            <div className="w-full max-w-sm p-6 frosted-glass frosted-glass-hover rounded-3xl relative space-y-4 group">
              {/* Premium Floating Tag */}
              <div className="absolute top-4 left-4 px-2 py-0.5 bg-orange-500/10 border border-orange-500/20 text-[9px] font-mono font-bold text-orange-400 rounded-md uppercase">
                SEASON SIGNATURE
              </div>

              <img 
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=1000" 
                alt="Featured Smartphone" 
                className="w-full h-56 object-contain py-4 group-hover:scale-105 transition-all duration-500"
              />

              <div>
                <h3 className="font-bold font-display text-white text-base">Aero X15 Pro Titanium</h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">Hand-assembled with polished Grade 5 titanium chassis. Built on localized neural hardware core.</p>
              </div>

              <div className="flex justify-between items-center pt-2">
                <div>
                  <span className="text-[9px] text-slate-500 font-mono block">MSRP EXCLUSIVE</span>
                  <span className="text-lg font-bold font-mono text-white">$1,199</span>
                </div>
                <button 
                  onClick={() => handleAddToCart(products[0])}
                  className="px-4 py-2 bg-gradient-to-tr from-blue-600 to-purple-600 text-white font-semibold text-[10px] rounded-lg hover:brightness-110 transition-all"
                >
                  Acquire Specimen
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FLASH DEALS (BENTO GRIDS WITH TICKING CLOCK) */}
      <section className="max-w-7xl mx-auto px-6 py-12 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <span className="text-xs font-mono text-orange-500 flex items-center gap-1.5 uppercase font-bold tracking-wider">
              <Flame className="w-4 h-4 animate-bounce" /> Flash Deals Stream
            </span>
            <h2 className="text-2xl font-bold font-display tracking-tight text-white">Quantum Limited-Time Drops</h2>
          </div>

          {/* Real countdown timer widget */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-mono">Closes in:</span>
            <div className="flex gap-2 font-mono text-xs">
              <div className="px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-orange-500 font-bold">
                {timeLeft.hours.toString().padStart(2, '0')}h
              </div>
              <div className="px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-orange-500 font-bold">
                {timeLeft.minutes.toString().padStart(2, '0')}m
              </div>
              <div className="px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-orange-500 font-bold">
                {timeLeft.seconds.toString().padStart(2, '0')}s
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.filter(p => p.isFlashDeal).map(p => (
            <div key={p.id} className="p-5 rounded-2xl frosted-glass frosted-glass-hover flex flex-col justify-between relative group">
              <div className="absolute top-4 right-4 px-2 py-0.5 bg-red-500/10 border border-red-500/20 text-[9px] font-bold text-red-400 rounded-md font-mono">
                {p.flashDiscount}% OFF
              </div>

              <div>
                <img 
                  src={p.images[0]} 
                  alt={p.name} 
                  className="w-full h-44 object-contain mb-4 group-hover:scale-105 transition-all duration-300"
                />
                <span className="text-[10px] font-mono text-slate-500 uppercase">{p.brand}</span>
                <h3 className="font-bold font-display text-white text-sm block mb-1">{p.name}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 mb-4">{p.description}</p>
              </div>

              <div className="flex items-center justify-between border-t border-slate-850 pt-3">
                <div>
                  <span className="text-[10px] text-slate-500 font-mono line-through block">{formatPrice(p.price)}</span>
                  <span className="text-base font-bold font-mono text-emerald-400">
                    {formatPrice(Math.round(p.price * (1 - (p.flashDiscount || 0) / 100)))}
                  </span>
                </div>
                <button 
                  onClick={() => handleAddToCart(p)}
                  className="px-3.5 py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold text-[10px] rounded-lg transition-all"
                >
                  Reserve
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DETAILED CATEGORY FILTER BRIDGES (SHOP MODULE) */}
      <section id="inventory-showcase" className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column Filters Panel */}
        <aside className="lg:col-span-3 frosted-glass p-5 rounded-2xl space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800/60 pb-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-blue-400" /> Filter Specimens
            </h3>
            <button 
              onClick={() => {
                setSelectedCategory('All');
                setSelectedBrand('All');
                setPriceRange(5000);
                setSelectedRam('All');
                setSelectedStorage('All');
                setSearchQuery('');
              }}
              className="text-[10px] text-slate-500 hover:text-white transition-all font-mono"
            >
              Reset
            </button>
          </div>

          {/* Categories select */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">CATEGORY:</span>
            <div className="flex flex-col gap-1">
              {['All', 'Smartphones', 'Laptops', 'Gaming PCs', 'Gaming Consoles', 'Smart Watches', 'Tablets', 'Headphones', 'TVs', 'Cameras'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-all ${
                    selectedCategory === cat 
                      ? 'bg-blue-600/10 text-blue-400 font-bold border-l-2 border-blue-500' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Slider */}
          <div className="space-y-3.5 pt-4 border-t border-slate-800/50">
            <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
              <span>MAX VALUATION:</span>
              <span className="text-white font-bold">${priceRange.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min="100" 
              max="5000" 
              step="100"
              value={priceRange}
              onChange={e => setPriceRange(Number(e.target.value))}
              className="w-full accent-blue-500 bg-slate-800 h-1.5 rounded-full outline-none"
            />
            <div className="flex justify-between text-[8px] text-slate-600 font-mono">
              <span>$100</span>
              <span>$5,000</span>
            </div>
          </div>

          {/* Hardware filters (RAM / Storage) */}
          <div className="space-y-3 pt-4 border-t border-slate-800/50">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">MEMORIES RAM:</span>
            <select 
              value={selectedRam} 
              onChange={e => setSelectedRam(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none"
            >
              <option value="All">All RAM Capacities</option>
              <option value="16GB">16GB Unified</option>
              <option value="32GB">32GB Heavy Work</option>
              <option value="64GB">64GB Ultimate PC</option>
            </select>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-800/50">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">STORAGE CAPACITY:</span>
            <select 
              value={selectedStorage} 
              onChange={e => setSelectedStorage(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white outline-none"
            >
              <option value="All">All Storages</option>
              <option value="256GB">256GB Standard</option>
              <option value="512GB">512GB Premium</option>
              <option value="1TB">1TB Expansive</option>
              <option value="2TB">2TB Creator Studio</option>
              <option value="4TB">4TB Pinnacle Archive</option>
            </select>
          </div>
        </aside>

        {/* Right Column Products listing */}
        <main className="lg:col-span-9 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/10 p-4 border border-slate-800 rounded-xl">
            <span className="text-xs text-slate-400 font-mono">
              Displaying <strong className="text-white font-bold">{sortedProducts.length}</strong> luxurious electronic models
            </span>

            {/* Sorting */}
            <div className="flex items-center gap-2 text-xs">
              <ArrowUpDown className="w-4.5 h-4.5 text-slate-400" />
              <select 
                value={sortBy} 
                onChange={e => setSortBy(e.target.value)}
                className="bg-transparent border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 outline-none"
              >
                <option value="rating">Sort by Rating (High-Low)</option>
                <option value="price-asc">Sort by Price (Low-High)</option>
                <option value="price-desc">Sort by Price (High-Low)</option>
                <option value="name">Sort by Name (Alphabetical)</option>
              </select>
            </div>
          </div>

          {/* Grid list of Products */}
          {sortedProducts.length === 0 ? (
            <div className="p-16 text-center border border-dashed border-slate-800 rounded-2xl text-slate-400 font-mono text-xs">
              [NO SPECIMENS MATCHING CURRENT LOGISTICS QUERY]
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map(product => {
                const isCompared = comparingProducts.some(p => p.id === product.id);
                return (
                  <div key={product.id} className="p-5 rounded-2xl frosted-glass frosted-glass-hover flex flex-col justify-between group">
                    <div>
                      {/* Top ribbon icons */}
                      <div className="flex justify-between items-center mb-3">
                        <span className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 text-[9px] font-mono font-bold text-blue-400 rounded">
                          {product.category}
                        </span>
                        
                        <div className="flex gap-2">
                          {/* Comparison button */}
                          <button 
                            onClick={() => toggleComparison(product)}
                            className={`p-1 rounded-md transition-all ${
                              isCompared ? 'bg-purple-500/20 text-purple-400' : 'text-slate-500 hover:text-slate-300'
                            }`}
                            title="Compare specifications side-by-side"
                          >
                            <ArrowLeftRight className="w-4 h-4" />
                          </button>
                          
                          {/* Wishlist */}
                          <button 
                            onClick={() => toggleWishlist(product)}
                            className="text-slate-500 hover:text-pink-500 transition-all"
                            title="Save to luxury wishlist"
                          >
                            <Heart className={`w-4 h-4 ${wishlist.some(p => p.id === product.id) ? 'fill-pink-500 text-pink-500' : ''}`} />
                          </button>
                        </div>
                      </div>

                      {/* Main speculative Image representation */}
                      <div 
                        onClick={() => setActiveQuickView(product)}
                        className="relative h-44 flex items-center justify-center overflow-hidden mb-4 cursor-pointer"
                      >
                        <img 
                          src={product.images[0]} 
                          alt={product.name} 
                          className="w-full h-full object-contain group-hover:scale-105 transition-all duration-300"
                        />
                      </div>

                      <div className="space-y-1">
                        <span className="text-[9px] font-mono text-slate-500 block uppercase">{product.brand}</span>
                        <h4 
                          onClick={() => setActiveQuickView(product)}
                          className="font-bold text-white text-sm hover:text-blue-400 transition-all cursor-pointer block truncate"
                        >
                          {product.name}
                        </h4>
                        
                        {/* Rating row */}
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                          <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                          <span className="font-bold text-white font-mono">{product.rating}</span>
                          <span className="text-slate-500">({product.reviewCount} master reviews)</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-slate-850 mt-4">
                      <div>
                        <span className="text-[9px] text-slate-500 block">MSRP PRICE</span>
                        <span className="text-base font-bold font-mono text-white">{formatPrice(product.price)}</span>
                      </div>
                      
                      <div className="flex gap-2">
                        {/* 360 viewer button */}
                        <button 
                          onClick={() => setActive360Product(product)}
                          className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-all"
                          title="Interactive 360° spin viewer"
                        >
                          <Compass className="w-4 h-4" />
                        </button>
                        
                        <button 
                          onClick={() => handleAddToCart(product)}
                          className="px-3 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-[10px] rounded-lg transition-all"
                        >
                          Acquire
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </section>

      {/* SPECIFICATIONS COMPARISON PANEL (FLOATING OVERLAY SHEET) */}
      {comparingProducts.length > 0 && (
        <section className="fixed bottom-0 left-0 right-0 bg-slate-900/95 border-t border-slate-800/80 z-40 p-5 font-sans backdrop-blur-xl animate-slideDown print:hidden">
          <div className="max-w-7xl mx-auto space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <h4 className="font-bold text-white text-sm flex items-center gap-2">
                <ArrowLeftRight className="w-4.5 h-4.5 text-purple-400" /> Side-by-Side Electronic Matrix
              </h4>
              <button 
                onClick={() => setComparingProducts([])}
                className="text-xs text-slate-400 hover:text-white px-2.5 py-1 bg-slate-800 rounded-md"
              >
                Clear Matrix
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="hidden md:block self-center space-y-2 text-xs text-slate-400">
                <p>Verify architectures before acquisition.</p>
                <p className="text-[10px] text-slate-500">Comparing specs directly.</p>
              </div>

              {comparingProducts.map(p => (
                <div key={p.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3 text-xs relative">
                  <button 
                    onClick={() => toggleComparison(p)}
                    className="absolute top-2.5 right-2.5 text-slate-400 hover:text-red-400"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-2.5">
                    <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-md object-cover" />
                    <div>
                      <span className="font-bold text-white block truncate max-w-[140px]">{p.name}</span>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold">${p.price}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 font-mono text-[10px] divide-y divide-slate-850">
                    <div className="pt-1 flex justify-between">
                      <span className="text-slate-500">Processor:</span>
                      <span className="text-slate-300 text-right max-w-[130px] truncate">{p.specs.Processor || 'N/A'}</span>
                    </div>
                    <div className="pt-1 flex justify-between">
                      <span className="text-slate-500">RAM Memory:</span>
                      <span className="text-slate-300 text-right truncate">{p.specs.RAM || 'N/A'}</span>
                    </div>
                    <div className="pt-1 flex justify-between">
                      <span className="text-slate-500">Storage capacity:</span>
                      <span className="text-slate-300 text-right truncate">{p.specs.Storage || 'N/A'}</span>
                    </div>
                    <div className="pt-1 flex justify-between">
                      <span className="text-slate-500">Screen dimensions:</span>
                      <span className="text-slate-300 text-right max-w-[110px] truncate">{p.specs.Screen || 'N/A'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* DETAILED QUICK VIEW / PRODUCT DETAILS DRAWER */}
      {activeQuickView && (
        <div className="fixed inset-0 bg-[#020617]/70 backdrop-blur-xl z-50 flex items-center justify-center p-4 overflow-y-auto text-white font-sans">
          <div className="w-full max-w-3xl frosted-glass-strong rounded-3xl p-6 md:p-8 relative grid grid-cols-1 md:grid-cols-2 gap-8 shadow-2xl animate-scaleIn">
            <button 
              onClick={() => setActiveQuickView(null)}
              className="absolute top-4 right-4 p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left: Interactive Multi-Image gallery */}
            <div className="space-y-4">
              <div className="h-64 bg-slate-950 rounded-2xl p-4 flex items-center justify-center border border-slate-800/40">
                <img 
                  src={selectedColor === 'Titanium Gray' ? activeQuickView.images[0] : (activeQuickView.images[1] || activeQuickView.images[0])} 
                  alt={activeQuickView.name} 
                  className="max-h-full object-contain"
                />
              </div>

              {/* Thumbnails */}
              <div className="flex gap-2 overflow-x-auto">
                {activeQuickView.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setSelectedColor(idx === 0 ? 'Titanium Gray' : 'Space Black')}
                    className="w-14 h-14 bg-slate-950 border border-slate-800/80 rounded-lg p-1 hover:border-blue-500 transition-all overflow-hidden"
                  >
                    <img src={img} alt="" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Spec details */}
            <div className="flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-blue-400 block tracking-wider uppercase mb-1">{activeQuickView.brand} • {activeQuickView.category}</span>
                <h3 className="text-xl font-bold tracking-tight mb-2 text-white">{activeQuickView.name}</h3>
                
                <p className="text-xs text-slate-400 leading-normal mb-4">{activeQuickView.description}</p>

                {/* Option selections */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 block mb-1">METALLIC SHADE:</span>
                    <select 
                      value={selectedColor} 
                      onChange={e => setSelectedColor(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-[11px] text-white"
                    >
                      <option value="Titanium Gray">Titanium Gray</option>
                      <option value="Space Black">Space Black</option>
                      <option value="Satin Gold">Satin Gold</option>
                    </select>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-slate-500 block mb-1">STORAGE FLASH:</span>
                    <select 
                      value={selectedStorageSize} 
                      onChange={e => setSelectedStorageSize(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-[11px] text-white"
                    >
                      <option value="256GB">256GB NVMe</option>
                      <option value="512GB">512GB Dual Stream</option>
                      <option value="1TB">1TB Pinnacle SSD</option>
                    </select>
                  </div>
                </div>

                {/* Tech specifications Grid */}
                <div className="space-y-1.5 border-t border-slate-800/60 pt-3">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider">SPEC SHEET DETAILED:</span>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    {Object.entries(activeQuickView.specs).map(([key, val]) => (
                      <div key={key} className="flex justify-between border-b border-slate-850 pb-1 pr-2">
                        <span className="text-slate-500">{key}:</span>
                        <span className="text-slate-300 font-semibold truncate max-w-[120px]">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/60 mt-4 flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-slate-500 font-mono block">VALUATION MSRP</span>
                  <span className="text-xl font-bold text-white font-mono">${activeQuickView.price.toLocaleString()}</span>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      toggleComparison(activeQuickView);
                      setActiveQuickView(null);
                    }}
                    className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl"
                    title="Compare specs"
                  >
                    <ArrowLeftRight className="w-4.5 h-4.5" />
                  </button>
                  
                  <button 
                    onClick={() => {
                      handleAddToCart(activeQuickView);
                      setActiveQuickView(null);
                    }}
                    className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-xs rounded-xl hover:brightness-110 transition-all"
                  >
                    Acquire Specimen
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SIDE CART DRAWER (STUNNING MICRO-ANIMS & FREE SHIPPING BAR) */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-[#020617]/50 backdrop-blur-md z-50 flex justify-end print:hidden">
          <div className="w-full max-w-md frosted-glass h-full flex flex-col justify-between font-sans text-white shadow-2xl animate-fadeIn">
            
            {/* Drawer Header */}
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950/20">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-blue-400" />
                <h3 className="font-bold text-white text-base">Your Procurement Log</h3>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="text-slate-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Live progress limit for Free Shipping */}
            <div className="px-6 py-3 bg-slate-950/40 border-b border-slate-800 flex flex-col gap-1.5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Free Express Shipping limit ($1,000):</span>
                <span className="font-bold text-blue-400 font-mono">
                  {subtotal >= 1000 ? 'Unlocked!' : `$${(1000 - subtotal)} remaining`}
                </span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: `${Math.min(100, (subtotal / 1000) * 100)}%` }}></div>
              </div>
            </div>

            {/* Cart list items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="p-12 text-center text-slate-500 font-mono text-xs">
                  [YOUR LOGISTICS CARGO IS CURRENTLY VACANT]
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.product.id} className="flex gap-4 p-3 bg-slate-950/40 border border-slate-850 rounded-xl relative">
                    <img 
                      src={item.product.images[0]} 
                      alt={item.product.name} 
                      className="w-16 h-16 rounded-lg object-contain bg-slate-950 border border-slate-800/40" 
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <span className="font-bold text-xs text-slate-200 block truncate max-w-[180px]">{item.product.name}</span>
                        <span className="text-[10px] text-slate-500 block">Color: {item.selectedColor || 'Titanium Gray'}</span>
                      </div>
                      
                      <div className="flex items-center justify-between pt-1">
                        <span className="font-bold font-mono text-xs text-blue-400">${item.product.price.toLocaleString()}</span>
                        
                        {/* Quantity switcher */}
                        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg p-1 text-[11px] font-mono">
                          <button onClick={() => handleUpdateCartQuantity(item.product.id, -1)} className="hover:text-blue-400 px-1">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span>{item.quantity}</span>
                          <button onClick={() => handleUpdateCartQuantity(item.product.id, 1)} className="hover:text-blue-400 px-1">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => handleRemoveFromCart(item.product.id)}
                      className="absolute top-2.5 right-2.5 text-slate-500 hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Bottom totals & Checkout trigger */}
            <div className="p-6 border-t border-slate-800 bg-slate-950/40 space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Cargo Subtotal:</span>
                  <span className="font-mono text-slate-200 font-semibold">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-400 font-bold text-sm border-t border-slate-850 pt-2 text-white">
                  <span>ESTIMATED VALUE:</span>
                  <span className="font-mono text-emerald-400 font-extrabold">${subtotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  if (cart.length === 0) {
                    alert('Add premium electronics to your cart before proceeding.');
                    return;
                  }
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                Secure Checkout Gateway
              </button>
            </div>

          </div>
        </div>
      )}

      {/* CORE INTEGRATION DIALOG MODALS */}
      {/* 1. ADMIN SYSTEM MODAL */}
      {isAdminOpen && (
        <AdminPanel 
          products={products}
          orders={orders}
          coupons={coupons}
          onUpdateProducts={(newProducts) => setProducts(newProducts)}
          onUpdateCoupons={(newCoupons) => setCoupons(newCoupons)}
          onClose={() => setIsAdminOpen(false)}
        />
      )}

      {/* 2. CUSTOMER DASHBOARD MODAL */}
      {isDashboardOpen && (
        <CustomerDashboard 
          orders={orders}
          onClose={() => setIsDashboardOpen(false)}
        />
      )}

      {/* 3. SECURE CHECKOUT MODAL */}
      {isCheckoutOpen && (
        <Checkout 
          cartItems={cart}
          subtotal={subtotal}
          discount={discount}
          shipping={shipping}
          tax={tax}
          total={total}
          appliedCoupon={appliedCoupon}
          onApplyCoupon={(c) => setAppliedCoupon(c)}
          onCompleteOrder={(newOrder) => {
            setOrders([newOrder, ...orders]);
            setCart([]); // Clear cart
            setAppliedCoupon(null);
          }}
          onClose={() => setIsCheckoutOpen(false)}
        />
      )}

      {/* 4. AI SHOPPING ASSISTANT WIDGET */}
      <AIAssistant 
        products={products}
        onAddToCart={handleAddToCart}
        onOpenProductQuickView={(p) => setActiveQuickView(p)}
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

      {/* 5. INTERACTIVE 360 SPIN MODAL */}
      {active360Product && (
        <ProductViewer360 
          product={active360Product}
          onClose={() => setActive360Product(null)}
        />
      )}

      {/* FOOTER AREA */}
      <footer className={`border-t py-12 transition-all duration-300 ${
        theme === 'dark' ? 'bg-slate-950 border-slate-900 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'
      }`}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <span className="font-bold text-white font-display tracking-tight text-lg">AERO</span>
            <p className="text-xs leading-relaxed text-slate-500">
              International purists of advanced premium digital architectures, materials, and luxury hardware.
            </p>
          </div>
          <div>
            <h5 className="font-bold text-white text-xs mb-3 font-mono tracking-wider uppercase">ARCHITECTURES</h5>
            <ul className="space-y-2 text-xs text-slate-500">
              <li>Aero X15 Titanium</li>
              <li>AeroBook Carbon</li>
              <li>Zenith Apex Liquid setup</li>
              <li>Leica Q3 German edition</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white text-xs mb-3 font-mono tracking-wider uppercase">SUPPORT CORES</h5>
            <ul className="space-y-2 text-xs text-slate-500">
              <li>Aero Care Global Warranty</li>
              <li>Secure AES Transactions</li>
              <li>Logistics Tracking</li>
              <li>Privacy Matrix Key</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white text-xs mb-3 font-mono tracking-wider uppercase">CONCIERGE CORE</h5>
            <p className="text-xs leading-normal text-slate-500 mb-2">Toggle our secure localized artificial assistant to guide your configurations.</p>
            <button 
              onClick={() => setIsChatOpen(true)}
              className="px-3 py-1.5 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 font-bold text-[10px] rounded"
            >
              Consult AI
            </button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-8 mt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between text-[11px] text-slate-600 font-mono">
          <span>© 2026 Aero International LLC. Fully PCI-DSS Certified.</span>
          <span>Silicon Valley • Germany • Tokyo</span>
        </div>
      </footer>

    </div>
  );
}
