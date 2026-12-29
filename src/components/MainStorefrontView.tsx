import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Crown,
  Diamond,
  Headphones,
  Heart,
  Home,
  Mail,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  Truck,
  User,
  X
} from 'lucide-react';
import { CATEGORIES } from '../data/initialProducts';
import { useStore } from '../context/StoreContext';
import { ThreeHeroScene } from './ThreeHeroScene';
import { VeloraCrownLogo } from './VeloraCrownLogo';

interface MainStorefrontViewProps {
  onOpenShop: (category?: string) => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
}

export const MainStorefrontView: React.FC<MainStorefrontViewProps> = ({
  onOpenShop,
  onOpenAbout,
  onOpenContact,
}) => {
  const {
    cartTotalCount,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsAdminOpen,
    searchQuery,
    setSearchQuery,
    products,
    setSelectedProduct,
  } = useStore();

  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -290 : 290;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const searchResults = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="relative w-full min-h-screen bg-[#061C20] flex flex-col justify-between overflow-x-hidden">
      {/* LAYER 1: Ambient Deep Teal Lighting + Subtle Three.js Background Spheres/Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Atmospheric Deep Teal & Burnt Copper Depth Glows */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_38%,rgba(14,68,72,0.55)_0%,rgba(6,28,32,0.98)_65%)]" />
        <div className="absolute -top-28 left-1/4 w-[520px] h-[520px] rounded-full bg-[#082C2E]/80 blur-[140px]" />
        <div className="absolute top-12 right-1/4 w-[480px] h-[480px] rounded-full bg-[#B96F48]/18 blur-[150px]" />
        <div className="absolute bottom-24 left-0 w-[380px] h-[300px] rounded-full bg-[#B96F48]/12 blur-[120px]" />

        {/* Subtle Three.js floating copper/chrome spheres & atmospheric particles BEHIND models */}
        <div className="absolute inset-0 opacity-85">
          <ThreeHeroScene />
        </div>
      </div>

      {/* LAYER 2: EXACT ORIGINAL MALE & FEMALE MODELS (From User's First Reference Image) */}
      <div className="hidden lg:block absolute inset-x-0 top-[70px] bottom-[210px] z-[5] pointer-events-none overflow-hidden">
        <div className="max-w-[1440px] mx-auto w-full h-full relative">
          <div
            className="absolute bottom-0 top-0 left-[37%] right-[3%] flex items-end justify-center"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 7%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
              WebkitMaskComposite: 'source-in',
              maskImage:
                'linear-gradient(to right, transparent 0%, black 7%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
              maskComposite: 'intersect',
            }}
          >
            <img
              src="/assets/hero-models-exact.png"
              alt="Velora Luxury Jackets — Original Male Model in Deep Teal Jacket and Female Model in Burnt Copper Jacket"
              className="w-full h-full object-contain object-bottom select-none"
              draggable={false}
            />
          </div>
        </div>
      </div>

      {/* LAYER 3: SINGLE FLOATING NAVIGATION BAR */}
      <header className="relative z-30 w-full px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 cursor-pointer text-left shrink-0"
            aria-label="Velora Jackets Home"
          >
            <VeloraCrownLogo size="md" />
          </button>

          {/* Center Pill Navigation (Exact 5 Links matching Reference Image) */}
          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-[#082C2E]/85 border border-[#B96F48]/40 shadow-[0_4px_25px_rgba(0,0,0,0.6)] backdrop-blur-md">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide text-white bg-gradient-to-r from-[#B96F48] to-[#9B5532] shadow-[0_0_15px_rgba(185,111,72,0.6)] border border-[#F4EBDD]/20 cursor-pointer whitespace-nowrap"
            >
              <Home className="w-3.5 h-3.5 text-white" />
              <span>Home</span>
            </button>

            <button
              onClick={() => onOpenShop('all')}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide text-[#F4EBDD]/85 hover:text-white hover:bg-[#061C20]/60 transition-all cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#D69A72]" />
              <span>Shop</span>
            </button>

            <button
              onClick={() => onOpenShop('varsity')}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide text-[#F4EBDD]/85 hover:text-white hover:bg-[#061C20]/60 transition-all cursor-pointer whitespace-nowrap"
            >
              <Diamond className="w-3.5 h-3.5 text-[#D69A72]" />
              <span>Collections</span>
            </button>

            <button
              onClick={onOpenAbout}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide text-[#F4EBDD]/85 hover:text-white hover:bg-[#061C20]/60 transition-all cursor-pointer whitespace-nowrap"
            >
              <User className="w-3.5 h-3.5 text-[#D69A72]" />
              <span>About</span>
            </button>

            <button
              onClick={onOpenContact}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide text-[#F4EBDD]/85 hover:text-white hover:bg-[#061C20]/60 transition-all cursor-pointer whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#D69A72]" />
              <span>Contact</span>
            </button>
          </nav>

          {/* Right Controls: Search, Wishlist, Cart, Account */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Search Input */}
            <div className="relative hidden sm:block">
              <div className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Search jackets..."
                  value={searchQuery}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  className="w-40 md:w-52 bg-[#082C2E]/80 text-[#F4EBDD] placeholder-[#D9B99A]/50 text-xs rounded-full py-1.5 pl-3.5 pr-8 border border-[#B96F48]/35 focus:border-[#B96F48] focus:outline-none focus:ring-1 focus:ring-[#B96F48] backdrop-blur-md transition-all"
                />
                <Search className="w-3.5 h-3.5 text-[#D9B99A]/70 absolute right-3 pointer-events-none" />
              </div>

              {searchOpen && searchQuery.trim() && (
                <div className="absolute top-10 right-0 w-72 sm:w-80 rounded-2xl bg-[#061C20] border border-[#B96F48]/50 shadow-2xl p-3 z-50 space-y-2 max-h-72 overflow-y-auto">
                  <div className="flex items-center justify-between pb-1.5 border-b border-[#B96F48]/20 text-[11px] text-[#D69A72]">
                    <span>Results for "{searchQuery}"</span>
                    <button onClick={() => setSearchOpen(false)} className="text-[#D9B99A] hover:text-white">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {searchResults.length === 0 ? (
                    <p className="text-xs text-[#D9B99A]/70 py-2 text-center">No jackets match this search</p>
                  ) : (
                    searchResults.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setSelectedProduct(item);
                          setSearchOpen(false);
                        }}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#082C2E] cursor-pointer transition-colors"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-10 h-10 object-contain rounded-lg bg-[#061C20] p-1 border border-[#B96F48]/20"
                        />
                        <div className="flex-1 overflow-hidden">
                          <p className="text-xs text-[#F4EBDD] font-medium truncate">{item.name}</p>
                          <p className="font-mono text-xs font-bold text-[#D69A72]">
                            Rs. {item.price.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 rounded-full text-[#F4EBDD] hover:text-[#D69A72] hover:bg-[#082C2E]/80 transition-all cursor-pointer"
              aria-label="Open Wishlist"
              title="Saved Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-[#B96F48] text-[#B96F48]' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#B96F48] text-white text-[10px] font-bold flex items-center justify-center border border-[#061C20]">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full text-[#F4EBDD] hover:text-[#D69A72] hover:bg-[#082C2E]/80 transition-all cursor-pointer"
              aria-label="Open Shopping Cart"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-gradient-to-r from-[#B96F48] to-[#D69A72] text-white text-[10px] font-bold flex items-center justify-center border border-[#061C20] shadow-md">
                {cartTotalCount}
              </span>
            </button>

            {/* Account / Admin Hub Button */}
            <button
              onClick={() => setIsAdminOpen(true)}
              className="p-2 rounded-full text-[#F4EBDD] hover:text-[#D69A72] hover:bg-[#082C2E]/80 transition-all cursor-pointer"
              aria-label="Account and Admin Panel"
              title="Admin Hub & Account"
            >
              <User className="w-5 h-5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="lg:hidden p-2 rounded-full text-[#F4EBDD] hover:bg-[#082C2E]/80 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileNavOpen && (
          <div className="lg:hidden mt-3 p-4 rounded-2xl bg-[#082C2E]/95 border border-[#B96F48]/35 backdrop-blur-xl space-y-3 shadow-2xl">
            <div className="relative">
              <input
                type="text"
                placeholder="Search jackets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#061C20] text-[#F4EBDD] placeholder-[#D9B99A]/50 text-xs rounded-xl py-2.5 pl-3.5 pr-9 border border-[#B96F48]/35 focus:border-[#B96F48] focus:outline-none"
              />
              <button
                onClick={() => {
                  setMobileNavOpen(false);
                  onOpenShop('all');
                }}
                className="absolute right-3 top-2.5 text-[#D69A72]"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => setMobileNavOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-[#B96F48] text-white font-semibold"
              >
                <Home className="w-3.5 h-3.5" /> Home
              </button>
              <button
                onClick={() => {
                  setMobileNavOpen(false);
                  onOpenShop('all');
                }}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-[#061C20] text-[#F4EBDD]"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#D69A72]" /> Shop
              </button>
              <button
                onClick={() => {
                  setMobileNavOpen(false);
                  onOpenShop('varsity');
                }}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-[#061C20] text-[#F4EBDD]"
              >
                <Diamond className="w-3.5 h-3.5 text-[#D69A72]" /> Collections
              </button>
              <button
                onClick={() => {
                  setMobileNavOpen(false);
                  onOpenAbout();
                }}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-[#061C20] text-[#F4EBDD]"
              >
                <User className="w-3.5 h-3.5 text-[#D69A72]" /> About
              </button>
            </div>
            <button
              onClick={() => {
                setMobileNavOpen(false);
                onOpenContact();
              }}
              className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#061C20] border border-[#B96F48]/25 text-xs text-[#D69A72]"
            >
              <Mail className="w-3.5 h-3.5" /> Contact Concierge
            </button>
          </div>
        )}
      </header>

      {/* LAYER 4: HERO CONTENT + MODELS + CATEGORY CARDS + BOTTOM RIBBON */}
      <main className="relative z-20 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-2 pb-3 flex-1 flex flex-col justify-between">
        {/* Hero Upper Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center my-auto py-3 lg:py-4">
          {/* LEFT SIDE: Brand Badge, Main Heading, Description, CTA Buttons, Customer Stats */}
          <div className="lg:col-span-5 space-y-4 max-w-md xl:max-w-lg">
            {/* Premium Fashion Brand Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#082C2E]/90 border border-[#B96F48]/55 shadow-md backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#D69A72]" />
              <span className="text-[11px] font-semibold tracking-wider text-[#F4EBDD]">
                Premium Fashion Brand
              </span>
            </div>

            {/* Single Main Heading */}
            <div className="space-y-0">
              <h1 className="font-editorial text-4xl sm:text-5xl xl:text-[3.7rem] text-[#F4EBDD] font-normal tracking-tight leading-[1.04] drop-shadow-lg">
                Wear Confidence.
              </h1>
              <div className="relative inline-block">
                <span className="font-editorial italic text-4xl sm:text-5xl xl:text-[3.7rem] text-[#D69A72] font-semibold leading-[1.04] drop-shadow-lg">
                  Live in Style.
                </span>
                {/* Delicate curved copper swoosh matching reference */}
                <svg
                  className="w-full h-4 -mt-1 text-[#D69A72]/90 overflow-visible"
                  viewBox="0 0 280 18"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 15C68 12 195 7 276 2"
                    stroke="url(#veloraSwoosh)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="veloraSwoosh" x1="0" y1="0" x2="280" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#B96F48" stopOpacity="0.2" />
                      <stop offset="0.45" stopColor="#D69A72" />
                      <stop offset="1" stopColor="#B96F48" stopOpacity="0.6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* Short Description */}
            <p className="text-xs sm:text-sm text-[#D9B99A]/90 font-light leading-relaxed max-w-sm drop-shadow">
              Premium jackets for a bolder, brighter you.
              <br className="hidden sm:block" /> Elevate your look with elegance and comfort.
            </p>

            {/* Explore Collection CTA Button */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                onClick={() => onOpenShop('all')}
                className="group flex items-center gap-2.5 px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#C87A4E] via-[#B96F48] to-[#8E4A28] hover:from-[#D6895D] hover:to-[#9B5532] text-[#F4EBDD] font-medium text-xs sm:text-sm tracking-wide shadow-[0_0_25px_rgba(185,111,72,0.58)] border border-[#F4EBDD]/25 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Customer Avatars & Statistics */}
            <div className="flex items-center gap-3.5 pt-2">
              <div className="flex -space-x-2.5">
                {[
                  {
                    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&auto=format&fit=crop&q=80',
                    initials: 'HK',
                    bg: 'bg-[#082C2E]',
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&auto=format&fit=crop&q=80',
                    initials: 'AT',
                    bg: 'bg-[#8E4A28]',
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=96&h=96&auto=format&fit=crop&q=80',
                    initials: 'ZR',
                    bg: 'bg-[#061C20]',
                  },
                ].map((avatar) => (
                  <div
                    key={avatar.initials}
                    className={`relative h-9 w-9 rounded-full ring-2 ring-[#D69A72] ${avatar.bg} flex items-center justify-center text-[10px] font-semibold text-[#F4EBDD] overflow-hidden shadow-md`}
                  >
                    <img
                      src={avatar.src}
                      alt="Happy Velora Customer"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
                ))}
              </div>
              <div>
                <span className="font-brand font-bold text-sm sm:text-base text-[#F4EBDD] block leading-none">
                  100K+
                </span>
                <span className="text-[11px] text-[#D9B99A]/85 flex items-center gap-1 mt-0.5">
                  Happy Customers <span className="text-[#B96F48]">🧡</span>
                </span>
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Exact Original Models Presentation (Cleanly contained, never overlapping text or cropping faces) */}
          <div className="lg:hidden relative rounded-2xl overflow-hidden border border-[#B96F48]/35 bg-[#061C20] aspect-[16/10] sm:aspect-[16/9]">
            <img
              src="/assets/hero-models-exact.png"
              alt="Velora Luxury Jackets Original Models"
              className="w-full h-full object-contain object-bottom"
            />
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#061C20]/80 to-transparent" />
          </div>

          {/* Desktop Right Spacer so the Two Original Models Shine Completely Unobstructed */}
          <div className="hidden lg:block lg:col-span-7 pointer-events-none min-h-[340px] xl:min-h-[400px]" />
        </div>

        {/* BOTTOM CATEGORY CARDS ROW (6 Categories matching Reference Image) */}
        <div className="relative mt-2 w-full">
          <button
            onClick={() => scrollCarousel('left')}
            className="hidden sm:flex absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-[#061C20]/90 hover:bg-[#B96F48] text-[#F4EBDD] border border-[#D69A72]/60 items-center justify-center backdrop-blur-md shadow-lg transition-all hover:scale-105 cursor-pointer"
            aria-label="Scroll categories left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={carouselRef}
            className="w-full grid grid-flow-col auto-cols-[175px] sm:auto-cols-[190px] lg:grid-flow-row lg:grid-cols-6 gap-3.5 overflow-x-auto lg:overflow-visible pt-4 pb-1 px-1 no-scrollbar scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {CATEGORIES.map((cat) => {
              const isPopular = cat.highlight;

              return (
                <div
                  key={cat.id}
                  onClick={() => onOpenShop(cat.id)}
                  className={`relative rounded-2xl cursor-pointer transition-all duration-300 group h-[160px] sm:h-[172px] ${
                    isPopular
                      ? 'ring-2 ring-[#D69A72] shadow-[0_0_32px_rgba(185,111,72,0.72),0_0_12px_rgba(244,235,221,0.22)]'
                      : 'border border-[#D69A72]/35 hover:border-[#D69A72]/85 shadow-[0_12px_28px_rgba(0,0,0,0.55)]'
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 px-3 py-0.5 rounded-full bg-gradient-to-r from-[#E6B88A] via-[#D69A72] to-[#B96F48] text-[#111719] text-[10px] font-bold tracking-wide flex items-center gap-1 shadow-[0_0_18px_rgba(214,154,114,0.8)] border border-[#F4EBDD]/50 whitespace-nowrap">
                      <Crown className="w-3 h-3 fill-[#111719]/80" />
                      <span>Most Popular</span>
                    </div>
                  )}

                  <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#0A2529]">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Subtle bottom vignette & copper-tinted translucent bar matching reference */}
                    <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#061C20]/95 via-[#061C20]/70 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 px-3 py-2 flex items-center justify-between bg-gradient-to-r from-[#061C20]/80 via-[#082C2E]/70 to-[#B96F48]/45 backdrop-blur-sm border-t border-[#D69A72]/25">
                      <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#F4EBDD] group-hover:text-white transition-colors truncate pr-1">
                        {cat.name}
                      </span>
                      <div className="w-7 h-7 rounded-full bg-[#061C20]/95 group-hover:bg-[#B96F48] border border-[#D69A72]/75 flex items-center justify-center transition-colors text-[#F4EBDD] shrink-0 shadow-[0_0_10px_rgba(185,111,72,0.4)]">
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => scrollCarousel('right')}
            className="hidden sm:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-[#061C20]/90 hover:bg-[#B96F48] text-[#F4EBDD] border border-[#D69A72]/60 items-center justify-center backdrop-blur-md shadow-lg transition-all hover:scale-105 cursor-pointer"
            aria-label="Scroll categories right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* BOTTOM LUXURY FEATURE RIBBON */}
        <div className="mt-4 p-3.5 sm:px-5 sm:py-3.5 rounded-2xl bg-gradient-to-r from-[#082C2E]/90 via-[#061C20]/95 to-[#082C2E]/90 border border-[#B96F48]/35 shadow-2xl backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#B96F48]/15 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72] shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#F4EBDD]">Premium Quality</p>
              <p className="text-[10px] text-[#D9B99A]/70">Guaranteed</p>
            </div>
          </div>

          <div className="hidden lg:block h-7 w-[1px] bg-[#B96F48]/25" />

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#B96F48]/15 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72] shrink-0">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#F4EBDD]">Free Delivery</p>
              <p className="text-[10px] text-[#D9B99A]/70">Across Pakistan</p>
            </div>
          </div>

          <div className="hidden lg:block h-7 w-[1px] bg-[#B96F48]/25" />

          <div className="hidden md:flex flex-col items-center">
            <span className="font-brand text-xs sm:text-sm font-bold tracking-[0.22em] text-[#F4EBDD]">
              VELORA JACKETS
            </span>
            <span className="text-[10px] tracking-wider text-[#D69A72]">
              — Dress Better. Feel Greater —
            </span>
          </div>

          <div className="hidden lg:block h-7 w-[1px] bg-[#B96F48]/25" />

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#B96F48]/15 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72] shrink-0">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#F4EBDD]">24/7 Customer</p>
              <p className="text-[10px] text-[#D9B99A]/70">Support</p>
            </div>
          </div>

          <button
            onClick={() => onOpenShop('all')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#B96F48] to-[#9B5532] hover:from-[#C77C54] hover:to-[#A75E3B] text-[#F4EBDD] font-medium text-xs tracking-wide shadow-md hover:shadow-[0_0_20px_rgba(185,111,72,0.5)] transition-all cursor-pointer whitespace-nowrap"
          >
            <span>Shop All Products</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </main>
    </div>
  );
};
