import type { Config } from 'tailwindcss'
import { futuristicTokens } from './src/lib/futuristic-tokens'

const config: Config = {
  darkMode: ["class"],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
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
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          ...futuristicTokens.colors.primary,
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
          ...futuristicTokens.colors.secondary,
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
          ...futuristicTokens.colors.accent,
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Futuristic colors
        futuristic: {
          background: futuristicTokens.colors.background,
          text: futuristicTokens.colors.text,
          success: futuristicTokens.colors.success,
          warning: futuristicTokens.colors.warning,
          error: futuristicTokens.colors.error,
          info: futuristicTokens.colors.info,
        },
      },
      spacing: {
        ...futuristicTokens.spacing,
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        ...futuristicTokens.borderRadius,
      },
      boxShadow: {
        ...futuristicTokens.shadows,
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "futuristic-glow": {
          "0%": { 
            boxShadow: "0 0 5px rgba(14, 165, 233, 0.3), 0 0 10px rgba(14, 165, 233, 0.3)" 
          },
          "100%": { 
            boxShadow: "0 0 10px rgba(14, 165, 233, 0.4), 0 0 20px rgba(14, 165, 233, 0.4), 0 0 30px rgba(14, 165, 233, 0.4)" 
          },
        },
        "futuristic-float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "futuristic-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "futuristic-glow": "futuristic-glow 2s ease-in-out infinite alternate",
        "futuristic-float": "futuristic-float 3s ease-in-out infinite",
        "futuristic-pulse": "futuristic-pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      fontFamily: {
        sans: ['Inter', 'Vazirmatn', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        ...futuristicTokens.typography.fontFamily,
      },
      fontSize: {
        ...futuristicTokens.typography.fontSize,
      },
      fontWeight: {
        ...futuristicTokens.typography.fontWeight,
      },
      lineHeight: {
        ...futuristicTokens.typography.lineHeight,
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
