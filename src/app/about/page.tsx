import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import PresenceSection from "@/components/PresenceSection";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "About Us | Moon Wings Trading LLC",
  description:
    "Oman-based sales agency, distribution and market-development company operating across Muscat, Al Amrat, South Batinah, North Batinah, and Al Buraimi.",
};

export default function AboutPage() {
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
            About <span className="text-[#c80e13]">Moon Wings</span>
          </h1>
          <p className="mt-4 max-w-2xl text-white/75 text-base sm:text-lg">
            Connecting Brands. Expanding Markets. Driving Growth across the
            Sultanate of Oman.
          </p>
        </div>
      </section>

      <AboutSection />
      <PresenceSection />
      <SiteFooter />
    </main>
  );
}
