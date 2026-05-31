/**
 * Catenaria Design System — Tailwind CSS preset
 *
 * Maps the design tokens onto Tailwind's theme. Colors, spacing, radii, etc.
 * reference the CSS custom properties in `tokens.css`, so there is a single
 * source of truth — import `styles/tokens.css` once in your app for these to resolve.
 *
 * Usage (tailwind.config.js):
 *   const catenaria = require("@catenaria/design-system/styles/tailwind.preset");
 *   module.exports = { presets: [catenaria], content: [ ... ] };
 *
 * Note: because themed colors resolve via var(), Tailwind opacity modifiers
 * (e.g. `bg-accent/50`) do not apply to them. Breakpoints are literal because
 * CSS media queries cannot read custom properties.
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },

    extend: {
      colors: {
        black: "var(--ds-color-black)",
        white: "var(--ds-color-white)",
        ink: {
          50: "var(--ds-color-ink-50)",
          100: "var(--ds-color-ink-100)",
          200: "var(--ds-color-ink-200)",
          300: "var(--ds-color-ink-300)",
          400: "var(--ds-color-ink-400)",
          500: "var(--ds-color-ink-500)",
          600: "var(--ds-color-ink-600)",
          700: "var(--ds-color-ink-700)",
          800: "var(--ds-color-ink-800)",
          900: "var(--ds-color-ink-900)",
          950: "var(--ds-color-ink-950)",
        },
        gold: {
          300: "var(--ds-color-gold-300)",
          400: "var(--ds-color-gold-400)",
          500: "var(--ds-color-gold-500)",
          600: "var(--ds-color-gold-600)",
        },
        // Semantic aliases
        accent: {
          DEFAULT: "var(--ds-accent)",
          hover: "var(--ds-accent-hover)",
          active: "var(--ds-accent-active)",
          subtle: "var(--ds-accent-subtle)",
        },
        danger: "var(--ds-color-danger)",
        success: "var(--ds-color-success)",
        warning: "var(--ds-color-warning)",
        info: "var(--ds-color-info)",
      },

      backgroundColor: {
        DEFAULT: "var(--ds-bg)",
        surface: "var(--ds-surface)",
        raised: "var(--ds-raised)",
      },

      textColor: {
        DEFAULT: "var(--ds-text)",
        secondary: "var(--ds-text-secondary)",
        muted: "var(--ds-text-muted)",
        inverse: "var(--ds-text-inverse)",
        accent: "var(--ds-text-accent)",
        "on-accent": "var(--ds-text-on-accent)",
      },

      borderColor: {
        DEFAULT: "var(--ds-border-c)",
        strong: "var(--ds-border-strong)",
        accent: "var(--ds-border-accent)",
      },

      fontFamily: {
        sans: "var(--ds-font-sans)",
        display: "var(--ds-font-display)",
        mono: "var(--ds-font-mono)",
      },

      fontWeight: {
        light: "var(--ds-weight-light)",
        regular: "var(--ds-weight-regular)",
        medium: "var(--ds-weight-medium)",
        semibold: "var(--ds-weight-semibold)",
        bold: "var(--ds-weight-bold)",
      },

      fontSize: {
        xs: "var(--ds-text-xs)",
        sm: "var(--ds-text-sm)",
        base: "var(--ds-text-base)",
        lg: "var(--ds-text-lg)",
        xl: "var(--ds-text-xl)",
        "2xl": "var(--ds-text-2xl)",
        "3xl": "var(--ds-text-3xl)",
        "4xl": "var(--ds-text-4xl)",
        "5xl": "var(--ds-text-5xl)",
        "6xl": "var(--ds-text-6xl)",
      },

      lineHeight: {
        none: "var(--ds-leading-none)",
        tight: "var(--ds-leading-tight)",
        snug: "var(--ds-leading-snug)",
        normal: "var(--ds-leading-normal)",
        relaxed: "var(--ds-leading-relaxed)",
      },

      letterSpacing: {
        tight: "var(--ds-tracking-tight)",
        normal: "var(--ds-tracking-normal)",
        wide: "var(--ds-tracking-wide)",
        wider: "var(--ds-tracking-wider)",
      },

      spacing: {
        px: "var(--ds-space-px)",
        0: "var(--ds-space-0)",
        1: "var(--ds-space-1)",
        2: "var(--ds-space-2)",
        3: "var(--ds-space-3)",
        4: "var(--ds-space-4)",
        5: "var(--ds-space-5)",
        6: "var(--ds-space-6)",
        8: "var(--ds-space-8)",
        10: "var(--ds-space-10)",
        12: "var(--ds-space-12)",
        16: "var(--ds-space-16)",
        20: "var(--ds-space-20)",
        24: "var(--ds-space-24)",
        32: "var(--ds-space-32)",
      },

      borderRadius: {
        none: "var(--ds-radius-none)",
        sm: "var(--ds-radius-sm)",
        md: "var(--ds-radius-md)",
        lg: "var(--ds-radius-lg)",
        full: "var(--ds-radius-full)",
      },

      boxShadow: {
        none: "var(--ds-shadow-none)",
        sm: "var(--ds-shadow-sm)",
        md: "var(--ds-shadow-md)",
        lg: "var(--ds-shadow-lg)",
        glow: "var(--ds-shadow-glow)",
      },

      maxWidth: {
        container: "var(--ds-container)",
        prose: "var(--ds-prose)",
      },

      transitionDuration: {
        fast: "var(--ds-duration-fast)",
        base: "var(--ds-duration-base)",
        slow: "var(--ds-duration-slow)",
      },

      transitionTimingFunction: {
        standard: "var(--ds-ease-standard)",
        emphasized: "var(--ds-ease-emphasized)",
      },
    },
  },
};
