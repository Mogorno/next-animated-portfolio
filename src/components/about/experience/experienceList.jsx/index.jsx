'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import ExperienceItem from './ExperienceItem';
import { useWindowSize } from '@/lib/context/WindowSizeContext';
import ProgressBar from './ProgressBar';

const EXPERIENCE_LIST = [
    {
        title: 'Junior JavaScript Engineer',
        description:
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolore alias sit non! Repudiandae, voluptatibus officiis!',
        date: '2019-2020',
        company: 'Apple',
    },
    {
        title: 'Middle JavaScript Engineer',
        description:
            'ROLEM Repudiandae, voluptatibus officiis! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolore alias sit non! Repudiandae, voluptatibus officiis!',
        date: '2020-2021',
        company: 'Microsoft',
    },
    {
        title: 'Senior JavaScript Engineer',
        description:
            'Dolore alias sit non! Repudiandae, voluptatibus officiis!',
        date: '2021-2024',
        company: 'Amazon',
    },
    {
        title: 'Junior JavaScript Engineer',
        description:
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolore alias sit non! Repudiandae, voluptatibus officiis!',
        date: '2019-2020',
        company: 'Apple',
    },
    {
        title: 'Middle JavaScript Engineer',
        description:
            'ROLEM Repudiandae, voluptatibus officiis! Lorem ipsum dolor sit amet, ROLEM Repudiandae, voluptatibus officiis! Lorem ipsum dolor sit amet,ROLEM Repudiandae, voluptatibus officiis! Lorem ipsum dolor sit amet,ROLEM Repudiandae, voluptatibus officiis! Lorem ipsum dolor sit amet,ROLEM Repudiandae, voluptatibus officiis! Lorem ipsum dolor sit amet,ROLEM Repudiandae, voluptatibus officiis! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolore alias sit non! Repudiandae, voluptatibus officiis!',
        date: '2020-2021',
        company: 'Microsoft',
    },
    {
        title: 'Senior JavaScript Engineer',
        description:
            'Dolore alias sit non! Repudiandae, voluptatibus officiis!',
        date: '2021-2024',
        company: 'Amazon',
    },
    {
        title: 'Junior JavaScript Engineer',
        description:
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolore alias sit non! Repudiandae, voluptatibus officiis!',
        date: '2019-2020',
        company: 'Apple',
    },
    {
        title: 'Middle JavaScript Engineer',
        description:
            'ROLEM Repudiandae, voluptatibus officiis! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolore alias sit non! Repudiandae, voluptatibus officiis!',
        date: '2020-2021',
        company: 'Microsoft',
    },
    {
        title: 'Senior JavaScript Engineer',
        description:
            'Dolore alias sit non! Repudiandae, voluptatibus officiis!',
        date: '2021-2024',
        company: 'Amazon',
    },
];

const ExperienceList = () => {
    const { width } = useWindowSize();

    const ref = useRef(null);

    const [heights, setHeights] = useState([]);

    const isWidescreen = width >= 768;

    useLayoutEffect(() => {
        const creatingLayoutHeight = (array = []) => {
            const lastIndex = array.length - 1;

            const result = [array[lastIndex]];

            for (let index = lastIndex - 1; index >= 0; index--) {
                const element = array[index];
                const sideElement = result[0];

                if (element > sideElement) {
                    result.unshift(element - sideElement);
                    continue;
                }

                result.unshift(element / 2);
                continue;
            }
            return result;
        };

        if (ref.current) {
            const items = ref.current.querySelectorAll(
                '[id^="experienceCard"]'
            );

            const heightsArray = Array.from(items).map(
                (item) => item.offsetHeight
            );

            if (isWidescreen) {
                const reduceHeight = creatingLayoutHeight(heightsArray);

                setHeights(reduceHeight);
            } else {
                setHeights(heightsArray.map((element) => element));
            }
        }
    }, [EXPERIENCE_LIST, isWidescreen]);

    return (
        <div
            ref={ref}
            className="flex flex-col justify-center relative gap-6 lg:gap-8 xl:gap-10 2xl:gap-12"
        >
            <ProgressBar isWidescreen={isWidescreen} />

            {EXPERIENCE_LIST.map((exp, index) => (
                <ExperienceItem
                    key={`${exp.title}-${index}`}
                    height={heights[index]}
                    item={exp}
                    id={index}
                    isWidescreen={isWidescreen}
                />
            ))}
        </div>
    );
};

export default ExperienceList;
