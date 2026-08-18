/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#12203A",
          light: "#1C2F52",
          deep: "#0B1626",
        },
        paper: {
          DEFAULT: "#F7F3E8",
          dim: "#EDE7D6",
        },
        pen: {
          DEFAULT: "#C6432F",
          light: "#E2685A",
        },
        stamp: {
          DEFAULT: "#E0A63E",
          light: "#F0C876",
        },
        sage: {
          DEFAULT: "#5F8B7C",
          light: "#89B3A3",
        },
      },
      fontFamily: {
        display: ["'Source Serif 4'", "Georgia", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(rgba(247,243,232,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(247,243,232,0.05) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
