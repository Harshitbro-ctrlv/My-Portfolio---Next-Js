import type { Config } from "tailwindcss";
import daisyui from "daisyui";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./features/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: "var(--surface)",
        muted: "var(--muted)",
        accent: "var(--accent)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"]
      },
      boxShadow: {
        soft: "0 4px 20px rgba(0,0,0,0.05)",
        "soft-dark": "0 4px 20px rgba(0,0,0,0.40)",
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
        light: {
          "base-100": "#F7F5F2",
          "base-200": "#FFFFFF",
          "base-content": "#1F2937",
          neutral: "#6B7280",
          primary: "#D97706",
          secondary: "#1F2937",
          accent: "#D97706",
        },
        dark: {
          "base-100": "#111827",
          "base-200": "#1F2937",
          "base-content": "#F7F5F2",
          neutral: "#9CA3AF",
          primary: "#D97706",
          secondary: "#F7F5F2",
          accent: "#D97706",
        }
      }
    ],
    darkTheme: "dark"
  }
};

export default config;
