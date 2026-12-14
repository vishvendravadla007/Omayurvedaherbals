import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "2rem",
        lg: "3rem",
        "2xl": "4rem",
      },
      screens: {
        "2xl": "1320px",
      },
    },
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F8F3E8",
          soft: "#FBF7EF",
          deep: "#F0E9DA",
        },
        ivory: "#FFFCF5",
        forest: {
          DEFAULT: "#204A36",
          deep: "#153326",
          soft: "#426753",
        },
        sage: {
          DEFAULT: "#A8B49F",
          light: "#E6EADF",
          mid: "#CDD6C3",
          deep: "#7F9276",
        },
        gold: {
          DEFAULT: "#B4884B",
          light: "#DCC9A7",
          ink: "#846334",
        },
        brick: "#BC4B38",
        ink: "#26332B",
        muted: "#646C60",
        line: "#DED5C4",
      },
      fontFamily: {
        sans: ["Manrope Variable", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Fraunces Variable", "Georgia", "serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 24px 70px -48px rgba(21, 51, 38, 0.42)",
        card: "0 10px 40px -32px rgba(21, 51, 38, 0.38)",
      },
      maxWidth: {
        page: "1320px",
      },
      letterSpacing: {
        label: "0.18em",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
