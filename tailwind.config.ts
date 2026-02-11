import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
          50: "hsl(222, 47%, 95%)",
          100: "hsl(222, 47%, 90%)",
          500: "hsl(222, 47%, 27%)",
          600: "hsl(222, 47%, 22%)",
          700: "hsl(222, 47%, 17%)",
          800: "hsl(222, 47%, 12%)",
          900: "hsl(222, 47%, 7%)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        // H.O.M.E. Center custom colors
        hope: {
          50: "hsl(152, 69%, 95%)",
          100: "hsl(152, 69%, 90%)",
          400: "hsl(152, 69%, 50%)",
          500: "hsl(152, 69%, 31%)",
          600: "hsl(152, 69%, 26%)",
          700: "hsl(152, 69%, 21%)",
        },
        emergency: {
          50: "hsl(0, 84%, 95%)",
          100: "hsl(0, 84%, 90%)",
          400: "hsl(0, 84%, 70%)",
          500: "hsl(0, 84%, 60%)",
          600: "hsl(0, 84%, 55%)",
          700: "hsl(0, 84%, 50%)",
        },
        home: {
          primary: "var(--home-primary)",
          secondary: "var(--home-secondary)",
          emergency: "var(--home-emergency)",
          hope: "var(--home-hope)",
          background: "var(--home-background)",
          surface: "var(--home-surface)",
          text: "var(--home-text)",
          "text-muted": "var(--home-text-muted)",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Source Serif Pro", "serif"],
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
