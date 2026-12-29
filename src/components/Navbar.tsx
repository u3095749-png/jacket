import React, { useState } from 'react';
import {
  Diamond,
  Heart,
  Home,
  Mail,
  Menu,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  User,
  X
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { VeloraCrownLogo } from './VeloraCrownLogo';

interface NavbarProps {
  activeTab: 'home' | 'shop' | 'collections' | 'about' | 'contact';
  setActiveTab: (tab: 'home' | 'shop' | 'collections' | 'about' | 'contact') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const {
    cartTotalCount,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsAdminOpen,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const handleNavClick = (tab: 'home' | 'shop' | 'collections' | 'about' | 'contact') => {
    setActiveTab(tab);
    setMobileMenuOpen(false);

    if (tab === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'shop') {
      const el = document.getElementById('shop-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'collections') {
      const el = document.getElementById('categories-showcase');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'about') {
      const el = document.getElementById('about-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'contact') {
      const el = document.getElementById('footer-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const el = document.getElementById('shop-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full px-4 sm:px-6 lg:px-8 py-3 transition-all duration-300 backdrop-blur-xl bg-[#061C20]/85 border-b border-[#B96F48]/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Left: Brand Wordmark & Crown */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none"
            aria-label="Velora Jackets Home"
          >
            <VeloraCrownLogo size="md" />
          </button>

          {/* Center: Floating Luxury Pill Navigation (Matching Reference Image) */}
          <nav className="hidden lg:flex items-center gap-1.5 p-1 rounded-full bg-[#082C2E]/90 border border-[#B96F48]/35 shadow-inner backdrop-blur-md">
            <button
              onClick={() => handleNavClick('home')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${
                activeTab === 'home'
                  ? 'bg-gradient-to-r from-[#B96F48] to-[#9B5532] text-white shadow-[0_0_15px_rgba(185,111,72,0.6)]'
                  : 'text-[#F4EBDD]/80 hover:text-[#F4EBDD] hover:bg-[#061C20]/60'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>

            <button
              onClick={() => handleNavClick('shop')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${
                activeTab === 'shop'
                  ? 'bg-gradient-to-r from-[#B96F48] to-[#9B5532] text-white shadow-[0_0_15px_rgba(185,111,72,0.6)]'
                  : 'text-[#F4EBDD]/80 hover:text-[#F4EBDD] hover:bg-[#061C20]/60'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Shop</span>
            </button>

            <button
              onClick={() => handleNavClick('collections')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${
                activeTab === 'collections'
                  ? 'bg-gradient-to-r from-[#B96F48] to-[#9B5532] text-white shadow-[0_0_15px_rgba(185,111,72,0.6)]'
                  : 'text-[#F4EBDD]/80 hover:text-[#F4EBDD] hover:bg-[#061C20]/60'
              }`}
            >
              <Diamond className="w-3.5 h-3.5" />
              <span>Collections</span>
            </button>

            <button
              onClick={() => handleNavClick('about')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${
                activeTab === 'about'
                  ? 'bg-gradient-to-r from-[#B96F48] to-[#9B5532] text-white shadow-[0_0_15px_rgba(185,111,72,0.6)]'
                  : 'text-[#F4EBDD]/80 hover:text-[#F4EBDD] hover:bg-[#061C20]/60'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>About</span>
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${
                activeTab === 'contact'
                  ? 'bg-gradient-to-r from-[#B96F48] to-[#9B5532] text-white shadow-[0_0_15px_rgba(185,111,72,0.6)]'
                  : 'text-[#F4EBDD]/80 hover:text-[#F4EBDD] hover:bg-[#061C20]/60'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact</span>
            </button>
          </nav>

          {/* Right Action Controls: Search, Wishlist, Cart, Account */}
          <div className="flex items-center gap-3">
            {/* Search Bar matching Reference Image */}
            <form
              onSubmit={handleSearchSubmit}
              className={`relative hidden sm:flex items-center transition-all duration-300 ${
                searchFocused ? 'w-52 md:w-64' : 'w-40 md:w-52'
              }`}
            >
              <input
                type="text"
                placeholder="Search jackets..."
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#082C2E]/80 text-[#F4EBDD] placeholder-[#D9B99A]/50 text-xs rounded-full py-1.5 pl-4 pr-9 border border-[#B96F48]/30 focus:border-[#B96F48] focus:outline-none focus:ring-1 focus:ring-[#B96F48] transition-all"
              />
              <button
                type="submit"
                className="absolute right-2.5 text-[#D9B99A]/70 hover:text-[#D69A72] transition-colors"
                aria-label="Submit search"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Wishlist Icon Button with Badge */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 rounded-full text-[#F4EBDD] hover:text-[#D69A72] hover:bg-[#082C2E] transition-all"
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

            {/* Shopping Cart Icon Button with Badge */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full text-[#F4EBDD] hover:text-[#D69A72] hover:bg-[#082C2E] transition-all"
              aria-label="Open Shopping Bag"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-gradient-to-r from-[#B96F48] to-[#D69A72] text-white text-[10px] font-bold flex items-center justify-center border border-[#061C20] shadow-[0_0_8px_rgba(185,111,72,0.5)]">
                {cartTotalCount}
              </span>
            </button>

            {/* User Account / Admin Panel Button */}
            <button
              onClick={() => setIsAdminOpen(true)}
              className="p-2 rounded-full text-[#F4EBDD] hover:text-[#D69A72] hover:bg-[#082C2E] transition-all relative group"
              aria-label="Open Admin & Account Panel"
              title="Admin Dashboard & Profile"
            >
              <User className="w-5 h-5" />
              <span className="absolute -bottom-8 right-0 bg-[#082C2E] text-[10px] text-[#D9B99A] px-2 py-0.5 rounded border border-[#B96F48]/40 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                Admin & Account
              </span>
            </button>

            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full text-[#F4EBDD] hover:bg-[#082C2E]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pt-4 pb-3 border-t border-[#B96F48]/20 mt-3 flex flex-col gap-2">
            {/* Mobile Search */}
            <form onSubmit={handleSearchSubmit} className="relative mb-2">
              <input
                type="text"
                placeholder="Search luxury jackets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#082C2E] text-[#F4EBDD] placeholder-[#D9B99A]/50 text-sm rounded-lg py-2 pl-3 pr-10 border border-[#B96F48]/30 focus:border-[#B96F48]"
              />
              <button type="submit" className="absolute right-3 top-2.5 text-[#D69A72]">
                <Search className="w-4 h-4" />
              </button>
            </form>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleNavClick('home')}
                className={`flex items-center gap-2 p-2.5 rounded-lg text-sm ${
                  activeTab === 'home' ? 'bg-[#B96F48] text-white font-medium' : 'bg-[#082C2E]/60 text-[#F4EBDD]'
                }`}
              >
                <Home className="w-4 h-4" /> Home
              </button>
              <button
                onClick={() => handleNavClick('shop')}
                className={`flex items-center gap-2 p-2.5 rounded-lg text-sm ${
                  activeTab === 'shop' ? 'bg-[#B96F48] text-white font-medium' : 'bg-[#082C2E]/60 text-[#F4EBDD]'
                }`}
              >
                <ShoppingBag className="w-4 h-4" /> Shop
              </button>
              <button
                onClick={() => handleNavClick('collections')}
                className={`flex items-center gap-2 p-2.5 rounded-lg text-sm ${
                  activeTab === 'collections' ? 'bg-[#B96F48] text-white font-medium' : 'bg-[#082C2E]/60 text-[#F4EBDD]'
                }`}
              >
                <Diamond className="w-4 h-4" /> Collections
              </button>
              <button
                onClick={() => handleNavClick('about')}
                className={`flex items-center gap-2 p-2.5 rounded-lg text-sm ${
                  activeTab === 'about' ? 'bg-[#B96F48] text-white font-medium' : 'bg-[#082C2E]/60 text-[#F4EBDD]'
                }`}
              >
                <User className="w-4 h-4" /> About Us
              </button>
            </div>

            <button
              onClick={() => {
                setIsAdminOpen(true);
                setMobileMenuOpen(false);
              }}
              className="mt-2 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#082C2E] border border-[#B96F48]/30 text-xs text-[#D69A72]"
            >
              <SlidersHorizontal className="w-4 h-4" /> Open Admin & Order Manager
            </button>
          </div>
        )}
      </header>
    </>
  );
};
