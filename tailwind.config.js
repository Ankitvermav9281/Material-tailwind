/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // 👈 यही सबसे important है
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
