import { usePathname } from 'next/navigation';
import { useCallback, useMemo, useRef, useState } from 'react';
import getPagesList from '../helpers/getPagesList';

// Get .env.local page values
const pages = getPagesList();

// Helper fn
const findPageByPathname = (pathname) => {
    return pages.find((page) => page.pathname === pathname) ?? null;
};

const usePageTransitionDirection = () => {
    const pathname = usePathname();

    const currentPathname = useRef(pathname);
    const [nextPathname, setNextPathname] = useState(pathname);

    let direction = 'introduce';

    const currentPage = useMemo(
        () => findPageByPathname(currentPathname.current),
        [currentPathname.current]
    );
    const nextPage = useMemo(
        () => findPageByPathname(nextPathname),
        [nextPathname]
    );

    if (currentPage.index !== nextPage.index)
        direction = currentPage.index > nextPage.index ? 'back' : 'forward';

    const setNextPagePathname = useCallback((pathname) => {
        setNextPathname((prev) => {
            currentPathname.current = prev;
            return pathname;
        });
    }, []);

    return { currentPage, nextPage, direction, setNextPagePathname };
};

export default usePageTransitionDirection;
