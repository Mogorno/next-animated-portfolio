'use client';

import { usePageDirectionContext } from '@/lib/context/PageDirectionContext';
import { usePageTransitionContext } from '@/lib/context/PageTransitionContext';
import { MotionConfig, motion } from 'framer-motion';

const StairsAnimation = ({ children }) => {
    const { isRunning, animationStop, currentAnimation } =
        usePageTransitionContext();

    if (!isRunning) return children;

    const { direction, nextPage, title } = usePageDirectionContext();

    const transition = {
        duration: 0.5,
    };

    const pillarsNumber = 4;

    const container = {
        style: {
            top: 0,
            position: 'fixed',
            display: 'flex',
            width: '100vw',
            height: '100vh',
            zIndex: 100,
        },
        transition: {
            when: 'beforeChildren',
            staggerChildren: transition.duration / 4,
        },
    };

    const pillar = {
        style: (index) => {
            return {
                backgroundColor: 'black',
                height: '100%',
                flexGrow:
                    direction === 'back' ? index + 1 : pillarsNumber - index,
            };
        },
        variants: {
            exit: {
                initial: { height: '0vh' },
                animate: {
                    height: '100vh',
                },
            },
            primary: {
                initial: {
                    height: '100vh',
                },
                animate: {
                    height: '0vh',
                },
            },
        },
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
                initial: {
                    y: '0',
                    opacity: 1,
                },
                animate: {
                    y: '-100vh',
                    opacity: 0,
                },
            },
            exit: {
                initial: {
                    y: '-100vh',
                    opacity: 0,
                },
                animate: {
                    y: '0',
                    opacity: 1,
                },
            },
        },
    };

    const content = {
        variants: {
            primary: {
                initial: {
                    y: '100vh',
                },
                animate: {
                    y: '0vh',
                },
            },
            exit: {
                initial: {
                    y: '0vh',
                },
                animate: {
                    y: '100vh',
                },
            },
        },
        style: {
            position: 'fixed',
            width: '100vw',
            height: '100vh',
        },
    };

    return (
        <MotionConfig transition={transition} key={currentAnimation}>
            <motion.div
                style={pageTitle.style}
                variants={pageTitle.variants[currentAnimation]}
                initial="initial"
                animate="animate"
            >
                {pageTitle.title}
            </motion.div>
            <motion.ul
                transition={container.transition}
                style={container.style}
                initial="initial"
                animate="animate"
                onAnimationComplete={animationStop}
            >
                {[...Array(pillarsNumber)].map((_, index) => (
                    <motion.li
                        key={'pillar-index-' + index}
                        style={pillar.style(index)}
                        variants={pillar.variants[currentAnimation]}
                    />
                ))}
            </motion.ul>
            <motion.div
                style={content.style}
                variants={content.variants[currentAnimation]}
                initial="initial"
                animate="animate"
            >
                {children}
            </motion.div>
        </MotionConfig>
    );
};

export default StairsAnimation;
