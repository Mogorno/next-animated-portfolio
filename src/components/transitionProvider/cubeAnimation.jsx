'use client';

import { useBackgroundContext } from '@/lib/context/BackgroundContext';
import { usePageDirectionContext } from '@/lib/context/PageDirectionContext';
import { usePageTransitionContext } from '@/lib/context/PageTransitionContext';
import { MotionConfig, motion } from 'framer-motion';
import { useRef } from 'react';

const CubeAnimation = ({ children }) => {
    const { isRunning, animationStop, currentAnimation } =
        usePageTransitionContext();

    if (!isRunning) return children;

    const animation = useRef(!!currentAnimation && currentAnimation);

    const { direction, nextPage, title } = usePageDirectionContext();

    const { color } = useBackgroundContext();

    const currentBgColor = color.get('current');

    const transition = {
        duration: 0.5,
        ease: 'easeInOut',
    };

    const container = {
        style: {
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100vw',
            height: '100vh',
            overflow: 'hidden',
            perspective: '200vw',
        },
    };

    const face = {
        style: {
            width: '100vw',
            height: '100vh',
            overflow: 'hidden',
            position: 'absolute',
        },
    };

    const pageTitle = {
        title: nextPage ? nextPage.title : title,
        style: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',

            fontSize: 'clamp(10vw, 10vw, 1000vw)',
            color: 'white',
            textTransform: 'capitalize',
            fontWeight: 'bold',
            textShadow: `0 0 2vw white, 0 0 4vw white, 0 0 6vw ${currentBgColor}, 0 0 8vw ${currentBgColor}, 0 0 10vw ${currentBgColor}, 0 0 12vw ${currentBgColor}, 0 0 14vw ${currentBgColor}, 0 0 16vw ${currentBgColor}`,
            backgroundColor: 'black',

            translateZ: direction === 'introduce' ? '50vh' : '50vw',
        },
        variants: {
            primary: {
                introduce: {
                    opacity: 0,
                    filter: ['blur(0px)', 'blur(5px)'],
                },
                forward: {
                    opacity: 0,
                    filter: ['blur(0px)', 'blur(5px)'],
                },
                back: {
                    opacity: 0,
                    filter: ['blur(0px)', 'blur(5px)'],
                },
            },
            exit: {
                forward: {
                    opacity: [0, 1],
                    filter: ['blur(5px)', 'blur(0px)'],
                },
                back: {
                    opacity: [0, 1],
                    filter: ['blur(5px)', 'blur(0px)'],
                },
            },
        },
    };

    const content = {
        get style() {
            return this.styleVariants[
                !!currentAnimation ? currentAnimation : animation.current
            ][direction];
        },
        styleVariants: {
            primary: {
                introduce: {
                    rotateX: '90deg',
                    translateY: '-50vh',
                },
                forward: {
                    rotateY: '90deg',
                    translateX: '50vw',
                },
                back: {
                    rotateY: '-90deg',
                    translateX: '-50vw',
                },
            },
            exit: {
                forward: {
                    rotateY: '-90deg',
                    translateX: '-50vw',
                },
                back: {
                    rotateY: '90deg',
                    translateX: '50vw',
                },
            },
        },
        variants: {
            primary: {
                introduce: {
                    opacity: 1,
                    filter: ['blur(5px)', 'blur(0px)'],
                    backgroundColor: ['rgba(0,0,0,0.5)', 'rgba(0,0,0,0)'],
                },
                forward: {
                    opacity: 1,
                    filter: ['blur(5px)', 'blur(0px)'],
                    backgroundColor: ['rgba(0,0,0,0.5)', 'rgba(0,0,0,0)'],
                },
                back: {
                    opacity: 1,
                    filter: ['blur(5px)', 'blur(0px)'],
                    backgroundColor: ['rgba(0,0,0,0.5)', 'rgba(0,0,0,0)'],
                },
            },
            exit: {
                forward: {
                    opacity: [1, 0],
                    filter: ['blur(0px)', 'blur(5px)'],
                    backgroundColor: ['rgba(0,0,0,0)', 'rgba(0,0,0,0.5)'],
                },
                back: {
                    opacity: [1, 0],
                    filter: ['blur(0px)', 'blur(5px)'],
                    backgroundColor: ['rgba(0,0,0,0)', 'rgba(0,0,0,0.5)'],
                },
            },
        },
    };

    const cube = {
        style: {
            position: 'relative',
            width: '100vw',
            height: '100vh',
            transformStyle: 'preserve-3d',
            translateZ: '-50vw',
        },
        variants: {
            primary: {
                introduce: {
                    scale: [1, 0.5, 1],
                    rotateX: '-90deg',
                    translateZ: '-50vh',
                },
                forward: { scale: [1, 0.5, 1], rotateY: '-90deg' },
                back: { scale: [1, 0.5, 1], rotateY: '90deg' },
            },
            exit: {
                forward: { scale: [1, 0.5, 1], rotateY: ['90deg', '0deg'] },
                back: { scale: [1, 0.5, 1], rotateY: ['-90deg', '0deg'] },
            },
        },
    };

    return (
        <MotionConfig transition={transition} key={currentAnimation}>
            <div style={container.style}>
                <motion.div
                    onAnimationComplete={animationStop}
                    style={cube.style}
                    variants={cube.variants[currentAnimation]}
                    animate={direction}
                >
                    <motion.div
                        style={{ ...face.style, ...content.style }}
                        variants={content.variants[currentAnimation]}
                        animate={direction}
                    >
                        <MotionConfig transition={{ duration: 0, delay: 0 }}>
                            {children}
                        </MotionConfig>
                    </motion.div>
                    <motion.div
                        style={{ ...face.style, ...pageTitle.style }}
                        variants={pageTitle.variants[currentAnimation]}
                        animate={direction}
                    >
                        {pageTitle.title}
                    </motion.div>
                </motion.div>
            </div>
        </MotionConfig>
    );
};

export default CubeAnimation;
