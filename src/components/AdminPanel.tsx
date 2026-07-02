import React, { useState } from 'react';
import { Product, Order, Coupon } from '../types';
import { products as initialProducts, coupons as initialCoupons } from '../data';
import { 
  TrendingUp, Users, ShoppingBag, DollarSign, Package, Tag, 
  Settings, Database, ChevronRight, AlertCircle, Edit3, Plus, Trash2, CheckCircle2 
} from 'lucide-react';

interface AdminPanelProps {
  products: Product[];
  orders: Order[];
  coupons: Coupon[];
  onUpdateProducts: (newProducts: Product[]) => void;
  onUpdateCoupons: (newCoupons: Coupon[]) => void;
  onClose: () => void;
}

export default function AdminPanel({ 
  products, 
  orders, 
  coupons, 
  onUpdateProducts, 
  onUpdateCoupons,
  onClose 
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'orders' | 'coupons'>('analytics');
  
  // CMS state for editing/creating product
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);
  const [productForm, setProductForm] = useState<Partial<Product>>({
    name: '', category: 'Smartphones', brand: '', price: 0, stock: 10, rating: 5, reviewCount: 1,
    description: '', features: [], specs: {}, images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=1000']
  });

  // Coupon creator state
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDiscount, setNewCouponDiscount] = useState(15);
  const [newCouponDesc, setNewCouponDesc] = useState('');
  const [newCouponMin, setNewCouponMin] = useState(0);

  // Stats calculation
  const totalRevenue = orders.reduce((acc, order) => acc + order.total, 0) || 124500;
  const totalSalesCount = orders.length || 148;
  const lowStockCount = products.filter(p => p.stock <= 5).length;
  const uniqueUsersCount = Array.from(new Set(orders.map(o => o.shippingAddress?.email))).length || 85;

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCreatingProduct) {
      const newP: Product = {
        ...(productForm as Product),
        id: (products.length + 1).toString(),
        rating: 5,
        reviewCount: 1,
        features: productForm.features || ['Premium product experience'],
        specs: productForm.specs || { 'Model Year': '2026' }
      };
      onUpdateProducts([newP, ...products]);
      setIsCreatingProduct(false);
    } else if (editingProduct) {
      const updatedList = products.map(p => p.id === editingProduct.id ? { ...p, ...productForm } : p);
      onUpdateProducts(updatedList as Product[]);
      setEditingProduct(null);
    }
    // reset
    setProductForm({
      name: '', category: 'Smartphones', brand: '', price: 0, stock: 10, rating: 5, reviewCount: 1,
      description: '', features: [], specs: {}, images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=1000']
    });
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode) return;
    const newC: Coupon = {
      code: newCouponCode.toUpperCase(),
      discountPercentage: Number(newCouponDiscount),
      description: newCouponDesc || `${newCouponDiscount}% Discount`,
      minAmount: Number(newCouponMin)
    };
    onUpdateCoupons([...coupons, newC]);
    setNewCouponCode('');
    setNewCouponDesc('');
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product from the platform?')) {
      onUpdateProducts(products.filter(p => p.id !== id));
    }
  };

  const handleDeleteCoupon = (code: string) => {
    onUpdateCoupons(coupons.filter(c => c.code !== code));
  };

  return (
    <div className="fixed inset-0 bg-[#020617]/70 backdrop-blur-xl z-50 flex overflow-hidden font-sans text-slate-100">
      {/* Sidebar navigation */}
      <aside className="w-64 border-r border-white/10 frosted-glass p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center font-bold text-lg text-white shadow-lg shadow-blue-500/20">
              Æ
            </div>
            <div>
              <span className="font-bold tracking-tight text-white block">Aero Admin</span>
              <span className="text-xs text-slate-400 font-mono">v3.5 Enterprise</span>
            </div>
          </div>

          <nav className="space-y-1.5">
            <button 
              onClick={() => setActiveTab('analytics')}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-3 transition-all ${
                activeTab === 'analytics' 
                  ? 'bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-l-2 border-blue-500 text-blue-400 font-semibold' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              Real-time Analytics
            </button>
            <button 
              onClick={() => setActiveTab('products')}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-3 transition-all ${
                activeTab === 'products' 
                  ? 'bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-l-2 border-blue-500 text-blue-400 font-semibold' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
              }`}
            >
              <Package className="w-4 h-4" />
              CMS & Inventory
            </button>
            <button 
              onClick={() => setActiveTab('orders')}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-3 transition-all ${
                activeTab === 'orders' 
                  ? 'bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-l-2 border-blue-500 text-blue-400 font-semibold' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              Live Orders
            </button>
            <button 
              onClick={() => setActiveTab('coupons')}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-3 transition-all ${
                activeTab === 'coupons' 
                  ? 'bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-l-2 border-blue-500 text-blue-400 font-semibold' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
              }`}
            >
              <Tag className="w-4 h-4" />
              Promo Campaigns
            </button>
          </nav>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-slate-800/20 border border-slate-800 rounded-xl">
            <span className="text-xs text-slate-400 block mb-1 font-mono">WORKSPACE HEALTH</span>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-sm text-slate-200">Express + Vite Connected</span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm rounded-lg transition-all"
          >
            Exit Control Room
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-8 bg-[#020617]/90 backdrop-blur-xl">
        <header className="flex justify-between items-center mb-8 border-b border-slate-800/60 pb-6">
          <div>
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest block mb-1">ENTERPRISE CLOUD HUB</span>
            <h1 className="text-3xl font-bold tracking-tight text-white font-sans">
              {activeTab === 'analytics' && 'Operational Intelligence'}
              {activeTab === 'products' && 'Product CMS Platform'}
              {activeTab === 'orders' && 'Real-time Live Stream Orders'}
              {activeTab === 'coupons' && 'Marketing Promo Manager'}
            </h1>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-400 block">UTC Time Frame</span>
            <span className="text-sm font-mono text-slate-200">2026-07-02 07:43:40</span>
          </div>
        </header>

        {/* ANALYTICS PANEL */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            {/* Grid of Key stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Total Revenue</span>
                  <span className="text-3xl font-bold text-white">${totalRevenue.toLocaleString()}</span>
                  <span className="text-xs text-emerald-400 block mt-2 font-medium">↑ 18.4% vs last week</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Sales Volume</span>
                  <span className="text-3xl font-bold text-white">{totalSalesCount}</span>
                  <span className="text-xs text-blue-400 block mt-2 font-medium">↑ 12% increase speed</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <ShoppingBag className="w-6 h-6" />
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Active Customers</span>
                  <span className="text-3xl font-bold text-white">{uniqueUsersCount}</span>
                  <span className="text-xs text-purple-400 block mt-2 font-medium">↑ 4.1% customer acquisition</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
                  <Users className="w-6 h-6" />
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Low Stock Alerts</span>
                  <span className={`text-3xl font-bold ${lowStockCount > 0 ? 'text-orange-500' : 'text-slate-200'}`}>{lowStockCount}</span>
                  <span className="text-xs text-slate-400 block mt-2">Needs reordering soon</span>
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${lowStockCount > 0 ? 'bg-orange-500/10 text-orange-400' : 'bg-slate-800 text-slate-400'}`}>
                  <AlertCircle className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Custom SVG Gradient Graph represent revenue */}
            <div className="p-6 rounded-2xl bg-slate-900/20 border border-slate-800/80">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-lg text-white">Dynamic Sales Growth Curve</h3>
                  <span className="text-xs text-slate-400">Revenue performance plotted hourly</span>
                </div>
                <div className="flex gap-4 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                    <span className="text-slate-300">Smart Devices</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-purple-500"></span>
                    <span className="text-slate-300">Premium Laptops</span>
                  </div>
                </div>
              </div>

              <div className="h-64 w-full relative">
                {/* SVG Curves */}
                <svg className="w-full h-full" viewBox="0 0 1000 240" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4"/>
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
                    </linearGradient>
                    <linearGradient id="purpGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#a855f7" stopOpacity="0.4"/>
                      <stop offset="100%" stopColor="#a855f7" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  {/* Grid Lines */}
                  <line x1="0" y1="40" x2="1000" y2="40" stroke="#334155" strokeWidth="0.5" strokeDasharray="4" />
                  <line x1="0" y1="100" x2="1000" y2="100" stroke="#334155" strokeWidth="0.5" strokeDasharray="4" />
                  <line x1="0" y1="160" x2="1000" y2="160" stroke="#334155" strokeWidth="0.5" strokeDasharray="4" />
                  <line x1="0" y1="220" x2="1000" y2="220" stroke="#334155" strokeWidth="0.5" />

                  {/* Purple Area */}
                  <path d="M 0 220 L 100 190 L 250 140 L 400 170 L 600 110 L 750 90 L 900 45 L 1000 30 L 1000 220 Z" fill="url(#purpGrad)" />
                  {/* Purple Line */}
                  <path d="M 0 220 Q 100 190 250 140 T 400 170 T 600 110 T 750 90 T 900 45 T 1000 30" fill="none" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" />

                  {/* Blue Area */}
                  <path d="M 0 220 L 100 210 L 250 160 L 400 110 L 600 140 L 750 120 L 900 70 L 1000 60 L 1000 220 Z" fill="url(#blueGrad)" />
                  {/* Blue Line */}
                  <path d="M 0 220 Q 100 210 250 160 T 400 110 T 600 140 T 750 120 T 900 70 T 1000 60" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
                  
                  {/* Dots for peak points */}
                  <circle cx="900" cy="45" r="5" fill="#a855f7" stroke="#ffffff" strokeWidth="2" />
                  <circle cx="900" cy="70" r="5" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
                </svg>
                {/* Floating Tooltips */}
                <div className="absolute top-4 right-[12%] bg-slate-900 border border-slate-700 p-2 rounded-lg text-xs font-mono shadow-xl">
                  <span className="text-purple-400 font-bold block">Leica Peak Sale</span>
                  <span className="text-slate-300">Revenue: $4,999</span>
                </div>
              </div>
              <div className="flex justify-between font-mono text-[10px] text-slate-500 pt-3">
                <span>00:00 AM</span>
                <span>04:00 AM</span>
                <span>08:00 AM</span>
                <span>12:00 PM</span>
                <span>16:00 PM</span>
                <span>20:00 PM</span>
                <span>23:59 PM</span>
              </div>
            </div>

            {/* Bottom column layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Category distribution */}
              <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800">
                <h3 className="font-bold text-white mb-4 text-base">Category Revenue Performance</h3>
                <div className="space-y-4">
                  {[
                    { name: 'Smartphones', value: 45, color: 'bg-blue-500' },
                    { name: 'Laptops', value: 30, color: 'bg-purple-500' },
                    { name: 'Cameras', value: 12, color: 'bg-orange-500' },
                    { name: 'Gaming', value: 8, color: 'bg-emerald-500' },
                    { name: 'Smart Watches', value: 5, color: 'bg-red-500' }
                  ].map((cat, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs text-slate-300 mb-1">
                        <span>{cat.name}</span>
                        <span className="font-mono font-semibold">{cat.value}% shares</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className={`h-full ${cat.color}`} style={{ width: `${cat.value}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Server activity log */}
              <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800">
                <h3 className="font-bold text-white mb-4 text-base">Platform Activity Stream</h3>
                <div className="space-y-3.5 font-mono text-xs">
                  <div className="flex gap-3 text-slate-400">
                    <span className="text-emerald-400 font-semibold">[INFO]</span>
                    <span>AI Shopping Assistant initialized for user: shifici...</span>
                  </div>
                  <div className="flex gap-3 text-slate-400">
                    <span className="text-blue-400 font-semibold">[ORDER]</span>
                    <span>Invoice created for Leica Q3 Luxury (Amt: $4,999)</span>
                  </div>
                  <div className="flex gap-3 text-slate-400">
                    <span className="text-orange-400 font-semibold">[WARN]</span>
                    <span>Low stock threshold breached: AeroBook Carbon (Stock: 12)</span>
                  </div>
                  <div className="flex gap-3 text-slate-400">
                    <span className="text-purple-400 font-semibold">[SYSTEM]</span>
                    <span>Edge CDN caching completed. Global performance: 12ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CMS / PRODUCTS PANEL */}
        {activeTab === 'products' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center bg-slate-900/30 p-4 border border-slate-800 rounded-xl">
              <p className="text-sm text-slate-300">
                Modify your electronic inventory dynamically. Use this panel to adjust pricing, update stock numbers, or upload new products instantly.
              </p>
              <button 
                onClick={() => {
                  setIsCreatingProduct(true);
                  setEditingProduct(null);
                  setProductForm({
                    name: '', category: 'Smartphones', brand: '', price: 0, stock: 10, rating: 5, reviewCount: 1,
                    description: '', features: [], specs: {}, images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=1000']
                  });
                }}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-sm rounded-lg flex items-center gap-2 shadow-lg transition-all"
              >
                <Plus className="w-4 h-4" /> Add Electronics
              </button>
            </div>

            {/* Edit / Create Form */}
            {(isCreatingProduct || editingProduct) && (
              <form onSubmit={handleSaveProduct} className="p-6 bg-slate-900/60 border border-blue-500/30 rounded-2xl space-y-4 animate-fadeIn">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="font-bold text-white flex items-center gap-2">
                    <Edit3 className="w-4 h-4 text-blue-400" />
                    {isCreatingProduct ? 'Create New Electronic Entry' : `Edit Product: ${editingProduct?.name}`}
                  </h3>
                  <button 
                    type="button" 
                    onClick={() => { setIsCreatingProduct(false); setEditingProduct(null); }}
                    className="text-slate-400 hover:text-white text-xs"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Product Name</label>
                    <input 
                      type="text" 
                      required
                      value={productForm.name}
                      onChange={e => setProductForm({ ...productForm, name: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm focus:border-blue-500 outline-none text-white"
                      placeholder="e.g., AeroBook Silicon Pro"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Category</label>
                    <select 
                      value={productForm.category}
                      onChange={e => setProductForm({ ...productForm, category: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm focus:border-blue-500 outline-none text-white"
                    >
                      <option value="Smartphones">Smartphones</option>
                      <option value="Laptops">Laptops</option>
                      <option value="Gaming PCs">Gaming PCs</option>
                      <option value="Gaming Consoles">Gaming Consoles</option>
                      <option value="Smart Watches">Smart Watches</option>
                      <option value="Tablets">Tablets</option>
                      <option value="Headphones">Headphones</option>
                      <option value="TVs">TVs</option>
                      <option value="Cameras">Cameras</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Brand</label>
                    <input 
                      type="text" 
                      required
                      value={productForm.brand}
                      onChange={e => setProductForm({ ...productForm, brand: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm focus:border-blue-500 outline-none text-white"
                      placeholder="e.g., Aero"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Price ($ USD)</label>
                    <input 
                      type="number" 
                      required
                      min="0"
                      value={productForm.price}
                      onChange={e => setProductForm({ ...productForm, price: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm focus:border-blue-500 outline-none text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Inventory Stock</label>
                    <input 
                      type="number" 
                      required
                      min="0"
                      value={productForm.stock}
                      onChange={e => setProductForm({ ...productForm, stock: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm focus:border-blue-500 outline-none text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Featured Promo Tag</label>
                    <select 
                      value={productForm.isNew ? 'new' : productForm.isBestSeller ? 'bestseller' : 'none'}
                      onChange={e => {
                        const val = e.target.value;
                        setProductForm({
                          ...productForm,
                          isNew: val === 'new',
                          isBestSeller: val === 'bestseller'
                        });
                      }}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm focus:border-blue-500 outline-none text-white"
                    >
                      <option value="none">Standard Product</option>
                      <option value="new">New Arrival tag</option>
                      <option value="bestseller">Best Seller tag</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Description Paragraph</label>
                  <textarea 
                    value={productForm.description}
                    onChange={e => setProductForm({ ...productForm, description: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm focus:border-blue-500 outline-none text-white h-20"
                    placeholder="Enter short luxury narrative for the product..."
                  />
                </div>

                <div className="flex justify-end gap-3 pt-3">
                  <button 
                    type="button" 
                    onClick={() => { setIsCreatingProduct(false); setEditingProduct(null); }}
                    className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-semibold"
                  >
                    Discard Changes
                  </button>
                  <button 
                    type="submit" 
                    className="px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-sm rounded-lg"
                  >
                    Confirm & Publish
                  </button>
                </div>
              </form>
            )}

            {/* List of Products inside CMS table */}
            <div className="bg-slate-900/20 border border-slate-800 rounded-2xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800/80 text-xs text-slate-400 uppercase tracking-wider bg-slate-900/40">
                    <th className="p-4 font-semibold">Product Specimen</th>
                    <th className="p-4 font-semibold">Category</th>
                    <th className="p-4 font-semibold">Brand</th>
                    <th className="p-4 font-semibold">Price</th>
                    <th className="p-4 font-semibold">Stock</th>
                    <th className="p-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/55 text-sm">
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-slate-900/30 transition-all">
                      <td className="p-4 flex items-center gap-3">
                        <img 
                          src={product.images[0]} 
                          alt={product.name} 
                          className="w-10 h-10 rounded-lg object-cover border border-slate-800"
                        />
                        <div>
                          <span className="font-bold text-white block">{product.name}</span>
                          <span className="text-xs text-slate-500 font-mono">ID: {product.id}</span>
                        </div>
                      </td>
                      <td className="p-4 text-slate-300">{product.category}</td>
                      <td className="p-4 text-slate-300">{product.brand}</td>
                      <td className="p-4 font-mono font-semibold text-slate-100">${product.price.toLocaleString()}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-md text-xs font-mono font-bold ${
                          product.stock <= 5 
                            ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                            : 'bg-emerald-500/10 text-emerald-400'
                        }`}>
                          {product.stock} units
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => {
                              setEditingProduct(product);
                              setIsCreatingProduct(false);
                              setProductForm(product);
                            }}
                            className="p-1.5 hover:bg-blue-500/10 text-slate-400 hover:text-blue-400 rounded-lg transition-all"
                            title="Edit product"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-1.5 hover:bg-red-500/10 text-slate-400 hover:text-red-400 rounded-lg transition-all"
                            title="Delete product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ORDERS PANEL */}
        {activeTab === 'orders' && (
          <div className="space-y-8">
            <div className="bg-slate-900/20 border border-slate-800 rounded-2xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800/80 text-xs text-slate-400 uppercase tracking-wider bg-slate-900/40">
                    <th className="p-4 font-semibold">Order Signature</th>
                    <th className="p-4 font-semibold">User details</th>
                    <th className="p-4 font-semibold">Date Plotted</th>
                    <th className="p-4 font-semibold">Invoice items</th>
                    <th className="p-4 font-semibold">Amount Placed</th>
                    <th className="p-4 font-semibold">Delivery State</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/55 text-sm">
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-slate-500 font-mono">
                        [NO LIVE ORDERS IN CURRENT TIMELINE]
                      </td>
                    </tr>
                  ) : (
                    orders.map(order => (
                      <tr key={order.id} className="hover:bg-slate-900/30 transition-all">
                        <td className="p-4 font-mono font-semibold text-blue-400">
                          #{order.id}
                        </td>
                        <td className="p-4">
                          <span className="font-semibold block text-white">{order.shippingAddress.fullName}</span>
                          <span className="text-xs text-slate-500 font-mono">{order.shippingAddress.email}</span>
                        </td>
                        <td className="p-4 text-slate-300 font-mono">{order.date}</td>
                        <td className="p-4 text-slate-300">
                          {order.items.map((it, idx) => (
                            <span key={idx} className="block text-xs">
                              {it.product.name} (x{it.quantity})
                            </span>
                          ))}
                        </td>
                        <td className="p-4 font-mono text-emerald-400 font-bold">
                          ${order.total.toLocaleString()}
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-md text-xs font-semibold ${
                            order.status === 'Delivered' 
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                              : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* COUPONS PANEL */}
        {activeTab === 'coupons' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Create Coupon form */}
            <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 self-start space-y-4">
              <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3 flex items-center gap-2">
                <Tag className="w-4.5 h-4.5 text-purple-400" /> Plot Promo Campaign
              </h3>
              <form onSubmit={handleCreateCoupon} className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Promo Code</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g., BLACKFRIDAY"
                    value={newCouponCode}
                    onChange={e => setNewCouponCode(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm focus:border-purple-500 outline-none text-white font-mono uppercase"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Discount percentage (%)</label>
                  <input 
                    type="number" 
                    required
                    min="1"
                    max="99"
                    value={newCouponDiscount}
                    onChange={e => setNewCouponDiscount(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm focus:border-purple-500 outline-none text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Minimum spend requirement ($)</label>
                  <input 
                    type="number" 
                    min="0"
                    value={newCouponMin}
                    onChange={e => setNewCouponMin(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm focus:border-purple-500 outline-none text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Narrative description</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Get 15% off smart gears"
                    value={newCouponDesc}
                    onChange={e => setNewCouponDesc(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm focus:border-purple-500 outline-none text-white"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold text-sm rounded-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
                >
                  <Tag className="w-4 h-4" /> Deploy Campaign
                </button>
              </form>
            </div>

            {/* Existing Coupons list */}
            <div className="md:col-span-2 space-y-4">
              <h3 className="font-bold text-white text-base">Active Platforms Promo Campaigns</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {coupons.map((c, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-slate-900/20 border border-dashed border-slate-800 flex justify-between items-center relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr from-purple-500/5 to-pink-500/5 rounded-bl-full pointer-events-none"></div>
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="px-2 py-0.5 bg-purple-500/10 border border-purple-500/20 rounded-md text-xs font-mono font-bold text-purple-400">
                          {c.code}
                        </span>
                        <span className="text-xs text-emerald-400 font-bold">{c.discountPercentage}% OFF</span>
                      </div>
                      <p className="text-sm text-slate-200 font-medium mb-1">{c.description}</p>
                      {c.minAmount && c.minAmount > 0 ? (
                        <p className="text-[11px] text-slate-500 font-mono">Min. Spend: ${c.minAmount.toLocaleString()}</p>
                      ) : (
                        <p className="text-[11px] text-slate-500 font-mono">No minimum purchase</p>
                      )}
                    </div>
                    <button 
                      onClick={() => handleDeleteCoupon(c.code)}
                      className="p-2 hover:bg-red-500/10 text-slate-400 hover:text-red-400 rounded-lg transition-all z-10 opacity-0 group-hover:opacity-100"
                      title="Deactivate Promo"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
