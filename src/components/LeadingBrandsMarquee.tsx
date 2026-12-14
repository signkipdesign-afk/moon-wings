"use client";

import Link from "next/link";
import { ArrowUpRight, Store } from "lucide-react";
import { PARTNER_LOGOS } from "@/lib/siteConfig";

const ROW_1 = PARTNER_LOGOS.slice(0, 12);
const ROW_2 = PARTNER_LOGOS.slice(12);

export default function LeadingBrandsMarquee() {
  return (
    <section className="relative py-20 sm:py-24 bg-[#f6efe0] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#c80e13]/10 text-[#c80e13] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] mb-3">
            <Store className="w-3.5 h-3.5" />
            Retail &amp; Brand Network
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#14110f] leading-[0.95]">
            Trusted By Leading{" "}
            <span className="text-[#c80e13]">Outlets &amp; Brands</span>
          </h2>
        </div>

        <Link
          href="/brands#partners"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#c80e13] hover:underline self-start md:self-auto"
        >
          View All 23 Partners
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Dual-row Infinite Marquee */}
      <div className="relative marquee-group space-y-4">
        {/* Soft Left & Right Edge Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#f6efe0] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#f6efe0] to-transparent z-10" />

        {/* Row 1 */}
        <div className="flex w-max animate-marquee-left gap-4">
          {[...ROW_1, ...ROW_1].map((src, idx) => (
            <div
              key={`r1-${idx}`}
              className="w-40 sm:w-48 h-28 sm:h-32 shrink-0 rounded-2xl bg-white p-3 shadow-sm border border-black/5 flex items-center justify-center hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <img
                src={src}
                alt={`Moon Wings Retail Partner ${(idx % ROW_1.length) + 1}`}
                loading="lazy"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex w-max animate-marquee-right gap-4">
          {[...ROW_2, ...ROW_2].map((src, idx) => (
            <div
              key={`r2-${idx}`}
              className="w-40 sm:w-48 h-28 sm:h-32 shrink-0 rounded-2xl bg-white p-3 shadow-sm border border-black/5 flex items-center justify-center hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <img
                src={src}
                alt={`Moon Wings Retail Partner ${12 + (idx % ROW_2.length) + 1}`}
                loading="lazy"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
