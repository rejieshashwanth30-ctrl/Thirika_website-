import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        aura: {
          cream: "#FAF7F2",       // Soft cream page background
          ivory: "#FDFBF7",       // Warm ivory surface
          card: "#FFFFFF",        // White card surface
          border: "#EAE3D6",      // Fine subtle border
          borderLight: "#F2ECE2", // Very light border
          gold: "#A88338",        // Primary antique gold (from logo)
          goldLight: "#C7A65B",   // Soft gold accent
          goldDark: "#856424",    // Rich deep gold
          goldMuted: "#DFD2B5",   // Muted gold outline
          textPrimary: "#26211E", // Deep charcoal brown
          textSecondary: "#61574E", // Soft earthy secondary text
          textMuted: "#8F8477",   // Warm muted gray-brown
          accentBg: "#F5EFE6",    // Warm tint section background
          emerald: "#2D5A43",     // Subtle rich botanical green for stock badges
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Cinzel", "Georgia", "serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(40, 30, 20, 0.04), 0 1px 2px -1px rgba(40, 30, 20, 0.04)",
        card: "0 4px 20px -2px rgba(40, 30, 20, 0.06)",
        dropdown: "0 10px 30px -4px rgba(40, 30, 20, 0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
