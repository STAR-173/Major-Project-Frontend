import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Colors from MASTER.md
      colors: {
        primary: "#2563EB",
        secondary: "#3B82F6",
        cta: "#F97316",
        background: "#F8FAFC",
        text: "#1E293B",
        // Extended palette
        surface: "#FFFFFF",
        border: "#E2E8F0",
        muted: "#64748B",
        success: "#22C55E",
        warning: "#EAB308",
        error: "#EF4444",
      },
      // Typography from MASTER.md
      fontFamily: {
        heading: ["Lexend", "sans-serif"],
        body: ["Source Sans 3", "sans-serif"],
      },
      // Shadow depths from MASTER.md (Soft UI)
      boxShadow: {
        sm: "0 1px 2px rgba(0,0,0,0.05)",
        md: "0 4px 6px rgba(0,0,0,0.1)",
        lg: "0 10px 15px rgba(0,0,0,0.1)",
        xl: "0 20px 25px rgba(0,0,0,0.15)",
      },
      // Border radius (Soft UI organic shapes)
      borderRadius: {
        soft: "8px",
        card: "12px",
        modal: "16px",
        pill: "9999px",
      },
      // Spacing scale from MASTER.md
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px",
        "3xl": "64px",
      },
      // Transition (200-300ms smooth)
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
