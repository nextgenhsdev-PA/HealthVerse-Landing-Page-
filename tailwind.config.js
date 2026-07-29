/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Background layers, darkest to lightest
        navy: {
          950: "#070B14", // page background
          900: "#0B1120", // section background
          800: "#111A2E", // card background
          700: "#1A2540", // card border / hover
          600: "#28365A", // subtle dividers
        },
        // Blue accent family (buttons, links, glow, gradient text)
        brand: {
          300: "#8FB8FF",
          400: "#5B93F5",
          500: "#3B74E8", // primary accent
          600: "#2C5BC7",
          700: "#20449C",
        },
        // Greyish text family
        slate: {
          200: "#DCE3EF",
          400: "#8C9BB5", // muted body text
          500: "#6B7A96",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 60px -10px rgba(59, 116, 232, 0.45)",
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(circle at 50% 0%, rgba(59,116,232,0.25), transparent 60%)",
      },
    },
  },
  plugins: [],
};
