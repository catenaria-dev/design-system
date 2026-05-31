/**
 * Catenaria Design System — Tailwind CSS preset
 *
 * Maps the design tokens onto Tailwind's theme. Values reference the CSS custom
 * properties in `tokens.css` (the same names the live product uses), so there is
 * a single source of truth — import `styles/tokens.css` once for these to resolve.
 *
 * Usage (tailwind.config.js):
 *   const catenaria = require("@catenaria/design-system/styles/tailwind.preset");
 *   module.exports = { presets: [catenaria], content: [ ... ] };
 *
 * Note: themed colors resolve via var(), so Tailwind opacity modifiers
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
    },

    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-1": "var(--bg-1)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        line: "var(--line)",
        "line-2": "var(--line-2)",
        text: "var(--text)",
        "text-2": "var(--text-2)",
        "text-3": "var(--text-3)",
        accent: {
          DEFAULT: "var(--accent)",
          hi: "var(--accent-hi)",
        },
        "on-accent": "var(--on-accent)",
        danger: "var(--danger)",
        success: "var(--success)",
        info: "var(--info)",
      },

      backgroundColor: {
        DEFAULT: "var(--bg)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
      },

      textColor: {
        DEFAULT: "var(--text)",
        2: "var(--text-2)",
        3: "var(--text-3)",
        accent: "var(--accent)",
        "on-accent": "var(--on-accent)",
      },

      borderColor: {
        DEFAULT: "var(--line)",
        strong: "var(--line-2)",
        accent: "var(--accent)",
      },

      fontFamily: {
        sans: "var(--font-sans)",
        jp: "var(--font-jp)",
        mono: "var(--font-mono)",
      },

      fontWeight: {
        body: "var(--fw-body)",
        medium: "500",
        display: "var(--fw-display)",
      },

      fontSize: {
        body: "var(--fs-body)",
        lead: "var(--fs-lead)",
        h3: "var(--fs-h3)",
        h2: "var(--fs-h2)",
        h1: "var(--fs-h1)",
      },

      lineHeight: {
        body: "var(--lh-body)",
        display: "var(--lh-display)",
      },

      letterSpacing: {
        body: "var(--ls-body)",
        display: "var(--ls-display)",
        nav: "var(--ls-nav)",
        label: "var(--ls-label)",
        kicker: "var(--ls-kicker)",
        brand: "var(--ls-brand)",
      },

      spacing: {
        hairline: "var(--hairline)",
        1: "var(--space-1)",
        2: "var(--space-2)",
        3: "var(--space-3)",
        4: "var(--space-4)",
        5: "var(--space-5)",
        6: "var(--space-6)",
        7: "var(--space-7)",
        8: "var(--space-8)",
        "section-y": "var(--section-y)",
      },

      borderRadius: {
        none: "var(--radius-0)",
        DEFAULT: "var(--radius)",
        sm: "var(--radius)",
      },

      boxShadow: {
        glow: "var(--shadow-glow)",
        pop: "var(--shadow-pop)",
      },

      maxWidth: {
        container: "var(--container)",
      },

      transitionTimingFunction: {
        DEFAULT: "var(--ease)",
        standard: "var(--ease)",
      },

      transitionDuration: {
        fast: "300ms",
        DEFAULT: "400ms",
        slow: "900ms",
      },
    },
  },
};
