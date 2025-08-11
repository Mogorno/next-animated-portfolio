'use client';

import dynamic from 'next/dynamic';

const DefaultAnimation = dynamic(() => import('./defaultAnimation'));
const WaveAnimation = dynamic(() => import('./waveAnimation'));
const StairsAnimation = dynamic(() => import('./stairsAnimation'));
const CubeAnimation = dynamic(() => import('./cubeAnimation'));

const animationsList = {
    default: DefaultAnimation,
    wave: WaveAnimation,
    stairs: StairsAnimation,
    cube: CubeAnimation,
};

const TransitionProvider = ({ children, animation }) => {
    const DynamicAnimationComponent = animationsList[animation];

    return <DynamicAnimationComponent>{children}</DynamicAnimationComponent>;
};

export default TransitionProvider;
