import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Moon Wings Trading LLC | Connecting Brands. Expanding Markets. Driving Growth.",
  description:
    "Moon Wings Trading LLC is an Oman-based sales agency, distribution and market-development company. Flagship distributor for Weston's Vitamin C, Coca-Cola sales agency in South Batinah, and McCoy Ice Tea.",
  keywords: [
    "Moon Wings Trading LLC",
    "Oman sales agency",
    "Oman distribution company",
    "Weston's Vitamin C Oman",
    "Coca-Cola South Batinah",
    "McCoy Ice Tea Oman",
    "FMCG distribution Oman",
  ],
  openGraph: {
    title: "Moon Wings Trading LLC | Sales Agency & Distribution in Oman",
    description:
      "Connecting Brands. Expanding Markets. Driving Growth across Muscat, Al Amrat, South Batinah, North Batinah, and Al Buraimi.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`} suppressHydrationWarning>
      <body
        className="antialiased selection:bg-[#c80e13] selection:text-white"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
