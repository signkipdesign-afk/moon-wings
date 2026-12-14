"use client";

import { useState } from "react";
import { Check, Sparkles, ArrowUpRight, Droplets } from "lucide-react";
import { MCCOY_FLAVOURS } from "@/lib/siteConfig";

export default function BrandsPortfolio() {
  const [selectedId, setSelectedId] = useState(MCCOY_FLAVOURS[0].id);
  const active =
    MCCOY_FLAVOURS.find((f) => f.id === selectedId) ?? MCCOY_FLAVOURS[0];

  return (
    <section
      id="brands"
      className="relative py-24 sm:py-32 bg-[#fffcf4] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#c80e13]/10 text-[#c80e13] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Agency Brands &amp; Portfolio
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#14110f] leading-[0.95]">
              Brands We <span className="text-[#c80e13]">Scale</span>
            </h2>
          </div>
          <p className="max-w-lg text-[#4a423a] text-base sm:text-lg">
            Alongside our flagship{" "}
            <strong className="text-[#14110f]">Weston&apos;s Vitamin C</strong>,
            Moon Wings operates as a dedicated sales agency and order-execution
            partner for leading beverage brands across Oman.
          </p>
        </div>

        {/* McCoy Ice Tea Interactive Showcase */}
        <div className="rounded-[2rem] bg-[#14110f] text-white p-6 sm:p-10 shadow-2xl mb-10 overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-7 mb-8 border-b border-white/10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffe01b] mb-1">
                Sales &amp; Collection Agency · Al Muzn Leading Trade LLC
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase">
                McCoy Ice Tea
              </h3>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-2 text-xs font-semibold text-white/90">
              <Droplets className="w-4 h-4 text-[#ffe01b]" />
              5 Naturally Infused 330ml Flavours
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Active Flavour Poster */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/15 bg-gradient-to-b from-white/10 to-black flex items-center justify-center p-6">
                <div
                  className="absolute w-52 h-52 rounded-full blur-3xl opacity-50 transition-colors duration-500"
                  style={{ backgroundColor: active.accent }}
                />
                <img
                  key={active.id}
                  src={active.cutout}
                  alt={`McCoy Ice Tea ${active.name}`}
                  className="relative z-10 h-[92%] w-auto object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.65)] transition-all duration-500"
                />
              </div>
            </div>

            {/* Selector & Details */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span
                  className="inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white mb-3"
                  style={{ backgroundColor: active.accent }}
                >
                  {active.badge}
                </span>
                <div className="flex items-baseline gap-3 flex-wrap">
                  <h4 className="font-display text-3xl sm:text-4xl font-bold uppercase">
                    {active.name}
                  </h4>
                  <span className="text-lg text-white/60 font-medium">
                    {active.arabic}
                  </span>
                </div>
                <p className="mt-1 text-[#ffe01b] text-sm font-semibold">
                  {active.tagline}
                </p>
                <p className="mt-3 text-white/80 text-base leading-relaxed max-w-xl">
                  {active.description}
                </p>
              </div>

              {/* Interactive Flavour Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {MCCOY_FLAVOURS.map((flavour) => {
                  const isActive = flavour.id === active.id;
                  return (
                    <button
                      key={flavour.id}
                      type="button"
                      onClick={() => setSelectedId(flavour.id)}
                      className={`group flex items-center gap-3 rounded-2xl p-2.5 text-left transition-all border cursor-pointer ${
                        isActive
                          ? "bg-white text-[#14110f] border-white shadow-lg scale-[1.02]"
                          : "bg-white/5 text-white border-white/10 hover:bg-white/10"
                      }`}
                    >
                      <img
                        src={flavour.cutout}
                        alt={flavour.name}
                        className="w-10 h-14 object-contain shrink-0 drop-shadow"
                      />
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold uppercase leading-tight truncate">
                          {flavour.name}
                        </p>
                        <p
                          className={`text-[11px] truncate ${
                            isActive ? "text-[#574f47]" : "text-white/55"
                          }`}
                        >
                          {flavour.arabic}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#partner"
                  className="inline-flex items-center gap-2 bg-[#ffe01b] hover:bg-[#f5b700] text-[#14110f] font-display font-bold uppercase tracking-wider text-sm px-6 py-3 rounded-full transition-colors"
                >
                  Order McCoy Range
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <p className="text-xs text-white/60">
                  Retail market development, outlet coverage, order generation
                  &amp; collection services.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Coca-Cola Agency Operations Card */}
        <div className="rounded-[2rem] bg-gradient-to-br from-[#c80e13] to-[#8a090d] text-white p-7 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffe01b] mb-2">
              Sales Agency &amp; Order-Taking Operations
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase">
              Coca-Cola · South Batinah
            </h3>
            <p className="mt-3 text-white/90 text-base leading-relaxed mb-6">
              Our Coca-Cola agency operations demonstrate our capability in
              large-scale beverage sales, retail outlet recruitment, order
              generation, merchandising, customer servicing, and credit
              collection across high-volume territories.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Coca-Cola",
                "Sprite",
                "Sprite Lemon & Mint",
                "Carbonated Soft Drinks",
                "Arwa Drinking Water",
                "175,000+ Cases Sold",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl bg-white/15 border border-white/20 px-4 py-2.5 text-sm font-medium"
                >
                  <Check className="w-4 h-4 text-[#ffe01b] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <img
              src="/images/cutouts/cocacola-lineup.png"
              alt="Coca-Cola, Sprite, Sprite Lemon & Mint, and Arwa Drinking Water"
              className="w-full max-h-[280px] object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
