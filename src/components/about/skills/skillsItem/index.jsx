'use client';

import { motion } from 'framer-motion';

const SkillsItem = ({ skill }) => {
    const variants = {
        visible: { opacity: 1, y: '0vh', transition: { ease: 'easeInOut' } },
        hidden: { opacity: 0, y: '-10vh' },
    };
    return (
        <motion.li
            variants={variants}
            className="rounded opacity-0 p-2 text-sm cursor-pointer bg-black text-white hover:bg-transparent hover:text-black transition-all"
        >
            {skill}
        </motion.li>
    );
};

export default SkillsItem;
