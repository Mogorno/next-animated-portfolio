'use client';

import { useRef } from 'react';
import BiographySign from './biographySign';
import { motion, useInView } from 'framer-motion';

const Biography = () => {
    const ref = useRef(null);

    const isInView = useInView(ref);

    const containerVariants = {
        visible: {
            opacity: 1,
            transition: { duration: 1 },
        },
        hidden: { opacity: 0 },
    };

    const titleVariants = {
        visible: {
            x: '0vw',
            transition: { duration: 1 },
        },
        hidden: { x: '-10vw' },
    };
    return (
        <motion.div
            ref={ref}
            variants={containerVariants}
            animate={isInView ? 'visible' : 'hidden'}
            className="flex flex-col gap-12 justify-center layoutContainer opacity-0"
        >
            {/* Biography Title */}
            <motion.h1
                variants={titleVariants}
                animate={isInView ? 'visible' : 'hidden'}
                className="font-bold text-2xl"
            >
                Biography
            </motion.h1>
            {/* Biography Content */}
            <p className=" py-1">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo
                quae pariatur facere tempora laborum aut aperiam reprehenderit
                doloremque, saepe voluptas? Culpa corrupti officia nobis quaerat
                illo fuga sapiente modi deleniti.
            </p>

            {/* Biography Desc */}
            <span className="backdrop-blur-sm">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            </span>
            {/* Biography Sign */}
            <BiographySign />
            {/* Biography SVG */}
            <div></div>
        </motion.div>
    );
};

export default Biography;
