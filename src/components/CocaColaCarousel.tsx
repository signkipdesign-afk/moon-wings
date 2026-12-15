"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { COCACOLA_PRODUCTS } from "@/lib/siteConfig";

export default function CocaColaCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const resumeTimerRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollStartRef = useRef(0);

  const pauseTemporarily = (delayMs = 2500) => {
    setIsPaused(true);
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, delayMs);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      if (!isPaused && !isDraggingRef.current) {
        track.scrollLeft += dt * 0.055;
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0 && track.scrollLeft >= halfWidth) {
          track.scrollLeft -= halfWidth;
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, [isPaused]);

  const scrollByStep = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    pauseTemporarily(3000);
    track.scrollBy({ left: direction * 220, behavior: "smooth" });
  };

  return (
    <div
      className="relative py-4 sm:py-6 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        isDraggingRef.current = false;
        setIsPaused(false);
      }}
    >
      {/* Ambient crimson glow beneath the bottles — blends softly with section */}
      <div className="pointer-events-none absolute inset-x-10 bottom-4 h-20 bg-[#c80e13]/30 blur-3xl rounded-full" />

      {/* Scrollable Track with transparent edge-fade mask */}
      <div
        ref={trackRef}
        onTouchStart={() => pauseTemporarily(3500)}
        onTouchMove={() => pauseTemporarily(3500)}
        onWheel={() => pauseTemporarily(2500)}
        onMouseDown={(e) => {
          const track = trackRef.current;
          if (!track) return;
          isDraggingRef.current = true;
          startXRef.current = e.pageX;
          scrollStartRef.current = track.scrollLeft;
          setIsPaused(true);
        }}
        onMouseMove={(e) => {
          if (!isDraggingRef.current || !trackRef.current) return;
          const dx = e.pageX - startXRef.current;
          trackRef.current.scrollLeft = scrollStartRef.current - dx;
        }}
        onMouseUp={() => {
          isDraggingRef.current = false;
        }}
        className="edge-fade-mask no-scrollbar flex overflow-x-auto items-end gap-6 sm:gap-10 px-8 py-4 cursor-grab active:cursor-grabbing touch-pan-x"
      >
        {[...COCACOLA_PRODUCTS, ...COCACOLA_PRODUCTS].map((src, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={`coke-${idx}`}
              className="group relative flex flex-col items-center justify-end h-56 sm:h-72 w-28 sm:w-36 shrink-0"
            >
              {/* Hover / tap glow */}
              <div className="pointer-events-none absolute inset-2 rounded-full bg-[#ffe01b]/25 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />

              <div
                className={`relative z-10 h-48 sm:h-64 flex items-end justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-2 ${
                  isEven ? "animate-float-even" : "animate-float-odd"
                }`}
              >
                <img
                  src={src}
                  alt={`Beverage Product ${(idx % COCACOLA_PRODUCTS.length) + 1}`}
                  draggable={false}
                  className="max-h-full w-auto object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.65)]"
                />
              </div>

              {/* Subtle floor reflection shadow */}
              <div className="w-16 sm:w-20 h-2.5 mt-2 rounded-full bg-black/55 blur-sm group-hover:w-24 group-hover:bg-[#ffe01b]/30 transition-all duration-300" />
            </div>
          );
        })}
      </div>

      {/* Subtle manual left/right controls for quick tapping */}
      <div className="mt-1 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => scrollByStep(-1)}
          aria-label="Scroll products left"
          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white/80 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="text-[11px] uppercase tracking-[0.2em] text-white/50">
          Swipe or tap to explore
        </span>
        <button
          type="button"
          onClick={() => scrollByStep(1)}
          aria-label="Scroll products right"
          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white/80 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
