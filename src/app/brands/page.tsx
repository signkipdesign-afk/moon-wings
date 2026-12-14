import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import WestonsShowcase from "@/components/WestonsShowcase";
import AchievementsSection from "@/components/AchievementsSection";
import BrandsPortfolio from "@/components/BrandsPortfolio";
import SiteFooter from "@/components/SiteFooter";
import { PARTNER_LOGOS } from "@/lib/siteConfig";

export const metadata = {
  title: "Brands & Portfolio | Moon Wings Trading LLC",
  description:
    "Flagship Weston's Vitamin C distribution, Coca-Cola South Batinah sales agency (175,000+ cases), and McCoy Ice Tea.",
};

export default function BrandsPage() {
  return (
    <main className="min-h-screen bg-[#fffcf4]">
      <Navbar />
      <section className="pt-28 pb-12 bg-[#0d0b09] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#ffe01b] hover:underline mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
          <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase leading-[0.95]">
            Brands &amp; <span className="text-[#c80e13]">Products</span>
          </h1>
          <p className="mt-4 max-w-2xl text-white/75 text-base sm:text-lg">
            Led by our flagship beverage Weston&apos;s Vitamin C alongside
            high-volume agency operations for Coca-Cola and McCoy Ice Tea.
          </p>
        </div>
      </section>

      <WestonsShowcase />
      <AchievementsSection />
      <BrandsPortfolio />

      {/* Full Retail & Brand Partners Grid */}
      <section id="partners" className="py-20 sm:py-24 bg-[#f6efe0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#c80e13] mb-2">
              Our Retail &amp; Trade Network
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#14110f] leading-[0.95]">
              Leading Outlets &amp;{" "}
              <span className="text-[#c80e13]">Brand Partners</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {PARTNER_LOGOS.map((src, idx) => (
              <div
                key={src}
                className="rounded-2xl bg-white p-4 h-28 sm:h-32 shadow-sm border border-black/5 flex items-center justify-center hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <img
                  src={src}
                  alt={`Moon Wings Partner ${idx + 1}`}
                  loading="lazy"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
