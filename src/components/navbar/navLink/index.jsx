'use client';

import { motion } from 'framer-motion';
import { capitalizeFirstLetter } from '@/lib/helpers/capitalizeFirstLetter';
import CustomLink from '@/components/customLink';

const NavLink = ({ link }) => {
    if (Object.keys(link).length === 0) throw new Error('Link data is empty.');

    const backgroundStyles = {
        position: 'absolute',
        inset: 0,
        backgroundColor: 'white',
        borderRadius: '4px',
    };

    return (
        <CustomLink
            href={link.pathname}
            title={`Go to ${link.title} page`}
            className="relative rounded text-white text-lg font-medium px-2 py-1"
        >
            {link.isActive && (
                <motion.div
                    layoutId="underline"
                    transition={{ type: 'spring' }}
                    style={backgroundStyles}
                />
            )}
            <span
                className={`${
                    link.isActive
                        ? 'hover:opacity-50 active:opacity-100 active:scale-90'
                        : 'hover:scale-110  active:opacity-50 active:scale-90'
                } relative flex items-center justify-center mix-blend-difference z-30 transition-all`}
            >
                {capitalizeFirstLetter(link.title)}
            </span>
        </CustomLink>
    );
};

export default NavLink;
