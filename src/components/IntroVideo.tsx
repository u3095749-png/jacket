import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export const INTRO_VIDEO_SRC =
  '/assets/aistudio/VELORA_JACKETS_brand_introductio__789c148f_66fefd7a.mp4';
const INTRO_SESSION_KEY = 'velora_intro_seen_session_v1';
const FADE_DURATION_MS = 850;
const SAFETY_TIMEOUT_MS = 15000;

const hasSeenIntro = (): boolean => {
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
};

const markIntroSeen = (): void => {
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
};

interface IntroVideoProps {
  onVisibilityChange?: (visible: boolean) => void;
}

export const IntroVideo: React.FC<IntroVideoProps> = ({ onVisibilityChange }) => {
  const [shouldRender, setShouldRender] = useState<boolean>(() => !hasSeenIntro());
  const [isFadingOut, setIsFadingOut] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isClosingRef = useRef<boolean>(false);
  const fadeTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);

  const revealHomepage = useCallback(
    (instant = false) => {
      if (isClosingRef.current) return;
      isClosingRef.current = true;
      markIntroSeen();

      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }

      if (instant) {
        setShouldRender(false);
        onVisibilityChange?.(false);
        return;
      }

      setIsFadingOut(true);
      onVisibilityChange?.(false);

      fadeTimerRef.current = window.setTimeout(() => {
        setShouldRender(false);
      }, FADE_DURATION_MS);
    },
    [onVisibilityChange]
  );

  useEffect(() => {
    onVisibilityChange?.(shouldRender && !isFadingOut);
  }, [shouldRender, isFadingOut, onVisibilityChange]);

  useEffect(() => {
    if (!shouldRender) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const video = videoRef.current;
    if (video) {
      try {
        video.currentTime = 0;
        video.muted = true;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Gracefully reveal homepage if browser blocks autoplay
            revealHomepage(true);
          });
        }
      } catch {
        revealHomepage(true);
      }
    }

    // Safety fallback so a stalled network never traps a visitor
    safetyTimerRef.current = window.setTimeout(() => {
      revealHomepage(false);
    }, SAFETY_TIMEOUT_MS);

    return () => {
      document.body.style.overflow = previousOverflow;
      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    };
  }, [shouldRender, revealHomepage]);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#060E18] flex items-center justify-center overflow-hidden transition-opacity ease-out ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ transitionDuration: `${FADE_DURATION_MS}ms` }}
      role="dialog"
      aria-modal="true"
      aria-label="Velora Jackets Brand Introduction"
    >
      {/* Full-screen cinematic intro video */}
      <video
        ref={videoRef}
        src={INTRO_VIDEO_SRC}
        autoPlay
        muted
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        onEnded={() => revealHomepage(false)}
        onError={() => revealHomepage(true)}
        className="w-full h-full object-contain md:object-cover object-center bg-[#060E18] select-none"
      />

      {/* Subtle top edge scrim for Skip button legibility */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#060E18]/65 to-transparent" />

      {/* Elegant Skip Intro Button (Midnight Navy, Platinum Silver, Pearl White) */}
      <button
        type="button"
        onClick={() => revealHomepage(false)}
        className="fixed top-5 right-5 sm:top-7 sm:right-7 z-[110] inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#081321]/55 hover:bg-[#0F223A]/85 text-[#F4F6FA] border border-[#C9D2DC]/55 hover:border-[#F4F6FA] backdrop-blur-md text-[11px] sm:text-xs font-medium tracking-[0.16em] uppercase shadow-[0_8px_28px_rgba(6,14,24,0.6)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
        aria-label="Skip intro video"
      >
        <span>Skip Intro</span>
        <ArrowRight className="w-3.5 h-3.5 text-[#D8E0E8]" />
      </button>
    </div>
  );
};
