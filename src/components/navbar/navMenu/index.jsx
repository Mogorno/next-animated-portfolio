'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { capitalizeFirstLetter } from '@/lib/helpers/capitalizeFirstLetter';
import CustomLink from '@/components/customLink';

const NavMenu = ({ links, isOpen, handleIsOpenMenu }) => {
    const listStyle = {
        primary: {
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'black',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2rem',
            fontSize: '2.25rem',
            lineHeight: '2.5rem',
            zIndex: 30,
        },
        variants: {
            closed: {
                x: '100vw',
            },
            opened: {
                x: 0,
                transition: {
                    when: 'beforeChildren',
                    staggerChildren: 0.2,
                },
            },
        },
    };

    const listItemStyle = {
        primary: { position: 'relative' },
        variants: {
            default: {
                closed: {
                    x: -100,
                    opacity: 0,
                    scale: 0,
                },
                opened: {
                    x: 0,
                    opacity: 1,
                    scale: 1,
                },
            },
            active: {
                closed: {
                    x: -100,
                    opacity: 0,
                    scale: 0,
                },
                opened: {
                    x: 0,
                    opacity: 0.5,
                    scale: 0.9,
                },
            },
        },
        actions: {
            hover: {
                opacity: 1,
                scale: 1.1,
                fontWeight: 'normal',
            },
            tap: {
                opacity: 0.5,
                scale: 0.9,
                fontWeight: 'normal',
            },
            focus: {
                opacity: 1,
                scale: 1.1,
                fontWeight: 'bold',
            },
        },
    };

    const activeElementStyle = {
        primary: {
            borderRadius: '1rem',
            position: 'absolute',
            bottom: '-0.5rem',
            width: '100%',
            left: 0,
            right: 0,
            height: '0.25rem',
            backgroundColor: 'white',
            transformOrigin: 'center',
        },
        variants: {
            closed: {
                scaleX: 0,
            },
            opened: {
                scaleX: 1,
                transition: {
                    delay: 0.5,
                },
            },
        },
    };

    return (
        <AnimatePresence mode="wait">
            {isOpen && (
                <motion.div
                    style={listStyle.primary}
                    variants={listStyle.variants}
                    initial="closed"
                    animate="opened"
                    exit="closed"
                >
                    {links.map((link, index) => (
                        <motion.div
                            key={`menu-links-${index}`}
                            variants={
                                listItemStyle.variants[
                                    link.isActive ? 'active' : 'default'
                                ]
                            }
                            whileHover={
                                !link.isActive && listItemStyle.actions.hover
                            }
                            whileTap={
                                !link.isActive && listItemStyle.actions.tap
                            }
                            whileFocus={listItemStyle.actions.focus}
                            style={listItemStyle.primary}
                        >
                            <CustomLink
                                onClick={handleIsOpenMenu}
                                href={link.pathname}
                            >
                                {capitalizeFirstLetter(link.title)}
                            </CustomLink>
                            {link.isActive && (
                                <motion.div
                                    variants={activeElementStyle.variants}
                                    style={activeElementStyle.primary}
                                />
                            )}
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default NavMenu;
