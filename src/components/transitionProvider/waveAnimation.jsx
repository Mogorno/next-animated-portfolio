'use client';

import { usePageDirectionContext } from '@/lib/context/PageDirectionContext';
import { usePageTransitionContext } from '@/lib/context/PageTransitionContext';
import { MotionConfig, motion } from 'framer-motion';

const WaveAnimation = ({ children }) => {
    const { isRunning, animationStop, currentAnimation } =
        usePageTransitionContext();

    if (!isRunning) return children;

    const { direction, nextPage, title } = usePageDirectionContext();

    const transition = {
        duration: 1,
    };

    const pageTitle = {
        title: nextPage ? nextPage.title : title,
        style: {
            top: 0,
            position: 'fixed',
            width: '100%',
            height: '100%',
            zIndex: 9999,
            color: 'white',
            fontSize: '1000%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            textTransform: 'capitalize',
        },
        variants: {
            primary: {
                introduce: { y: '-100vh', opacity: 0 },
                forward: { x: '100vw', opacity: 0 },
                back: { x: '-100vw', opacity: 0 },
            },
            exit: {
                forward: { x: ['-100vw', '0vw'], opacity: [0, 1] },
                back: { x: ['100vw', '0vw'], opacity: [0, 1] },
            },
        },
    };

    const container = {
        style: {
            top: 0,
            width: '100vw',
            height: '100vh',
            position: 'fixed',
            backgroundColor: 'black',
            zIndex: 100,
        },
        variants: {
            primary: {
                introduce: {
                    height: 0,
                    borderRadius: '0% 0% 100% 100%',
                },
                forward: {
                    right: 0,
                    width: ['100vw', '0vw'],
                    borderRadius: '100% 0% 0% 100%',
                },
                back: {
                    left: 0,
                    width: ['100vw', '0vw'],
                    borderRadius: '0% 100% 100% 0%',
                },
            },
            exit: {
                forward: {
                    left: 0,
                    width: ['0vw', '100vw'],
                    borderRadius: ['0% 100% 100% 0%', '0% 0% 0% 0%'],
                },
                back: {
                    right: 0,
                    width: ['0vw', '100vw'],
                    borderRadius: ['100% 0% 0% 100%', '0% 0% 0% 0%'],
                },
            },
        },
    };

    const content = {
        variants: {
            primary: {
                introduce: { y: ['100vh', '0vh'] },
                forward: { x: ['-100vw', '0vw'] },
                back: { x: ['100vw', '0vw'] },
            },
            exit: {
                forward: { x: ['0vw', '100vw'] },
                back: { x: ['0vw', '-100vw'] },
            },
        },
        style: {
            position: 'fixed',
            width: '100vw',
            height: '150vh',
        },
    };

    return (
        <MotionConfig transition={transition} key={currentAnimation}>
            <motion.div
                style={pageTitle.style}
                variants={pageTitle.variants[currentAnimation]}
                animate={direction}
            >
                {pageTitle.title}
            </motion.div>
            <motion.div
                onAnimationComplete={animationStop}
                style={container.style}
                animate={direction}
                variants={container.variants[currentAnimation]}
            />
            <motion.div
                style={content.style}
                variants={content.variants[currentAnimation]}
                animate={direction}
            >
                {children}
            </motion.div>
        </MotionConfig>
    );
};

export default WaveAnimation;
