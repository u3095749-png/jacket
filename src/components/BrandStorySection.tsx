import React from 'react';
import { Compass, Feather, Flame, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { VeloraCrownLogo } from './VeloraCrownLogo';

export const BrandStorySection: React.FC = () => {
  return (
    <section id="about-section" className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#061C20] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-[#B96F48]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-[#082C2E]/50 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-20">
        {/* Story Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Atelier Philosophy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#082C2E] border border-[#B96F48]/40">
              <Sparkles className="w-3.5 h-3.5 text-[#D69A72]" />
              <span className="text-[11px] font-semibold tracking-widest text-[#D69A72] uppercase">
                The Velora Heritage
              </span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#F4EBDD] font-medium leading-[1.15]">
              Handcrafted in Europe & Master Ateliers across Pakistan.
            </h2>

            <p className="text-sm sm:text-base text-[#D9B99A]/90 leading-relaxed font-light">
              Velora Jackets was established with a singular obsession: to elevate luxury outerwear into timeless wearable sculptures. By marrying the finest Tuscan vegetable-tanned calfskin, 800-fill pure alpine goose down, and artisanal Japanese selvedge denim with bespoke antique burnt copper hardware, we craft outerwear engineered to endure generations.
            </p>

            <p className="text-xs sm:text-sm text-[#D9B99A]/75 leading-relaxed font-light">
              Every seam is reinforced with double-needle nylon thread, every collar is tailored by master artisans with over three decades of leathercraft experience, and each garment is individually inspected before receiving its serial crown insignia.
            </p>

            {/* Signature Quote */}
            <div className="p-5 rounded-2xl bg-[#082C2E]/70 border-l-2 border-l-[#B96F48] border-y border-r border-[#B96F48]/20 space-y-2">
              <p className="font-editorial italic text-base sm:text-lg text-[#F4EBDD]">
                "A true luxury jacket doesn’t just shield you from the elements—it defines the posture with which you walk into the world."
              </p>
              <span className="text-xs font-semibold text-[#D69A72] tracking-wider uppercase block">
                — Creative Direction, Velora Haute Couture
              </span>
            </div>
          </div>

          {/* Right Column: Visual Presentation & Key Stats */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#B96F48]/40 shadow-[0_20px_50px_rgba(0,0,0,0.8)] bg-[#082C2E] p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-[#B96F48]/20 pb-4">
                <VeloraCrownLogo size="md" />
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#D69A72]">
                  Est. 2024
                </span>
              </div>

              {/* 3 Pillars */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#B96F48]/20 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72] shrink-0 mt-0.5">
                    <Flame className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-editorial text-base text-[#F4EBDD]">Thermal Precision Engineering</h4>
                    <p className="text-xs text-[#D9B99A]/70 mt-0.5 leading-relaxed">
                      Custom aerodynamic baffle quilting and natural shearling insulation keeping you warm down to -15°C without unnecessary bulk.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#B96F48]/20 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72] shrink-0 mt-0.5">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-editorial text-base text-[#F4EBDD]">Full-Grain Tuscan Leather</h4>
                    <p className="text-xs text-[#D9B99A]/70 mt-0.5 leading-relaxed">
                      Uncorrected vegetable-tanned calfskin that molds to your silhouette and develops a glorious amber patina over time.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#B96F48]/20 border border-[#B96F48]/40 flex items-center justify-center text-[#D69A72] shrink-0 mt-0.5">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-editorial text-base text-[#F4EBDD]">Bespoke Copper Hardwares</h4>
                    <p className="text-xs text-[#D9B99A]/70 mt-0.5 leading-relaxed">
                      Solid burnt copper zips, snaps, and buckles forged with lifetime guarantees against tarnish, jamming, or fracture.
                    </p>
                  </div>
                </div>
              </div>

              {/* Atelier Certificate Callout */}
              <div className="p-3.5 rounded-xl bg-[#061C20] border border-[#B96F48]/30 flex items-center justify-between text-xs">
                <span className="text-[#D9B99A]/80">Inspection Pass Rate</span>
                <span className="font-mono font-bold text-emerald-400">100% Quality Audited</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Feature Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          <div className="p-6 rounded-2xl bg-[#082C2E]/60 border border-[#B96F48]/25 space-y-2">
            <span className="font-mono text-2xl font-bold text-[#D69A72]">01</span>
            <h4 className="font-editorial text-lg text-[#F4EBDD]">Italian Heritage</h4>
            <p className="text-xs text-[#D9B99A]/70 leading-relaxed">
              Curated hides sourced exclusively from ethical certified European tanneries in Florence and Santa Croce.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#082C2E]/60 border border-[#B96F48]/25 space-y-2">
            <span className="font-mono text-2xl font-bold text-[#D69A72]">02</span>
            <h4 className="font-editorial text-lg text-[#F4EBDD]">40 Hours Per Piece</h4>
            <p className="text-xs text-[#D9B99A]/70 leading-relaxed">
              Every varsity crest and biker zipper is individually hand-set by master craftsmen with obsessive precision.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#082C2E]/60 border border-[#B96F48]/25 space-y-2">
            <span className="font-mono text-2xl font-bold text-[#D69A72]">03</span>
            <h4 className="font-editorial text-lg text-[#F4EBDD]">Cash on Delivery</h4>
            <p className="text-xs text-[#D9B99A]/70 leading-relaxed">
              Inspect your jacket at your doorstep anywhere in Pakistan before making your payment with complete peace of mind.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#082C2E]/60 border border-[#B96F48]/25 space-y-2">
            <span className="font-mono text-2xl font-bold text-[#D69A72]">04</span>
            <h4 className="font-editorial text-lg text-[#F4EBDD]">Complimentary Exchanges</h4>
            <p className="text-xs text-[#D9B99A]/70 leading-relaxed">
              If your chosen size does not fit like a glove, our concierge will exchange it immediately with zero hassle.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
