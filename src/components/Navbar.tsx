"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Brands", href: "/brands" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solidHeader = !isHome || scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        solidHeader
          ? "bg-[#fffcf4]/95 backdrop-blur-md shadow-[0_6px_30px_rgba(13,11,9,0.08)] border-b border-black/5 py-1.5"
          : "bg-gradient-to-b from-black/45 via-black/15 to-transparent py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        <Link href="/" className="inline-flex items-center group shrink-0">
          <img
            src="/images/moonwings-logo.png"
            alt={SITE_CONFIG.companyName}
            className={`h-14 sm:h-16 w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
              solidHeader
                ? "drop-shadow-[0_2px_8px_rgba(0,0,0,0.12)]"
                : "drop-shadow-[0_2px_12px_rgba(255,255,255,0.65)]"
            }`}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  active
                    ? "text-[#c80e13] font-semibold"
                    : solidHeader
                    ? "text-[#1d1915] hover:text-[#c80e13]"
                    : "text-white drop-shadow hover:text-[#ffe01b]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#c80e13] hover:bg-[#990a0e] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full shadow-lg shadow-[#c80e13]/25 transition-all hover:-translate-y-0.5"
          >
            Partner With Us
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              solidHeader
                ? "text-[#14110f] hover:bg-black/5"
                : "text-white bg-black/25 hover:bg-black/40"
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#fffcf4] border-t border-black/10 shadow-xl px-6 py-5 space-y-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block py-2 text-base font-medium border-b border-black/5 ${
                pathname === link.href
                  ? "text-[#c80e13] font-semibold"
                  : "text-[#14110f] hover:text-[#c80e13]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 bg-[#c80e13] text-white text-sm font-semibold uppercase tracking-wider px-5 py-3 rounded-full"
          >
            Partner With Us
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
