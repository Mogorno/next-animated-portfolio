'use client';

import React, { createContext, useContext } from 'react';
import { useBackgroundColor } from '../hooks/useBackgroundColor';
import {
    motion,
    useMotionTemplate,
    useTransform,
    useSpring,
} from 'framer-motion';
import { usePageScrollContext } from './PageScrollContext';

// Create BackgroundContext
const BackgroundContext = createContext();

// Create hook useBackgroundContext
export const useBackgroundContext = () => useContext(BackgroundContext);

// Create BackgroundContext Provider
export const BackgroundProvider = ({ children }) => {
    const color = useBackgroundColor();
    const { scrollYProgress } = usePageScrollContext();

    const springScrollY = useSpring(scrollYProgress, {
        damping: 10,
        stiffness: 10,
    });

    const motionScrollValueY = useTransform(
        springScrollY,
        [1, 0],
        ['100%', '0%']
    );

    const backgroundImage = useMotionTemplate`radial-gradient(150% 150% at 50% ${motionScrollValueY}, white, ${color})`;

    const bgStyles = {
        top: 0,
        left: 0,
        position: 'fixed',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        zIndex: -100,
        background: 'white',
        pointerEvents: 'none',
        backgroundImage,
    };

    return (
        <BackgroundContext.Provider value={{ color }}>
            <motion.div style={bgStyles} />
            {children}
        </BackgroundContext.Provider>
    );
};
