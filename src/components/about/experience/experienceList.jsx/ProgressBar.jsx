'use client';

import { useMainContainerRefContext } from '@/lib/context/MainContainerRefContext';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';

const ProgressBar = ({ isWidescreen }) => {
    const ref = useRef(null);
    const mainRef = useMainContainerRefContext();

    const { scrollYProgress } = useScroll({
        container: mainRef,
        target: ref,
        axis: 'y',
        offset: ['start center', 'end end'],
    });

    const springScrollY = useSpring(scrollYProgress, {
        damping: 25,
        stiffness: 50,
    });

    const height = useTransform(springScrollY, [1, 0], ['100%', '5%']);

    const containerStyle = {
        position: 'absolute',
        top: 0,
        left: isWidescreen ? '50%' : 0,
        transform: isWidescreen ? 'translateX(-50%)' : 'translateX(0%)',
        height: '100%',
        width: isWidescreen ? '5%' : '10%',
        overflow: 'hidden',
    };

    const progressStyle = {
        position: 'absolute',
        top: 0,
        height,
        width: '100%',
        borderRadius: '1rem',
        backgroundColor: 'black',
    };

    return (
        <figure ref={ref} style={containerStyle}>
            <motion.span style={progressStyle} />
        </figure>
    );
};

export default ProgressBar;
