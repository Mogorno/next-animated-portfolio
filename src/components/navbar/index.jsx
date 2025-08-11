'use client';

import { useState } from 'react';
import { LayoutGroup, motion, useMotionValueEvent } from 'framer-motion';
import NavLogo from './logo';
import NavLink from './navLink';
import NavButtonMenu from './buttonMenu';
import { usePathname } from 'next/navigation';
import { usePageScrollContext } from '@/lib/context/PageScrollContext';
import NavMenu from './navMenu';
import getPagesList from '@/lib/helpers/getPagesList';
import SocialLink from './socialLink';

const socialLinks = [
    { url: '/', title: 'GitHub', image: '/github.png' },
    { url: '/', title: 'Instagram', image: '/instagram.png' },
    { url: '/', title: 'Dribbble', image: '/dribbble.png' },
    { url: '/', title: 'FaceBook', image: '/facebook.png' },
    { url: '/', title: 'Pinterest', image: '/pinterest.png' },
    { url: '/', title: 'linkedIn', image: '/linkedin.png' },
];

const Navbar = () => {
    const { scrollY } = usePageScrollContext();
    const [isOpen, setIsOpen] = useState(false);
    const [scrollYValue, setScrollYValue] = useState(0);

    const pathname = usePathname();

    const position = isOpen
        ? 'default'
        : scrollYValue < 100
        ? 'default'
        : 'sticky';

    useMotionValueEvent(scrollY, 'change', (latest) => setScrollYValue(latest));

    const handleIsOpenMenu = () => setIsOpen((prev) => !prev);

    const pages = getPagesList();

    const links = pages.map((page) => {
        return {
            ...page,
            isActive: page.pathname === pathname ? true : false,
        };
    });

    const navVariants = {
        default: {
            height: '6rem',
            paddingTop: '3rem',
            marginTop: 0,
            overflowX: 'hidden',
            overflowY: 'visible',
        },
        sticky: {
            height: '3rem',
            paddingTop: '0',
            marginTop: '3rem',
            overflowX: 'visible',
            overflowY: 'visible',
        },
    };

    const containerVariants = {
        default: {
            backdropFilter: 'blur(0)',
            backgroundColor: 'rgba(255, 255, 255, 0)',
        },
        sticky: {
            backdropFilter: ['blur(0)', 'blur(0.25rem)'],
            backgroundColor: [
                'rgba(255, 255, 255, 0)',
                'rgba(255, 255, 255, 0.3)',
            ],
        },
    };

    return (
        <>
            {/* Navigation Menu*/}
            <NavMenu
                links={links}
                isOpen={isOpen}
                handleIsOpenMenu={handleIsOpenMenu}
            />
            {/* Navigation */}
            <nav
                style={navVariants[position]}
                className={'mb-12 top-0 left-0 right-0 w-full sticky z-40'}
            >
                {/* Container */}
                <motion.div
                    variants={containerVariants}
                    animate={position}
                    layoutId="underline"
                    className="flex items-center justify-between w-full h-12 py-1 px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48 text-xl"
                >
                    {/* Navigate Links */}
                    <div
                        className={`hidden md:flex gap-4 w-2/5 invert ${
                            isOpen && 'hidden'
                        }`}
                    >
                        <LayoutGroup id="Nav-Link">
                            {links.map((link) => (
                                <NavLink key={link.pathname} link={link} />
                            ))}
                        </LayoutGroup>
                    </div>
                    {/* Logo */}
                    <div
                        className={`md:hidden lg:flex xl:w-1/5 justify-center ${
                            isOpen && 'hidden'
                        }`}
                    >
                        <NavLogo href={links[0].pathname} />
                    </div>
                    {/* Social Links */}
                    <div
                        className={`hidden md:flex gap-4 w-2/5 justify-end ${
                            isOpen && 'hidden'
                        }`}
                    >
                        {socialLinks.map((link, index) => (
                            <SocialLink key={link.title + index} link={link} />
                        ))}
                    </div>
                    {/* Navigate Button */}
                    <div
                        className={`justify-end ml-auto ${
                            !isOpen && 'md:hidden'
                        }`}
                    >
                        <NavButtonMenu
                            isOpen={isOpen}
                            onClick={handleIsOpenMenu}
                        />
                    </div>
                </motion.div>
            </nav>
        </>
    );
};

export default Navbar;
