'use client';
import { useEffect, useRef } from 'react';
import {
    motion,
    useAnimate,
    useMotionValue,
    useScroll,
    useTransform,
} from 'framer-motion';
import ScrollComponent from './scrollComponent';
import BooksContainer from './BooksContainer';
import ChainConnector from './chainConnector';

const createChain = (length = 1, size = 8, color = 'black') => {
    const chain = (index) => {
        if (index % 2 === 0) {
            return (
                <div
                    key={index}
                    style={{
                        height: `${size * 3}px`,
                        maxHeight: `${size * 3}px`,
                        minHeight: `${size * 3}px`,
                        width: `${size}px`,
                        maxWidth: `${size}px`,
                        minWidth: `${size}px`,
                        top: `-${size}px`,
                        position: 'relative',
                    }}
                >
                    <div
                        style={{
                            height: `${size * 5}px`,
                            width: `${size}px`,
                            position: 'absolute',
                            borderRadius: `${size * 1.5}px`,
                            backgroundColor: color,
                            boxShadow: `inset  ${
                                size / 10
                            }px 0px rgba(255, 255, 255, 0.2), inset -${
                                size / 10
                            }px 0px rgba(255, 255, 255, 0.6)`,
                            zIndex: 10,
                        }}
                    />
                </div>
            );
        } else {
            return (
                <div
                    key={index}
                    style={{
                        height: `${size * 3}px`,
                        maxHeight: `${size * 3}px`,
                        minHeight: `${size * 3}px`,
                        width: `${size}px`,
                        maxWidth: `${size}px`,
                        minWidth: `${size}px`,
                        outlineStyle: 'solid',
                        outlineWidth: `${size}px`,
                        outlineColor: color,
                        borderRadius: `${size}px`,
                        position: 'relative',
                        backgroundColor: 'transparent',
                    }}
                />
            );
        }
    };

    let chainComponent = [];

    for (let index = 0; index < length; index++) {
        chainComponent.push(chain(index));
    }

    const finalChainItem = chainComponent.reverse();

    return finalChainItem;
};

const DragContainer = ({
    scrollYProgress,
    size = 400,
    color = 'black',
    rotateSpeed = 90,
}) => {
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [45, -45]);
    const rotateBack = useTransform(x, [-200, 200], [45, -45]);

    const constraintsRef = useRef(null);
    const constraintsRef1 = useRef(null);

    const changeChainHeight = useTransform(
        scrollYProgress,
        [0, 1],
        ['0%', '50%']
    );

    const rotateFn = (multiplier) => {
        return useTransform(
            scrollYProgress,
            [0, 1],
            [0, rotateSpeed * multiplier]
        );
    };

    return (
        <div className="flex flex-col justify-center items-center flex-shrink-0 h-full w-full relative ">
            <div className="flex flex-col justify-center items-center w-full h-auto  top-0 z-50">
                <ScrollComponent
                    color={color}
                    rotateFn={rotateFn}
                    size={size}
                />
            </div>
            <motion.div
                animate={{ rotate: [5, -5, 5] }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
                style={{ transformOrigin: 'center top' }}
                className="h-full w-full "
                ref={constraintsRef}
            >
                <motion.div
                    drag
                    dragTransition={{
                        bounceStiffness: 1000,
                        bounceDamping: 20,
                    }}
                    dragElastic={0.2}
                    dragPropagation="true"
                    dragConstraints={constraintsRef}
                    style={{
                        x,
                        rotate,
                        transformOrigin: 'center top',
                    }}
                    className="flex flex-col justify-start items-center  flex-shrink-0 h-full w-full relative "
                >
                    <motion.div
                        style={{ height: changeChainHeight }}
                        className="relative w-full overflow-hidden"
                    >
                        <div className="absolute bottom-0 left-[50%] -translate-x-1/2">
                            <div className="flex flex-col items-center justify-center">
                                {createChain(15, size / 50, color)}
                                <ChainConnector
                                    color={color}
                                    size={size / 8}
                                    rotateFn={rotateFn}
                                />
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        animate={{ rotate: [10, -10, 10] }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                        style={{ transformOrigin: 'center top' }}
                        className="h-auto"
                        ref={constraintsRef1}
                    >
                        <motion.div
                            style={{
                                rotate: rotateBack,
                                transformOrigin: 'center top',
                            }}
                            drag
                            dragElastic={0}
                            dragTransition={{
                                bounceStiffness: 1000,
                                bounceDamping: 10,
                            }}
                            dragConstraints={constraintsRef1}
                        >
                            <BooksContainer
                                color={color}
                                size={size / 2}
                                rotateFn={rotateFn}
                            />
                        </motion.div>
                    </motion.div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default DragContainer;
