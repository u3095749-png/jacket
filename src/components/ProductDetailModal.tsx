import React, { useState } from 'react';
import {
  Check,
  Heart,
  HelpCircle,
  Minus,
  Plus,
  Ruler,
  Shield,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
  Zap
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setIsCheckoutOpen,
    setIsSizeGuideOpen,
    open3DViewer,
    products,
  } = useStore();

  if (!selectedProduct) return null;

  const [selectedSize, setSelectedSize] = useState<string>(selectedProduct.sizes[0] || 'L');
  const [selectedColor, setSelectedColor] = useState<string>(selectedProduct.colors[0]?.name || 'Default');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState<string>(selectedProduct.image);
  const [isZoomed, setIsZoomed] = useState(false);

  const inWishlist = isInWishlist(selectedProduct.id);

  // Related products in same category
  const related = products
    .filter((p) => p.id !== selectedProduct.id && p.category === selectedProduct.category)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(selectedProduct, selectedSize, selectedColor, quantity);
  };

  const handleBuyNow = () => {
    addToCart(selectedProduct, selectedSize, selectedColor, quantity);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-in fade-in duration-300">
      <div className="relative w-full max-w-5xl rounded-3xl bg-[#061C20] border border-[#B96F48]/40 shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-[#082C2E]/80 hover:bg-[#B96F48] text-[#F4EBDD] border border-[#B96F48]/30 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column: Image Gallery & Zoom */}
            <div className="lg:col-span-6 space-y-4">
              {/* Primary Image Viewport */}
              <div
                className="relative aspect-square w-full rounded-2xl bg-[#082C2E]/60 border border-[#B96F48]/30 overflow-hidden flex items-center justify-center p-6 group cursor-crosshair"
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
              >
                {selectedProduct.badge && (
                  <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#B96F48] text-[#F4EBDD] text-xs font-semibold tracking-wider border border-[#F4EBDD]/20 uppercase">
                    {selectedProduct.badge}
                  </span>
                )}

                <img
                  src={activeImage}
                  alt={selectedProduct.name}
                  className={`w-full h-full object-contain transition-transform duration-500 drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] ${
                    isZoomed ? 'scale-125' : 'scale-100'
                  }`}
                />

                <span className="absolute bottom-3 right-3 text-[10px] text-[#D9B99A]/50 bg-[#061C20]/80 px-2 py-0.5 rounded border border-[#B96F48]/20 pointer-events-none">
                  Hover to zoom
                </span>
              </div>

              {/* Thumbnails */}
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {selectedProduct.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 p-1 bg-[#082C2E] transition-all cursor-pointer ${
                      activeImage === img ? 'border-[#B96F48] shadow-md scale-105' : 'border-[#B96F48]/20 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>

              {/* Atelier Quality Callout */}
              <div className="p-4 rounded-xl bg-[#082C2E]/50 border border-[#B96F48]/25 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#D69A72] uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-[#D69A72]" />
                  <span>The Velora Guarantee</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-[#D9B99A]/80">
                  <span className="flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-[#B96F48]" /> Lifetime Hardware Warranty
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#B96F48]" /> Free Express Shipping in PK
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Contiguous Purchase Module & Specs */}
            <div className="lg:col-span-6 space-y-6">
              {/* Category, Rating, Title */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold tracking-widest text-[#D69A72] uppercase">
                    {selectedProduct.categoryLabel}
                  </span>
                  <div className="flex items-center gap-1 text-amber-300">
                    <Star className="w-4 h-4 fill-amber-300" />
                    <span className="font-mono text-sm text-[#F4EBDD]">{selectedProduct.rating}</span>
                    <span className="text-xs text-[#D9B99A]/60">({selectedProduct.reviewsCount} reviews)</span>
                  </div>
                </div>

                <h1 className="font-editorial text-2xl sm:text-3xl lg:text-4xl text-[#F4EBDD] font-medium leading-tight">
                  {selectedProduct.name}
                </h1>

                {/* Price block */}
                <div className="flex items-baseline gap-3 pt-1">
                  <span className="font-mono text-2xl sm:text-3xl font-bold text-[#F4EBDD]">
                    Rs. {selectedProduct.price.toLocaleString()}
                  </span>
                  {selectedProduct.originalPrice > selectedProduct.price && (
                    <span className="font-mono text-base text-[#D9B99A]/50 line-through">
                      Rs. {selectedProduct.originalPrice.toLocaleString()}
                    </span>
                  )}
                  {selectedProduct.discountPercent > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold border border-emerald-500/30">
                      Save {selectedProduct.discountPercent}%
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-[#D9B99A]/90 leading-relaxed font-light">
                {selectedProduct.description}
              </p>

              {/* Color Selection */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#F4EBDD]">
                    Colour: <strong className="text-[#D69A72]">{selectedColor}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {selectedProduct.colors.map((color) => {
                    const isSelected = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#082C2E] border-[#B96F48] text-white shadow-sm'
                            : 'bg-[#061C20] border-[#B96F48]/20 text-[#D9B99A] hover:border-[#B96F48]/50'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[#F4EBDD]/40"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selection & Size Guide */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#F4EBDD]">
                    Select Size: <strong className="text-[#D69A72]">{selectedSize}</strong>
                  </span>
                  <button
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="flex items-center gap-1 text-[#D69A72] hover:underline cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" /> Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {selectedProduct.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-11 rounded-xl text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#B96F48] text-white shadow-[0_0_15px_rgba(185,111,72,0.5)] border border-[#F4EBDD]/30 scale-105'
                            : 'bg-[#082C2E] text-[#F4EBDD] border border-[#B96F48]/30 hover:border-[#B96F48]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Stepper & Stock */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-[#D9B99A]/80">Quantity:</span>
                  <div className="flex items-center rounded-lg bg-[#082C2E] border border-[#B96F48]/30">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 text-[#D9B99A] hover:text-white"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-sm px-3 text-[#F4EBDD]">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(selectedProduct.stockCount, quantity + 1))}
                      className="p-2 text-[#D9B99A] hover:text-white"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs text-emerald-400 flex items-center gap-1 font-medium">
                    <Check className="w-3.5 h-3.5" /> In Stock ({selectedProduct.stockCount} available)
                  </span>
                </div>
              </div>

              {/* Action Buttons: Add to Cart, Buy Now, 3D Studio, Wishlist */}
              <div className="space-y-3 pt-3">
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#B96F48] to-[#9B5532] hover:from-[#C77C54] hover:to-[#A75E3B] text-[#F4EBDD] font-semibold text-sm tracking-wide shadow-[0_0_25px_rgba(185,111,72,0.4)] flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    onClick={() => toggleWishlist(selectedProduct.id)}
                    className="p-3.5 rounded-2xl bg-[#082C2E] border border-[#B96F48]/35 hover:border-[#B96F48] text-[#F4EBDD] transition-colors cursor-pointer"
                    aria-label="Wishlist toggle"
                    title="Save to Wishlist"
                  >
                    <Heart
                      className={`w-5 h-5 ${inWishlist ? 'fill-[#B96F48] text-[#B96F48]' : ''}`}
                    />
                  </button>
                </div>

                <button
                  onClick={handleBuyNow}
                  className="w-full py-3.5 px-6 rounded-2xl bg-[#082C2E] hover:bg-[#0a383a] border border-[#B96F48]/60 text-[#D69A72] font-semibold text-sm tracking-wide flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                >
                  <Zap className="w-4 h-4" />
                  <span>Buy Now — Instant Checkout</span>
                </button>
              </div>

              {/* Product Specifications Table */}
              <div className="pt-4 border-t border-[#B96F48]/20 space-y-3">
                <h4 className="text-xs font-semibold text-[#D69A72] uppercase tracking-wider">
                  Material & Craftsmanship
                </h4>
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                  <div>
                    <span className="text-[#D9B99A]/60 block">Outer Shell:</span>
                    <span className="text-[#F4EBDD] font-medium">{selectedProduct.material}</span>
                  </div>
                  <div>
                    <span className="text-[#D9B99A]/60 block">Interior Lining:</span>
                    <span className="text-[#F4EBDD] font-medium">{selectedProduct.lining}</span>
                  </div>
                  <div>
                    <span className="text-[#D9B99A]/60 block">Hardware:</span>
                    <span className="text-[#F4EBDD] font-medium">{selectedProduct.hardware}</span>
                  </div>
                  <div>
                    <span className="text-[#D9B99A]/60 block">Fit Profile:</span>
                    <span className="text-[#F4EBDD] font-medium">{selectedProduct.fit}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Jackets Section */}
          {related.length > 0 && (
            <div className="mt-12 pt-8 border-t border-[#B96F48]/25">
              <h3 className="font-editorial text-xl text-[#F4EBDD] mb-4">
                Complementary Pieces in {selectedProduct.categoryLabel}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSelectedProduct(item);
                      setActiveImage(item.image);
                      setSelectedSize(item.sizes[0] || 'L');
                    }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#082C2E]/60 border border-[#B96F48]/20 hover:border-[#B96F48] cursor-pointer transition-colors"
                  >
                    <img src={item.image} alt={item.name} className="w-14 h-14 object-contain rounded-lg" />
                    <div>
                      <p className="text-xs font-medium text-[#F4EBDD] line-clamp-1">{item.name}</p>
                      <p className="font-mono text-xs font-bold text-[#D69A72] mt-0.5">
                        Rs. {item.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
