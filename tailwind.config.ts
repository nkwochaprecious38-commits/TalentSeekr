import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#16152b", muted: "#756f80", soft: "#a39dae", line: "#e7e4ea",
        paper: "#faf9fb", tint: "#f4f1f8",
        navy: { DEFAULT: "#0a1038", 800: "#10174a", 700: "#1a2260" },
        brand: { DEFAULT: "#7957d2", 600: "#6a47c4", 700: "#5a38b0", 100: "#ece6fa", 50: "#f6f3fd" },
        gold: { DEFAULT: "#ebd393", 600: "#d9b45a" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: { xl2: "20px", xl3: "28px" },
      boxShadow: {
        card: "0 1px 2px rgba(22,21,43,.04), 0 8px 30px rgba(22,21,43,.06)",
        pop: "0 20px 60px -10px rgba(121,87,210,.25)",
      },
      keyframes: {
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        fadeup: { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: { floaty: "floaty 6s ease-in-out infinite", marquee: "marquee 35s linear infinite", fadeup: ".6s ease both fadeup" },
    },
  },
  plugins: [],
} satisfies Config;
