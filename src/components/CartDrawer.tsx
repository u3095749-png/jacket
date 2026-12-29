import React, { useState } from 'react';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  X
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
    promoCode,
    applyPromoCode,
    discountAmount,
    deliveryCharges,
    cartFinalTotal,
    setIsCheckoutOpen,
  } = useStore();

  const [inputCode, setInputCode] = useState('');

  if (!isCartOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode.trim()) {
      applyPromoCode(inputCode);
      setInputCode('');
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#061C20] border-l border-[#B96F48]/30 shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-[#B96F48]/20 flex items-center justify-between bg-[#082C2E]/60">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#D69A72]" />
              <h2 className="font-editorial text-xl text-[#F4EBDD] font-medium">Your Shopping Bag</h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#B96F48]/20 text-[#D69A72] border border-[#B96F48]/30">
                {cart.length} {cart.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-full text-[#D9B99A] hover:text-white hover:bg-[#082C2E] transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#082C2E] border border-[#B96F48]/30 flex items-center justify-center mx-auto text-[#D69A72]/50">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-editorial text-xl text-[#F4EBDD]">Your Bag is Empty</h3>
                <p className="text-xs text-[#D9B99A]/70 max-w-xs mx-auto">
                  Explore our handcrafted collection of Italian leather, down puffers, and varsity jackets.
                </p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    const el = document.getElementById('shop-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#B96F48] text-white text-xs font-semibold tracking-wide shadow-md"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              <>
                {/* Free shipping progress indicator */}
                <div className="p-3 rounded-xl bg-[#082C2E]/70 border border-[#B96F48]/25 text-xs">
                  <div className="flex items-center justify-between text-[#D69A72] mb-1.5 font-medium">
                    <span className="flex items-center gap-1.5">
                      <Truck className="w-4 h-4" />
                      {cartSubtotal >= 10000
                        ? 'Congratulations! Free Delivery Unlocked'
                        : `Add Rs. ${(10000 - cartSubtotal).toLocaleString()} for Free Delivery`}
                    </span>
                    <span className="font-mono text-[11px]">PKR 10,000 threshold</span>
                  </div>
                  <div className="w-full bg-[#061C20] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-[#B96F48] to-[#D69A72] h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (cartSubtotal / 10000) * 100)}%` }}
                    />
                  </div>
                </div>

                {cart.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                    className="flex gap-4 p-3 rounded-2xl bg-[#082C2E]/60 border border-[#B96F48]/20 relative group"
                  >
                    {/* Thumbnail */}
                    <div className="w-20 h-20 rounded-xl bg-[#061C20] border border-[#B96F48]/20 overflow-hidden shrink-0 flex items-center justify-center p-1">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-editorial text-sm font-medium text-[#F4EBDD] line-clamp-1">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                            className="text-[#D9B99A]/50 hover:text-red-400 transition-colors p-0.5"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[#D69A72] mt-0.5">
                          Size: <span className="text-[#F4EBDD]">{item.selectedSize}</span> · Color:{' '}
                          <span className="text-[#F4EBDD]">{item.selectedColor}</span>
                        </p>
                      </div>

                      {/* Quantity Stepper & Line Price */}
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center rounded-lg bg-[#061C20] border border-[#B96F48]/30">
                          <button
                            onClick={() =>
                              updateCartQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)
                            }
                            className="p-1 px-2 text-[#D9B99A] hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-mono text-xs px-2 text-[#F4EBDD]">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateCartQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)
                            }
                            className="p-1 px-2 text-[#D9B99A] hover:text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-mono text-xs sm:text-sm font-bold text-[#F4EBDD]">
                          Rs. {(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Promo Code Form */}
                <form onSubmit={handleApplyPromo} className="pt-2">
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-[#D69A72] absolute left-3 top-3" />
                      <input
                        type="text"
                        placeholder="Promo code (e.g. VELORA10)"
                        value={inputCode}
                        onChange={(e) => setInputCode(e.target.value)}
                        className="w-full bg-[#082C2E] text-xs text-[#F4EBDD] placeholder-[#D9B99A]/50 rounded-xl py-2.5 pl-8 pr-3 border border-[#B96F48]/30 uppercase focus:border-[#B96F48] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-[#082C2E] hover:bg-[#B96F48] border border-[#B96F48]/40 text-xs font-semibold text-[#F4EBDD] transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {promoCode && (
                    <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Promo code <span className="font-bold">{promoCode}</span> applied!
                    </p>
                  )}
                </form>
              </>
            )}
          </div>

          {/* Footer Totals & Checkout Button */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-[#B96F48]/25 bg-[#082C2E]/80 space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#D9B99A]/80">
                  <span>Subtotal</span>
                  <span className="font-mono text-[#F4EBDD]">Rs. {cartSubtotal.toLocaleString()}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-medium">
                    <span>VIP Discount</span>
                    <span className="font-mono">-Rs. {discountAmount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#D9B99A]/80">
                  <span>Delivery Charges (Across Pakistan)</span>
                  <span className="font-mono text-[#F4EBDD]">
                    {deliveryCharges === 0 ? <span className="text-emerald-400 font-bold">FREE</span> : `Rs. ${deliveryCharges}`}
                  </span>
                </div>

                <div className="pt-2 border-t border-[#B96F48]/20 flex justify-between text-sm sm:text-base font-bold text-[#F4EBDD]">
                  <span>Total Amount</span>
                  <span className="font-mono text-[#D69A72] text-lg">Rs. {cartFinalTotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={handleProceedToCheckout}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#B96F48] to-[#9B5532] hover:from-[#C77C54] hover:to-[#A75E3B] text-[#F4EBDD] font-semibold text-sm tracking-wide shadow-[0_0_20px_rgba(185,111,72,0.4)] flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-4 text-[11px] text-[#D9B99A]/60">
                <span>Cash on Delivery</span>
                <span>·</span>
                <span>WhatsApp Instant Order</span>
                <span>·</span>
                <span>100% Authentic</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
