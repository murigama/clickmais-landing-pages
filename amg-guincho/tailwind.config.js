module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#dc2626", // red-600 - similar ao #FF2E17
        secondary: "#0a0a0a", // zinc-950 - similar ao #06060C
        accent: "#FF2E17", // cor exata da logo
        dark: "#06060C", // cor exata da logo
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
