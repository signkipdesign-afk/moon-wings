export const SITE_CONFIG = {
  companyName: "Moon Wings Trading LLC",
  shortName: "Moon Wings",
  tagline: "Connecting Brands. Expanding Markets. Driving Growth.",
  country: "Sultanate of Oman",
  // Replace with your live WhatsApp number (international format, digits only) and email
  whatsappNumber: "96890000000",
  contactEmail: "info@moonwingstrading.com",
  heroFrameCount: 150,
};

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const MCCOY_FLAVOURS = [
  {
    id: "mango",
    name: "Mango",
    arabic: "مانجو",
    tagline: "Summer mango refreshment in a can",
    accent: "#F59E0B",
    bgTint: "from-amber-500/20 to-yellow-500/10",
    badge: "Bestseller",
    description:
      "Rich, sun-ripened natural mango flavor blended with authentic Ceylon ice tea. Zero additives, pure tropical refreshment in a 330ml can.",
    image: "/images/mccoy-mango.jpg",
    cutout: "/images/cutouts/mccoy-mango.png",
  },
  {
    id: "tropical",
    name: "Tropical Fruit",
    arabic: "فواكة استوائية",
    tagline: "Exotic pineapple & passion fruit fusion",
    accent: "#9333EA",
    bgTint: "from-purple-600/20 to-amber-500/10",
    badge: "Exotic",
    description:
      "A modern classic pairing golden pineapple and vibrant passion fruit with naturally infused Ceylon ice tea for pure island sweetness.",
    image: "/images/mccoy-tropical.jpg",
    cutout: "/images/cutouts/mccoy-tropical.png",
  },
  {
    id: "red-fruits",
    name: "Red Fruits",
    arabic: "كوكتيل فواكة",
    tagline: "Mixed-berry burst in every sip",
    accent: "#DC2626",
    bgTint: "from-red-600/20 to-rose-500/10",
    badge: "Vibrant",
    description:
      "A harmonious blend of strawberries, raspberries, and red berries infused with chilled Ceylon tea for a crisp, refreshing finish.",
    image: "/images/mccoy-red-fruits.jpg",
    cutout: "/images/cutouts/mccoy-red-fruits.png",
  },
  {
    id: "peach-no-sugar",
    name: "Peach No Sugar",
    arabic: "خوخ بدون سكر",
    tagline: "Natural sweetness, zero added sugar",
    accent: "#0284C7",
    bgTint: "from-sky-500/20 to-orange-400/10",
    badge: "No Added Sugar",
    description:
      "All the bright, refreshing spirit of natural peach and premium Ceylon tea — crafted specifically with no added sugar.",
    image: "/images/mccoy-peach-no-sugar.jpg",
    cutout: "/images/cutouts/mccoy-peach-no-sugar.png",
  },
  {
    id: "peach",
    name: "Peach",
    arabic: "خوخ",
    tagline: "Classic natural peach refreshment",
    accent: "#EA580C",
    bgTint: "from-orange-500/20 to-rose-400/10",
    badge: "Classic",
    description:
      "Authentic, juicy peach flavor naturally infused with fine Ceylon ice tea. Served chilled in the perfect 330ml hydration size.",
    image: "/images/mccoy-peach.jpg",
    cutout: "/images/cutouts/mccoy-peach.png",
  },
];

export const CORE_SERVICES = [
  {
    number: "01",
    title: "Sales Agency & Market Development",
    summary:
      "Structured ground execution designed to turn unreached territories into high-performing retail markets.",
    items: [
      "Dedicated sales force deployment",
      "Territory development and market expansion",
      "New outlet recruitment and customer acquisition",
      "Sales target planning and execution",
      "Route management and sales monitoring",
    ],
  },
  {
    number: "02",
    title: "Distribution Management",
    summary:
      "End-to-end supply chain coordination ensuring products move reliably from warehouse to every retail shelf.",
    items: [
      "Order taking and order processing",
      "Distribution and delivery coordination",
      "Warehouse and stock management",
      "Retail channel development",
      "Customer relationship management",
    ],
  },
  {
    number: "03",
    title: "Merchandising & Brand Execution",
    summary:
      "High-impact in-store presence that wins shopper attention and protects brand standards at point of sale.",
    items: [
      "Product visibility and shelf management",
      "Retail promotions and activation",
      "Point-of-sale execution",
      "Product availability monitoring",
      "Brand representation at retail outlets",
    ],
  },
  {
    number: "04",
    title: "Credit & Collection Management",
    summary:
      "Disciplined financial follow-through that safeguards partner cash flow and strengthens account health.",
    items: [
      "Customer credit management",
      "Outstanding payment follow-ups",
      "Collection planning and reporting",
      "Customer account coordination",
    ],
  },
];

export const OMAN_REGIONS = [
  {
    name: "Muscat",
    role: "Capital Hub & Key Accounts",
    x: 68,
    y: 44,
    highlight: true,
  },
  {
    name: "Al Amrat",
    role: "Rapid Urban Expansion Zone",
    x: 82,
    y: 72,
    highlight: false,
  },
  {
    name: "South Batinah",
    role: "Coca-Cola Milestone Territory · 3 Routes",
    x: 50,
    y: 54,
    highlight: true,
  },
  {
    name: "North Batinah",
    role: "High-Volume Retail Corridor",
    x: 33,
    y: 34,
    highlight: false,
  },
  {
    name: "Al Buraimi",
    role: "Strategic Cross-Border Market",
    x: 16,
    y: 44,
    highlight: false,
  },
];

export const PARTNER_LOGOS = Array.from({ length: 23 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return `/images/brands/brand-${num}.jpeg`;
});

export const COCACOLA_PRODUCTS = [
  { name: "Coca-Cola", src: "/images/cocacola/en_coca-cola_logo_350x180.webp" },
  { name: "Coca-Cola Zero", src: "/images/cocacola/coca_cola_zero_logo_v2.webp" },
  { name: "Sprite", src: "/images/cocacola/sprite_logo.webp" },
  { name: "Sprite Lemon & Mint", src: "/images/cocacola/sprite_lemon_mint_logo.webp" },
  { name: "Fanta", src: "/images/cocacola/fanta_logo_v2.webp" },
  { name: "Arwa Drinking Water", src: "/images/cocacola/en_arwa_logo_500x180_v1.webp" },
  { name: "Thums Up", src: "/images/cocacola/thums_up_logo_v2.webp" },
  { name: "Canada Dry", src: "/images/cocacola/canada_dry_logo.webp" },
  { name: "Schweppes", src: "/images/cocacola/schweppes_logo_v2.webp" },
  { name: "Powerade", src: "/images/cocacola/powerade_logo_new.webp" },
  { name: "Smartwater", src: "/images/cocacola/smartwater_logo.webp" },
  { name: "Costa Coffee", src: "/images/cocacola/costa_logo.webp" },
];
