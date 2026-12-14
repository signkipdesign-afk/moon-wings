import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";

export default function SiteFooter() {
  return (
    <footer className="bg-[#0d0b09] text-white/75 border-t border-white/10">
      {/* Compact Partner Banner */}
      <div className="bg-gradient-to-r from-[#c80e13] via-[#a90c10] to-[#14110f] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffe01b] mb-2">
              Partner With Us
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-white leading-none">
              Let&apos;s Grow Your Brand Together.
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#ffe01b] hover:bg-[#f5b700] text-[#14110f] font-display font-bold uppercase tracking-wider text-sm px-7 py-4 rounded-full shadow-xl transition-transform hover:-translate-y-0.5 self-start md:self-auto"
          >
            Start A Conversation
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <Link href="/" className="inline-block group">
            <img
              src="/images/moonwings-logo.png"
              alt={SITE_CONFIG.companyName}
              className="h-16 sm:h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(255,255,255,0.65)]"
            />
          </Link>

          <div className="flex flex-wrap gap-6 text-sm">
            <Link href="/" className="hover:text-[#ffe01b] transition-colors">
              Home
            </Link>
            <Link href="/brands" className="hover:text-[#ffe01b] transition-colors">
              Brands
            </Link>
            <Link href="/services" className="hover:text-[#ffe01b] transition-colors">
              Services
            </Link>
            <Link href="/about" className="hover:text-[#ffe01b] transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-[#ffe01b] transition-colors">
              Contact
            </Link>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#c80e13]" />
            Muscat · Al Amrat · South Batinah · North Batinah · Al Buraimi —{" "}
            {SITE_CONFIG.country}
          </p>
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.companyName}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
