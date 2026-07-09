import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        "paper-dim": "var(--paper-dim)",
        ink: "var(--ink)",
        graphite: "var(--graphite)",
        line: "var(--line)",
        accent: "var(--accent)",
        "lier-bg": "var(--lier-bg)",
        "lier-ink": "var(--lier-ink)",
        "lier-graphite": "var(--lier-graphite)",
        "lier-accent": "var(--lier-accent)",
        "lier-line": "var(--lier-line)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        content: "1180px",
      },
    },
  },
  plugins: [],
};

export default config;
