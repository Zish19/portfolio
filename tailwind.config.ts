import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        pri: "#0A2729",
        sec: "#f8f8f8",
        red: "#D86A60",
        blue: "#6F98C8",
        teal: "#3A9FA7",
        cream: "#fff5ef",
      },
      fontFamily: {
        sans: ["var(--font-poppins)"],
        display: ["var(--font-jersey)"],
      },
    },
  },
  plugins: [],
};
export default config;
