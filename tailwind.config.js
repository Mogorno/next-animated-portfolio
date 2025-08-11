/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic':
                    'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
            },
        },
    },
    plugins: [
        function ({ addUtilities }) {
            const newUtilities = {
                '.layoutContainer': {
                    padding: '1rem 0', // p-4
                    '@screen sm': {
                        padding: '0 2rem', // sm:p-8
                    },
                    '@screen md': {
                        padding: '0 3rem', // md:p-12
                    },
                    '@screen lg': {
                        padding: '0 5rem', // lg:p-20
                    },
                    '@screen xl': {
                        padding: '0 12rem', // xl:p-48
                    },
                },
                '.scrollbar-thin': {
                    scrollbarWidth: 'thin',
                    scrollbarColor: 'black transparent',
                },
                '.scrollbar-webkit': {
                    '&::-webkit-scrollbar': {
                        width: '1.5vh',
                        backgroundColor: 'transparent',
                    },
                    '&::-webkit-scrollbar-track': {
                        backgroundColor: 'transparent',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        backgroundColor: 'black',
                        borderRadius: '20px',
                    },
                },
            };

            addUtilities(newUtilities, ['responsive', 'hover']);
        },
    ],
};
