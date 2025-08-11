'use client';

import { useMainContainerRefContext } from '@/lib/context/MainContainerRefContext';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';

const ExperienceItem = ({
    item,
    id,
    height,
    isWidescreen,
    reverse = false,
}) => {
    const ref = useRef(null);

    const isLeft = (reverse ? id % 2 !== 0 : id % 2 === 0) && isWidescreen;

    const mainRef = useMainContainerRefContext();

    const { scrollYProgress } = useScroll({
        container: mainRef,
        target: ref,
        offset: ['start end', '1 1'],
    });

    const springScrollY = useSpring(scrollYProgress, {
        damping: 25,
        stiffness: 50,
    });

    const x = useTransform(
        springScrollY,
        [0, 1],
        [isLeft ? '-100%' : '100%', '0%']
    );

    const opacity = useSpring(scrollYProgress, {
        damping: 25,
        stiffness: 50,
    });

    const style = {
        container: {
            height: height,
            width: '100%',
            position: 'relative',
        },
        experienceCard: {
            ...(isLeft ? { left: 0 } : { right: 0 }),
            top: 0,
            width: isWidescreen ? '50%' : '100%',
            maxWidth: isWidescreen ? '50%' : '100%',
            position: 'absolute',
        },
        cardHead: {
            backgroundColor: 'black',
            position: 'relative',
            width: '100%',
            height: '2rem',
            zIndex: 10,

            ...(isLeft
                ? {
                      borderRadius: '1rem 1rem 1rem 0',
                      left: 0,
                  }
                : {
                      borderRadius: '1rem 1rem 0 1rem',
                      right: 0,
                  }),
        },
        cardHeadDate: {
            position: 'absolute',
            top: 0,
            ...(isLeft
                ? { right: '-10%' }
                : { left: isWidescreen ? '-10%' : '0%' }),

            height: '2rem',
            width: '20%',
            padding: '0.25rem',

            display: 'flex',

            justifyContent: 'center',
            alignItems: 'center',

            borderRadius: '1rem',
            border: '0.125rem solid black',
        },

        cardHeadButton: {
            width: '100%',
            height: '100%',

            color: 'white',
            fontSize: '1.25rem',
            fontWeight: 'bold',
            lineHeight: '1.75rem',

            transitionProperty: 'all',
            transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
            transitionDuration: '300ms',

            ...(isLeft
                ? {
                      borderRadius: '1rem 1rem 1rem 0',

                      paddingRight: '10%',
                  }
                : {
                      borderRadius: '1rem 1rem 0 1rem',

                      paddingLeft: '10%',
                  }),
        },
        cardBody: { position: 'relative' },
        cardBodyFigure: {
            position: 'absolute',
            top: 0,
            aspectRatio: '1/1',
            width: '1rem',
            backgroundColor: 'transparent',
            ...(isLeft
                ? {
                      left: isWidescreen ? '90%' : '85%',
                      borderTopLeftRadius: '9999px',
                      boxShadow: '-1rem -1rem 0 0.9rem black',
                  }
                : {
                      right: isWidescreen ? '90%' : '85%',
                      borderTopRightRadius: '9999px',
                      boxShadow: '1rem -1rem 0 0.9rem black',
                  }),
        },
        cardBodyContent: {
            width: isWidescreen ? '90%' : '85%',
            padding: '1rem',
            backgroundColor: 'black',
            borderRadius: '0 0 1rem 1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',

            ...(isLeft
                ? {
                      marginRight: 'auto',
                  }
                : {
                      marginLeft: 'auto',
                  }),
        },
        date: {
            backgroundColor: 'rgba(255, 255, 255, 0.3)',
            whiteSpace: 'nowrap',
            color: 'black',
            fontSize: 'clamp(0.5rem, 1.25vw, 10rem)',
            fontWeight: 'bolder',
            lineHeight: '1.5rem',
        },

        title: {
            textAlign: 'center',
            color: 'silver',
            fontSize: '1.25rem',
            fontWeight: 'bold',
            lineHeight: '1.75rem',
        },
        description: {
            textAlign: 'justify',
            color: 'gray',
            fontSize: '0.875rem',
            fontWeight: 'normal',
            lineHeight: '1.25rem',
        },
    };

    const button = {
        hover: {
            backgroundColor: 'rgba(255, 255, 255, 1)',
            color: 'black',
        },
        tap: {
            scale: 0.9,
            borderRadius: '1rem',
        },
        focus: { boxShadow: '0 0.25rem 1rem 0 rgba(255, 255, 255, 1)' },
    };

    return (
        <div style={style.container}>
            <div
                style={style.experienceCard}
                id={`experienceCard:${id}`}
                ref={ref}
            >
                <motion.div
                    style={{
                        x,
                        opacity,
                    }}
                >
                    <div style={style.cardHead}>
                        <motion.div
                            style={{
                                x,
                            }}
                        >
                            <span
                                style={{ ...style.cardHeadDate, ...style.date }}
                            >
                                {item.date}
                            </span>
                        </motion.div>
                        <motion.button
                            style={style.cardHeadButton}
                            variants={button}
                            whileHover="hover"
                            whileTap="tap"
                            whileFocus="focus"
                        >
                            {item.company}
                        </motion.button>
                    </div>
                    <div style={style.cardBody}>
                        <figure style={style.cardBodyFigure} />
                        <div style={style.cardBodyContent}>
                            <h2 style={style.title}>{item.title}</h2>
                            <p style={style.description}>{item.description}</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ExperienceItem;
