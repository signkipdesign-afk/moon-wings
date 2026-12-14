"use client";

import { Compass, Target, Eye } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#f6efe0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#c80e13]/10 text-[#c80e13] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] mb-5">
              <Compass className="w-3.5 h-3.5" />
              About Us
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#14110f] leading-[0.98] mb-6">
              More Than Distribution.{" "}
              <span className="text-[#c80e13]">A Dedicated Growth Partner.</span>
            </h2>
            <div className="space-y-4 text-[#3e3730] text-base sm:text-lg leading-relaxed">
              <p>
                <strong className="text-[#14110f]">
                  Moon Wings Trading LLC
                </strong>{" "}
                is an Oman-based sales agency, distribution and
                market-development company committed to helping brands grow
                through effective sales execution, strong retail relationships
                and efficient distribution operations.
              </p>
              <p>
                We specialise in developing sales territories, recruiting and
                managing dedicated sales teams, expanding retail outlet
                networks, managing product orders, coordinating deliveries,
                executing merchandising activities and ensuring effective credit
                collection.
              </p>
              <p>
                Our approach combines local market understanding, structured
                sales operations and a growth-oriented mindset — because
                successful brands need more than logistics. They need a team
                that consistently creates new business opportunities.
              </p>
            </div>
          </div>

          {/* Right Vision & Mission Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-white p-7 sm:p-8 shadow-lg shadow-black/5 border border-black/5 hover:-translate-y-0.5 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-[#c80e13] text-white flex items-center justify-center mb-5">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-[#14110f] mb-2">
                Our Vision
              </h3>
              <p className="text-[#4a423a] leading-relaxed">
                To become one of Oman&apos;s leading sales agency and
                market-development companies, recognised for building successful
                brands, developing markets and delivering sustainable business
                growth.
              </p>
            </div>

            <div className="rounded-3xl bg-[#14110f] text-white p-7 sm:p-8 shadow-xl hover:-translate-y-0.5 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-[#ffe01b] text-[#14110f] flex items-center justify-center mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase mb-2">
                Our Mission
              </h3>
              <p className="text-white/80 leading-relaxed">
                To empower brands with reliable sales teams, efficient market
                execution and strong distribution support, creating long-term
                value for our business partners and customers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
