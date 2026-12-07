/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {
    fontFamily: { sans: ["DM Sans", "Noto Sans TC", "sans-serif"] },
    colors: { brand: { 50:"#eef3f9",100:"#dce6f1",500:"#647fa3",600:"#536f92",700:"#405d80" } },
    boxShadow: { soft: "0 10px 30px rgba(34,48,68,.06)" }
  }},
  plugins: []
};