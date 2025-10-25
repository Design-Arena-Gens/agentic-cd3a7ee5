import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#F8BBD0',
          light: '#FCE4EC',
          dark: '#F48FB1',
        },
        secondary: {
          DEFAULT: '#E1BEE7',
          light: '#F3E5F5',
          dark: '#CE93D8',
        },
        accent: {
          DEFAULT: '#FFCC80',
          light: '#FFE0B2',
          dark: '#FFB74D',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'Lato', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
