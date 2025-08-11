'use client';

import React, {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';
import getPagesList from '@/lib/helpers/getPagesList';
import { usePathname } from 'next/navigation';

// Get .env.local page values
const pages = getPagesList();

// Helper fn
const findPageByPathname = (pathname) => {
    return pages.find((page) => page.pathname === pathname) ?? null;
};

// Create PageDirectionContext
const PageDirectionContext = createContext();

// Create hook usePageDirectionContext
export const usePageDirectionContext = () => useContext(PageDirectionContext);

// Create PageDirection Provider
export const PageDirectionProvider = ({ children }) => {
    const pathname = usePathname();
    const prevPageRef = useRef(null);
    const currentPage = findPageByPathname(pathname);
    const [nextPage, setNextPage] = useState(null);

    const direction = useRef('introduce');

    useEffect(() => {
        prevPageRef.current = currentPage;
    }, [pathname]);

    const setNextPagePathname = (pathname) => {
        const page = findPageByPathname(pathname);
        setNextPage(page);
        if (!!page && currentPage.index !== page.index)
            direction.current =
                currentPage.index > page.index ? 'back' : 'forward';
    };

    const pageProps = {
        ...currentPage,
        prevPage: prevPageRef.current,
        nextPage: nextPage,
        direction: direction.current,
        setNextPagePathname,
    };

    return (
        <PageDirectionContext.Provider value={pageProps}>
            {children}
        </PageDirectionContext.Provider>
    );
};
