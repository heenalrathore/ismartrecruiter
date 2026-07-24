import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#172554"
        },
        ink: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a"
        },
        accent: {
          100: "#dcfce7",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d"
        },
        amber: {
          100: "#fef3c7",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706"
        },
        violet: {
          100: "#ede9fe",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed"
        },
        rose: {
          100: "#ffe4e6",
          400: "#fb7185",
          500: "#f43f5e",
          600: "#e11d48"
        },
        // iSmartRecruit 2.0 brand hero scale (blue -> purple -> magenta)
        purple: {
          100: "#ede7f6",
          200: "#d1c4e9",
          300: "#b39ddb",
          400: "#9b51e0",
          500: "#7c3aed",
          600: "#512da8",
          700: "#4527a0",
          800: "#311b92",
          900: "#1a0e4a"
        },
        magenta: {
          100: "#fbe4f3",
          400: "#e051a3",
          500: "#c2249a",
          600: "#8e24aa"
        },
        sky: {
          400: "#00d4ff",
          500: "#00aafb",
          600: "#0091ea"
        },
        navy: {
          700: "#0b2c66",
          800: "#0a2559",
          900: "#061c4a"
        }
      },
      boxShadow: {
        soft: "0 18px 50px rgba(15, 23, 42, 0.08)",
        lift: "0 24px 60px rgba(37, 99, 235, 0.16)",
        line: "0 0 0 1px rgba(15, 23, 42, 0.07)",
        ring: "0 0 0 1px rgba(37, 99, 235, 0.25)",
        amber: "0 14px 34px rgba(245, 158, 11, 0.35)",
        glow: "0 10px 40px rgba(124, 58, 237, 0.55)",
        mascot: "0 40px 80px rgba(6, 28, 74, 0.45)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"]
      },
      backgroundImage: {
        "subtle-grid":
          "linear-gradient(rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.05) 1px, transparent 1px)",
        "dot-grid": "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
        // iSmartRecruit 2.0 diagonal hero: blue -> purple -> magenta
        "gradient-hero": "linear-gradient(135deg, #0d47a1 0%, #512da8 52%, #8e24aa 100%)",
        // radial glow overlay layered on top of the hero for depth
        "gradient-hero-glow":
          "radial-gradient(1100px 560px at 12% -10%, rgba(66,133,244,0.45), transparent 60%), radial-gradient(1000px 520px at 100% 0%, rgba(224,81,163,0.35), transparent 55%)",
        // "Explore AI Capabilities" cyan -> violet CTA
        "gradient-cta": "linear-gradient(135deg, #00d4ff 0%, #7c3aed 100%)",
        "gradient-amber": "linear-gradient(135deg, #ffb020 0%, #f5972a 100%)",
        "gradient-brand": "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" }
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.6" },
          "100%": { transform: "scale(1.8)", opacity: "0" }
        }
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "fade-in": "fade-in 0.2s ease-out",
        float: "float 5s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2.4s ease-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
