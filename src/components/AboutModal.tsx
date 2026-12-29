import React from 'react';
import { Layers, ShieldCheck, Sparkles, X } from 'lucide-react';
import { VeloraCrownLogo } from './VeloraCrownLogo';

export const AboutModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-10 animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#061C20] border border-[#B96F48]/40 shadow-2xl overflow-hidden my-auto p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-[#B96F48]/20 pb-4">
          <VeloraCrownLogo size="md" />
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#D9B99A] hover:text-white hover:bg-[#082C2E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#082C2E] border border-[#B96F48]/40">
            <Sparkles className="w-3.5 h-3.5 text-[#D69A72]" />
            <span className="text-[11px] font-semibold text-[#D69A72] uppercase tracking-wider">
              The Velora Heritage
            </span>
          </div>

          <h2 className="font-editorial text-2xl sm:text-3xl text-[#F4EBDD] font-medium leading-tight">
            Handcrafted Luxury Outerwear Built for Generations.
          </h2>

          <p className="text-xs sm:text-sm text-[#D9B99A]/80 leading-relaxed font-light">
            Founded with an uncompromising European sartorial philosophy and brought to life by master ateliers across Pakistan, Velora Jackets delivers wearable craftsmanship. We source 1.2mm vegetable-tanned Tuscan calfskin, 800-fill goose down, and 14.5oz Japanese selvedge denim.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-[#082C2E]/60 border border-[#B96F48]/20 space-y-1">
              <span className="font-mono text-xs font-bold text-[#D69A72]">40+ Hours</span>
              <p className="text-[11px] text-[#D9B99A]/70">Hand-needlework per varsity crest and biker silhouette</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#082C2E]/60 border border-[#B96F48]/20 space-y-1">
              <span className="font-mono text-xs font-bold text-[#D69A72]">Lifetime Guarantee</span>
              <p className="text-[11px] text-[#D9B99A]/70">On all custom antiqued burnt copper zippers & hardwares</p>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-[#B96F48] text-white text-xs font-semibold tracking-wide"
        >
          Close & Return to Store
        </button>
      </div>
    </div>
  );
};
