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
        'primary-pink': '#ec0144',
        'secondary-purple': '#cb01b6',
        'accent-cyan': '#03e0de',
        'accent-green': '#21d083',
        'paradise': '#EF3A5D',
        'game-dev': '#0DDD61',
        'content-blue': '#006BFF',
        'content-orange': '#FD0200',
        'dark-bg': '#181818',
      },
      spacing: {
        '110': '110px',
      },
      fontFamily: {
        'mokhtar': ['KOSans','Mokhtar', 'serif'],
        'sinter': ['Sinter', 'sans-serif'],
        'arabic': ['KOSans','Mokhtar', 'serif'],
        // Legacy compatibility
        'cairo': ['KOSans','Mokhtar', 'serif'],
        
      },
      backgroundImage: {
        'gaming-gradient': 'linear-gradient(90deg, #EF3A5D 0%, #006BFF 100%)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
