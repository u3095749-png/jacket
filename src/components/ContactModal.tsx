import React from 'react';
import { Mail, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { VeloraCrownLogo } from './VeloraCrownLogo';

export const ContactModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-10 animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#061C20] border border-[#B96F48]/40 shadow-2xl overflow-hidden my-auto p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-[#B96F48]/20 pb-4">
          <VeloraCrownLogo size="md" />
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#D9B99A] hover:text-white hover:bg-[#082C2E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <h2 className="font-editorial text-2xl text-[#F4EBDD] font-medium">
            Velora Client Concierge
          </h2>
          <p className="text-xs text-[#D9B99A]/80">
            Reach our luxury tailoring specialists for bespoke sizing, express delivery tracking, or VIP assistance.
          </p>
        </div>

        <div className="space-y-3 text-xs">
          <a
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 p-3.5 rounded-xl bg-[#082C2E] border border-[#B96F48]/30 hover:border-[#B96F48] transition-colors"
          >
            <div className="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-[#F4EBDD]">Instant WhatsApp Concierge</p>
              <p className="text-[#D9B99A]/70 text-[11px]">+92 300 123 4567 · 24/7 Priority Support</p>
            </div>
          </a>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#082C2E] border border-[#B96F48]/20">
            <div className="w-9 h-9 rounded-full bg-[#B96F48]/20 text-[#D69A72] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-[#F4EBDD]">Direct Helpline</p>
              <p className="text-[#D9B99A]/70 text-[11px]">+92 42 3578 9000 (Mon - Sat, 10 AM - 9 PM)</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#082C2E] border border-[#B96F48]/20">
            <div className="w-9 h-9 rounded-full bg-[#B96F48]/20 text-[#D69A72] flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-[#F4EBDD]">Email Support</p>
              <p className="text-[#D9B99A]/70 text-[11px]">concierge@velorajackets.com</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#082C2E] border border-[#B96F48]/20">
            <div className="w-9 h-9 rounded-full bg-[#B96F48]/20 text-[#D69A72] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-[#F4EBDD]">Flagship Atelier</p>
              <p className="text-[#D9B99A]/70 text-[11px]">Gulberg III, Main Boulevard, Lahore, Pakistan</p>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-[#B96F48] text-white text-xs font-semibold tracking-wide"
        >
          Close
        </button>
      </div>
    </div>
  );
};
