/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#008BB8",
          deep: "#006C91",
          red: "#C40000",
          charcoal: "#1F2933",
          black: "#111827",
          concrete: "#F3F5F7",
        },
      },
      fontFamily: {
        heading: ["Manrope", "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 16px 45px rgba(17, 24, 39, 0.08)",
        lift: "0 22px 60px rgba(17, 24, 39, 0.12)",
      },
    },
  },
  plugins: [],
};
