'use client';
import { motion } from 'framer-motion';

const NavButtonMenu = ({ isOpen, ...props }) => {
    const topVariants = {
        closed: { rotate: 0 },
        opened: { rotate: 45, backgroundColor: 'rgb(255,255,255)' },
    };
    const centerVariants = {
        closed: { opacity: 1 },
        opened: { opacity: 0, rotate: 180 },
    };
    const bottomVariants = {
        closed: { rotate: 0 },
        opened: { rotate: -45, backgroundColor: 'rgb(255,255,255)' },
    };

    return (
        <button
            className="w-10 h-8 flex flex-col justify-between z-50 relative"
            {...props}
        >
            <motion.div
                key="button-top-item"
                variants={topVariants}
                animate={isOpen ? 'opened' : 'closed'}
                className="w-10 h-1 bg-black rounded origin-left"
            />
            <motion.div
                key="button-center-item"
                variants={centerVariants}
                animate={isOpen ? 'opened' : 'closed'}
                className="w-10 h-1 bg-black rounded"
            />
            <motion.div
                key="button-bottom-item"
                variants={bottomVariants}
                animate={isOpen ? 'opened' : 'closed'}
                className="w-10 h-1 bg-black rounded origin-left"
            />
        </button>
    );
};

export default NavButtonMenu;
