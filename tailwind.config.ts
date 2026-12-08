import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./features/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  future: { hoverOnlyWhenSupported: true },
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Current design tokens (see app/globals.css)
        bg: "var(--bg)",
        "bg-deep": "var(--bg-deep)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        fg: "var(--fg)",
        "fg-soft": "var(--fg-soft)",
        muted: "var(--muted)",
        faint: "var(--faint)",
        accent: "var(--accent)",
        "accent-soft": "var(--accent-soft)",
        line: "var(--line)",
        "line-soft": "var(--line-soft)",

        // Liquid Glass tokens
        "glass-bg": "var(--glass-bg)",
        "glass-bg-subtle": "var(--glass-bg-subtle)",
        "glass-border": "var(--glass-border)",
        "glass-border-subtle": "var(--glass-border-subtle)",

        // Aliases kept so existing markup keeps resolving.
        background: "var(--bg)",
        foreground: "var(--fg)",
        "surface-secondary": "var(--surface-2)",
        border: "var(--line)",
        subtle: "var(--line-soft)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        display: ["var(--font-display)", "Georgia", "Cambria", "serif"]
      },
      fontSize: {
        // Editorial display scale — the identity lives here.
        "display-2xl": [
          "clamp(3.25rem, 12vw, 11rem)",
          { lineHeight: "0.9", letterSpacing: "-0.03em", fontWeight: "400" }
        ],
        "display-xl": [
          "clamp(2.75rem, 8.5vw, 7.5rem)",
          { lineHeight: "0.94", letterSpacing: "-0.025em", fontWeight: "400" }
        ],
        "display-lg": [
          "clamp(2.25rem, 6vw, 5rem)",
          { lineHeight: "0.98", letterSpacing: "-0.02em", fontWeight: "400" }
        ],
        "display-md": [
          "clamp(1.875rem, 4.5vw, 3.5rem)",
          { lineHeight: "1.04", letterSpacing: "-0.02em", fontWeight: "400" }
        ],
        "display-sm": [
          "clamp(1.5rem, 3vw, 2.5rem)",
          { lineHeight: "1.1", letterSpacing: "-0.015em", fontWeight: "400" }
        ],
        "heading-xl": [
          "clamp(1.75rem, 2.5vw, 2.5rem)",
          { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "500" }
        ],
        "heading-lg": ["clamp(1.5rem, 2vw, 2rem)", { lineHeight: "1.25", letterSpacing: "-0.01em", fontWeight: "500" }],
        "heading-md": ["clamp(1.25rem, 1.5vw, 1.5rem)", { lineHeight: "1.3", letterSpacing: "0", fontWeight: "500" }],
        "heading-sm": [
          "clamp(1.0625rem, 1.25vw, 1.1875rem)",
          { lineHeight: "1.35", letterSpacing: "0", fontWeight: "500" }
        ],
        "body-lg": ["1.125rem", { lineHeight: "1.65", letterSpacing: "0" }],
        "body-md": ["1rem", { lineHeight: "1.65", letterSpacing: "0" }],
        "body-sm": ["0.875rem", { lineHeight: "1.6", letterSpacing: "0" }],
        caption: ["0.75rem", { lineHeight: "1.5", letterSpacing: "0.02em" }],
        micro: ["0.6875rem", { lineHeight: "1.45", letterSpacing: "0.05em" }]
      },
      borderRadius: {
        none: "0",
        sm: "0.125rem",
        DEFAULT: "0.25rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        full: "9999px"
      },
      borderWidth: {
        hairline: "1px",
        DEFAULT: "1px",
        "2": "2px"
      },
      boxShadow: {
        none: "none",
        ambient: "var(--shadow-ambient)",
        focus: "0 0 0 2px var(--accent)",
        glass: "var(--glass-specular), var(--glass-shadow)"
      },
      transitionDuration: {
        fast: "150ms",
        normal: "250ms",
        slow: "420ms",
        slower: "700ms"
      },
      transitionTimingFunction: {
        // Yields `ease-out-expo` / `ease-spring`.
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        spring: "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.6s ease-out"
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      maxWidth: {
        prose: "65ch",
        measure: "46ch"
      },
      zIndex: {
        "hero-canvas": "0",
        "hero-content": "10",
        nav: "50",
        dropdown: "60",
        modal: "70",
        cursor: "95",
        preloader: "100"
      }
    }
  },
  plugins: []
};

export default config;
