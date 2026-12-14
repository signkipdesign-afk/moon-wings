"use client";

import { useState, FormEvent } from "react";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/siteConfig";

export default function PartnerFooter() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [interest, setInterest] = useState("Weston's Vitamin C");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const composed = `Hello Moon Wings Trading LLC,\nName: ${name || "N/A"}\nCompany: ${company || "N/A"}\nInterest: ${interest}\nMessage: ${message || "We'd like to discuss distribution and market development in Oman."}`;
    window.open(getWhatsAppUrl(composed), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <section
        id="partner"
        className="relative py-24 sm:py-32 bg-gradient-to-br from-[#c80e13] via-[#a90c10] to-[#14110f] text-white overflow-hidden"
      >
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#ffe01b]/20 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffe01b] mb-3">
                Partner With Us
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.95] mb-5">
                Let&apos;s Grow Your{" "}
                <span className="text-[#ffe01b]">Brand Together.</span>
              </h2>
              <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
                Have a product with growth potential and need a dedicated sales
                team in Oman? Moon Wings Trading LLC helps you establish your
                presence, recruit new outlets, strengthen customer relationships
                and build sustainable sales operations.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl(
                    "Hello Moon Wings Trading LLC, I'm interested in partnering with your team in Oman."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#ffe01b] hover:bg-[#f5b700] text-[#14110f] font-display font-bold uppercase tracking-wider text-sm px-6 py-3.5 rounded-full shadow-xl transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/20 border border-white/25 text-white font-display font-bold uppercase tracking-wider text-sm px-6 py-3.5 rounded-full transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Email Us
                </a>
              </div>
            </div>

            {/* Quick Inquiry Card */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl bg-[#fffcf4] text-[#14110f] p-7 sm:p-9 shadow-2xl space-y-4"
              >
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase text-[#14110f]">
                    Start A Conversation
                  </h3>
                  <p className="text-sm text-[#5c534a]">
                    Tell us about your brand or order requirement — opens
                    directly in WhatsApp.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#4a423a] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c80e13]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#4a423a] mb-1.5">
                      Company / Brand
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company name"
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c80e13]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#4a423a] mb-1.5">
                    Inquiry Focus
                  </label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c80e13]"
                  >
                    <option>Weston&apos;s Vitamin C</option>
                    <option>McCoy Ice Tea</option>
                    <option>Coca-Cola Agency / Bulk Order</option>
                    <option>New Brand Distribution Partnership</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#4a423a] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your territory, product range, or order goals..."
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c80e13] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#c80e13] hover:bg-[#990a0e] text-white font-display font-bold uppercase tracking-wider text-sm px-6 py-3.5 rounded-full shadow-lg shadow-[#c80e13]/25 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Inquiry via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0d0b09] text-white/75 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
            <img
              src="/images/moonwings-logo.png"
              alt={SITE_CONFIG.companyName}
              className="h-16 sm:h-20 w-auto object-contain drop-shadow-[0_0_12px_rgba(255,255,255,0.65)]"
            />

            <div className="flex flex-wrap gap-6 text-sm">
              <a href="/" className="hover:text-[#ffe01b] transition-colors">
                Home
              </a>
              <a href="/brands" className="hover:text-[#ffe01b] transition-colors">
                Brands
              </a>
              <a href="/services" className="hover:text-[#ffe01b] transition-colors">
                Services
              </a>
              <a href="/about" className="hover:text-[#ffe01b] transition-colors">
                About Us
              </a>
              <a href="/contact" className="hover:text-[#ffe01b] transition-colors">
                Contact
              </a>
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
    </>
  );
}
