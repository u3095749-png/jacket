import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Truck,
  User,
  X
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order } from '../types';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    discountAmount,
    deliveryCharges,
    cartFinalTotal,
    placeOrder,
    showToast,
  } = useStore();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Lahore');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'whatsapp'>('cod');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  if (!isCheckoutOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Please enter your full name';
    if (!phone.trim() || phone.length < 10) errs.phone = 'Please provide a valid 11-digit phone number (e.g. 03001234567)';
    if (!email.trim() || !email.includes('@')) errs.email = 'Please provide a valid email address';
    if (!address.trim()) errs.address = 'Please specify your complete street delivery address';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const order = placeOrder({
      customerName: fullName,
      phone,
      email,
      city,
      address,
      paymentMethod,
      orderNotes: notes,
    });

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#B96F48', '#D69A72', '#F4EBDD', '#082C2E'],
      });
    } catch (e) {
      // safe fallback
    }

    setPlacedOrder(order);

    // If WhatsApp order selected, open formatted WhatsApp link
    if (paymentMethod === 'whatsapp') {
      const itemsText = order.items
        .map((i) => `• ${i.product.name} (${i.selectedSize}, ${i.selectedColor}) x${i.quantity} - Rs. ${i.product.price * i.quantity}`)
        .join('%0A');
      const waMsg = `*NEW VELORA JACKETS ORDER (${order.id})*%0A%0A*Customer:* ${order.customerName}%0A*Phone:* ${order.phone}%0A*City:* ${order.city}%0A*Address:* ${order.address}%0A%0A*Ordered Items:*%0A${itemsText}%0A%0A*Total Amount:* Rs. ${order.total.toLocaleString()} (COD)%0A%0APlease confirm my order shipment!`;
      const waUrl = `https://wa.me/923001234567?text=${waMsg}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setPlacedOrder(null);
  };

  const copyOrderId = () => {
    if (placedOrder) {
      navigator.clipboard?.writeText(placedOrder.id);
      showToast(`Copied Order #${placedOrder.id} to clipboard`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-in fade-in duration-300">
      <div className="relative w-full max-w-3xl rounded-3xl bg-[#061C20] border border-[#B96F48]/40 shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden my-auto max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-[#B96F48]/25 bg-[#082C2E]/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#B96F48]/20 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72]">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-editorial text-xl sm:text-2xl text-[#F4EBDD] font-medium">
                {placedOrder ? 'Order Confirmed' : 'Checkout & Express Delivery'}
              </h2>
              <p className="text-xs text-[#D9B99A]/70">
                {placedOrder ? 'Thank you for choosing Velora Luxury Jackets' : 'Free insured delivery across Pakistan with Cash on Delivery'}
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-full text-[#D9B99A] hover:text-white hover:bg-[#082C2E] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-6 sm:p-8">
          {placedOrder ? (
            /* Post-Order Receipt Screen */
            <div className="text-center space-y-6 py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#D69A72] uppercase tracking-widest">
                  Order Successfully Placed
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#F4EBDD]">
                  Welcome to the Velora Circle, {placedOrder.customerName}
                </h3>
                <p className="text-xs text-[#D9B99A]/80 max-w-md mx-auto pt-1">
                  Your bespoke jacket order has been queued for hand-inspection and dispatch. You will receive an SMS and WhatsApp confirmation shortly.
                </p>
              </div>

              {/* Order ID Pill */}
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-[#082C2E] border border-[#B96F48]/40">
                <span className="text-xs text-[#D9B99A]">Order Reference:</span>
                <span className="font-mono font-bold text-sm text-[#F4EBDD]">{placedOrder.id}</span>
                <button
                  onClick={copyOrderId}
                  className="p-1 text-[#D69A72] hover:text-white transition-colors"
                  title="Copy Order ID"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Summary Card */}
              <div className="text-left p-5 rounded-2xl bg-[#082C2E]/60 border border-[#B96F48]/20 space-y-3 max-w-lg mx-auto text-xs">
                <div className="flex justify-between border-b border-[#B96F48]/15 pb-2">
                  <span className="text-[#D9B99A]/70">Delivery Address:</span>
                  <span className="text-[#F4EBDD] font-medium text-right max-w-xs">
                    {placedOrder.address}, {placedOrder.city}
                  </span>
                </div>
                <div className="flex justify-between border-b border-[#B96F48]/15 pb-2">
                  <span className="text-[#D9B99A]/70">Contact Number:</span>
                  <span className="text-[#F4EBDD] font-medium">{placedOrder.phone}</span>
                </div>
                <div className="flex justify-between border-b border-[#B96F48]/15 pb-2">
                  <span className="text-[#D9B99A]/70">Payment Method:</span>
                  <span className="text-[#D69A72] font-semibold uppercase">
                    {placedOrder.paymentMethod === 'cod' ? 'Cash on Delivery (Pay upon arrival)' : 'WhatsApp Verified Order'}
                  </span>
                </div>
                <div className="flex justify-between pt-1 text-sm font-bold text-[#F4EBDD]">
                  <span>Total Payable:</span>
                  <span className="font-mono text-[#D69A72]">Rs. {placedOrder.total.toLocaleString()}</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleClose}
                  className="px-8 py-3 rounded-2xl bg-gradient-to-r from-[#B96F48] to-[#9B5532] text-white font-medium text-xs sm:text-sm tracking-wide shadow-md"
                >
                  Continue Exploring Velora
                </button>
              </div>
            </div>
          ) : (
            /* Checkout Form */
            <form onSubmit={handlePlaceOrder} className="space-y-6">
              {/* Order Items Preview */}
              <div className="p-4 rounded-2xl bg-[#082C2E]/60 border border-[#B96F48]/20 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-[#D69A72] uppercase tracking-wider">
                  <span className="flex items-center gap-1.5">
                    <ShoppingBag className="w-4 h-4" /> Order Summary ({cart.length} jackets)
                  </span>
                  <span className="font-mono text-[#F4EBDD] text-sm">
                    Rs. {cartFinalTotal.toLocaleString()}
                  </span>
                </div>

                <div className="divide-y divide-[#B96F48]/10 max-h-36 overflow-y-auto">
                  {cart.map((item, i) => (
                    <div key={i} className="py-2 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-[#F4EBDD] font-medium">{item.product.name}</span>
                        <span className="text-[#D9B99A]/60 block text-[11px]">
                          Size: {item.selectedSize} · {item.selectedColor} · Qty: {item.quantity}
                        </span>
                      </div>
                      <span className="font-mono text-[#D9B99A]">
                        Rs. {(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Details Inputs */}
              <div className="space-y-4">
                <h3 className="text-xs font-semibold text-[#D69A72] uppercase tracking-wider">
                  Shipping & Contact Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs text-[#F4EBDD] mb-1">Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Daniyal Ahmed"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#082C2E] text-xs text-[#F4EBDD] rounded-xl p-3 border border-[#B96F48]/30 focus:border-[#B96F48] focus:outline-none"
                    />
                    {errors.fullName && <p className="text-[11px] text-red-400 mt-1">{errors.fullName}</p>}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="block text-xs text-[#F4EBDD] mb-1">Phone Number (WhatsApp) *</label>
                    <input
                      type="tel"
                      placeholder="e.g. 0300 1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#082C2E] text-xs text-[#F4EBDD] rounded-xl p-3 border border-[#B96F48]/30 focus:border-[#B96F48] focus:outline-none"
                    />
                    {errors.phone && <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label className="block text-xs text-[#F4EBDD] mb-1">Email Address *</label>
                    <input
                      type="email"
                      placeholder="e.g. customer@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#082C2E] text-xs text-[#F4EBDD] rounded-xl p-3 border border-[#B96F48]/30 focus:border-[#B96F48] focus:outline-none"
                    />
                    {errors.email && <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>}
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-xs text-[#F4EBDD] mb-1">City *</label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-[#082C2E] text-xs text-[#F4EBDD] rounded-xl p-3 border border-[#B96F48]/30 focus:border-[#B96F48] focus:outline-none"
                    >
                      <option value="Lahore">Lahore</option>
                      <option value="Karachi">Karachi</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Multan">Multan</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Sialkot">Sialkot</option>
                      <option value="Gujranwala">Gujranwala</option>
                      <option value="Quetta">Quetta</option>
                      <option value="Other">Other Cities (Express Courier)</option>
                    </select>
                  </div>
                </div>

                {/* Delivery Street Address */}
                <div>
                  <label className="block text-xs text-[#F4EBDD] mb-1">Street Address & Landmark *</label>
                  <textarea
                    rows={2}
                    placeholder="House / Apartment number, Street name, Sector / Phase, Landmark..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-[#082C2E] text-xs text-[#F4EBDD] rounded-xl p-3 border border-[#B96F48]/30 focus:border-[#B96F48] focus:outline-none"
                  />
                  {errors.address && <p className="text-[11px] text-red-400 mt-1">{errors.address}</p>}
                </div>

                {/* Special Delivery Notes */}
                <div>
                  <label className="block text-xs text-[#D9B99A]/70 mb-1">Special Delivery Instructions (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Please call before delivery, deliver after 2 PM"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-[#082C2E] text-xs text-[#F4EBDD] rounded-xl p-2.5 border border-[#B96F48]/20 focus:border-[#B96F48] focus:outline-none"
                  />
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-[#D69A72] uppercase tracking-wider">
                  Payment Method
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'bg-[#082C2E] border-[#B96F48] shadow-md'
                        : 'bg-[#061C20] border-[#B96F48]/20 hover:border-[#B96F48]/40'
                    }`}
                  >
                    <div className="w-5 h-5 rounded-full border border-[#B96F48] flex items-center justify-center">
                      {paymentMethod === 'cod' && <div className="w-2.5 h-2.5 rounded-full bg-[#B96F48]" />}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#F4EBDD]">Cash on Delivery (COD)</p>
                      <p className="text-[10px] text-[#D9B99A]/70">Pay courier cash upon safe delivery</p>
                    </div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('whatsapp')}
                    className={`p-3.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                      paymentMethod === 'whatsapp'
                        ? 'bg-[#082C2E] border-[#B96F48] shadow-md'
                        : 'bg-[#061C20] border-[#B96F48]/20 hover:border-[#B96F48]/40'
                    }`}
                  >
                    <div className="w-5 h-5 rounded-full border border-[#B96F48] flex items-center justify-center">
                      {paymentMethod === 'whatsapp' && <div className="w-2.5 h-2.5 rounded-full bg-[#B96F48]" />}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                        <MessageCircle className="w-3.5 h-3.5" /> Order via WhatsApp
                      </p>
                      <p className="text-[10px] text-[#D9B99A]/70">Instant VIP verification on WhatsApp</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 border-t border-[#B96F48]/20">
                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#B96F48] to-[#9B5532] hover:from-[#C77C54] hover:to-[#A75E3B] text-[#F4EBDD] font-semibold text-sm tracking-wide shadow-[0_0_25px_rgba(185,111,72,0.5)] flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Confirm Order — Rs. {cartFinalTotal.toLocaleString()}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
