'use client';

import { useMotionValue, useScroll } from 'framer-motion';
import React, {
    createContext,
    useContext,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from 'react';

// Create MainContainerRefContext
const MainContainerRefContext = createContext();

// Create hook useMainContainerRefContext
export const useMainContainerRefContext = () =>
    useContext(MainContainerRefContext);

// Create MainContainerRefContext Provider
export const MainContainerRefProvider = ({ children }) => {
    const ref = useRef(null);

    const mainStyles = {
        overflow: 'auto',
        height: '100%',
        width: '100%',
        background: 'transparent',
        scrollbarWidth: 'thin',
        scrollbarColor: 'black transparent',
        scrollBehavior: 'smooth',
    };

    return (
        <MainContainerRefContext.Provider value={ref}>
            <main ref={ref} style={mainStyles}>
                {children}
            </main>
        </MainContainerRefContext.Provider>
    );
};
