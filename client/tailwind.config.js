/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#F97316",
          "orange-hover": "#EA580C",
          "orange-light": "#FFF7ED",
          navy: "#172554",
          "navy-hover": "#1E3A8A",
          "navy-light": "#EFF6FF",
        },
        surface: "#FFFFFF",
        background: "#F8FAFC",
        "text-primary": "#0F172A",
        "text-muted": "#64748B",
        "text-placeholder": "#94A3B8",
        border: "#E2E8F0",
        success: "#16A34A",
        error: "#DC2626",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)",
        "card-hover": "0 4px 24px rgba(0,0,0,0.12)",
        orange: "0 4px 14px rgba(249,115,22,0.35)",
        "orange-sm": "0 0 0 3px rgba(249,115,22,0.12)",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        slideUp: { "0%": { opacity: 0, transform: "translateY(10px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
      },
    },
  },
  plugins: [],
}
