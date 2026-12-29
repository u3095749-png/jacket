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

interface CollectionBrowserModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: string;
}

export const CollectionBrowserModal: React.FC<CollectionBrowserModalProps> = ({
  isOpen,
  onClose,
  initialCategory,
}) => {
  const {
    products,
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
    searchQuery,
    setSearchQuery,
    open3DViewer,
  } = useStore();

  const [showFilters, setShowFilters] = useState(false);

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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-in fade-in duration-300">
      <div className="relative w-full max-w-6xl rounded-3xl bg-[#061C20] border border-[#B96F48]/40 shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-[#B96F48]/25 bg-[#082C2E]/90 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#B96F48]/20 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72]">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#F4EBDD] font-medium">
                Velora Outerwear Collection
              </h2>
              <p className="text-xs text-[#D9B99A]/70">
                Discover your signature jacket crafted with Italian leather, goose down, and selvedge denim
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#D9B99A] hover:text-white hover:bg-[#082C2E] transition-colors cursor-pointer"
            aria-label="Close collection"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Categories Toolbar & Filter Tabs */}
        <div className="p-4 bg-[#082C2E]/50 border-b border-[#B96F48]/20 flex flex-wrap items-center justify-between gap-3">
          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full no-scrollbar">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#B96F48] text-white shadow-md'
                  : 'bg-[#061C20]/80 text-[#D9B99A]/80 hover:text-white border border-[#B96F48]/20'
              }`}
            >
              All Categories ({products.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#B96F48] text-white shadow-md'
                    : 'bg-[#061C20]/80 text-[#D9B99A]/80 hover:text-white border border-[#B96F48]/20'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Sort & Filter Trigger */}
          <div className="flex items-center gap-3 ml-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#061C20] text-[#F4EBDD] text-xs rounded-xl px-3 py-1.5 border border-[#B96F48]/30 focus:border-[#B96F48] focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured / Best Sellers</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest Releases</option>
            </select>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                showFilters
                  ? 'bg-[#B96F48] text-white border-[#B96F48]'
                  : 'bg-[#061C20] text-[#F4EBDD] border-[#B96F48]/30 hover:border-[#B96F48]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Collapsible Price & Size Filters */}
        {showFilters && (
          <div className="p-5 bg-[#082C2E]/80 border-b border-[#B96F48]/30 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
            <div>
              <div className="flex justify-between text-[#F4EBDD] mb-1.5 font-medium">
                <span className="text-[#D69A72]">Max Price:</span>
                <span className="font-mono">Rs. {priceRange[1].toLocaleString()}</span>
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

            <div>
              <span className="block text-[#D69A72] font-semibold mb-1.5">Filter by Size:</span>
              <div className="flex gap-1.5">
                <button
                  onClick={() => setSizeFilter('')}
                  className={`w-8 h-8 rounded-lg text-xs font-medium border ${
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
                    className={`w-8 h-8 rounded-lg text-xs font-medium border ${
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

            <div className="flex items-center justify-between sm:justify-end">
              <button
                onClick={handleResetFilters}
                className="text-xs text-[#D69A72] hover:text-white flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset all filters
              </button>
            </div>
          </div>
        )}

        {/* Scrollable Products Grid */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-12 h-12 text-[#D69A72]/40 mx-auto mb-3" />
              <h3 className="font-editorial text-xl text-[#F4EBDD]">No Jackets Found</h3>
              <p className="text-xs text-[#D9B99A]/70 mt-1 mb-4">
                Try selecting a different category or clearing your filter criteria.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2 rounded-full bg-[#B96F48] text-white text-xs font-medium"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const inWish = isInWishlist(product.id);
                const defaultSize = product.sizes[0] || 'L';
                const defaultColor = product.colors[0]?.name || 'Default';

                return (
                  <div
                    key={product.id}
                    className="group relative rounded-2xl bg-[#082C2E]/70 border border-[#B96F48]/25 hover:border-[#B96F48]/80 transition-all duration-300 overflow-hidden shadow-lg flex flex-col justify-between"
                  >
                    {/* Image Area */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#061C20]/80 p-3 flex items-center justify-center">
                      {product.badge && (
                        <span className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full bg-[#B96F48] text-white text-[10px] font-semibold tracking-wider border border-[#F4EBDD]/20 uppercase">
                          {product.badge}
                        </span>
                      )}

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(product.id);
                        }}
                        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-[#061C20]/80 hover:bg-[#B96F48] border border-[#B96F48]/30 flex items-center justify-center text-[#F4EBDD] transition-all cursor-pointer"
                        aria-label="Wishlist"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            inWish ? 'fill-[#B96F48] text-[#B96F48] group-hover:fill-white group-hover:text-white' : ''
                          }`}
                        />
                      </button>

                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-[#061C20]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <button
                          onClick={() => setSelectedProduct(product)}
                          className="px-4 py-2 rounded-full bg-[#082C2E] text-[#F4EBDD] hover:bg-[#B96F48] border border-[#B96F48]/50 text-xs font-medium flex items-center gap-1.5 shadow-md cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Quick View</span>
                        </button>
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[11px] font-semibold text-[#D69A72] uppercase tracking-wider">
                            {product.categoryLabel}
                          </span>
                          <div className="flex items-center gap-1 text-amber-300">
                            <Star className="w-3 h-3 fill-amber-300" />
                            <span className="font-mono text-xs text-[#F4EBDD]">{product.rating}</span>
                          </div>
                        </div>

                        <h3
                          onClick={() => setSelectedProduct(product)}
                          className="font-editorial text-base text-[#F4EBDD] font-medium leading-snug group-hover:text-[#D69A72] transition-colors cursor-pointer line-clamp-1"
                        >
                          {product.name}
                        </h3>

                        <p className="text-xs text-[#D9B99A]/70 line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      {/* Price and Add button */}
                      <div className="pt-2 flex items-center justify-between gap-2 border-t border-[#B96F48]/15">
                        <div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-mono font-bold text-sm sm:text-base text-[#F4EBDD]">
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

                        <button
                          onClick={() => addToCart(product, defaultSize, defaultColor, 1)}
                          className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#B96F48] to-[#9B5532] hover:from-[#C77C54] text-[#F4EBDD] text-xs font-semibold flex items-center gap-1 shadow-md cursor-pointer active:scale-95 transition-all"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
