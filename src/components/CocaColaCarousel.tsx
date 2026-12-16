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
    track.scrollBy({ left: direction * 240, behavior: "smooth" });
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
      {/* Ambient crimson glow beneath the brand cards */}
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
        className="edge-fade-mask no-scrollbar flex overflow-x-auto items-center gap-5 sm:gap-7 px-8 py-6 cursor-grab active:cursor-grabbing touch-pan-x"
      >
        {[...COCACOLA_PRODUCTS, ...COCACOLA_PRODUCTS].map((item, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={`${item.name}-${idx}`}
              className={`group relative shrink-0 w-44 sm:w-52 h-28 sm:h-32 rounded-3xl bg-white/95 p-5 shadow-xl shadow-black/40 border border-white/25 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(255,224,27,0.28)] ${
                isEven ? "animate-float-even" : "animate-float-odd"
              }`}
            >
              <img
                src={item.src}
                alt={item.name}
                draggable={false}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          );
        })}
      </div>

      {/* Subtle manual left/right controls for quick tapping */}
      <div className="mt-1 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => scrollByStep(-1)}
          aria-label="Scroll brands left"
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
          aria-label="Scroll brands right"
          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white/80 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
