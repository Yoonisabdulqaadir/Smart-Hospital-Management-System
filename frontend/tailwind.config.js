/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        text: "rgb(var(--text) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        brand: "rgb(var(--brand) / <alpha-value>)",
        success: "rgb(var(--success) / <alpha-value>)",
        alert: "rgb(var(--alert) / <alpha-value>)"
      },
      boxShadow: {
        soft: "0 12px 30px rgba(11, 79, 108, 0.08)"
      },
      borderRadius: {
        panel: "12px",
        action: "8px",
        field: "20px"
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-450px 0" },
          "100%": { backgroundPosition: "450px 0" }
        },
        rise: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" }
        }
      },
      animation: {
        shimmer: "shimmer 1.8s linear infinite",
        rise: "rise 0.35s ease-out forwards"
      }
    }
  },
  plugins: []
};

