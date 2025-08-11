'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const data = [
    { text: 'Some text1', id: 1 },
    { text: 'Some text2', id: 2 },
    { text: 'Some text3', id: 3 },
];

const AnimatedRenderComponent = () => {
    const [active, setActive] = useState(true);
    return (
        <div>
            <button
                onClick={() => setActive((prev) => !prev)}
                className="bg-red-900 text-white p-3 rounded hover:bg-red-400 hover:text-black transition-all"
            >
                Change state
            </button>
            <div>
                <AnimatePresence>
                    {active &&
                        data.map((item, index) => (
                            <Item
                                key={`${index}-${item.id}`}
                                text={item.text}
                            />
                        ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default AnimatedRenderComponent;

const Item = ({ text, index }) => {
    return (
        <motion.div
            key={`Anim-${index}`}
            initial={{
                height: '0px',
                opacity: 0,
                scale: 0.9,
                y: -20,
            }}
            animate={{
                height: '200px',
                opacity: 1,
                scale: 1,
                y: 0,
            }}
            exit={{
                height: '0px',
                opacity: 0,
                scale: 0.9,
                y: -20,
                transition: { duration: 1 },
            }}
            className=" bg-slate-700"
        >
            {text}
        </motion.div>
    );
};
