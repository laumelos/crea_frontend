

const config = {
   content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
    
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "10.5rem",
        md: "1rem",
        "2xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

module.exports = config;