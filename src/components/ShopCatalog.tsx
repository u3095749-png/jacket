import React, { useMemo, useState } from 'react';
import {
  Check,
  Eye,
  Filter,
  Heart,
  RotateCcw,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  X
} from 'lucide-react';
import { CATEGORIES } from '../data/initialProducts';
import { JacketCategory, Product } from '../types';
import { useStore } from '../context/StoreContext';

export const ShopCatalog: React.FC = () => {
  const {
    products,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedFilterTab,
    setSelectedFilterTab,
    priceRange,
    setPriceRange,
    sizeFilter,
    setSizeFilter,
    sortBy,
    setSortBy,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setSelectedProduct,
  } = useStore();

  const [showFilterDrawer, setShowFilterDrawer] = useState(false);

  // Filter and sort logic
  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = prod.name.toLowerCase().includes(q);
        const matchDesc = prod.description.toLowerCase().includes(q);
        const matchCat = prod.categoryLabel.toLowerCase().includes(q);
        if (!matchName && !matchDesc && !matchCat) return false;
      }

      // Category
      if (selectedCategory !== 'all' && prod.category !== selectedCategory) {
        return false;
      }

      // Filter tabs
      if (selectedFilterTab === 'new' && !prod.isNewArrival) return false;
      if (selectedFilterTab === 'bestsellers' && !prod.isBestSeller) return false;
      if (selectedFilterTab === 'trending' && !prod.isTrending) return false;
      if (selectedFilterTab === 'exclusive' && !prod.isExclusive) return false;

      // Price range
      if (prod.price < priceRange[0] || prod.price > priceRange[1]) return false;

      // Size
      if (sizeFilter && !prod.sizes.includes(sizeFilter as any)) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
    });
  }, [products, searchQuery, selectedCategory, selectedFilterTab, priceRange, sizeFilter, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedFilterTab('all');
    setPriceRange([0, 50000]);
    setSizeFilter('');
    setSortBy('featured');
  };

  const hasActiveFilters =
    searchQuery ||
    selectedCategory !== 'all' ||
    selectedFilterTab !== 'all' ||
    priceRange[1] < 50000 ||
    sizeFilter !== '' ||
    sortBy !== 'featured';

  return (
    <section id="shop-section" className="relative w-full py-16 px-4 sm:px-6 lg:px-8 bg-[#061C20]">
      {/* Background radial ambient lights */}
      <div className="absolute top-20 right-1/4 w-96 h-96 rounded-full bg-[#B96F48]/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-[#082C2E]/50 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#082C2E]/80 border border-[#B96F48]/40">
            <span className="text-[11px] font-semibold tracking-widest text-[#D69A72] uppercase">
              Curated Outerwear
            </span>
          </div>

          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#F4EBDD] font-medium tracking-tight">
            OUR LATEST COLLECTION
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-[#D69A72]">
            Discover your signature style.
          </p>
        </div>

        {/* Collection Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {[
            { id: 'all', label: 'All Jackets' },
            { id: 'new', label: 'New Arrivals' },
            { id: 'bestsellers', label: 'Best Sellers' },
            { id: 'trending', label: 'Trending Jackets' },
            { id: 'exclusive', label: 'Exclusive Collection' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilterTab(tab.id as any)}
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                selectedFilterTab === tab.id
                  ? 'bg-[#B96F48] text-[#F4EBDD] shadow-[0_0_15px_rgba(185,111,72,0.4)] border border-[#F4EBDD]/30'
                  : 'bg-[#082C2E]/70 text-[#F4EBDD]/70 hover:text-[#F4EBDD] hover:bg-[#082C2E] border border-[#B96F48]/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Advanced Filters Toolbar */}
        <div className="p-4 rounded-2xl bg-[#082C2E]/80 border border-[#B96F48]/30 mb-8 backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
          {/* Category Chips Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full no-scrollbar">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-colors whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-[#B96F48] text-white shadow-sm'
                  : 'bg-[#061C20]/60 text-[#D9B99A]/80 hover:text-white'
              }`}
            >
              All Categories
            </button>

            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-colors whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-[#B96F48] text-white shadow-sm'
                    : 'bg-[#061C20]/60 text-[#D9B99A]/80 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Right Toolbar: Sort Dropdown & Filter Drawer Toggle */}
          <div className="flex items-center gap-3 ml-auto">
            {/* Sort Select */}
            <div className="flex items-center gap-2 text-xs text-[#D9B99A]/80">
              <span className="hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#061C20] text-[#F4EBDD] text-xs rounded-lg px-3 py-1.5 border border-[#B96F48]/30 focus:border-[#B96F48] focus:outline-none"
              >
                <option value="featured">Featured / Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest First</option>
              </select>
            </div>

            {/* Filter Toggle Button */}
            <button
              onClick={() => setShowFilterDrawer(!showFilterDrawer)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                showFilterDrawer
                  ? 'bg-[#B96F48] text-white border-[#B96F48]'
                  : 'bg-[#061C20] text-[#F4EBDD] border-[#B96F48]/30 hover:border-[#B96F48]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="p-1.5 rounded-lg bg-[#061C20] text-[#D69A72] hover:text-white border border-[#B96F48]/30 transition-colors"
                title="Reset all filters"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Collapsible Filter Panel (Price Range & Sizes) */}
        {showFilterDrawer && (
          <div className="mb-8 p-5 rounded-2xl bg-[#082C2E]/90 border border-[#B96F48]/40 shadow-xl backdrop-blur-md grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Price Filter */}
            <div>
              <div className="flex items-center justify-between text-xs text-[#F4EBDD] mb-2">
                <span className="font-semibold text-[#D69A72]">Max Price:</span>
                <span className="font-mono text-[#F4EBDD]">Rs. {priceRange[1].toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="10000"
                max="50000"
                step="1000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full accent-[#B96F48] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#D9B99A]/60 mt-1">
                <span>Rs. 10,000</span>
                <span>Rs. 50,000</span>
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <span className="block text-xs font-semibold text-[#D69A72] mb-2">Filter By Size:</span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSizeFilter('')}
                  className={`w-9 h-8 rounded text-xs font-medium border ${
                    sizeFilter === ''
                      ? 'bg-[#B96F48] text-white border-[#B96F48]'
                      : 'bg-[#061C20] text-[#D9B99A] border-[#B96F48]/30'
                  }`}
                >
                  All
                </button>
                {['S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSizeFilter(sizeFilter === sz ? '' : sz)}
                    className={`w-9 h-8 rounded text-xs font-medium border ${
                      sizeFilter === sz
                        ? 'bg-[#B96F48] text-white border-[#B96F48]'
                        : 'bg-[#061C20] text-[#D9B99A] border-[#B96F48]/30'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Summary */}
            <div className="flex flex-col justify-between">
              <span className="text-xs text-[#D9B99A]/80">
                Displaying <strong className="text-[#F4EBDD]">{filteredProducts.length}</strong> handcrafted jackets
              </span>
              <button
                onClick={handleResetFilters}
                className="mt-3 text-xs text-[#D69A72] hover:underline flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset all filters
              </button>
            </div>
          </div>
        )}

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#082C2E]/40 rounded-3xl border border-[#B96F48]/20">
            <ShoppingBag className="w-12 h-12 text-[#D69A72]/50 mx-auto mb-3" />
            <h3 className="font-editorial text-2xl text-[#F4EBDD]">No Jackets Match Your Selection</h3>
            <p className="text-sm text-[#D9B99A]/70 mt-1 mb-6">
              Try adjusting your price range, clearing the search term, or selecting another category.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-5 py-2.5 rounded-full bg-[#B96F48] text-white text-xs font-medium tracking-wide shadow-md"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
            {filteredProducts.map((product) => {
              const inWish = isInWishlist(product.id);
              const defaultSize = product.sizes[0] || 'L';
              const defaultColor = product.colors[0]?.name || 'Default';

              return (
                <div
                  key={product.id}
                  className="group relative rounded-2xl bg-[#082C2E]/70 border border-[#B96F48]/25 hover:border-[#B96F48]/80 transition-all duration-500 overflow-hidden shadow-lg hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)] flex flex-col justify-between"
                >
                  {/* Top Image Container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#061C20]/80 p-3 flex items-center justify-center">
                    {/* Badge */}
                    {product.badge && (
                      <span className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full bg-[#B96F48] text-white text-[10px] font-semibold tracking-wider border border-[#F4EBDD]/20 shadow-md uppercase">
                        {product.badge}
                      </span>
                    )}

                    {/* Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-[#061C20]/80 hover:bg-[#B96F48] border border-[#B96F48]/30 flex items-center justify-center text-[#F4EBDD] transition-all hover:scale-110 shadow-md cursor-pointer"
                      aria-label="Add to Wishlist"
                    >
                      <Heart
                        className={`w-4 h-4 transition-colors ${
                          inWish ? 'fill-[#B96F48] text-[#B96F48] group-hover:fill-white group-hover:text-white' : ''
                        }`}
                      />
                    </button>

                    {/* Product Image */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-108 drop-shadow-[0_10px_20px_rgba(0,0,0,0.7)]"
                      loading="lazy"
                    />

                    {/* Quick View Hover Button */}
                    <div className="absolute inset-0 bg-[#061C20]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 p-4">
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="px-4 py-2 rounded-full bg-[#082C2E] text-[#F4EBDD] hover:bg-[#B96F48] border border-[#B96F48]/50 text-xs font-medium tracking-wide flex items-center gap-1.5 shadow-lg transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Quick View</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Content Details */}
                  <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 space-y-3">
                    <div className="space-y-1.5">
                      {/* Category & Rating */}
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[11px] font-medium tracking-wider text-[#D69A72] uppercase">
                          {product.categoryLabel}
                        </span>
                        <div className="flex items-center gap-1 text-amber-300">
                          <Star className="w-3 h-3 fill-amber-300" />
                          <span className="font-mono text-xs text-[#F4EBDD]">{product.rating}</span>
                          <span className="text-[10px] text-[#D9B99A]/60">({product.reviewsCount})</span>
                        </div>
                      </div>

                      {/* Product Title */}
                      <h3
                        onClick={() => setSelectedProduct(product)}
                        className="font-editorial text-lg text-[#F4EBDD] font-medium leading-snug group-hover:text-[#D69A72] transition-colors cursor-pointer line-clamp-1"
                      >
                        {product.name}
                      </h3>

                      {/* Short Description */}
                      <p className="text-xs text-[#D9B99A]/70 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Available Sizes & Colors preview */}
                    <div className="flex items-center justify-between pt-1 border-t border-[#B96F48]/15">
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] text-[#D9B99A]/60 uppercase">Sizes:</span>
                        <div className="flex gap-1">
                          {product.sizes.map((s) => (
                            <span
                              key={s}
                              className="text-[10px] px-1 py-0.2 rounded bg-[#061C20] text-[#D9B99A] border border-[#B96F48]/20"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Color circles */}
                      <div className="flex items-center -space-x-1">
                        {product.colors.map((c) => (
                          <div
                            key={c.name}
                            className="w-3 h-3 rounded-full border border-[#F4EBDD]/40"
                            style={{ backgroundColor: c.hex }}
                            title={c.name}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Price and Add to Cart Action */}
                    <div className="pt-2 flex items-center justify-between gap-2 border-t border-[#B96F48]/15">
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-mono font-bold text-base sm:text-lg text-[#F4EBDD]">
                            Rs. {product.price.toLocaleString()}
                          </span>
                          {product.originalPrice > product.price && (
                            <span className="font-mono text-xs text-[#D9B99A]/50 line-through">
                              Rs. {product.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                        {product.discountPercent > 0 && (
                          <span className="text-[10px] font-semibold text-emerald-400">
                            Save {product.discountPercent}%
                          </span>
                        )}
                      </div>

                      {/* Add to Cart Button */}
                      <button
                        onClick={() => addToCart(product, defaultSize, defaultColor, 1)}
                        className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#B96F48] to-[#9B5532] hover:from-[#C77C54] hover:to-[#A75E3B] text-[#F4EBDD] text-xs font-semibold tracking-wide flex items-center gap-1.5 shadow-md hover:shadow-[0_0_15px_rgba(185,111,72,0.4)] transition-all active:scale-95 cursor-pointer"
                        title="Add to shopping bag"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span className="hidden xs:inline">Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
