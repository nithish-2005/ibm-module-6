/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#2563EB", // Example blue
                secondary: "#475569",
                success: "#22C55E",
                danger: "#EF4444",
                background: "#F8FAFC",
                surface: "#FFFFFF"
            }
        },
    },
    plugins: [],
}
