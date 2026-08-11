import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          brown: "#4B3621",
        },
        secondary: {
          cream: "#F5E6D3",
        },
        accent: {
          green: "#009A44",
          gold: "#FCDD09",
        },
        background: "#FEFEFE",
        text: {
          dark: "#2C2C2C",
          light: "#666666",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "Noto Sans Ethiopic",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        ethiopic: ["Noto Sans Ethiopic", "sans-serif"],
      },
      fontSize: {
        "heading-xl": ["3rem", { lineHeight: "1.2", fontWeight: "700" }],
        "heading-lg": ["2.25rem", { lineHeight: "1.3", fontWeight: "600" }],
        "heading-md": ["1.875rem", { lineHeight: "1.4", fontWeight: "600" }],
        "heading-sm": ["1.5rem", { lineHeight: "1.5", fontWeight: "500" }],
        "text-lg": ["1.125rem", { lineHeight: "1.6" }],
        "text-base": ["1rem", { lineHeight: "1.6" }],
        "text-sm": ["0.875rem", { lineHeight: "1.5" }],
      },
      spacing: {
        "4px": "4px",
        "8px": "8px",
        "16px": "16px",
        "24px": "24px",
        "32px": "32px",
        "48px": "48px",
        "64px": "64px",
        "96px": "96px",
      },
      borderRadius: {
        default: "6px",
      },
      boxShadow: {
        card: "0 2px 8px rgba(0, 0, 0, 0.1)",
        "card-hover": "0 4px 16px rgba(0, 0, 0, 0.15)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
    },
  },
  plugins: [],
} satisfies Config;