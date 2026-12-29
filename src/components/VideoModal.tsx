import React, { useState } from 'react';
import {
  ArrowRight,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const VideoModal: React.FC = () => {
  const { isVideoModalOpen, setIsVideoModalOpen } = useStore();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  if (!isVideoModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-in fade-in duration-300">
      <div className="relative w-full max-w-4xl rounded-3xl bg-[#061C20] border border-[#B96F48]/50 shadow-[0_30px_90px_rgba(0,0,0,0.95)] overflow-hidden my-auto flex flex-col">
        {/* Close Button */}
        <button
          onClick={() => setIsVideoModalOpen(false)}
          className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-black/60 hover:bg-[#B96F48] text-white border border-[#B96F48]/40 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close campaign video"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Cinematic Video Container */}
        <div className="relative aspect-video w-full bg-black overflow-hidden flex items-center justify-center">
          {/* HTML5 Video or Simulated Editorial Film with Campaign Models */}
          <video
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="w-full h-full object-cover"
            poster="/assets/aistudio/image_8ced41dc.png"
          >
            {/* High quality royalty-free fashion campaign video */}
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-fashion-model-posing-in-neon-lights-39875-large.mp4"
              type="video/mp4"
            />
          </video>

          {/* Cinematic Overlay Title */}
          <div className="absolute top-6 left-6 z-20 pointer-events-none">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#D69A72] block font-semibold">
              VELORA HAUTE COUTURE CAMPAIGN
            </span>
            <h3 className="font-editorial text-2xl text-[#F4EBDD] font-normal drop-shadow-md">
              Winter Reverie 2026
            </h3>
          </div>

          {/* Ambient Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#061C20] via-transparent to-transparent opacity-80" />

          {/* Controls Bar */}
          <div className="absolute bottom-4 left-6 right-6 z-20 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-9 h-9 rounded-full bg-[#082C2E]/80 hover:bg-[#B96F48] border border-[#B96F48]/40 flex items-center justify-center transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setIsMuted(!isMuted)}
                className="w-9 h-9 rounded-full bg-[#082C2E]/80 hover:bg-[#B96F48] border border-[#B96F48]/40 flex items-center justify-center transition-colors cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <span className="text-xs text-[#D9B99A]/80 font-mono hidden sm:inline">
                4K Ultra-HD Campaign Film
              </span>
            </div>

            <button
              onClick={() => {
                setIsVideoModalOpen(false);
                const el = document.getElementById('shop-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-4 py-2 rounded-full bg-[#B96F48] hover:bg-[#D69A72] text-[#F4EBDD] text-xs font-semibold tracking-wide flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
