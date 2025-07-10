import lineClamp from '@tailwindcss/line-clamp';

const config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
    ],
    theme: {
        extend: {
            colors: {
                base: '#333333',
            },
            fontFamily: {
                sans: ['Nunito', 'Helvetica', 'Arial', 'sans-serif'],
            },
        },
    },
    plugins: [lineClamp],
};

export default config;