/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        crimson: "#c80e13",
        "crimson-dark": "#990a0e",
        citrus: "#f5b700",
        "citrus-bright": "#ffe01b",
        amber: "#fb8500",
        obsidian: "#0d0b09",
        charcoal: "#191613",
        cream: "#fffcf4",
        sand: "#f6efe0",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-oswald)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
