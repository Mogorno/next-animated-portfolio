'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

const WindowSizeContext = createContext();

export const WindowSizeProvider = ({ children }) => {
    const [windowSize, setWindowSize] = useState({
        width: undefined,
        height: undefined,
    });

    useEffect(() => {
        function handleResize() {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        }

        window.addEventListener('resize', handleResize);

        handleResize();

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <WindowSizeContext.Provider value={windowSize}>
            {children}
        </WindowSizeContext.Provider>
    );
};

export const useWindowSize = () => useContext(WindowSizeContext);
