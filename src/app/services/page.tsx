import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/ServicesSection";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Our Core Services | Moon Wings Trading LLC",
  description:
    "Sales agency & market development, distribution management, merchandising & brand execution, and credit & collection management in Oman.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#f6efe0]">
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
            Core <span className="text-[#ffe01b]">Services</span>
          </h1>
          <p className="mt-4 max-w-2xl text-white/75 text-base sm:text-lg">
            End-to-end sales execution, retail network expansion, warehousing,
            merchandising, and disciplined collection operations.
          </p>
        </div>
      </section>

      <ServicesSection />
      <SiteFooter />
    </main>
  );
}
