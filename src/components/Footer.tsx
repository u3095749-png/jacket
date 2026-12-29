import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle,
  Headphones,
  Heart,
  Instagram,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { VeloraCrownLogo } from './VeloraCrownLogo';

export const Footer: React.FC = () => {
  const { setSelectedCategory, setIsAdminOpen, setIsSizeGuideOpen, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubscribed(true);
      showToast('Welcome to the Velora VIP Circle! Use code VELORA10 for 10% off.');
      setEmail('');
    }
  };

  const scrollToShop = (category: string) => {
    setSelectedCategory(category);
    const el = document.getElementById('shop-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="footer-section" className="relative w-full bg-[#041315] border-t border-[#B96F48]/30 pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Glow elements */}
      <div className="absolute top-0 right-1/3 w-80 h-80 rounded-full bg-[#B96F48]/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-14 relative z-10">
        {/* VIP Newsletter Strip */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#082C2E] via-[#061C20] to-[#082C2E] border border-[#B96F48]/40 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-md space-y-2 text-center lg:text-left">
            <span className="text-[11px] font-semibold text-[#D69A72] uppercase tracking-widest flex items-center justify-center lg:justify-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Velora VIP Private Reserve
            </span>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#F4EBDD]">
              Receive 10% Off Your First Jacket
            </h3>
            <p className="text-xs text-[#D9B99A]/80 font-light">
              Join 100,000+ connoisseurs for early access to limited capsule releases, runway previews, and atelier insights.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Mail className="w-4 h-4 text-[#D69A72] absolute left-4 top-3.5" />
              <input
                type="email"
                placeholder="Enter your private email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full sm:w-80 bg-[#061C20] text-xs text-[#F4EBDD] placeholder-[#D9B99A]/50 rounded-2xl py-3.5 pl-11 pr-4 border border-[#B96F48]/40 focus:border-[#B96F48] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#B96F48] to-[#9B5532] hover:from-[#C77C54] hover:to-[#A75E3B] text-[#F4EBDD] font-semibold text-xs tracking-wide shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
            >
              <span>{subscribed ? 'Subscribed — VELORA10' : 'Join The Circle'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 text-xs">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <VeloraCrownLogo size="md" />
            <p className="text-xs text-[#D9B99A]/80 leading-relaxed font-light max-w-sm">
              Velora Jackets is an international luxury outerwear maison blending bespoke European silhouette tailoring with legendary heritage craftsmanship.
            </p>
            <div className="space-y-2 pt-2 text-[#D9B99A]/70 text-xs">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#B96F48]" />
                <span>Flagship Atelier: Gulberg III, Lahore, Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#B96F48]" />
                <span>Concierge & WhatsApp: +92 300 123 4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#B96F48]" />
                <span>Private Client: concierge@velorajackets.com</span>
              </div>
            </div>
          </div>

          {/* Collections */}
          <div className="space-y-3">
            <h4 className="font-editorial text-sm font-semibold text-[#F4EBDD] uppercase tracking-wider">
              Outerwear Collections
            </h4>
            <ul className="space-y-2 text-[#D9B99A]/80">
              <li>
                <button onClick={() => scrollToShop('varsity')} className="hover:text-[#D69A72] transition-colors">
                  Varsity Jackets (Crown Crest)
                </button>
              </li>
              <li>
                <button onClick={() => scrollToShop('leather')} className="hover:text-[#D69A72] transition-colors">
                  Italian Calfskin Biker Jackets
                </button>
              </li>
              <li>
                <button onClick={() => scrollToShop('puffer')} className="hover:text-[#D69A72] transition-colors">
                  Alpine Down Quilted Puffers
                </button>
              </li>
              <li>
                <button onClick={() => scrollToShop('denim')} className="hover:text-[#D69A72] transition-colors">
                  Selvedge Denim Truckers
                </button>
              </li>
              <li>
                <button onClick={() => scrollToShop('hooded')} className="hover:text-[#D69A72] transition-colors">
                  Polar Sherpa Hooded Jackets
                </button>
              </li>
              <li>
                <button onClick={() => scrollToShop('coat')} className="hover:text-[#D69A72] transition-colors">
                  Cashmere Wool Overcoats
                </button>
              </li>
            </ul>
          </div>

          {/* Client Concierge */}
          <div className="space-y-3">
            <h4 className="font-editorial text-sm font-semibold text-[#F4EBDD] uppercase tracking-wider">
              Client Concierge
            </h4>
            <ul className="space-y-2 text-[#D9B99A]/80">
              <li>
                <button onClick={() => setIsSizeGuideOpen(true)} className="hover:text-[#D69A72] transition-colors">
                  Size & Fit Guide
                </button>
              </li>
              <li>
                <span className="hover:text-[#D69A72] transition-colors cursor-pointer">
                  Cash on Delivery Across Pakistan
                </span>
              </li>
              <li>
                <span className="hover:text-[#D69A72] transition-colors cursor-pointer">
                  Track Your Courier Shipment
                </span>
              </li>
              <li>
                <span className="hover:text-[#D69A72] transition-colors cursor-pointer">
                  30-Day Complimentary Size Exchange
                </span>
              </li>
              <li>
                <span className="hover:text-[#D69A72] transition-colors cursor-pointer">
                  Hardware Lifetime Warranty
                </span>
              </li>
            </ul>
          </div>

          {/* Maison & Management */}
          <div className="space-y-3">
            <h4 className="font-editorial text-sm font-semibold text-[#F4EBDD] uppercase tracking-wider">
              Maison
            </h4>
            <ul className="space-y-2 text-[#D9B99A]/80">
              <li>
                <a href="#about-section" className="hover:text-[#D69A72] transition-colors">
                  The Velora Story
                </a>
              </li>
              <li>
                <a href="#about-section" className="hover:text-[#D69A72] transition-colors">
                  Atelier Craftsmanship
                </a>
              </li>
              <li>
                <button onClick={() => setIsAdminOpen(true)} className="text-[#D69A72] hover:underline font-semibold flex items-center gap-1">
                  <span>Storefront Admin Hub</span>
                </button>
              </li>
              <li>
                <span className="text-[#D9B99A]/50 text-[11px] block pt-2">
                  Currency: Pakistani Rupee (PKR · Rs.)
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#B96F48]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D9B99A]/60">
          <p>© {new Date().getFullYear()} VELORA JACKETS. All Rights Reserved. Dress Better. Feel Greater.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-[#D69A72] cursor-pointer">Privacy Protocol</span>
            <span>·</span>
            <span className="hover:text-[#D69A72] cursor-pointer">Terms of Service</span>
            <span>·</span>
            <span className="hover:text-[#D69A72] cursor-pointer">Authenticity Guarantee</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
