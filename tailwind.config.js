/** Eryaman Acil Kurs — Tailwind ayarları (renk paleti, yazı tipleri, gölgeler) */
module.exports = {
    content: ['./*.html', './js/**/*.js'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Plus Jakarta Sans', 'sans-serif'],
            },
            colors: {
                carbon: {
                    950: '#090D16',
                    900: '#111827',
                    800: '#1F2937',
                    700: '#374151',
                    600: '#4B5563',
                    500: '#6B7280',
                },
                sun: {
                    50: '#FEFCE8',
                    100: '#FEF9C3',
                    200: '#FEF08A',
                    300: '#FFF033',
                    400: '#FFE600',
                    500: '#EAB308',
                    600: '#CA8A04',
                },
                gold: {
                    400: '#FBBF24',
                    500: '#F59E0B',
                    600: '#D97706',
                },
            },
            boxShadow: {
                soft: '0 10px 40px -10px rgba(17, 24, 39, 0.08)',
                'glow-yellow': '0 10px 30px -5px rgba(255, 230, 0, 0.55)',
                'glow-dark': '0 10px 25px -5px rgba(17, 24, 39, 0.28)',
            },
        },
    },
    plugins: [],
};
