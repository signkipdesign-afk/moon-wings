"use client";

import {
  CheckCircle2,
  Sparkles,
  Truck,
  Users,
  Warehouse,
  ClipboardCheck,
  Store,
  Wallet,
  ArrowUpRight,
} from "lucide-react";

const WESTONS_OPS = [
  { icon: Users, label: "Sales team recruitment & management" },
  { icon: Warehouse, label: "Warehouse & stock operations" },
  { icon: ClipboardCheck, label: "Sales order generation" },
  { icon: Truck, label: "Delivery coordination" },
  { icon: Store, label: "In-store merchandising" },
  { icon: Wallet, label: "Customer credit collection" },
];

export default function WestonsShowcase() {
  return (
    <section
      id="westons"
      className="relative py-24 sm:py-32 bg-[#fffcf4] bg-grid-light overflow-hidden"
    >
      {/* Decorative Amber Glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#ffe01b]/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-[#fb8500]/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#c80e13]/10 text-[#c80e13] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Our Flagship Product
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#14110f] leading-[0.95]">
              Weston&apos;s <span className="text-[#c80e13]">Vitamin C</span>
            </h2>
          </div>
          <p className="max-w-lg text-[#4a423a] text-base sm:text-lg leading-relaxed">
            Our signature hero beverage — distributed in partnership with{" "}
            <strong className="text-[#14110f]">Al Arabia Foods LLC</strong>.
            From warehouse shelves to chilled coolers across Oman, Moon Wings
            owns the full execution cycle.
          </p>
        </div>

        {/* Asymmetric 3-Image Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          <div className="lg:col-span-7 group relative rounded-3xl overflow-hidden shadow-2xl shadow-amber-900/15 bg-[#14110f] min-h-[340px] sm:min-h-[440px]">
            <img
              src="/images/westons-splash.jpg"
              alt="Weston's Vitamin C cap pop with orange slices and golden splash"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-block bg-[#ffe01b] text-[#14110f] text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2">
                  Signature Range · 150ml
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                  Bold Citrus Refreshment
                </h3>
              </div>
              <a
                href="#partner"
                className="inline-flex items-center gap-1.5 bg-white/95 hover:bg-[#ffe01b] text-[#14110f] text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-full transition-colors"
              >
                Stock Weston&apos;s
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="group relative rounded-3xl overflow-hidden shadow-xl flex-1 min-h-[205px]">
              <img
                src="/images/westons-desert.jpg"
                alt="Weston's Vitamin C bottle in Oman desert at sunrise"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#ffe01b] font-semibold">
                  Weston&apos;s Original
                </p>
                <p className="font-display text-xl font-bold uppercase">
                  Iconic Amber Glass Refreshment
                </p>
              </div>
            </div>

            <div className="group relative rounded-3xl overflow-hidden shadow-xl flex-1 min-h-[205px]">
              <img
                src="/images/westons-pour.jpg"
                alt="Weston's Vitamin C sparkling pour into glass"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#ffe01b] font-semibold">
                  Vitamin C Beverage Range
                </p>
                <p className="font-display text-xl font-bold uppercase">
                  Flavoured With Vitamin C, B1, B3 &amp; B6
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Service Execution Responsibilities */}
        <div className="bg-[#14110f] text-white rounded-3xl p-7 sm:p-10 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-7 mb-7 border-b border-white/10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffe01b] mb-1">
                End-To-End Ownership
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase">
                How Moon Wings Drives Weston&apos;s Growth
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-white/80 bg-white/10 px-4 py-2 rounded-full">
              <CheckCircle2 className="w-4 h-4 text-[#ffe01b]" />
              Partner: Al Arabia Foods LLC
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WESTONS_OPS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 p-4 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#c80e13] to-[#fb8500] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-sm sm:text-base font-medium text-white/95">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
