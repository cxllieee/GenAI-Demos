/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#dc2626", // Defaulting to the Red theme
        "primary-dark": "#991b1b",
        "accent-black": "#0a0a0a",
      },
      fontFamily: {
        display: ["Lexend"],
      },
    },
  },
  plugins: [],
};
