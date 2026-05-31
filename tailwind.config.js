/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: "rgb(var(--surface) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        text: "rgb(var(--text) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        accentSoft: "rgb(var(--accent-soft) / <alpha-value>)"
      },
      fontFamily: {
        sans: [
          "SF Pro Display",
          "SF Pro Text",
          "Segoe UI Variable",
          "Helvetica Neue",
          "Helvetica",
          "sans-serif"
        ],
        mono: [
          "JetBrains Mono",
          "SFMono-Regular",
          "ui-monospace",
          "monospace"
        ]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(13, 17, 23, 0.14)",
        panel: "0 10px 30px rgba(15, 23, 42, 0.08)"
      },
      backgroundImage: {
        mesh: "radial-gradient(circle at top, rgba(109, 173, 255, 0.28), transparent 30%), radial-gradient(circle at 20% 80%, rgba(34, 211, 238, 0.18), transparent 25%), radial-gradient(circle at 80% 20%, rgba(244, 114, 182, 0.12), transparent 20%)"
      }
    }
  },
  plugins: []
};
