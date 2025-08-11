'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import GearBoxAnimatedSVG from './gearBoxAnimatedSVG';
import FirstChainAnimatedSVG from './firstChainAnimatedSVG';
import BooksBoxAnimatedSVG from './booksBoxAnimatedSVG';
import ChainContainer from './chainContainer';

const BookGearAnimatedSVG = ({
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
        ['0%', '60%']
    );

    const rotateFn = (multiplier) => {
        return useTransform(
            scrollYProgress,
            [0, 1],
            [0, rotateSpeed * multiplier]
        );
    };

    return (
        <motion.div
            initial={{ y: '-100vh' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col justify-center items-center flex-shrink-0 h-full w-full"
        >
            <GearBoxAnimatedSVG color={color} rotateFn={rotateFn} size={size} />
            <motion.div
                animate={{ rotate: [5, -5, 5] }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
                style={{
                    transformOrigin: 'center top',
                    height: '100%',
                    width: size / 50 + 'px',
                }}
                // className="h-full w-full "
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
                    <ChainContainer size={size} height={changeChainHeight} />
                    <FirstChainAnimatedSVG
                        color={color}
                        size={size / 8}
                        rotateFn={rotateFn}
                    />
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
                            <BooksBoxAnimatedSVG
                                color={color}
                                size={size / 2}
                                rotateFn={rotateFn}
                            />
                        </motion.div>
                    </motion.div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export default BookGearAnimatedSVG;
