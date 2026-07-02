import React, { useState } from 'react';
import { Order, Coupon, UserAddress } from '../types';
import { 
  User, Compass, Package, MapPin, Award, Shield, KeyRound, 
  Settings, LogOut, CheckCircle2, ChevronRight, Truck, Gift, ClipboardCheck 
} from 'lucide-react';

interface CustomerDashboardProps {
  orders: Order[];
  onClose: () => void;
}

export default function CustomerDashboard({ orders, onClose }: CustomerDashboardProps) {
  const [activeTab, setActiveTab] = useState<'orders' | 'rewards' | 'addresses' | 'security'>('orders');
  const [addresses, setAddresses] = useState<UserAddress[]>([
    {
      fullName: "Shifici Maxamuud",
      email: "shificimaxamuud@gmail.com",
      phone: "+1 (555) 019-2834",
      street: "142 Innovation Ave, Suite 300",
      city: "Silicon Valley",
      zipCode: "94025",
      country: "United States"
    }
  ]);

  // Address Form State
  const [isAddingAddr, setIsAddingAddr] = useState(false);
  const [newAddr, setNewAddr] = useState<UserAddress>({
    fullName: '', email: '', phone: '', street: '', city: '', zipCode: '', country: 'United States'
  });

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    setAddresses([...addresses, newAddr]);
    setIsAddingAddr(false);
    setNewAddr({ fullName: '', email: '', phone: '', street: '', city: '', zipCode: '', country: 'United States' });
  };

  // Mock reward points calculation
  const totalSpent = orders.reduce((acc, o) => acc + o.total, 0);
  const rewardPoints = Math.round(totalSpent * 0.1) || 450; // 10% of spending

  return (
    <div className="fixed inset-0 bg-[#020617]/70 backdrop-blur-xl z-50 flex overflow-hidden font-sans text-slate-100">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 frosted-glass p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-blue-400 font-bold font-mono">
              SM
            </div>
            <div>
              <span className="font-bold tracking-tight text-white block">Shifici Maxamuud</span>
              <span className="text-xs text-slate-400 font-mono block truncate max-w-[140px]">shificimaxamuud@gmail.com</span>
            </div>
          </div>

          <nav className="space-y-1.5">
            <button 
              onClick={() => setActiveTab('orders')}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-3 transition-all ${
                activeTab === 'orders' 
                  ? 'bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-l-2 border-blue-500 text-blue-400 font-semibold' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
              }`}
            >
              <Package className="w-4 h-4" />
              My Purchases ({orders.length})
            </button>
            <button 
              onClick={() => setActiveTab('rewards')}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-3 transition-all ${
                activeTab === 'rewards' 
                  ? 'bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-l-2 border-blue-500 text-blue-400 font-semibold' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
              }`}
            >
              <Award className="w-4 h-4" />
              Loyalty Rewards
            </button>
            <button 
              onClick={() => setActiveTab('addresses')}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-3 transition-all ${
                activeTab === 'addresses' 
                  ? 'bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-l-2 border-blue-500 text-blue-400 font-semibold' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
              }`}
            >
              <MapPin className="w-4 h-4" />
              Addresses
            </button>
            <button 
              onClick={() => setActiveTab('security')}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-3 transition-all ${
                activeTab === 'security' 
                  ? 'bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-l-2 border-blue-500 text-blue-400 font-semibold' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
              }`}
            >
              <Shield className="w-4 h-4" />
              Security & Credentials
            </button>
          </nav>
        </div>

        <button 
          onClick={onClose}
          className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm rounded-lg transition-all"
        >
          Back to Store
        </button>
      </aside>

      {/* Content panel */}
      <main className="flex-1 overflow-y-auto p-8 bg-[#020617]/90 backdrop-blur-xl">
        <header className="flex justify-between items-center mb-8 border-b border-slate-800/60 pb-6">
          <div>
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest block mb-1">CONCIERGE PORTAL</span>
            <h1 className="text-3xl font-bold tracking-tight text-white font-sans">
              {activeTab === 'orders' && 'Your Purchase Log'}
              {activeTab === 'rewards' && 'Membership Club Status'}
              {activeTab === 'addresses' && 'Registered Hub Locations'}
              {activeTab === 'security' && 'Cryptographic Security & 2FA'}
            </h1>
          </div>
        </header>

        {/* TAB: ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {orders.length === 0 ? (
              <div className="p-12 text-center bg-slate-900/10 border border-slate-800 rounded-2xl">
                <Package className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                <h3 className="font-bold text-white mb-1">No Orders Placed Yet</h3>
                <p className="text-xs text-slate-400 mb-4">You have not completed any transaction in this timeline.</p>
              </div>
            ) : (
              orders.map(order => (
                <div key={order.id} className="p-6 bg-slate-900/20 border border-slate-800/80 rounded-2xl space-y-6">
                  {/* Title Bar */}
                  <div className="flex flex-col md:flex-row justify-between md:items-center border-b border-slate-800/60 pb-4 gap-4">
                    <div>
                      <span className="text-xs text-slate-500 font-mono">ORDER SIGNATURE</span>
                      <h4 className="font-bold text-blue-400 font-mono text-sm">#{order.id}</h4>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">TRANSACTION TIME</span>
                      <span className="text-xs text-slate-300 font-mono">{order.date}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">DELIVERY STATUS</span>
                      <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded text-xs font-mono">
                        {order.status}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-500 block">TOTAL VALUATION</span>
                      <span className="font-bold font-mono text-emerald-400">${order.total.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Product summaries */}
                  <div className="space-y-3">
                    {order.items.map((it, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <img 
                          src={it.product.images[0]} 
                          alt={it.product.name} 
                          className="w-10 h-10 rounded-lg object-cover" 
                        />
                        <div>
                          <span className="font-bold text-xs text-white block">{it.product.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono">Quantity: {it.quantity} | Specs: Default Premium configuration</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tracking Timeline */}
                  <div className="pt-4 border-t border-slate-800/40">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-4">LIVE PACKAGE TRACKING:</span>
                    <div className="grid grid-cols-4 gap-2 relative">
                      {/* Timeline line */}
                      <div className="absolute top-4 left-[12.5%] right-[12.5%] h-0.5 bg-slate-800 z-0"></div>
                      
                      {[
                        { label: 'Authorized', desc: 'Secure approval', done: true, icon: ClipboardCheck },
                        { label: 'Assembling', desc: 'Aero Labs core', done: true, icon: Settings },
                        { label: 'Dispatched', desc: 'Aero Express', done: order.status !== 'Processing', icon: Truck },
                        { label: 'Delivered', desc: 'At destination', done: order.status === 'Delivered', icon: CheckCircle2 }
                      ].map((step, sIdx) => {
                        const StepIcon = step.icon;
                        return (
                          <div key={sIdx} className="flex flex-col items-center text-center z-10">
                            <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center border transition-all ${
                              step.done 
                                ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-500/20' 
                                : 'bg-slate-900 border-slate-800 text-slate-600'
                            }`}>
                              <StepIcon className="w-4 h-4" />
                            </div>
                            <span className={`text-[11px] font-bold mt-2 ${step.done ? 'text-white' : 'text-slate-500'}`}>{step.label}</span>
                            <span className="text-[9px] text-slate-500 font-mono mt-0.5">{step.desc}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB: REWARDS */}
        {activeTab === 'rewards' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Point Banner */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/20 relative overflow-hidden flex flex-col justify-between h-48">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none"></div>
                <div>
                  <span className="text-[10px] text-blue-400 font-mono uppercase tracking-widest block mb-1">AERO MEMBER VIP</span>
                  <h3 className="text-4xl font-extrabold text-white font-mono">{rewardPoints} pts</h3>
                </div>
                <div>
                  <span className="text-xs text-slate-300">Equivalent to <strong className="text-emerald-400">${(rewardPoints / 10).toFixed(2)} USD</strong> credit balance</span>
                  <p className="text-[10px] text-slate-500 mt-1">Accumulated automatically at 10% cash back values</p>
                </div>
              </div>

              {/* VIP Level */}
              <div className="p-6 rounded-2xl bg-slate-900/20 border border-slate-800 flex flex-col justify-between h-48">
                <div>
                  <span className="text-xs text-slate-400 block mb-1">MEMBERSHIP LEVEL</span>
                  <h3 className="text-xl font-bold text-white">Titanium Guild Status</h3>
                  <p className="text-xs text-slate-400 mt-1">You are in the top 5% of international hardware purists.</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-500 font-mono">
                    <span>Level Progression</span>
                    <span>{rewardPoints} / 2,000 pts</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500" style={{ width: `${Math.min(100, (rewardPoints/2000)*100)}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Exclusive Perks */}
            <div className="space-y-4">
              <h4 className="font-bold text-white text-base">Your Active Member Benefits</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { title: 'Global Free Express', desc: 'No-cost 12-hour logistics globally on any micro-chip products.', icon: Truck },
                  { title: 'Aero Labs Concierge', desc: 'Direct secure access to lead hardware engineers for tuning support.', icon: User },
                  { title: 'Titanium Replacement', desc: 'Complimentary visual replacement guarantee if metallic drops occur.', icon: Shield }
                ].map((b, i) => {
                  const BIcon = b.icon;
                  return (
                    <div key={i} className="p-4 rounded-xl bg-slate-900/30 border border-slate-800/60 space-y-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                        <BIcon className="w-4.5 h-4.5" />
                      </div>
                      <h5 className="font-bold text-white text-xs">{b.title}</h5>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{b.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB: ADDRESSES */}
        {activeTab === 'addresses' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-slate-900/20 p-4 border border-slate-800 rounded-xl">
              <p className="text-xs text-slate-400">Manage your shipping destinations. These can be selected directly inside Checkout with one-click encryption keys.</p>
              <button 
                onClick={() => setIsAddingAddr(true)}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-lg transition-all"
              >
                Register Location
              </button>
            </div>

            {isAddingAddr && (
              <form onSubmit={handleAddAddress} className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-3.5 animate-fadeIn">
                <h3 className="font-bold text-xs text-white uppercase tracking-wider">Register New Logistics Address</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input 
                    type="text" required placeholder="Full Name"
                    value={newAddr.fullName} onChange={e => setNewAddr({ ...newAddr, fullName: e.target.value })}
                    className="bg-slate-950 border border-slate-800 text-xs p-2 rounded-lg text-white"
                  />
                  <input 
                    type="email" required placeholder="Email Address"
                    value={newAddr.email} onChange={e => setNewAddr({ ...newAddr, email: e.target.value })}
                    className="bg-slate-950 border border-slate-800 text-xs p-2 rounded-lg text-white"
                  />
                  <input 
                    type="text" required placeholder="Phone Number"
                    value={newAddr.phone} onChange={e => setNewAddr({ ...newAddr, phone: e.target.value })}
                    className="bg-slate-950 border border-slate-800 text-xs p-2 rounded-lg text-white"
                  />
                  <input 
                    type="text" required placeholder="Street Location"
                    value={newAddr.street} onChange={e => setNewAddr({ ...newAddr, street: e.target.value })}
                    className="bg-slate-950 border border-slate-800 text-xs p-2 rounded-lg text-white font-sans"
                  />
                  <input 
                    type="text" required placeholder="City"
                    value={newAddr.city} onChange={e => setNewAddr({ ...newAddr, city: e.target.value })}
                    className="bg-slate-950 border border-slate-800 text-xs p-2 rounded-lg text-white"
                  />
                  <input 
                    type="text" required placeholder="Zip Code"
                    value={newAddr.zipCode} onChange={e => setNewAddr({ ...newAddr, zipCode: e.target.value })}
                    className="bg-slate-950 border border-slate-800 text-xs p-2 rounded-lg text-white"
                  />
                </div>
                <div className="flex justify-end gap-2 text-xs">
                  <button type="button" onClick={() => setIsAddingAddr(false)} className="px-3 py-1.5 bg-slate-800 rounded-lg">Discard</button>
                  <button type="submit" className="px-3 py-1.5 bg-blue-600 text-white rounded-lg font-semibold">Confirm Address</button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addresses.map((addr, idx) => (
                <div key={idx} className="p-5 rounded-xl bg-slate-900/30 border border-slate-800/60 relative">
                  <div className="flex items-center gap-2 text-blue-400 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span className="font-bold text-xs">Registered Hub {idx === 0 ? '(Primary)' : ''}</span>
                  </div>
                  <h4 className="font-bold text-sm text-white mb-1">{addr.fullName}</h4>
                  <p className="text-xs text-slate-300">{addr.street}</p>
                  <p className="text-xs text-slate-400">{addr.city}, {addr.zipCode} | {addr.country}</p>
                  <p className="text-[11px] text-slate-500 mt-2 font-mono">{addr.phone}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: SECURITY */}
        {activeTab === 'security' && (
          <div className="space-y-6 max-w-xl">
            <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 space-y-4">
              <h3 className="font-bold text-white text-base">Interactive Encryption Keys</h3>
              <p className="text-xs text-slate-400">We secure your transactions utilizing fully client-side localized keys. Your private details are never broadcasted to secondary servers.</p>
              
              <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between font-mono text-xs">
                <div>
                  <span className="text-slate-500 block text-[9px]">LOCAL PUBLIC PIN</span>
                  <span className="text-blue-400 font-bold">SHA256: 9fb3...8e3f</span>
                </div>
                <button 
                  onClick={() => alert('Local public cryptokey regenerated successfully!')}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-[10px] rounded"
                >
                  Regenerate
                </button>
              </div>

              <div className="flex items-center justify-between border-t border-slate-800 pt-4 text-xs">
                <div>
                  <span className="font-bold text-white block">Two-Factor Authenticator (2FA)</span>
                  <span className="text-slate-400">Requirement for order value above $2000.</span>
                </div>
                <div className="w-10 h-6 bg-blue-600 rounded-full flex items-center justify-end px-1 cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
