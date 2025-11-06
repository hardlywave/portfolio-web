/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // палитра под стиль Startup
        background: "var(--bg)",
        foreground: "var(--fg)",
        muted: "var(--muted)",
        primary: "var(--primary)", // #4A6CF7
        primaryDark: "var(--primary-700)",
        accent: "var(--accent)", // розово-фиолетовый для вторич. CTA
        card: "var(--card)",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,.2)",
      },
      container: {
        center: true,
        padding: "1rem",
      },
    },
  },
  plugins: [],
};
