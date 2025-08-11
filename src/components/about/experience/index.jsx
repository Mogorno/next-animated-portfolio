'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ExperienceList from './experienceList.jsx';

const Experience = () => {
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
            variants={containerVariants}
            animate={isInView ? 'visible' : 'hidden'}
            ref={ref}
            className="flex flex-col gap-12 justify-center max-w-screen overflow-hidden layoutContainer"
        >
            {/* EXPERIENCE Title */}
            <motion.h1 variants={titleVariants} className="font-bold text-2xl">
                EXPERIENCE
            </motion.h1>
            {/* EXPERIENCE List */}

            <ExperienceList />
        </motion.div>
    );
};

export default Experience;
