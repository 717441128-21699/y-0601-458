/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: {
          50: "#e8f0ea",
          100: "#c5d9cb",
          200: "#9fc0a9",
          300: "#79a787",
          400: "#5d946e",
          500: "#418155",
          600: "#2e6b42",
          700: "#1a552f",
          800: "#1a2f23",
          900: "#0f1d16",
        },
        accent: {
          50: "#faf5e9",
          100: "#f1e5c7",
          200: "#e7d3a1",
          300: "#ddc17b",
          400: "#d6b35f",
          500: "#c9a962",
          600: "#b8944a",
          700: "#a17d3a",
          800: "#8a672f",
          900: "#6b4f22",
        },
        ivory: {
          50: "#fefdfb",
          100: "#f9f5ea",
          200: "#f5f1e8",
          300: "#e8e0d0",
          400: "#d4c9b0",
        },
        stable: {
          100: "#f5f1e8",
          200: "#e8e0d0",
          300: "#c9c0b0",
          400: "#9a9285",
          500: "#6b6b6b",
          600: "#4a4a4a",
          700: "#2d2d2d",
          800: "#1a1a1a",
          900: "#0d0d0d",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Noto Sans SC", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px rgba(0, 0, 0, 0.15)",
        "card-hover": "0 8px 30px rgba(0, 0, 0, 0.25)",
        gold: "0 0 20px rgba(201, 169, 98, 0.3)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "pulse-gold": "pulseGold 2s infinite",
        "blink": "blink 1s infinite",
        "float": "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201, 169, 98, 0.4)" },
          "50%": { boxShadow: "0 0 0 15px rgba(201, 169, 98, 0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gold-gradient": "linear-gradient(135deg, #c9a962 0%, #a17d3a 100%)",
        "dark-gradient": "linear-gradient(180deg, #1a2f23 0%, #0f1d16 100%)",
      },
    },
  },
  plugins: [],
};
