import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";
import typography from "@tailwindcss/typography";
import animate from "tailwindcss-animate";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        /**
         * OM AYURVEDA HERBALS — Calm Botanical System
         * Primary canvas: Warm Ivory (#FAF8F1)
         * Secondary canvas: Cream (#F1EDE1)
         * Primary brand: Botanical Green (#355B43)
         * Secondary brand: Sage Green (#91A58A)
         * Accent: Muted Gold (#B79A62)
         * Text: Charcoal (#292D29)
         */
        forest: {
          DEFAULT: "#355B43",
          deep: "#284734",
          darker: "#1F3728",
          mid: "#466E54",
          light: "#5A8469",
        },
        cream: {
          DEFAULT: "#FAF8F1",
          light: "#FFFFFF",
          deep: "#F1EDE1",
          dark: "#E7E1D0",
        },
        gold: {
          DEFAULT: "#B79A62",
          light: "#D4BE90",
          dark: "#856B38",
        },
        sage: {
          DEFAULT: "#91A58A",
          light: "#EAEFE6",
          mid: "#D7E0D1",
          dark: "#5C7056",
        },
        ink: {
          DEFAULT: "#292D29",
          muted: "#5A625B",
        },
        charcoal: "#292D29",
        moss: "#4B5D4D",
        success: {
          DEFAULT: "#355B43",
          foreground: "#FAF8F1",
        },
        warning: {
          DEFAULT: "#856B38",
          foreground: "#FAF8F1",
        },
        /* shadcn/ui semantic aliases, backed by CSS variables in globals.css */
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
      },
      fontFamily: {
        display: [
          "var(--font-display)",
          "Playfair Display",
          "Georgia",
          "serif",
        ],
        sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
        accent: [
          "var(--font-display)",
          "Playfair Display",
          "Georgia",
          "serif",
        ],
      },
      fontSize: {
        "display-xs": [
          "clamp(1.625rem, 2.4vw, 2.125rem)",
          { lineHeight: "1.18", letterSpacing: "-0.015em" },
        ],
        "display-sm": [
          "clamp(1.875rem, 3vw, 2.625rem)",
          { lineHeight: "1.14", letterSpacing: "-0.02em" },
        ],
        "display-md": [
          "clamp(2.125rem, 3.8vw, 3.25rem)",
          { lineHeight: "1.1", letterSpacing: "-0.025em" },
        ],
      },
      spacing: {
        section: "clamp(3.75rem, 6.5vw, 5.75rem)",
      },
      maxWidth: {
        site: "78rem",
        copy: "38rem",
      },
      letterSpacing: {
        micro: "0.18em",
        label: "0.14em",
      },
      transitionTimingFunction: {
        silk: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "#292D29",
            "--tw-prose-headings": "#355B43",
            "--tw-prose-links": "#355B43",
          },
        },
      },
    },
  },
  plugins: [typography, animate],
};

export default config;
