/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
      extend: {
          "colors": {
              "secondary-fixed-dim": "#aaccd9",
              "on-surface": "#1a1c1a",
              "error": "#ba1a1a",
              "on-tertiary": "#ffffff",
              "error-container": "#ffdad6",
              "surface-container-low": "#f4f3f1",
              "surface-container-high": "#e9e8e5",
              "inverse-primary": "#abcfb6",
              "on-secondary-container": "#496975",
              "surface-tint": "#446651",
              "surface-container-lowest": "#ffffff",
              "surface-variant": "#e3e2e0",
              "primary-container": "#7b9e87",
              "secondary": "#43636f",
              "secondary-container": "#c6e8f6",
              "tertiary-fixed-dim": "#cfc5b9",
              "on-tertiary-fixed": "#1f1b13",
              "on-tertiary-fixed-variant": "#4c463c",
              "surface-dim": "#dbdad7",
              "surface": "#faf9f6",
              "on-background": "#1a1c1a",
              "primary-fixed": "#c6ebd1",
              "on-error": "#ffffff",
              "on-primary-fixed": "#002111",
              "on-primary": "#ffffff",
              "tertiary-fixed": "#ebe1d4",
              "on-secondary": "#ffffff",
              "surface-container-highest": "#e3e2e0",
              "on-primary-container": "#143523",
              "secondary-fixed": "#c6e8f6",
              "on-secondary-fixed": "#001f28",
              "on-surface-variant": "#424843",
              "primary-fixed-dim": "#abcfb6",
              "on-tertiary-container": "#332e25",
              "outline": "#727973",
              "inverse-on-surface": "#f2f1ee",
              "surface-container": "#efeeeb",
              "surface-bright": "#faf9f6",
              "primary": "#446651",
              "on-error-container": "#93000a",
              "background": "#faf9f6",
              "outline-variant": "#c1c8c1",
              "inverse-surface": "#2f312f",
              "tertiary": "#645d53",
              "tertiary-container": "#9d9589",
              "on-secondary-fixed-variant": "#2b4b56",
              "on-primary-fixed-variant": "#2d4d3a"
          },
          "borderRadius": {
              "DEFAULT": "0.25rem",
              "lg": "0.5rem",
              "xl": "0.75rem",
              "full": "9999px"
          },
          "spacing": {
              "unit": "8px",
              "stack-md": "32px",
              "gutter": "24px",
              "stack-sm": "16px",
              "container-max": "1200px",
              "margin-mobile": "16px",
              "stack-lg": "64px"
          },
          "fontFamily": {
              "caption": ["Manrope"],
              "label-md": ["Manrope"],
              "body-md": ["Manrope"],
              "body-lg": ["Manrope"],
              "h3": ["Source Serif 4"],
              "h1": ["Source Serif 4"],
              "h2": ["Source Serif 4"]
          },
          "fontSize": {
              "caption": ["12px", { "lineHeight": "1.4", "fontWeight": "400" }],
              "label-md": ["14px", { "lineHeight": "1.4", "letterSpacing": "0.02em", "fontWeight": "600" }],
              "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
              "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
              "h3": ["28px", { "lineHeight": "1.3", "fontWeight": "500" }],
              "h1": ["48px", { "lineHeight": "1.2", "fontWeight": "600" }],
              "h2": ["36px", { "lineHeight": "1.25", "fontWeight": "600" }]
          }
      }
  },
  plugins: [],
}
