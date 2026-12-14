import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import WestonsShowcase from "@/components/WestonsShowcase";
import AchievementsSection from "@/components/AchievementsSection";
import BrandsPortfolio from "@/components/BrandsPortfolio";
import SiteFooter from "@/components/SiteFooter";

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
      <SiteFooter />
    </main>
  );
}
