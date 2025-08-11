import Image from 'next/image';

const Homepage = () => {
    return (
        <div className="h-[calc(100vh-9rem)] w-full flex flex-col lg:flex-row px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48">
            {/* Image */}
            <div className="h-1/2 lg:h-full lg:w-1/2 relative ">
                <Image
                    className="object-contain"
                    src={'/hero.png'}
                    alt="Hero"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>
            {/* Text */}
            <div className="h-1/2 lg:h-full lg:w-1/2 flex flex-col gap-2 sm:gap-4 lg:gap-8 items-center justify-center">
                {/* Title */}
                <h1 className="text-2xl sm:text-4xl lg:text-6xl font-bold">
                    Lorem ipsum dolor sit amet consectetur.
                </h1>
                {/* Desc */}
                <div></div>
                <p className="text-sm sm:text-md md:text-lg lg:text-xl">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Sunt, est repellendus cum possimus incidunt quo similique
                    hic repellat facere molestias. Perferendis repellat sed,
                    iste quibusdam consequuntur reprehenderit voluptate iure
                    non? Lorem ipsum dolor sit amet consectetur adipisicing
                </p>
                {/* Buttons */}
                <div className="p-1 flex justify-center lg:justify-start gap-4 w-full">
                    <button className="px-4 py-2 lg:py-4 rounded-lg ring-1 ring-black bg-black text-white">
                        View My Work
                    </button>
                    <button className="px-4 py-2 lg:py-4 rounded-lg ring-1 ring-black">
                        Contact Me
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Homepage;
