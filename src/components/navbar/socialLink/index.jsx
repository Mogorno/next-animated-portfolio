import Image from 'next/image';
import Link from 'next/link';

const SocialLink = ({ link }) => {
    if (Object.keys(link).length === 0) throw new Error('Link data is empty.');

    return (
        <Link
            className="hover:opacity-80 hover:scale-110 active:opacity-100 active:scale-90 transition-all"
            title={link.title}
            href={link.url}
        >
            <Image src={link.image} alt={link.title} width={24} height={24} />
        </Link>
    );
};

export default SocialLink;
