'use client';

import { useRef } from 'react';
import SkillsItem from './skillsItem';
import { motion, useInView } from 'framer-motion';

const skillList = [
    'TypeScript',
    'React.js',
    'Next.js',
    'SCSS',
    'Tailwind CSS',
    'Node.js',
    'Express.js',
    'Redux',
    'Framer Motion',
    'Webpack',
];

const Skills = () => {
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

    const skillsVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                when: 'beforeChildren',
                staggerChildren: 0.1,
            },
        },
    };

    return (
        <motion.div
            variants={containerVariants}
            animate={isInView ? 'visible' : 'hidden'}
            ref={ref}
            className="flex flex-col gap-12 justify-center layoutContainer opacity-0"
        >
            {/* Skills Title */}
            <motion.h1
                variants={titleVariants}
                animate={isInView ? 'visible' : 'hidden'}
                className="font-bold text-2xl"
            >
                Skills
            </motion.h1>
            {/* Skill List */}
            <motion.ul
                variants={skillsVariants}
                animate={isInView ? 'visible' : 'hidden'}
                className="flex flex-wrap gap-4"
            >
                {/* Skill List Item */}
                {skillList.map((skill, index) => (
                    <SkillsItem key={`${skill}-${index}`} skill={skill} />
                ))}
            </motion.ul>
        </motion.div>
    );
};

export default Skills;
