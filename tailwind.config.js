/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#de1849',    // Authentic China Online BD Crimson Rose
          secondary: '#013a40',  // Authentic Deep Pine Teal
          hover: '#bc2444',
          light: '#fdf2f4',
          50: '#fdf2f4',
          100: '#fce7eb',
          200: '#f9d2d9',
          300: '#f4a9b7',
          400: '#eb758d',
          500: '#de1849',
          600: '#bc2444',
          700: '#a31b39',
          800: '#891a33',
          900: '#751a30',
        },
        china: {
          red: '#de1849',
          darkred: '#bc2444',
          gold: '#F59E0B',
          darkgold: '#B45309'
        },
        background: '#f9fafb',
        foreground: '#101828',
        card: {
          DEFAULT: '#ffffff',
          foreground: '#101828',
        },
        muted: {
          DEFAULT: '#f3f4f6',
          foreground: '#64748b',
        },
        accent: {
          DEFAULT: '#fdf2f4',
          foreground: '#de1849',
        },
        border: '#e5e7eb',
        sidebar: {
          DEFAULT: '#ffffff',
          foreground: '#101828',
          primary: '#de1849',
          'primary-foreground': '#ffffff',
          accent: '#f3f4f6',
          'accent-foreground': '#101828',
          border: '#e5e7eb',
          ring: '#de1849',
        },
        surface: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          800: '#1f2937',
          900: '#101828',
        }
      },
      fontFamily: {
        heading: ['Jost', 'Anek Bangla', 'sans-serif'],
        sans: ['Jost', 'Anek Bangla', 'Nunito Sans', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        'elevated': '0 20px 25px -5px rgba(222, 24, 73, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
    },
  },
  plugins: [],
};

export default config;
