import React from 'react';
import { Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Toast: React.FC = () => {
  const { toast } = useStore();

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-300 pointer-events-none">
      <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#082C2E]/95 border border-[#B96F48] text-[#F4EBDD] text-xs font-medium shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-md">
        <div className="w-5 h-5 rounded-full bg-[#B96F48]/30 flex items-center justify-center text-[#D69A72] shrink-0">
          <Sparkles className="w-3 h-3" />
        </div>
        <span>{toast.message}</span>
      </div>
    </div>
  );
};
