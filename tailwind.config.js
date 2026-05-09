/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    container: {
      center: true,
      padding: "1rem",
    },
    extend: {
      colors: {
        background: { DEFAULT: "var(--background)" },
        foreground: { DEFAULT: "var(--foreground)" },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        border: { DEFAULT: "var(--border)" },
        input: { DEFAULT: "var(--input)" },
        ring: { DEFAULT: "var(--ring)" },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "float-1": "float-hud-1 8s ease-in-out infinite",
        "float-2": "float-hud-2 10s ease-in-out infinite 1s",
        "float-3": "float-hud-3 12s ease-in-out infinite 2s",
        "spin-slow": "spin-slow 20s linear infinite",
        blink: "blink-cursor 1s step-end infinite",
        "pulse-status": "pulse-status 2s ease-in-out infinite",
        "counter-glow": "counter-glow 2s ease-in-out infinite",
        scan: "scan-line 4s linear infinite",
      },
      keyframes: {
        "float-hud-1": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-8px) rotate(0.3deg)" },
          "66%": { transform: "translateY(-4px) rotate(-0.3deg)" },
        },
        "float-hud-2": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "float-hud-3": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "40%": { transform: "translateY(-6px) rotate(-0.5deg)" },
          "80%": { transform: "translateY(-12px) rotate(0.5deg)" },
        },
        "blink-cursor": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "pulse-status": {
          "0%, 100%": { boxShadow: "0 0 8px rgba(0, 255, 136, 0.8)" },
          "50%": {
            boxShadow:
              "0 0 16px rgba(0, 255, 136, 1), 0 0 30px rgba(0, 255, 136, 0.4)",
          },
        },
        "counter-glow": {
          "0%, 100%": { textShadow: "0 0 10px rgba(0, 255, 255, 0.6)" },
          "50%": {
            textShadow:
              "0 0 30px rgba(0, 255, 255, 1), 0 0 60px rgba(0, 255, 255, 0.4)",
          },
        },
        "scan-line": {
          "0%": { top: "-5%" },
          "100%": { top: "105%" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
