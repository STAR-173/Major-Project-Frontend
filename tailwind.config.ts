import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Colors mapped to CSS variables in globals.css
      colors: {
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        cta: "var(--color-cta)",
        background: "var(--color-background-primary)",
        surface: "var(--color-background-secondary)",
        text: "var(--color-text-primary)",
        "text-muted": "var(--color-text-secondary)",
        border: "var(--color-border)",

        // Status colors
        success: "var(--color-success)",
        warning: "var(--color-warning)",
        error: "var(--color-error)",

        // Toast colors
        "toast-error-bg": "var(--toast-error-bg)",
        "toast-error-text": "var(--toast-error-text)",
        "toast-error-border": "var(--toast-error-border)",
        "toast-error-icon": "var(--toast-error-icon)",
        "toast-success-bg": "var(--toast-success-bg)",
        "toast-success-text": "var(--toast-success-text)",
        "toast-success-border": "var(--toast-success-border)",
        "toast-success-icon": "var(--toast-success-icon)",
      },
      // Typography
      fontFamily: {
        heading: ["Lexend", "sans-serif"],
        body: ["Source Sans 3", "sans-serif"],
      },
      // Shadows
      boxShadow: {
        soft: "var(--shadow-soft)",
        card: "var(--shadow-card)",
      },
      // Border radius
      borderRadius: {
        soft: "8px",
        card: "12px",
        modal: "16px",
        pill: "9999px",
      },
      // Spacing scale
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px",
        "3xl": "64px",
      },
      // Transition
      transitionDuration: {
        fast: "150ms",
        normal: "200ms",
        slow: "300ms",
      },
    },
  },
  plugins: [],
};

export default config;
