"use client";

import {
  TrendingUp,
  Truck,
  Store,
  Wallet,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { CORE_SERVICES } from "@/lib/siteConfig";

const ICONS = [TrendingUp, Truck, Store, Wallet];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 bg-[#f6efe0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#c80e13]/10 text-[#c80e13] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <Layers className="w-3.5 h-3.5" />
            Our Core Services
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#14110f] leading-[0.95]">
            Built For <span className="text-[#c80e13]">Market Execution</span>
          </h2>
          <p className="mt-4 text-[#4a423a] text-base sm:text-lg">
            Four integrated pillars that take brands from market entry to
            sustainable retail leadership across Oman.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CORE_SERVICES.map((service, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={service.number}
                className="group rounded-3xl bg-white p-7 sm:p-9 shadow-lg shadow-black/5 border border-black/5 hover:border-[#c80e13]/35 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#14110f] group-hover:bg-[#c80e13] text-[#ffe01b] group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-display text-4xl font-bold text-black/10 group-hover:text-[#c80e13]/25 transition-colors">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#14110f] mb-2">
                  {service.title}
                </h3>
                <p className="text-[#574f47] text-sm sm:text-base mb-6 leading-relaxed">
                  {service.summary}
                </p>

                <ul className="space-y-2.5 pt-5 border-t border-black/10">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#2b2520]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#c80e13] mt-1 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
