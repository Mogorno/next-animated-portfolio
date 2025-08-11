import { useEffect } from 'react';
import { animate, useMotionValue } from 'framer-motion';

const LIGHT_THEME_COLORS = [
    '#dbebf0',
    '#ffe5d7',
    '#b1d0f3',
    '#ffe5d7',
    '#b1d0f3',
];
const DARK_THEME_COLORS = [
    '#1f2b41',
    '#372d61',
    '#573040',
    '#0a0b0e',
    '#1c222a',
];

export const useBackgroundColor = (theme = 'light') => {
    const isLight = theme === 'light';
    const themeColors = isLight ? DARK_THEME_COLORS : LIGHT_THEME_COLORS;

    const color = useMotionValue(themeColors[0]);

    useEffect(() => {
        const animation = animate(color, themeColors, {
            ease: 'easeInOut',
            duration: 10,
            repeat: Infinity,
            repeatType: 'minor',
        });

        return () => {
            animation.stop();
        };
    }, []);

    return color;
};
