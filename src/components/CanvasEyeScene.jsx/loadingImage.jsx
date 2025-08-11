import Image from 'next/image';

const LoadingImage = () => {
    return (
        <Image
            src="/Mogo_DEV_EYE.png"
            alt="Mogo_DEV_EYE"
            className="object-cover"
            fill
        />
    );
};

export default LoadingImage;
