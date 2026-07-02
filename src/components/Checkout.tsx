import React, { useState } from 'react';
import { CartItem, Coupon, Order, UserAddress } from '../types';
import { coupons as availableCoupons } from '../data';
import { 
  CreditCard, ShieldCheck, Tag, CheckCircle2, ChevronRight, Lock, Ticket, Laptop, 
  Printer, Coins 
} from 'lucide-react';

interface CheckoutProps {
  cartItems: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  appliedCoupon: Coupon | null;
  onApplyCoupon: (coupon: Coupon | null) => void;
  onCompleteOrder: (order: Order) => void;
  onClose: () => void;
}

export default function Checkout({
  cartItems,
  subtotal,
  discount,
  shipping,
  tax,
  total,
  appliedCoupon,
  onApplyCoupon,
  onCompleteOrder,
  onClose
}: CheckoutProps) {
  const [address, setAddress] = useState<UserAddress>({
    fullName: 'Shifici Maxamuud',
    email: 'shificimaxamuud@gmail.com',
    phone: '+1 (555) 019-2834',
    street: '142 Innovation Ave, Suite 300',
    city: 'Silicon Valley',
    zipCode: '94025',
    country: 'United States'
  });

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'applepay' | 'paypal' | 'cod'>('card');
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  // Card input states
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const matched = availableCoupons.find(c => c.code === couponInput.toUpperCase());
    
    if (!matched) {
      setCouponError('Invalid promo code');
      return;
    }

    if (matched.minAmount && subtotal < matched.minAmount) {
      setCouponError(`Min. spend for this code is $${matched.minAmount}`);
      return;
    }

    onApplyCoupon(matched);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate luxury processing delay
    setTimeout(() => {
      const newOrder: Order = {
        id: 'AERO-' + Math.floor(100000 + Math.random() * 900000),
        date: new Date().toISOString().split('T')[0],
        items: [...cartItems],
        subtotal,
        discount,
        shipping,
        tax,
        total,
        shippingAddress: address,
        paymentMethod: paymentMethod.toUpperCase(),
        status: 'Processing',
        trackingNumber: 'AEX-' + Math.floor(500000 + Math.random() * 500000)
      };

      setCompletedOrder(newOrder);
      setIsProcessing(false);
      onCompleteOrder(newOrder);
    }, 1800);
  };

  const handlePrint = () => {
    window.print();
  };

  if (completedOrder) {
    return (
      <div className="fixed inset-0 bg-[#020617]/70 backdrop-blur-xl z-50 overflow-y-auto flex items-center justify-center p-4 text-white font-sans">
        <div className="w-full max-w-xl frosted-glass-strong rounded-3xl p-8 text-center space-y-6 shadow-2xl animate-scaleIn print:border-none print:bg-white print:text-black">
          <div className="w-14 h-14 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 print:hidden">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          
          <div className="print:text-left">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-1 print:hidden">Transaction Authorized</span>
            <h2 className="text-2xl font-bold tracking-tight text-white print:text-black">Order Perfection Achieved</h2>
            <p className="text-xs text-slate-400 mt-2 print:text-slate-700 leading-relaxed">
              Your transaction key was hashed successfully. Aero Elite logistics has scheduled assembly for your electronic setup.
            </p>
          </div>

          {/* Graphical Invoice */}
          <div className="p-6 bg-slate-950/60 border border-slate-800 rounded-2xl text-left font-mono text-xs space-y-4 print:bg-white print:text-black print:border-black">
            <div className="flex justify-between border-b border-slate-800/60 pb-3">
              <div>
                <span className="font-bold text-slate-300 print:text-black block">AERO INTERNATIONAL</span>
                <span className="text-[10px] text-slate-500">Secure cryptographic invoice</span>
              </div>
              <div className="text-right">
                <span className="text-blue-400 font-bold block">{completedOrder.id}</span>
                <span className="text-[10px] text-slate-500">{completedOrder.date}</span>
              </div>
            </div>

            <div className="space-y-1 text-slate-300 print:text-black">
              <span className="text-[10px] text-slate-500 block">DELIVER TO:</span>
              <span className="font-bold block">{completedOrder.shippingAddress.fullName}</span>
              <p>{completedOrder.shippingAddress.street}</p>
              <p>{completedOrder.shippingAddress.city}, {completedOrder.shippingAddress.zipCode}</p>
              <p className="text-[10px] text-slate-500 mt-1">PHONE: {completedOrder.shippingAddress.phone}</p>
            </div>

            <div className="border-t border-b border-slate-800/60 py-3 space-y-2">
              <span className="text-[10px] text-slate-500 block">PURCHASED SPECIMENS:</span>
              {completedOrder.items.map((it, idx) => (
                <div key={idx} className="flex justify-between text-[11px]">
                  <span className="text-slate-300 truncate max-w-[280px] print:text-black">{it.product.name} (x{it.quantity})</span>
                  <span>${(it.product.price * it.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="space-y-1 text-right">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal:</span>
                <span>${completedOrder.subtotal.toLocaleString()}</span>
              </div>
              {completedOrder.discount > 0 && (
                <div className="flex justify-between text-purple-400">
                  <span>Aero Discount:</span>
                  <span>-${completedOrder.discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-400">
                <span>Global Express:</span>
                <span>{completedOrder.shipping === 0 ? 'FREE' : `$${completedOrder.shipping}`}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Taxes:</span>
                <span>${completedOrder.tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold text-sm border-t border-slate-800/60 pt-2 print:text-black">
                <span>TOTAL COST:</span>
                <span>${completedOrder.total.toLocaleString()}</span>
              </div>
            </div>

            <div className="text-[10px] text-slate-500 text-center pt-3 border-t border-dashed border-slate-800/60">
              TRACKING NO: {completedOrder.trackingNumber} | PAY: {completedOrder.paymentMethod}
            </div>
          </div>

          <div className="flex justify-center gap-3 pt-4 print:hidden">
            <button 
              onClick={handlePrint}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs rounded-xl flex items-center gap-2 transition-all"
            >
              <Printer className="w-4 h-4" /> Print Invoice
            </button>
            <button 
              onClick={onClose}
              className="px-6 py-2.5 bg-gradient-to-tr from-blue-600 to-purple-600 text-white font-semibold text-xs rounded-xl hover:brightness-110 transition-all"
            >
              Continue shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-[#020617]/70 backdrop-blur-xl z-50 overflow-y-auto flex items-center justify-center p-4 text-white font-sans">
      <div className="w-full max-w-4xl frosted-glass-strong rounded-3xl p-6 md:p-8 relative grid grid-cols-1 md:grid-cols-12 gap-8 shadow-2xl animate-scaleIn">
        
        {/* Absolute header close */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-slate-400 hover:text-white text-xs px-3 py-1.5 bg-slate-800 rounded-lg"
        >
          Close Checkout
        </button>

        {/* Column Left: Billing & Shipping Forms */}
        <form onSubmit={handlePlaceOrder} className="md:col-span-7 space-y-6">
          <div className="border-b border-slate-800/60 pb-3">
            <span className="text-[10px] font-mono text-blue-400 tracking-widest block uppercase mb-1">Step 1 of 2</span>
            <h3 className="text-lg font-bold tracking-tight text-white">Logistics & Billing Core</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] text-slate-400 font-mono uppercase mb-1">Full Name</label>
              <input 
                type="text" required
                value={address.fullName}
                onChange={e => setAddress({ ...address, fullName: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 font-mono uppercase mb-1">Email</label>
              <input 
                type="email" required
                value={address.email}
                onChange={e => setAddress({ ...address, email: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 font-mono uppercase mb-1">Phone Number</label>
              <input 
                type="text" required
                value={address.phone}
                onChange={e => setAddress({ ...address, phone: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:border-blue-500 outline-none font-mono"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 font-mono uppercase mb-1">Shipping Street</label>
              <input 
                type="text" required
                value={address.street}
                onChange={e => setAddress({ ...address, street: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 font-mono uppercase mb-1">City</label>
              <input 
                type="text" required
                value={address.city}
                onChange={e => setAddress({ ...address, city: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 font-mono uppercase mb-1">Zip Code</label>
              <input 
                type="text" required
                value={address.zipCode}
                onChange={e => setAddress({ ...address, zipCode: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:border-blue-500 outline-none font-mono"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="border-b border-slate-800/60 pb-2">
              <span className="text-[10px] font-mono text-purple-400 tracking-widest block uppercase mb-1">Step 2 of 2</span>
              <h3 className="text-sm font-bold text-white">Payment Method</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: 'card', name: 'Credit Card', icon: CreditCard },
                { id: 'applepay', name: 'Apple Pay', icon: Lock },
                { id: 'paypal', name: 'PayPal', icon: ChevronRight },
                { id: 'cod', name: 'Cash on Del.', icon: Coins }
              ].map(method => {
                const MIcon = method.icon;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id as any)}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      paymentMethod === method.id 
                        ? 'border-blue-500 bg-blue-500/10 text-blue-400' 
                        : 'border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <MIcon className="w-5 h-5 mx-auto mb-1.5" />
                    <span className="text-[10px] font-bold block whitespace-nowrap">{method.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Credit card sub-form */}
            {paymentMethod === 'card' && (
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl grid grid-cols-3 gap-3 animate-slideDown">
                <div className="col-span-3">
                  <label className="block text-[9px] text-slate-500 font-mono uppercase mb-1">Card Number</label>
                  <input 
                    type="text" required placeholder="4242 •••• •••• 4242"
                    value={cardNumber} onChange={e => setCardNumber(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-850 p-2 text-xs rounded-lg text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-slate-500 font-mono uppercase mb-1">Expiry</label>
                  <input 
                    type="text" required placeholder="MM/YY"
                    value={cardExpiry} onChange={e => setCardExpiry(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-850 p-2 text-xs rounded-lg text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-slate-500 font-mono uppercase mb-1">CVV</label>
                  <input 
                    type="text" required placeholder="123"
                    value={cardCvv} onChange={e => setCardCvv(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-850 p-2 text-xs rounded-lg text-white font-mono"
                  />
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            {isProcessing ? 'Verifying with payment core...' : `Authorize Secure Transaction - $${total.toLocaleString()}`}
          </button>
        </form>

        {/* Column Right: Order Summary */}
        <div className="md:col-span-5 space-y-6">
          <div className="border-b border-slate-800/60 pb-3">
            <h3 className="text-lg font-bold tracking-tight text-white">Specimen Summary</h3>
          </div>

          <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2">
            {cartItems.map((it, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2.5">
                  <img src={it.product.images[0]} alt={it.product.name} className="w-10 h-10 rounded-lg object-cover" />
                  <div>
                    <span className="font-bold text-slate-200 block max-w-[150px] truncate">{it.product.name}</span>
                    <span className="text-[10px] text-slate-500 font-mono">Qty: {it.quantity}</span>
                  </div>
                </div>
                <span className="font-mono font-semibold">${(it.product.price * it.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>

          {/* Coupon Code Section */}
          <form onSubmit={handleApplyCoupon} className="pt-4 border-t border-slate-800/60">
            <span className="text-[10px] font-mono text-slate-400 block mb-1.5 uppercase">Apply Campaign Coupon:</span>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Code (e.g., WELCOME50)"
                value={couponInput}
                onChange={e => setCouponInput(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white uppercase font-mono outline-none focus:border-blue-500"
              />
              <button 
                type="submit"
                className="px-4 py-2 bg-slate-800 text-slate-200 rounded-xl font-bold text-xs hover:bg-slate-700 transition-all flex items-center gap-1.5"
              >
                <Ticket className="w-3.5 h-3.5" /> Apply
              </button>
            </div>
            {couponError && <p className="text-[10px] text-red-400 font-mono mt-1">{couponError}</p>}
            {appliedCoupon && (
              <p className="text-[10px] text-emerald-400 font-mono mt-1 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Applied: {appliedCoupon.code} ({appliedCoupon.discountPercentage}% off)
              </p>
            )}
          </form>

          {/* Totals Box */}
          <div className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-2xl text-xs space-y-2">
            <div className="flex justify-between text-slate-400">
              <span>MSRP Subtotal:</span>
              <span className="font-mono font-semibold text-slate-200">${subtotal.toLocaleString()}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-purple-400">
                <span>Loyalty discount:</span>
                <span className="font-mono font-semibold">-${discount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-400">
              <span>Aero Global Express:</span>
              <span className="font-mono font-semibold text-slate-200">{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>National Taxes:</span>
              <span className="font-mono font-semibold text-slate-200">${tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-white font-bold border-t border-slate-850 pt-2 text-sm">
              <span>TOTAL VALUE:</span>
              <span className="font-mono text-emerald-400 font-extrabold">${total.toLocaleString()}</span>
            </div>
          </div>

          <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex gap-3 items-center">
            <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0" />
            <span className="text-[10px] text-slate-400 leading-normal">
              100% Secure AES-256 encrypted ledger. Fully PCI-DSS compliant payment system processing.
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
