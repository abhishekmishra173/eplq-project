/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FFFFFF", // 60% - White
        secondary: "#E0F2FE", // 30% - Light Blue (Tailwind sky-100)
        accent: "#F5F5DC", // 10% - Sandy Beige
        "accent-dark": "#D4D4AA", // Slightly darker beige for text contrast
      },
      backgroundImage: {
        "heading-gradient": "linear-gradient(to right, #0EA5E9, #D4D4AA)",
      },
    },
  },
  plugins: [],
};
