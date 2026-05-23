import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
        display: ["'Syne'", "var(--font-geist-sans)", "sans-serif"],
      },
      colors: {
        brahmo: {
          50:  "#f0f7ff",
          100: "#e0eeff",
          200: "#b9d9ff",
          300: "#7bbeff",
          400: "#36a0fc",
          500: "#0b82ed",
          600: "#0062cb",
          700: "#004ea3",
          800: "#044286",
          900: "#0a3870",
          950: "#07254a",
        },
        clinical: {
          bg:     "#0a0e1a",
          card:   "#0f1629",
          border: "#1a2540",
          muted:  "#1e2d4a",
          text:   "#ccd6f6",
          dim:    "#8892b0",
        },
        risk: {
          low:    "#10b981",
          medium: "#f59e0b",
          high:   "#ef4444",
          critical:"#dc2626",
        },
        india: {
          saffron: "#FF9933",
          green:   "#138808",
          blue:    "#000080",
        }
      },
      animation: {
        "fade-in":    "fadeIn 0.4s ease-out",
        "slide-up":   "slideUp 0.5s ease-out",
        "pulse-ring": "pulseRing 2s ease-in-out infinite",
        "shimmer":    "shimmer 1.5s linear infinite",
      },
      keyframes: {
        fadeIn:    { from: { opacity: "0" }, to: { opacity: "1" } },
        slideUp:   { from: { opacity: "0", transform: "translateY(20px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        pulseRing: { "0%, 100%": { boxShadow: "0 0 0 0 rgba(11, 130, 237, 0.4)" }, "50%": { boxShadow: "0 0 0 10px rgba(11, 130, 237, 0)" } },
        shimmer:   { from: { backgroundPosition: "-200% 0" }, to: { backgroundPosition: "200% 0" } },
      },
      backgroundImage: {
        "grid-clinical": "radial-gradient(circle, #1a2540 1px, transparent 1px)",
        "gradient-clinical": "linear-gradient(135deg, #0a0e1a 0%, #0f1629 50%, #07254a 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
