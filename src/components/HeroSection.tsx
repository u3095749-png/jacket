import React from 'react';
import {
  ArrowRight,
  Award,
  Gem,
  Headphones,
  Play,
  ShieldCheck,
  Sparkles,
  Truck
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CategoryCarousel } from './CategoryCarousel';

export const HeroSection: React.FC = () => {
  const { setIsVideoModalOpen } = useStore();

  const handleExploreClick = () => {
    const shopEl = document.getElementById('shop-section');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#061C20] pt-4 pb-10">
      {/* Cinematic Ambient Glow Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#B96F48]/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] rounded-full bg-[#082C2E]/40 blur-[150px] pointer-events-none" />

      {/* Main Hero Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Hero Layout: Split Column with Models Campaign */}
        <div className="relative min-h-[580px] lg:min-h-[640px] rounded-3xl overflow-hidden border border-[#B96F48]/30 shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          {/* Hero Campaign Background Image (Featuring male model in teal jacket & female in copper jacket) */}
          <div className="absolute inset-0 z-0">
            <img
              src="/assets/aistudio/image_8ced41dc.png"
              alt="Velora Jackets Campaign Models"
              className="w-full h-full object-cover object-[70%_25%] lg:object-[65%_20%]"
              loading="eager"
            />
            {/* Measured luxury dark teal & charcoal gradient scrim for pristine text contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#061C20] via-[#061C20]/80 to-transparent lg:w-[65%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061C20] via-transparent to-transparent h-48 bottom-0" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#061C20]/60 via-transparent to-transparent h-24 top-0" />
          </div>

          {/* Foreground Hero Content */}
          <div className="relative z-10 p-6 sm:p-10 lg:p-14 flex flex-col justify-between min-h-[580px] lg:min-h-[640px] max-w-2xl">
            {/* Upper Content */}
            <div className="space-y-6">
              {/* Premium Fashion Brand Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#082C2E]/80 border border-[#B96F48]/50 shadow-md backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-[#D69A72]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#F4EBDD] uppercase">
                  Premium Fashion Brand
                </span>
              </div>

              {/* Main Headline */}
              <div className="space-y-1">
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#F4EBDD] font-normal tracking-tight leading-[1.1]">
                  Wear Confidence
                </h1>
                <div className="relative inline-block">
                  <span className="font-editorial italic text-4xl sm:text-5xl lg:text-6xl text-[#D69A72] font-semibold leading-[1.1]">
                    Live in Style
                  </span>
                  {/* Copper brush underline accent */}
                  <div className="h-[2px] w-full bg-gradient-to-r from-[#B96F48] via-[#D69A72] to-transparent mt-1" />
                </div>
              </div>

              {/* Subheading */}
              <p className="text-sm sm:text-base text-[#D9B99A]/90 max-w-md font-light leading-relaxed">
                Premium jackets for a bolder, brighter you. Elevate your look with handcrafted elegance and enduring comfort.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={handleExploreClick}
                  className="group flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#B96F48] to-[#9B5532] hover:from-[#C77C54] hover:to-[#A75E3B] text-[#F4EBDD] font-medium text-xs sm:text-sm tracking-wide shadow-[0_0_25px_rgba(185,111,72,0.5)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => setIsVideoModalOpen(true)}
                  className="group flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#082C2E]/70 hover:bg-[#082C2E] border border-[#B96F48]/40 hover:border-[#B96F48] text-[#F4EBDD] text-xs sm:text-sm font-medium tracking-wide backdrop-blur-md transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  <div className="w-6 h-6 rounded-full bg-[#B96F48]/20 group-hover:bg-[#B96F48] flex items-center justify-center transition-colors">
                    <Play className="w-3 h-3 text-[#D69A72] group-hover:text-white fill-[#D69A72] group-hover:fill-white transition-colors" />
                  </div>
                  <span>Watch Video</span>
                </button>
              </div>

              {/* Customer Proof Avatars (100K+ Happy Customers) */}
              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-2.5 overflow-hidden">
                  <img
                    className="inline-block h-9 w-9 rounded-full ring-2 ring-[#B96F48] object-cover"
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                    alt="Customer avatar"
                    onError={(e) => {
                      // Fallback SVG if network blocked
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <img
                    className="inline-block h-9 w-9 rounded-full ring-2 ring-[#B96F48] object-cover"
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                    alt="Customer avatar"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <img
                    className="inline-block h-9 w-9 rounded-full ring-2 ring-[#B96F48] object-cover"
                    src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80"
                    alt="Customer avatar"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-brand font-bold text-base text-[#F4EBDD]">100K+</span>
                  </div>
                  <span className="text-xs text-[#D9B99A]/80 flex items-center gap-1">
                    Happy Customers <span className="text-[#B96F48]">🧡</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Subtle decorative script element */}
            <div className="hidden lg:block absolute right-8 top-12 select-none pointer-events-none opacity-40">
              <span className="font-script text-7xl text-[#D69A72]">Velora</span>
            </div>
          </div>

          {/* Floating Right Glass Feature Card (Matching Reference Image) */}
          <div className="hidden md:flex absolute top-16 right-6 lg:right-10 z-20 flex-col gap-4 p-4 rounded-2xl bg-[#082C2E]/80 border border-[#B96F48]/35 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.6)]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#B96F48]/20 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72]">
                <Gem className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#F4EBDD]">Top Quality</p>
                <p className="text-[10px] text-[#D9B99A]/70">Premium Fabric</p>
              </div>
            </div>

            <div className="h-[1px] w-full bg-[#B96F48]/20" />

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#B96F48]/20 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#F4EBDD]">Trusted by</p>
                <p className="text-[10px] text-[#D9B99A]/70">Millions</p>
              </div>
            </div>

            <div className="h-[1px] w-full bg-[#B96F48]/20" />

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#B96F48]/20 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72]">
                <Truck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#F4EBDD]">Fast & Free</p>
                <p className="text-[10px] text-[#D9B99A]/70">Delivery</p>
              </div>
            </div>
          </div>
        </div>

        {/* Jacket Category Showcase Carousel (Integrated into Hero Layout) */}
        <div id="categories-showcase" className="mt-8">
          <CategoryCarousel />
        </div>

        {/* Bottom Feature Ribbon (Matching Reference Image) */}
        <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#082C2E]/90 via-[#061C20]/95 to-[#082C2E]/90 border border-[#B96F48]/30 shadow-xl backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
          {/* Quality badge */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#B96F48]/15 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#F4EBDD]">Premium Quality</p>
              <p className="text-[11px] text-[#D9B99A]/70">Guaranteed</p>
            </div>
          </div>

          <div className="hidden lg:block h-8 w-[1px] bg-[#B96F48]/25" />

          {/* Delivery */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#B96F48]/15 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72]">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#F4EBDD]">Free Delivery</p>
              <p className="text-[11px] text-[#D9B99A]/70">Across Pakistan</p>
            </div>
          </div>

          <div className="hidden lg:block h-8 w-[1px] bg-[#B96F48]/25" />

          {/* Center Brand Tagline */}
          <div className="hidden md:flex flex-col items-center">
            <span className="font-brand text-sm sm:text-base font-bold tracking-[0.2em] text-[#F4EBDD]">
              VELORA JACKETS
            </span>
            <span className="text-[10px] tracking-wider text-[#D69A72]">
              — Dress Better. Feel Greater —
            </span>
          </div>

          <div className="hidden lg:block h-8 w-[1px] bg-[#B96F48]/25" />

          {/* 24/7 Support */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#B96F48]/15 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72]">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#F4EBDD]">24/7 Customer</p>
              <p className="text-[11px] text-[#D9B99A]/70">Support</p>
            </div>
          </div>

          {/* Shop All Products CTA Button */}
          <button
            onClick={handleExploreClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#B96F48] to-[#9B5532] hover:from-[#C77C54] hover:to-[#A75E3B] text-[#F4EBDD] font-medium text-xs sm:text-sm tracking-wide shadow-md hover:shadow-[0_0_20px_rgba(185,111,72,0.5)] transition-all cursor-pointer"
          >
            <span>Shop All Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
