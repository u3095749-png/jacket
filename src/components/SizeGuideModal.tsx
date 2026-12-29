import React, { useState } from 'react';
import { Ruler, ShieldAlert, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const SizeGuideModal: React.FC = () => {
  const { isSizeGuideOpen, setIsSizeGuideOpen } = useStore();
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');

  if (!isSizeGuideOpen) return null;

  const sizeData = [
    {
      size: 'S',
      chestInches: '38 - 40',
      chestCm: '96 - 101',
      shoulderInches: '17.5',
      shoulderCm: '44.5',
      sleeveInches: '25.0',
      sleeveCm: '63.5',
      lengthInches: '26.0',
      lengthCm: '66.0',
    },
    {
      size: 'M',
      chestInches: '40 - 42',
      chestCm: '101 - 106',
      shoulderInches: '18.2',
      shoulderCm: '46.2',
      sleeveInches: '25.5',
      sleeveCm: '64.8',
      lengthInches: '26.8',
      lengthCm: '68.0',
    },
    {
      size: 'L',
      chestInches: '42 - 44',
      chestCm: '106 - 112',
      shoulderInches: '19.0',
      shoulderCm: '48.3',
      sleeveInches: '26.0',
      sleeveCm: '66.0',
      lengthInches: '27.5',
      lengthCm: '70.0',
    },
    {
      size: 'XL',
      chestInches: '44 - 46',
      chestCm: '112 - 117',
      shoulderInches: '19.8',
      shoulderCm: '50.3',
      sleeveInches: '26.5',
      sleeveCm: '67.3',
      lengthInches: '28.2',
      lengthCm: '71.6',
    },
    {
      size: 'XXL',
      chestInches: '46 - 48',
      chestCm: '117 - 122',
      shoulderInches: '20.5',
      shoulderCm: '52.0',
      sleeveInches: '27.0',
      sleeveCm: '68.5',
      lengthInches: '29.0',
      lengthCm: '73.5',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#061C20] border border-[#B96F48]/40 shadow-2xl overflow-hidden my-auto p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#B96F48]/20 pb-4">
          <div className="flex items-center gap-2.5">
            <Ruler className="w-5 h-5 text-[#D69A72]" />
            <h2 className="font-editorial text-2xl text-[#F4EBDD]">Velora Size & Fit Guide</h2>
          </div>
          <button
            onClick={() => setIsSizeGuideOpen(false)}
            className="p-1.5 rounded-full text-[#D9B99A] hover:text-white hover:bg-[#082C2E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Unit Switcher */}
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#D9B99A]/80">Measurements tailored to European standards</span>
          <div className="flex items-center bg-[#082C2E] p-1 rounded-xl border border-[#B96F48]/30">
            <button
              onClick={() => setUnit('inches')}
              className={`px-3 py-1 rounded-lg transition-colors ${
                unit === 'inches' ? 'bg-[#B96F48] text-white font-medium' : 'text-[#D9B99A]'
              }`}
            >
              Inches (in)
            </button>
            <button
              onClick={() => setUnit('cm')}
              className={`px-3 py-1 rounded-lg transition-colors ${
                unit === 'cm' ? 'bg-[#B96F48] text-white font-medium' : 'text-[#D9B99A]'
              }`}
            >
              Centimeters (cm)
            </button>
          </div>
        </div>

        {/* Size Table */}
        <div className="overflow-x-auto rounded-2xl border border-[#B96F48]/25 bg-[#082C2E]/60">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#082C2E] text-[#D69A72] uppercase font-semibold border-b border-[#B96F48]/20">
              <tr>
                <th className="p-3">Size</th>
                <th className="p-3">Chest Width</th>
                <th className="p-3">Shoulder</th>
                <th className="p-3">Sleeve Length</th>
                <th className="p-3">Body Length</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#B96F48]/15 text-[#F4EBDD]">
              {sizeData.map((row) => (
                <tr key={row.size} className="hover:bg-[#061C20]/50 transition-colors">
                  <td className="p-3 font-bold font-mono text-[#D69A72]">{row.size}</td>
                  <td className="p-3 font-mono">{unit === 'inches' ? `${row.chestInches}"` : `${row.chestCm} cm`}</td>
                  <td className="p-3 font-mono">{unit === 'inches' ? `${row.shoulderInches}"` : `${row.shoulderCm} cm`}</td>
                  <td className="p-3 font-mono">{unit === 'inches' ? `${row.sleeveInches}"` : `${row.sleeveCm} cm`}</td>
                  <td className="p-3 font-mono">{unit === 'inches' ? `${row.lengthInches}"` : `${row.lengthCm} cm`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Fit Advice Callout */}
        <div className="p-4 rounded-xl bg-[#082C2E]/50 border border-[#B96F48]/30 space-y-2 text-xs">
          <div className="flex items-center gap-2 text-[#D69A72] font-semibold">
            <ShieldAlert className="w-4 h-4 text-[#B96F48]" />
            <span>Master Tailor Advice</span>
          </div>
          <p className="text-[#D9B99A]/80 leading-relaxed font-light">
            Velora jackets are cut with modern European proportions. If you are between sizes or intend to wear heavy cashmere knitwear or thick hoodies underneath, we advise selecting <strong>one size up</strong>.
          </p>
        </div>

        <button
          onClick={() => setIsSizeGuideOpen(false)}
          className="w-full py-3 rounded-xl bg-[#B96F48] text-white text-xs font-semibold tracking-wide"
        >
          Got It, Continue Shopping
        </button>
      </div>
    </div>
  );
};
