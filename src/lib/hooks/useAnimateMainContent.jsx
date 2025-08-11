import { useEffect, useState } from 'react';

export const useBackgroundRef = (componentRef) => {
    const [scope, animate] = useAnimate();

    useEffect(() => {
        const animation = async () => {
            await animate(scope.current, { x: '100%' });
            animate('li', { opacity: 1 });
        };

        animation();
    }, []);
};
