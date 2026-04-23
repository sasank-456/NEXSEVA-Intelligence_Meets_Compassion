/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "Plus Jakarta Sans", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        display: ["var(--font-syne)", "Syne", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "JetBrains Mono", "monospace"],
      },
      colors: {
        primary: "#FF6B35",
        "primary-light": "#FF8F63",
        "primary-dark": "#E55A28",
        success: "#2DD4BF",
        danger: "#F43F5E",
        warning: "#FBBF24",
        info: "#6366F1",
        heading: "#1A1A1A",
        subtext: "#6B7280",
        label: "#9CA3AF",
        surface: "#FAFAFA",
        border: "#E5E7EB",
        "border-light": "#F3F4F6",
      },
      borderRadius: {
        card: "16px",
        input: "12px",
        pill: "999px",
      },
      boxShadow: {
        card: "0 4px 24px rgba(0,0,0,0.07)",
        hover: "0 8px 32px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};
