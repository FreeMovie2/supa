import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        supa: {
          ink: "rgb(var(--supa-ink) / <alpha-value>)",
          muted: "rgb(var(--supa-muted) / <alpha-value>)",
          line: "rgb(var(--supa-line) / <alpha-value>)",
          wash: "rgb(var(--supa-wash) / <alpha-value>)",
          gold: "rgb(var(--supa-gold) / <alpha-value>)",
          "gold-soft": "rgb(var(--supa-gold-soft) / <alpha-value>)",
          blue: "rgb(var(--supa-blue) / <alpha-value>)",
          "blue-soft": "rgb(var(--supa-blue-soft) / <alpha-value>)"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia"]
      }
    }
  },
  plugins: [typography]
} satisfies Config;
