/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./**/*.{html,js}"],
    theme: {
        extend: {
            colors: {
                primary: '#0f172a', // Slate 900
                secondary: '#334155', // Slate 700
                accent: '#f59e0b', // Amber 500
                'accent-hover': '#d97706', // Amber 600
                'neon-lime': '#ccff00',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Roboto', 'sans-serif'],
                mono: ['Space Mono', 'monospace'],
            }
        },
    },
    plugins: [],
}
