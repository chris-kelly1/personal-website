import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // accent: {
        //   DEFAULT: "#3B82F6",
        //   hover: "#2563EB",
        //   muted: "#DBEAFE",
        // },
        // Color schemes for testing - uncomment one to try it:
        // accent: { DEFAULT: "#10B981", hover: "#059669", muted: "#D1FAE5" }, // Emerald
        // accent: { DEFAULT: "#F59E0B", hover: "#D97706", muted: "#FEF3C7" }, // Amber
        // accent: { DEFAULT: "#EF4444", hover: "#DC2626", muted: "#FEE2E2" }, // Red
        accent: { DEFAULT: "#8B5CF6", hover: "#7C3AED", muted: "#EDE9FE" }, // Purple
        // accent: { DEFAULT: "#EC4899", hover: "#DB2777", muted: "#FCE7F3" }, // Pink
        // accent: { DEFAULT: "#06B6D4", hover: "#0891B2", muted: "#CFFAFE" }, // Cyan
        // accent: { DEFAULT: "#84CC16", hover: "#65A30D", muted: "#ECFCCB" }, // Lime
        // accent: { DEFAULT: "#F97316", hover: "#EA580C", muted: "#FED7AA" }, // Orange
      },
      fontFamily: {
        // sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        // Font options for testing - uncomment one to try it:
        // sans: ["Poppins", "system-ui", "sans-serif"],
        // sans: ["Outfit", "system-ui", "sans-serif"],
        // sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
        // sans: ["DM Sans", "system-ui", "sans-serif"],
        sans: ["Work Sans", "system-ui", "sans-serif"],
        // sans: ["Manrope", "system-ui", "sans-serif"],
        // sans: ["Space Grotesk", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(8px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.98)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
