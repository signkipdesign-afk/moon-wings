"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Award, MapPin, Route, Users, Calendar } from "lucide-react";

const STATS = [
  {
    value: 175000,
    suffix: "+",
    label: "Cases Sold",
    sub: "First year of Coca-Cola operations",
    icon: Award,
  },
  {
    value: 3,
    suffix: "",
    label: "Dedicated Sales Routes",
    sub: "Structured South Batinah coverage",
    icon: Route,
  },
  {
    value: 1,
    suffix: " Year",
    label: "Market Development",
    sub: "Focused execution & outlet growth",
    icon: Calendar,
  },
  {
    value: 10,
    suffix: "",
    label: "Sales Professionals",
    sub: "Dedicated ground force team",
    icon: Users,
  },
];

export default function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let animated = false;
    const triggerCounters = () => {
      if (animated) return;
      animated = true;
      setVisible(true);

      const counters = el.querySelectorAll<HTMLElement>(".stat-counter");
      counters.forEach((node) => {
        const target = Number(node.dataset.target || "0");
        const suffix = node.dataset.suffix || "";
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            node.textContent =
              target >= 1000
                ? `${Math.round(obj.val).toLocaleString()}${suffix}`
                : `${Math.round(obj.val)}${suffix}`;
          },
        });
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          triggerCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#0d0b09] text-white bg-grid-dark overflow-hidden"
    >
      {/* Subtle Crimson & Gold Radial Glows */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[340px] rounded-full bg-[#c80e13]/25 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div
          className={`max-w-3xl mb-14 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-100 translate-y-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#c80e13]/20 border border-[#c80e13]/40 text-[#ffe01b] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] mb-5">
            <MapPin className="w-3.5 h-3.5" />
            Our Achievements · South Batinah, Oman
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.95]">
            Building Growth With{" "}
            <span className="text-[#c80e13]">Coca-Cola</span>
          </h2>
          <p className="mt-5 text-white/75 text-base sm:text-lg leading-relaxed">
            Moon Wings Trading LLC undertook the responsibility of developing
            South Batinah through dedicated sales operations, route management,
            outlet recruitment, and disciplined retail-market execution — turning
            a territory into measurable business growth within a single year.
          </p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                style={{ transitionDelay: `${idx * 80}ms` }}
                className={`group relative rounded-3xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 hover:border-[#ffe01b]/40 p-7 transition-all duration-700 ${
                  visible
                    ? "opacity-100 translate-y-0"
                    : "opacity-95 translate-y-3"
                }`}
              >
                <div className="w-11 h-11 rounded-2xl bg-[#c80e13]/20 border border-[#c80e13]/35 flex items-center justify-center mb-5 group-hover:bg-[#c80e13] transition-colors">
                  <Icon className="w-5 h-5 text-[#ffe01b] group-hover:text-white transition-colors" />
                </div>
                <div
                  className="stat-counter font-display text-4xl sm:text-5xl font-bold text-white tracking-tight"
                  data-target={stat.value}
                  data-suffix={stat.suffix}
                >
                  {stat.value >= 1000
                    ? `${stat.value.toLocaleString()}${stat.suffix}`
                    : `${stat.value}${stat.suffix}`}
                </div>
                <p className="mt-2 font-display text-lg uppercase tracking-wide text-[#ffe01b]">
                  {stat.label}
                </p>
                <p className="mt-1 text-sm text-white/65">{stat.sub}</p>
              </div>
            );
          })}
        </div>

        {/* South Batinah Expansion Strip */}
        <div className="rounded-3xl bg-gradient-to-r from-[#c80e13] via-[#a80c10] to-[#191613] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xl shadow-[#c80e13]/20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffe01b] mb-2">
              South Batinah Market Expansion
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
              The Foundation For Multi-Territory Scale
            </h3>
            <p className="mt-2 text-white/85 text-sm sm:text-base leading-relaxed">
              We see our Coca-Cola journey as proof of our ability to take on a
              territory, build a dedicated sales operation, recruit new retail
              outlets, and improve product availability for established brands.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            {[
              "Coca-Cola",
              "Sprite",
              "Sprite Lemon & Mint",
              "Arwa Drinking Water",
            ].map((item) => (
              <span
                key={item}
                className="text-xs font-semibold tracking-wide bg-white/15 border border-white/25 text-white px-3.5 py-2 rounded-full"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
