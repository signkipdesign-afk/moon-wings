import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import PartnerFooter from "@/components/PartnerFooter";

export const metadata = {
  title: "Partner With Us | Moon Wings Trading LLC",
  description:
    "Connect with Moon Wings Trading LLC for sales agency representation, distribution, and beverage partnerships in Oman.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0d0b09]">
      <Navbar />
      <section className="pt-28 pb-8 bg-[#0d0b09] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#ffe01b] hover:underline mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
        </div>
      </section>
      <PartnerFooter />
    </main>
  );
}
