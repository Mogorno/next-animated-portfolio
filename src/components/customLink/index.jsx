'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { usePageDirectionContext } from '@/lib/context/PageDirectionContext';
import { usePageTransitionContext } from '@/lib/context/PageTransitionContext';

const CustomLink = ({ onClick, ...props }) => {
    const router = useRouter();
    const { pathname, setNextPagePathname } = usePageDirectionContext();
    const { animationTrigger } = usePageTransitionContext();

    const handleClick = (e) => {
        e.preventDefault();

        if (onClick) onClick(e);

        if (!props && !props.href)
            throw new Error('CustomLink required href props!');

        if (pathname === props.href) {
            return;
        }

        router.prefetch(props.href);
        setNextPagePathname(props.href);
        animationTrigger(() => router.push(props.href));
    };

    return <Link {...props} onClick={handleClick}></Link>;
};

export default CustomLink;
