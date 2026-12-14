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
         * The Botanical Daybreak palette: bright ivory, fresh botanical green,
         * soft sage, peach and golden yellow. Semantic names are shared by the
         * public site and the admin surface.
         */
        forest: {
          DEFAULT: "#438B55",
          deep: "#245C38",
          darker: "#1B472B",
          mid: "#3A7D4B",
          light: "#5CA36C",
        },
        cream: {
          DEFAULT: "#FFFCF5",
          light: "#FFFFFF",
          deep: "#F5F7EF",
          dark: "#E8EFDF",
        },
        gold: {
          DEFAULT: "#E5B84B",
          light: "#F2D488",
          dark: "#8A6516",
        },
        sage: {
          DEFAULT: "#DDE9D5",
          light: "#EEF4E9",
          dark: "#6F8A72",
        },
        lime: {
          DEFAULT: "#438B55",
          dark: "#2F6B40",
        },
        moss: "#4B6450",
        ink: "#303B31",
        charcoal: "#303B31",
        emerald: "#245C38",
        botanical: "#C93636",
        linen: "#F5F7EF",
        peach: "#F8E4D8",
        success: {
          DEFAULT: "#3F6B4F",
          foreground: "#FAF8F1",
        },
        warning: {
          DEFAULT: "#8A6A2F",
          foreground: "#FAF8F1",
        },
        /* shadcn/ui semantic aliases, backed by the CSS variables below. */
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
          "var(--font-accent)",
          "Cormorant Garamond",
          "Georgia",
          "serif",
        ],
      },
      fontSize: {
        "display-xs": [
          "clamp(2.25rem, 4vw, 3.5rem)",
          { lineHeight: "1.02", letterSpacing: "-0.02em" },
        ],
        "display-sm": [
          "clamp(2.75rem, 5vw, 4.5rem)",
          { lineHeight: "0.98", letterSpacing: "-0.025em" },
        ],
        "display-md": [
          "clamp(3.25rem, 6.5vw, 6rem)",
          { lineHeight: "0.95", letterSpacing: "-0.03em" },
        ],
        "display-lg": [
          "clamp(3.75rem, 8.5vw, 8.75rem)",
          { lineHeight: "0.9", letterSpacing: "-0.035em" },
        ],
        "display-xl": [
          "clamp(4.5rem, 12vw, 12rem)",
          { lineHeight: "0.85", letterSpacing: "-0.04em" },
        ],
      },
      spacing: {
        section: "clamp(5.5rem, 10vw, 10rem)",
        gutter: "clamp(1.25rem, 4vw, 2.5rem)",
        18: "4.5rem",
        22: "5.5rem",
      },
      maxWidth: {
        site: "90rem",
        copy: "34rem",
      },
      letterSpacing: {
        micro: "0.28em",
        label: "0.2em",
      },
      borderRadius: {
        arch: "999px 999px 0 0",
      },
      boxShadow: {
        lux: "0 40px 100px -40px rgba(36, 92, 56, 0.3)",
        "gold-glow": "0 0 70px -14px rgba(229, 184, 75, 0.5)",
        "lime-glow": "0 0 24px -6px rgba(67, 139, 85, 0.4)",
        card: "0 24px 60px -36px rgba(36, 92, 56, 0.28)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at 72% 22%, rgba(229,184,75,0.2), transparent 46%)",
        "gold-radial":
          "radial-gradient(circle at center, rgba(229,184,75,0.32), transparent 70%)",
        "emerald-depth":
          "radial-gradient(circle at 50% 0%, #F5F7EF 0%, #FFFCF5 54%, #EEF4E9 100%)",
        "sage-wash":
          "linear-gradient(160deg, #FFFCF5 0%, #F5F7EF 46%, #DDE9D5 100%)",
      },
      transitionTimingFunction: {
        silk: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(0, -14px, 0) rotate(1.5deg)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.04)" },
        },
        "line-grow": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 50%" },
          "100%": { backgroundPosition: "-40% 50%" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "33%": { transform: "translate3d(6px, -10px, 0)" },
          "66%": { transform: "translate3d(-5px, 5px, 0)" },
        },
      },
      animation: {
        "float-slow": "float-slow 9s ease-in-out infinite",
        breathe: "breathe 8s ease-in-out infinite",
        marquee: "marquee 38s linear infinite",
        "spin-slow": "spin-slow 30s linear infinite",
        shimmer: "shimmer 5s ease-in-out infinite",
        drift: "drift 12s ease-in-out infinite",
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "#303B31",
            "--tw-prose-headings": "#245C38",
            "--tw-prose-links": "#438B55",
          },
        },
      },
    },
  },
  plugins: [typography, animate],
};

export default config;
