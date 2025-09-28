/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", // gray-700
        input: "var(--color-input)", // indigo-900
        ring: "var(--color-ring)", // violet-700
        background: "var(--color-background)", // rich-dark-blue
        foreground: "var(--color-foreground)", // slate-50
        primary: {
          DEFAULT: "var(--color-primary)", // violet-700
          foreground: "var(--color-primary-foreground)", // slate-50
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", // amber-500
          foreground: "var(--color-secondary-foreground)", // rich-dark-blue
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", // red-500
          foreground: "var(--color-destructive-foreground)", // slate-50
        },
        muted: {
          DEFAULT: "var(--color-muted)", // indigo-900
          foreground: "var(--color-muted-foreground)", // slate-300
        },
        accent: {
          DEFAULT: "var(--color-accent)", // pink-500
          foreground: "var(--color-accent-foreground)", // slate-50
        },
        popover: {
          DEFAULT: "var(--color-popover)", // indigo-900
          foreground: "var(--color-popover-foreground)", // slate-50
        },
        card: {
          DEFAULT: "var(--color-card)", // indigo-900
          foreground: "var(--color-card-foreground)", // slate-50
        },
        success: {
          DEFAULT: "var(--color-success)", // emerald-500
          foreground: "var(--color-success-foreground)", // slate-50
        },
        warning: {
          DEFAULT: "var(--color-warning)", // amber-500
          foreground: "var(--color-warning-foreground)", // rich-dark-blue
        },
        error: {
          DEFAULT: "var(--color-error)", // red-500
          foreground: "var(--color-error-foreground)", // slate-50
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        'heading': ['Inter', 'sans-serif'], // headings
        'body': ['Source Sans Pro', 'sans-serif'], // body-text
        'caption': ['Nunito Sans', 'sans-serif'], // captions
        'mono': ['JetBrains Mono', 'monospace'], // data
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)', // subtle-layered
        'elevated': '0 4px 12px rgba(0,0,0,0.15)', // elevated-states
        'chat': '0 2px 8px rgba(0,0,0,0.1)', // chat-bubbles
      },
      animation: {
        'typing-dot': 'typing-dot 1.4s infinite ease-in-out',
        'skeleton-pulse': 'skeleton-pulse 1.5s ease-in-out infinite',
      },
      keyframes: {
        'typing-dot': {
          '0%, 80%, 100%': {
            transform: 'scale(0)',
            opacity: '0.5',
          },
          '40%': {
            transform: 'scale(1)',
            opacity: '1',
          },
        },
        'skeleton-pulse': {
          '0%, 100%': {
            opacity: '0.4',
          },
          '50%': {
            opacity: '0.8',
          },
        },
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)', // smooth-transitions
      },
      scale: {
        '102': '1.02', // micro-animations
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}