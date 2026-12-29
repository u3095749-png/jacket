import React from 'react';
import { ArrowRight, Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    products,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    moveWishlistToCart,
    setSelectedProduct,
  } = useStore();

  if (!isWishlistOpen) return null;

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#061C20] border-l border-[#B96F48]/30 shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-[#B96F48]/20 flex items-center justify-between bg-[#082C2E]/60">
            <div className="flex items-center gap-2.5">
              <Heart className="w-5 h-5 text-[#B96F48] fill-[#B96F48]" />
              <h2 className="font-editorial text-xl text-[#F4EBDD] font-medium">Saved Wishlist</h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#B96F48]/20 text-[#D69A72] border border-[#B96F48]/30">
                {wishlistProducts.length} {wishlistProducts.length === 1 ? 'jacket' : 'jackets'}
              </span>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-1.5 rounded-full text-[#D9B99A] hover:text-white hover:bg-[#082C2E] transition-colors"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistProducts.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#082C2E] border border-[#B96F48]/30 flex items-center justify-center mx-auto text-[#B96F48]/50">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="font-editorial text-xl text-[#F4EBDD]">Your Wishlist is Empty</h3>
                <p className="text-xs text-[#D9B99A]/70 max-w-xs mx-auto">
                  Click the heart icon on any jacket to save your favorites for later styling.
                </p>
                <button
                  onClick={() => {
                    setIsWishlistOpen(false);
                    const el = document.getElementById('shop-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#B96F48] text-white text-xs font-semibold tracking-wide shadow-md"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              wishlistProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-4 p-3 rounded-2xl bg-[#082C2E]/60 border border-[#B96F48]/20 relative group"
                >
                  {/* Thumbnail */}
                  <div
                    onClick={() => {
                      setSelectedProduct(product);
                      setIsWishlistOpen(false);
                    }}
                    className="w-20 h-20 rounded-xl bg-[#061C20] border border-[#B96F48]/20 overflow-hidden shrink-0 flex items-center justify-center p-1 cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4
                          onClick={() => {
                            setSelectedProduct(product);
                            setIsWishlistOpen(false);
                          }}
                          className="font-editorial text-sm font-medium text-[#F4EBDD] line-clamp-1 hover:text-[#D69A72] cursor-pointer"
                        >
                          {product.name}
                        </h4>
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className="text-[#D9B99A]/50 hover:text-red-400 transition-colors p-0.5"
                          title="Remove from wishlist"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs font-mono font-bold text-[#D69A72] mt-0.5">
                        Rs. {product.price.toLocaleString()}
                      </p>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => moveWishlistToCart(product.id)}
                        className="w-full py-1.5 px-3 rounded-xl bg-gradient-to-r from-[#B96F48] to-[#9B5532] hover:from-[#C77C54] hover:to-[#A75E3B] text-[#F4EBDD] text-xs font-medium flex items-center justify-center gap-1.5 transition-all shadow-sm"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Bag</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
