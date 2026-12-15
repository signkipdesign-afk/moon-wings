"use client";

import { COCACOLA_PRODUCTS } from "@/lib/siteConfig";

export default function CocaColaCarousel() {
  return (
    <div className="relative coke-stage py-6 sm:py-8 overflow-hidden">
      {/* Ambient crimson glow beneath the bottles */}
      <div className="pointer-events-none absolute inset-x-16 bottom-4 h-20 bg-[#c80e13]/35 blur-3xl rounded-full" />

      {/* Left & Right edge fades blending into dark crimson */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#1f0708] to-transparent z-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#1f0708] to-transparent z-20" />

      {/* Infinite Smooth Scrolling Beverage Lineup */}
      <div className="flex w-max animate-coke-scroll items-end gap-6 sm:gap-10 px-4">
        {[...COCACOLA_PRODUCTS, ...COCACOLA_PRODUCTS].map((src, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={`coke-${idx}`}
              className="group relative flex flex-col items-center justify-end h-56 sm:h-72 w-28 sm:w-36 shrink-0 cursor-pointer"
            >
              {/* Hover radial spotlight */}
              <div className="pointer-events-none absolute inset-2 rounded-full bg-[#ffe01b]/25 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />

              <div
                className={`relative z-10 h-48 sm:h-64 flex items-end justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-2 ${
                  isEven ? "animate-float-even" : "animate-float-odd"
                }`}
              >
                <img
                  src={src}
                  alt={`Beverage Product ${(idx % COCACOLA_PRODUCTS.length) + 1}`}
                  className="max-h-full w-auto object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.65)]"
                />
              </div>

              {/* Subtle floor reflection shadow */}
              <div className="w-16 sm:w-20 h-2.5 mt-2 rounded-full bg-black/55 blur-sm group-hover:w-24 group-hover:bg-[#ffe01b]/30 transition-all duration-300" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
