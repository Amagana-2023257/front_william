/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        grg: {
          azul: {
            institucion: "#192854",
            pabellon: "#4993cc",
            cielo: "#24b2e3",
            digital: "#88c0d5",
          },
          blanco: "#ffffff",
          texto: "#0f172a",
          muted: "#64748b",
        }
      },
      boxShadow: {
        grgLg: "0 20px 45px rgba(25,40,84,.15)",
        grgMd: "0 10px 24px rgba(25,40,84,.12)",
        grgSm: "0 6px 14px rgba(25,40,84,.10)",
      },
      borderRadius: { xl: "20px" },
      backgroundImage: {
        "grg-hero": "linear-gradient(135deg, #192854 0%, #4993cc 60%, #24b2e3 100%)",
        "grg-card": "linear-gradient(180deg, rgba(255,255,255,.92), rgba(255,255,255,.88))",
      },
    },
  },
  plugins: [],
};
