'use client';

import React, { createContext, useContext, useEffect } from 'react';
import { useScroll } from 'framer-motion';
import { useMainContainerRefContext } from './MainContainerRefContext';

// Create PageScrollContext
const PageScrollContext = createContext();

// Create hook usePageScrollContext
export const usePageScrollContext = () => useContext(PageScrollContext);

// Create PageScrollContext Provider
export const PageScrollProvider = ({ children }) => {
    const ref = useMainContainerRefContext();

    const scrollValues = useScroll({
        container: ref,
        layoutEffect: false,
    });

    return (
        <PageScrollContext.Provider value={scrollValues}>
            {children}
        </PageScrollContext.Provider>
    );
};
