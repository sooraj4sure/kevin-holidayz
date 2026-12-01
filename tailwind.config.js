/** @type {import('tailwindcss').Config} */
/* Kevin Holidayz Tours & Travels — premium Kerala backwaters look.
   Deep emerald for headers/footer, warm gold for CTAs and highlights,
   ivory section backgrounds. Class names are kept identical to the
   proven scaffolding (pine/tang/etc.) so components need no changes —
   only the palette values are remapped. */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FDFBF5", // warm ivory — site background
        cream: "#F7F0DC", // pale gold-cream — section backgrounds
        sand: "#EADFC0", // hairlines, subtle fills
        pine: "#064E3B", // deep emerald — navbar, footer
        pinedark: "#022C22", // deeper emerald — hover / footer bottom
        leaf: "#0F766E", // mid emerald — highlights
        moss: "#34D399", // light emerald accent
        tang: "#B45309", // warm gold — CTA buttons, highlights
        tangdark: "#92400E", // deeper gold — hover
        amber: "#D97706", // golden accent
        heading: "#052E24", // dark emerald-ink headings
        bodytext: "#3F4A44", // muted grey-green body text
        muted: "#6B7B72", // small text
        ink: "#064E3B", // primary buttons
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        meta: ["var(--font-meta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
