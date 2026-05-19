/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        /* ── Core brand ── */
        primary:   "#061b0e",
        secondary: "#635f40",
        accent:    "#D4AF37",

        /* ── Surfaces ── */
        background: "#f9f9f9",
        surface:    "#f3f3f4",

        /* ── Full Stitch palette ── */
        "on-primary":               "#ffffff",
        "primary-container":        "#1b3022",
        "on-primary-container":     "#819986",
        "primary-fixed":            "#d0e9d4",
        "primary-fixed-dim":        "#b4cdb8",
        "on-primary-fixed":         "#0b2013",
        "on-primary-fixed-variant": "#364c3c",
        "inverse-primary":          "#b4cdb8",

        "on-secondary":               "#ffffff",
        "secondary-container":        "#e8e0ba",
        "on-secondary-container":     "#686344",
        "secondary-fixed":            "#eae3bc",
        "secondary-fixed-dim":        "#cec7a2",
        "on-secondary-fixed":         "#1f1c04",
        "on-secondary-fixed-variant": "#4b472b",

        "tertiary":                   "#735c00",
        "on-tertiary":                "#ffffff",
        "tertiary-container":         "#cba72f",
        "on-tertiary-container":      "#4e3d00",
        "tertiary-fixed":             "#ffe088",
        "tertiary-fixed-dim":         "#e9c349",
        "on-tertiary-fixed":          "#241a00",
        "on-tertiary-fixed-variant":  "#574500",

        "surface-bright":            "#f9f9f9",
        "surface-dim":               "#dadada",
        "surface-variant":           "#e2e2e2",
        "surface-container":         "#eeeeee",
        "surface-container-low":     "#f3f3f4",
        "surface-container-high":    "#e8e8e8",
        "surface-container-highest": "#e2e2e2",
        "surface-container-lowest":  "#ffffff",
        "surface-tint":              "#4d6453",

        "on-surface":         "#1a1c1c",
        "on-surface-variant": "#434843",
        "on-background":      "#1a1c1c",
        "inverse-surface":    "#2f3131",
        "inverse-on-surface": "#f0f1f1",

        "outline":         "#737973",
        "outline-variant": "#c3c8c1",

        "error":             "#ba1a1a",
        "on-error":          "#ffffff",
        "error-container":   "#ffdad6",
        "on-error-container":"#93000a",
      },

      fontFamily: {
        heading: ["Bodoni Moda", "Georgia", "serif"],
        body:    ["Hanken Grotesk", "system-ui", "sans-serif"],
        sans:    ["Hanken Grotesk", "system-ui", "sans-serif"],
        serif:   ["Bodoni Moda", "Georgia", "serif"],
      },

      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "1rem" }],
      },

      borderRadius: {
        brand:   "8px",
        DEFAULT: "0.25rem",
        lg:      "0.5rem",
        xl:      "0.75rem",
        "2xl":   "1rem",
        "3xl":   "1.5rem",
        full:    "9999px",
      },

      boxShadow: {
        brand:  "0 8px 30px rgba(27, 48, 34, 0.06)",
        "brand-md": "0 12px 40px rgba(27, 48, 34, 0.10)",
        "brand-lg": "0 20px 60px rgba(27, 48, 34, 0.16)",
      },

      spacing: {
        "stack-sm": "12px",
        "stack-md": "24px",
        "stack-lg": "48px",
      },

      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to:   { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition:  "200% 0" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(60px)" },
          to:   { opacity: "1", transform: "translateX(0)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(212, 175, 55, 0.4)" },
          "50%":      { boxShadow: "0 0 0 12px rgba(212, 175, 55, 0)" },
        },
        pageFade: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
      },

      animation: {
        "fade-in":      "fadeIn 0.4s ease both",
        "slide-up":     "slideUp 0.5s ease both",
        "scale-in":     "scaleIn 0.3s ease both",
        "float":        "float 5s ease-in-out infinite",
        "shimmer":      "shimmer 1.5s infinite",
        "slide-in-right": "slideInRight 0.35s cubic-bezier(0.21,1.02,0.73,1) both",
        "pulse-glow":   "pulseGlow 2.4s infinite",
        "page-fade":    "pageFade 0.4s ease both",
      },
    },
  },
  plugins: [],
};