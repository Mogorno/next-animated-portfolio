import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const usePrevPathname = () => {
    const pathname = usePathname();

    const ref = useRef(null);

    useEffect(() => {
        ref.current = pathname;
    }, [pathname]);

    return { prevPathname: ref.current, currentPathname: pathname };
};

export default usePrevPathname;
