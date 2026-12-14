"use client";

import { useState } from "react";
import {
  MapPin,
  Users,
  Warehouse,
  Route,
  Network,
  Wallet,
  Rocket,
} from "lucide-react";
import { OMAN_REGIONS } from "@/lib/siteConfig";

const STRENGTHS = [
  { icon: Users, label: "A dedicated team of 10 sales professionals" },
  { icon: Warehouse, label: "Warehouse and operational facilities" },
  { icon: Route, label: "Territory-based sales routes" },
  { icon: Network, label: "Retail customer networks" },
  { icon: Wallet, label: "Sales and collection management" },
  { icon: Rocket, label: "Market-development capabilities" },
];

export default function PresenceSection() {
  const [activeRegion, setActiveRegion] = useState(OMAN_REGIONS[2].name); // South Batinah

  return (
    <section
      id="presence"
      className="relative py-24 sm:py-32 bg-[#0d0b09] text-white bg-grid-dark overflow-hidden"
    >
      <div className="pointer-events-none absolute -bottom-24 right-0 w-[520px] h-[520px] rounded-full bg-[#fb8500]/12 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Operational Strength */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 text-[#ffe01b] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] mb-5">
              <Users className="w-3.5 h-3.5" />
              Operational Strength
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.96] mb-5">
              People, Infrastructure &amp;{" "}
              <span className="text-[#ffe01b]">Execution.</span>
            </h2>
            <p className="text-white/75 text-base leading-relaxed mb-8">
              We believe a strong sales agency is built on disciplined teams,
              reliable warehousing, and deep retail relationships across the
              Sultanate.
            </p>

            <div className="space-y-3">
              {STRENGTHS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 rounded-2xl bg-white/[0.05] border border-white/10 px-4 py-3.5 hover:border-[#ffe01b]/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#c80e13]/25 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#ffe01b]" />
                  </div>
                  <span className="text-sm sm:text-base font-medium text-white/95">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Geographic Presence across Oman */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-white/[0.04] border border-white/10 p-6 sm:p-9 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffe01b] mb-1">
                    Geographic Presence
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase">
                    Across Key Regions of Oman
                  </h3>
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-white/60">
                  5 Active Territories
                </span>
              </div>

              {/* Interactive Corridor Visual */}
              <div className="relative h-64 sm:h-72 rounded-2xl bg-gradient-to-br from-[#191613] via-[#12100d] to-[#0b0907] border border-white/10 overflow-hidden mb-6">
                {/* Connecting route line */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full opacity-40"
                >
                  <path
                    d="M 16 44 Q 24 34 33 34 T 50 54 T 68 44 T 82 72"
                    fill="none"
                    stroke="#ffe01b"
                    strokeWidth="0.6"
                    strokeDasharray="2 2"
                  />
                </svg>

                {/* Stylized Compass Tag */}
                <div className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-[0.22em] text-white/35">
                  Northern Oman Corridor
                </div>

                {/* Region Pins */}
                {OMAN_REGIONS.map((region) => {
                  const isActive = activeRegion === region.name;
                  return (
                    <button
                      key={region.name}
                      type="button"
                      onClick={() => setActiveRegion(region.name)}
                      style={{ left: `${region.x}%`, top: `${region.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer focus:outline-none"
                    >
                      <span
                        className={`relative flex h-5 w-5 items-center justify-center rounded-full transition-transform ${
                          isActive ? "scale-125" : "hover:scale-110"
                        }`}
                      >
                        <span
                          className={`absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping ${
                            isActive ? "bg-[#ffe01b]" : "bg-[#c80e13]"
                          }`}
                        />
                        <span
                          className={`relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white ${
                            isActive ? "bg-[#ffe01b]" : "bg-[#c80e13]"
                          }`}
                        />
                      </span>
                      <span
                        className={`mt-1.5 whitespace-nowrap text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full transition-colors ${
                          isActive
                            ? "bg-[#ffe01b] text-[#14110f]"
                            : "bg-black/75 text-white border border-white/15"
                        }`}
                      >
                        {region.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Region Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {OMAN_REGIONS.map((region) => {
                  const isActive = activeRegion === region.name;
                  return (
                    <button
                      key={region.name}
                      type="button"
                      onClick={() => setActiveRegion(region.name)}
                      className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#c80e13] border-[#c80e13] text-white shadow-lg"
                          : "bg-white/[0.04] border-white/10 text-white/85 hover:bg-white/[0.08]"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? "text-[#ffe01b]" : "text-[#c80e13]"
                          }`}
                        />
                        <span className="font-display text-lg font-bold uppercase">
                          {region.name}
                        </span>
                      </div>
                      <p
                        className={`text-xs leading-snug ${
                          isActive ? "text-white/90" : "text-white/55"
                        }`}
                      >
                        {region.role}
                      </p>
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 text-sm text-white/60">
                We aim to progressively expand our operational footprint and
                support brands seeking professional sales representation across
                the Sultanate of Oman.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
