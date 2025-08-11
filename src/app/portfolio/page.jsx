'use client';
import { useRef, useState, useEffect } from 'react';

const PortfolioPage = () => {
    const refItem = useRef(null);

    const [data, setData] = useState(5);

    const onIntersection = (entries) => {
        if (entries[0].isIntersecting) {
            setData((prev) => prev + 5);
        }
    };
    const arr = [...Array(data)];
    useEffect(() => {
        const observer = new IntersectionObserver(onIntersection);
        if (observer && refItem.current) {
            observer.observe(refItem.current);
        }
    }, [data]);

    return (
        <div className="flex flex-col items-center">
            <h1>Content</h1>
            <div>
                {arr.map((item, index) => (
                    <div
                        ref={index === arr.length - 1 ? refItem : undefined}
                        key={index}
                        className="w-full h-10 p-10 flex items-center justify-center"
                    >
                        {index === arr.length - 1
                            ? 'Loading...'
                            : 'Some info' + index}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PortfolioPage;
