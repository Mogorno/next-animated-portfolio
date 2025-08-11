'use state';

import { useState } from 'react';
import { LayoutGroup, motion } from 'framer-motion';

const LogoItemWrapper = ({ children, isActive }) => {
    const backgroundStyles = {
        position: 'absolute',
        inset: 0,
        backgroundColor: 'white',
        borderRadius: '2px',
    };

    return (
        <div className="relative flex items-center justify-center w-1/2 rounded-sm text-white text-lg font-medium px-3 py-1">
            <span className="relative mix-blend-exclusion hover:opacity-75 hover:scale-110 active:scale-90 active:opacity-100 transition-all z-30">
                {children}
            </span>
            {isActive && (
                <motion.div
                    layoutId="underline"
                    transition={{ type: 'spring' }}
                    style={backgroundStyles}
                />
            )}
        </div>
    );
};

const NavLogo = () => {
    const [theme, setTheme] = useState('light');

    const handleSetTheme = () =>
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

    const isLightTheme = theme === 'light';

    return (
        <motion.button
            className="relative flex items-center rounded justify-center w-full h-full p-1.5 bg-black"
            onClick={handleSetTheme}
            title={`Theme: ${theme}\nMogo.dev`}
        >
            <LayoutGroup id="logo">
                <LogoItemWrapper isActive={isLightTheme}>Mogo</LogoItemWrapper>
                <div className="absolute bottom-1/4 w-2 aspect-square rounded-full overflow-hidden flex items-center justify-center mix-blend-difference bg-white z-30" />
                <LogoItemWrapper isActive={!isLightTheme}>deV</LogoItemWrapper>
            </LayoutGroup>
        </motion.button>
    );
};

export default NavLogo;
