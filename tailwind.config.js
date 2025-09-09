module.exports = {
  content: [
    "./templates/**/*.{html,js}",
    "./static/src/**/*.{css,js}"
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
    ],
}