import type { Config } from "tailwindcss";
import daisyui from "daisyui";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./features/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "#09090B",
        panel: "rgba(18,18,24,0.72)",
        line: "rgba(255,255,255,0.08)",
        brand: {
          DEFAULT: "#4F46E5",
          light: "#818CF8",
          dark: "#3730A3"
        },
        secondary: {
          DEFAULT: "#06B6D4",
          dark: "#0891B2"
        },
        accent: "#06B6D4",
        success: "#10B981",
        surface: "#111827",
        glow: "rgba(79,70,229,0.30)"
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"]
      },
      boxShadow: {
        glow: "0 0 60px rgba(79, 70, 229, 0.18)",
        soft: "0 24px 80px rgba(0,0,0,0.40)",
        "brand-sm": "0 2px 12px rgba(79, 70, 229, 0.20)",
        "brand-glow": "0 0 20px rgba(79, 70, 229, 0.30), 0 0 60px rgba(79, 70, 229, 0.10)",
        "cyan-glow": "0 0 20px rgba(6, 182, 212, 0.20), 0 0 60px rgba(6, 182, 212, 0.08)"
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem"
      }
    }
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        night: {
          primary: "#4F46E5",
          secondary: "#06B6D4",
          accent: "#22C55E",
          neutral: "#111827",
          "base-100": "#09090B",
          "base-200": "#111827",
          "base-300": "#1E293B",
          "base-content": "#F8FAFC",
          info: "#06B6D4",
          success: "#10B981",
          warning: "#F59E0B",
          error: "#EF4444"
        }
      },
      {
        light: {
          primary: "#4F46E5",
          secondary: "#0891B2",
          accent: "#06B6D4",
          neutral: "#0F172A",
          "base-100": "#F8FAFC",
          "base-200": "#FFFFFF",
          "base-300": "#E2E8F0",
          "base-content": "#0F172A",
          info: "#0891B2",
          success: "#10B981",
          warning: "#F59E0B",
          error: "#EF4444"
        }
      }
    ]
  }
};

export default config;
