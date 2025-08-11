'use client';

import { usePageTransitionContext } from '@/lib/context/PageTransitionContext';
import LoadingImage from './loadingImage';
import { Suspense, lazy } from 'react';

const Spline = lazy(() => import('@splinetool/react-spline'));

const CanvasEyeScene = () => {
    const { inRunning } = usePageTransitionContext();

    return (
        <>
            {inRunning ? (
                <LoadingImage />
            ) : (
                <Suspense fallback={<LoadingImage />}>
                    <Spline scene="https://prod.spline.design/iF0yhn2Zxnc7Nqrv/scene.splinecode" />
                </Suspense>
            )}
        </>
    );
};

export default CanvasEyeScene;
