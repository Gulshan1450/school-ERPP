/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1400px",
      },
    },

    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"], // body
        heading: ["Poppins", "sans-serif"], // headings
      },
      colors: {
        brand: {
          purple: "#5B21B6",
          red: "#E11D2E",
          yellow: "#F5C518",
          ink: "#0B1220",
        },
      },
    },
  },

  plugins: [],
};