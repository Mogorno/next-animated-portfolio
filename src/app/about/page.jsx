'use client';
import BookGearAnimatedSVG from '@/components/BookGearAnimatedSVG';
import { Biography, Experience, Skills } from '@/components/about';
import { useMainContainerRefContext } from '@/lib/context/MainContainerRefContext';
import { useWindowSize } from '@/lib/context/WindowSizeContext';
import {
    useScroll,
    motion,
    useTransform,
    useSpring,
    useWillChange,
    useMotionValue,
} from 'framer-motion';
import { useRef } from 'react';

const AboutPage = () => {
    const mainRef = useMainContainerRefContext();
    const { width } = useWindowSize();
    const { scrollYProgress, scrollY } = useScroll({ container: mainRef });

    const offsetValue = useTransform(scrollY, [0, 100], [0, 40]);
    const y = useSpring(offsetValue);

    return (
        <div className="h-fit">
            {/* Text Container*/}
            <div className="sticky h-0 top-0">
                <div className="relative">
                    <motion.div
                        className="absolute h-screen right-0 top-0 layoutContainer"
                        style={{
                            y,
                        }}
                    >
                        <BookGearAnimatedSVG
                            size={(width <= 768 ? width : 768) / 2}
                            scrollYProgress={scrollYProgress}
                        />
                    </motion.div>
                </div>
            </div>
            <div className="flex flex-col gap-24 md:gap-32 lg:gap-48 xl:gap-64">
                {/* Biography Container */}
                <Biography />
                {/* Skills Container */}
                <Skills />
                {/* EXPERIENCE Container */}
                <Experience />
            </div>
            {/* SVG Container */}
            <div></div>
        </div>
    );
};

export default AboutPage;
