import React, { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Crown } from 'lucide-react';
import { CATEGORIES } from '../data/initialProducts';
import { JacketCategory } from '../types';
import { useStore } from '../context/StoreContext';

interface CategoryCarouselProps {
  onSelectCategory?: (category: JacketCategory) => void;
}

export const CategoryCarousel: React.FC<CategoryCarouselProps> = ({ onSelectCategory }) => {
  const { selectedCategory, setSelectedCategory } = useStore();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleCardClick = (catId: JacketCategory) => {
    setSelectedCategory(catId);
    if (onSelectCategory) {
      onSelectCategory(catId);
    }
    const shopSection = document.getElementById('shop-section');
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full relative px-2 sm:px-4">
      {/* Scroll controls */}
      <div className="relative flex items-center">
        {/* Left Arrow Button */}
        <button
          onClick={() => scroll('left')}
          className="absolute -left-3 sm:-left-5 z-20 w-10 h-10 rounded-full bg-[#082C2E]/90 hover:bg-[#B96F48] text-[#F4EBDD] border border-[#B96F48]/40 flex items-center justify-center backdrop-blur-md shadow-lg transition-all duration-300 hover:scale-105"
          aria-label="Scroll categories left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Carousel Container */}
        <div
          ref={scrollContainerRef}
          className="w-full flex items-center gap-4 overflow-x-auto py-6 px-4 no-scrollbar scroll-smooth snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const isPopular = cat.highlight;

            return (
              <div
                key={cat.id}
                onClick={() => handleCardClick(cat.id)}
                className={`relative shrink-0 w-44 sm:w-52 md:w-56 rounded-2xl cursor-pointer overflow-hidden transition-all duration-500 group snap-center ${
                  isPopular
                    ? 'ring-2 ring-[#B96F48] shadow-[0_0_30px_rgba(185,111,72,0.65)] bg-gradient-to-b from-[#082C2E]/90 to-[#061C20]/95'
                    : isSelected
                    ? 'ring-2 ring-[#D69A72] shadow-[0_0_20px_rgba(214,154,114,0.4)] bg-[#082C2E]/80'
                    : 'border border-[#B96F48]/25 hover:border-[#B96F48]/70 bg-[#082C2E]/60 hover:bg-[#082C2E]/90 shadow-md'
                }`}
              >
                {/* Most Popular Crown Tag for Varsity Jackets */}
                {isPopular && (
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10 px-3 py-0.5 rounded-full bg-[#B96F48] text-[#F4EBDD] text-[10px] font-semibold tracking-wider flex items-center gap-1 shadow-md border border-[#F4EBDD]/30 uppercase">
                    <Crown className="w-3 h-3 text-amber-200" />
                    <span>Most Popular</span>
                  </div>
                )}

                {/* Card Image Area */}
                <div className="relative h-44 sm:h-48 w-full p-3 pt-6 flex items-center justify-center overflow-hidden">
                  {/* Subtle radial ambient background light */}
                  <div className="absolute inset-0 bg-radial from-[#B96F48]/15 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-contain rounded-lg transition-transform duration-500 group-hover:scale-108 drop-shadow-[0_10px_15px_rgba(0,0,0,0.6)]"
                    loading="lazy"
                  />
                </div>

                {/* Card Bottom: Category Name & Arrow */}
                <div className="p-3 pt-0 flex items-center justify-between border-t border-[#B96F48]/15 bg-[#061C20]/40">
                  <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#F4EBDD] group-hover:text-[#D69A72] transition-colors truncate">
                    {cat.name}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#082C2E] group-hover:bg-[#B96F48] border border-[#B96F48]/30 flex items-center justify-center transition-colors text-[#F4EBDD]">
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Arrow Button */}
        <button
          onClick={() => scroll('right')}
          className="absolute -right-3 sm:-right-5 z-20 w-10 h-10 rounded-full bg-[#082C2E]/90 hover:bg-[#B96F48] text-[#F4EBDD] border border-[#B96F48]/40 flex items-center justify-center backdrop-blur-md shadow-lg transition-all duration-300 hover:scale-105"
          aria-label="Scroll categories right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
