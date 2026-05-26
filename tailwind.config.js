/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#F26B1F",
          "orange-dark": "#C8541A",
          "orange-light": "#FFB07A",
          black: "#0E0E10",
          ink: "#1A1A1E",
          white: "#FFFFFF",
          bone: "#FAFAF8",
        },
        grey: {
          50: "#F7F7F8",
          100: "#EEEEF0",
          200: "#E4E4E7",
          300: "#D4D4D8",
          400: "#A1A1AA",
          500: "#71717A",
          600: "#52525B",
          700: "#3F3F46",
          800: "#27272A",
          900: "#18181B",
        },
        success: "#16A34A",
        danger: "#DC2626",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["'Bricolage Grotesque'", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.025em",
      },
      fontSize: {
        // Editorial-scale display sizes
        "display-xl": ["clamp(3rem, 10vw, 7.5rem)", { lineHeight: "0.92", letterSpacing: "-0.04em" }],
        "display-lg": ["clamp(2.5rem, 7vw, 5rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(2rem, 5vw, 3.5rem)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.5rem, 3.5vw, 2.25rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "spin-slow": "spin 20s linear infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
      boxShadow: {
        "card": "0 1px 2px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.05)",
        "card-lg": "0 4px 12px rgba(0,0,0,0.05), 0 24px 56px rgba(0,0,0,0.1)",
        "inner-line": "inset 0 -1px 0 rgba(0,0,0,0.08)",
        "orange-glow": "0 8px 32px -8px rgba(242,107,31,0.45)",
      },
      backgroundImage: {
        "sun-radial":
          "radial-gradient(60% 80% at 50% 50%, #FFB07A 0%, #F26B1F 35%, #C8541A 70%, #0E0E10 100%)",
        // Warm photo overlay — dark-to-transparent, used over install photography so headlines stay legible
        "photo-veil":
          "linear-gradient(180deg, rgba(14,14,16,0.15) 0%, rgba(14,14,16,0.55) 55%, rgba(14,14,16,0.85) 100%)",
        // Side-veil for hero photos with text on the left
        "photo-veil-left":
          "linear-gradient(90deg, rgba(14,14,16,0.85) 0%, rgba(14,14,16,0.6) 35%, rgba(14,14,16,0.15) 75%, rgba(14,14,16,0) 100%)",
        // Warm fallback when a photo file is missing — pretends to be Zim afternoon light
        "warm-fallback":
          "linear-gradient(135deg, #C8541A 0%, #F26B1F 45%, #FFB07A 100%)",
        "grain":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.04 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
