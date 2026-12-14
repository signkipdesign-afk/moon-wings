"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  ArrowUpRight,
  MapPin,
  Sparkles,
  TrendingUp,
  Truck,
  Store,
  Wallet,
} from "lucide-react";
import { MCCOY_FLAVOURS, OMAN_REGIONS } from "@/lib/siteConfig";
import LeadingBrandsMarquee from "@/components/LeadingBrandsMarquee";

const COMPACT_SERVICES = [
  {
    icon: TrendingUp,
    title: "Sales Agency",
    tag: "Territory & Route Growth",
  },
  {
    icon: Truck,
    title: "Distribution",
    tag: "Warehouse to Retail",
  },
  {
    icon: Store,
    title: "Merchandising",
    tag: "Shelf & POS Impact",
  },
  {
    icon: Wallet,
    title: "Credit Collection",
    tag: "Account Discipline",
  },
];

export default function HomeSections() {
  const [selectedFlavour, setSelectedFlavour] = useState(MCCOY_FLAVOURS[0].id);
  const statsRef = useRef<HTMLDivElement>(null);

  const activeCan =
    MCCOY_FLAVOURS.find((f) => f.id === selectedFlavour) ?? MCCOY_FLAVOURS[0];

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    let done = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (done) return;
        if (entries.some((e) => e.isIntersecting)) {
          done = true;
          const nodes = el.querySelectorAll<HTMLElement>(".home-counter");
          nodes.forEach((node) => {
            const target = Number(node.dataset.target || "0");
            const suffix = node.dataset.suffix || "";
            const obj = { val: 0 };
            gsap.to(obj, {
              val: target,
              duration: 1.5,
              ease: "power2.out",
              onUpdate: () => {
                node.textContent =
                  target >= 1000
                    ? `${Math.round(obj.val).toLocaleString()}${suffix}`
                    : `${Math.round(obj.val)}${suffix}`;
              },
            });
          });
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* 1. FLAGSHIP WESTON'S SPOTLIGHT — Blends directly from the golden desert hero */}
      <section
        id="westons"
        className="relative py-24 sm:py-28 bg-gradient-to-b from-[#fff7dc] via-[#fffcf4] to-[#fffcf4] overflow-hidden"
      >
        <div className="pointer-events-none absolute -top-20 right-10 w-80 h-80 rounded-full bg-[#ffe01b]/30 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Floating Bottle Cutout Stage */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-full max-w-sm aspect-[4/5] rounded-[2.5rem] bg-gradient-to-br from-[#ffe01b] via-[#fb8500] to-[#c80e13] p-8 flex items-center justify-center shadow-2xl shadow-amber-900/20 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.45),transparent_65%)]" />
                <img
                  src="/images/cutouts/westons-bottle.png"
                  alt="Weston's Vitamin C bottle"
                  className="relative z-10 h-[92%] w-auto object-contain drop-shadow-[0_28px_35px_rgba(0,0,0,0.42)] hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-5 left-5 bg-black/75 backdrop-blur text-[#ffe01b] text-[11px] font-bold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full">
                  Flagship Product · 150ml
                </span>
              </div>
            </div>

            {/* Minimal, High-Impact Editorial + Visual Trio */}
            <div className="lg:col-span-7 space-y-7">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#c80e13]/10 text-[#c80e13] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  Our Signature Beverage
                </div>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#14110f] leading-[0.95]">
                  Weston&apos;s{" "}
                  <span className="text-[#c80e13]">Vitamin C</span>
                </h2>
                <p className="mt-4 text-[#4a423a] text-base sm:text-lg max-w-xl">
                  Distributed across Oman in partnership with{" "}
                  <strong className="text-[#14110f]">Al Arabia Foods LLC</strong>{" "}
                  — powered by Moon Wings&apos; dedicated sales team,
                  warehousing, and retail merchandising.
                </p>
              </div>

              {/* 3 Visual Lifestyle Frames */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {[
                  {
                    src: "/images/westons-splash.jpg",
                    alt: "Weston's Vitamin C citrus splash",
                  },
                  {
                    src: "/images/westons-desert.jpg",
                    alt: "Weston's Vitamin C in Oman desert",
                  },
                  {
                    src: "/images/westons-pour.jpg",
                    alt: "Weston's Vitamin C glass pour",
                  },
                ].map((photo) => (
                  <div
                    key={photo.src}
                    className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/brands"
                  className="inline-flex items-center gap-2 bg-[#14110f] hover:bg-[#c80e13] text-white font-display font-bold uppercase tracking-wider text-sm px-6 py-3.5 rounded-full transition-colors"
                >
                  Explore Brand Details
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#c80e13] hover:underline"
                >
                  Stock Weston&apos;s
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COCA-COLA AGENCY + ACHIEVEMENTS WITH PNG DRINK LINEUP */}
      <section
        id="achievements"
        className="relative py-24 sm:py-28 bg-gradient-to-b from-[#14110f] via-[#260608] to-[#0d0b09] text-white overflow-hidden"
      >
        <div className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-[#c80e13]/30 blur-[130px]" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffe01b] mb-3">
              Sales Agency Operations · South Batinah, Oman
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.95]">
              Building Growth With{" "}
              <span className="text-[#c80e13]">Coca-Cola</span>
            </h2>
            <p className="mt-4 text-white/75 text-base sm:text-lg">
              Dedicated territory development, order generation, retail
              merchandising, and collection for leading beverage lines.
            </p>
          </div>

          {/* Transparent PNG Beverage Lineup */}
          <div className="relative max-w-4xl mx-auto mb-12 py-4">
            <div className="pointer-events-none absolute inset-x-12 bottom-2 h-16 bg-[#c80e13]/35 blur-2xl rounded-full" />
            <img
              src="/images/cutouts/cocacola-lineup.png"
              alt="Coca-Cola, Sprite, Sprite Lemon & Mint, and Arwa Drinking Water"
              className="relative z-10 w-full max-h-[300px] sm:max-h-[360px] object-contain mx-auto drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]"
            />
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              {[
                "Coca-Cola",
                "Sprite",
                "Sprite Lemon & Mint",
                "Arwa Drinking Water",
              ].map((drink) => (
                <span
                  key={drink}
                  className="text-xs font-semibold uppercase tracking-wider bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full text-white/90"
                >
                  {drink}
                </span>
              ))}
            </div>
          </div>

          {/* 4 Bold Impact Numbers */}
          <div
            ref={statsRef}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
          >
            {[
              { target: 175000, suffix: "+", label: "Cases Sold (Year 1)" },
              { target: 3, suffix: "", label: "Dedicated Sales Routes" },
              { target: 1, suffix: " Year", label: "Market Development" },
              { target: 10, suffix: "", label: "Sales Professionals" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl bg-white/[0.05] border border-white/10 p-6 text-center hover:border-[#ffe01b]/40 transition-colors"
              >
                <div
                  className="home-counter font-display text-3xl sm:text-5xl font-bold text-[#ffe01b]"
                  data-target={stat.target}
                  data-suffix={stat.suffix}
                >
                  {stat.target >= 1000
                    ? `${stat.target.toLocaleString()}${stat.suffix}`
                    : `${stat.target}${stat.suffix}`}
                </div>
                <p className="mt-2 text-xs sm:text-sm uppercase tracking-wider text-white/80 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MCCOY ICE TEA — FLOATING PNG CAN SHOWCASE */}
      <section
        id="brands"
        className="relative py-24 sm:py-28 bg-[#0d0b09] text-white overflow-hidden"
      >
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-[150px] opacity-30 transition-colors duration-500"
          style={{ backgroundColor: activeCan.accent }}
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffe01b] mb-2">
                Agency Portfolio · Al Muzn Leading Trade LLC
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.95]">
                McCoy <span className="text-[#ffe01b]">Ice Tea</span>
              </h2>
            </div>
            <Link
              href="/brands"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#ffe01b] hover:underline self-start md:self-auto"
            >
              View Full Brand Portfolio
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 5 Cutout PNG Cans Interactive Lineup */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[2.25rem] bg-white/[0.04] border border-white/10 p-6 sm:p-10">
            <div className="lg:col-span-5 flex flex-col items-center justify-center py-4">
              <div className="relative h-[340px] sm:h-[390px] w-full flex items-center justify-center">
                <div
                  className="absolute w-56 h-56 rounded-full blur-3xl opacity-50 transition-colors duration-500"
                  style={{ backgroundColor: activeCan.accent }}
                />
                <img
                  key={activeCan.id}
                  src={activeCan.cutout}
                  alt={`McCoy Ice Tea ${activeCan.name}`}
                  className="relative z-10 h-full w-auto object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span
                  className="inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white mb-3"
                  style={{ backgroundColor: activeCan.accent }}
                >
                  {activeCan.badge} · 330ml
                </span>
                <div className="flex items-baseline gap-3 flex-wrap">
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase">
                    {activeCan.name}
                  </h3>
                  <span className="text-lg text-white/60">
                    {activeCan.arabic}
                  </span>
                </div>
                <p className="mt-2 text-white/80 text-base max-w-lg">
                  {activeCan.tagline} — naturally infused Ceylon ice tea
                  distributed across Oman&apos;s retail outlets.
                </p>
              </div>

              {/* 5 Can Switcher */}
              <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
                {MCCOY_FLAVOURS.map((flavour) => {
                  const isActive = flavour.id === activeCan.id;
                  return (
                    <button
                      key={flavour.id}
                      type="button"
                      onClick={() => setSelectedFlavour(flavour.id)}
                      className={`group rounded-2xl p-2 sm:p-3 flex flex-col items-center gap-2 border transition-all cursor-pointer ${
                        isActive
                          ? "bg-white text-[#14110f] border-white shadow-xl -translate-y-1"
                          : "bg-white/[0.04] text-white/80 border-white/10 hover:bg-white/10"
                      }`}
                    >
                      <img
                        src={flavour.cutout}
                        alt={flavour.name}
                        className="h-20 sm:h-24 w-auto object-contain drop-shadow-md group-hover:scale-105 transition-transform"
                      />
                      <span className="font-display text-[11px] sm:text-xs font-bold uppercase text-center leading-tight">
                        {flavour.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LEADING BRANDS & RETAIL PARTNERS MARQUEE */}
      <LeadingBrandsMarquee />

      {/* 5. COMPACT SERVICES & OMAN PRESENCE HIGHLIGHTS */}
      <section className="py-24 bg-[#fffcf4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#c80e13] mb-2">
                What We Do
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#14110f] leading-[0.95]">
                Complete Market{" "}
                <span className="text-[#c80e13]">Execution</span>
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-[#14110f] hover:bg-[#c80e13] text-white font-display font-bold uppercase tracking-wider text-xs sm:text-sm px-6 py-3 rounded-full transition-colors self-start md:self-auto"
            >
              All Service Details
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {COMPACT_SERVICES.map(({ icon: Icon, title, tag }) => (
              <Link
                key={title}
                href="/services"
                className="group rounded-3xl bg-[#f6efe0] hover:bg-[#14110f] p-7 transition-colors duration-300 border border-black/5"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#c80e13] text-white flex items-center justify-center mb-5 group-hover:bg-[#ffe01b] group-hover:text-[#14110f] transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-[#14110f] group-hover:text-white transition-colors">
                  {title}
                </h3>
                <p className="mt-1 text-sm text-[#574f47] group-hover:text-white/75 transition-colors">
                  {tag}
                </p>
              </Link>
            ))}
          </div>

          {/* Sleek Oman Footprint Bar */}
          <div className="rounded-3xl bg-[#14110f] text-white p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffe01b] mb-1">
                Active Across Oman
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase">
                5 Strategic Territories
              </h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {OMAN_REGIONS.map((region) => (
                <span
                  key={region.name}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-4 py-2 text-xs sm:text-sm font-semibold"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#ffe01b]" />
                  {region.name}
                </span>
              ))}
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ffe01b] hover:underline shrink-0"
            >
              About Moon Wings
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
