import Image from "next/image";

type NewsItem = {
    section?: string;
    title: string;
    pubDate: string;
    author?: string;
    authorImg?: string;
    image?: string;
    imageCaption?: string;
    link: string;
    mediaUrl?: string;
    mediaDescription?: string;
};

type Props = {
    news: NewsItem[];
};

const isValidImage = (url?: string) => {
    if (!url) return false;
    return !url.includes("npr.org/include/images/tracking");
    }

export default function NewsCarousel({ news }: Props) {
    return (
        <div className="flex space-x-6 overflow-x-auto p-6 bg-white rounded shadow">
            {news.map((item, i) => (
                <div
                    key={i}
                    className="snap-start flex-shrink-0 w-80 bg-gray-50 rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col"
                >

                    {isValidImage(item.mediaUrl) ? (
                        <div className="relative w-full h-48 rounded overflow-hidden mb-2">
                            <Image
                                src={item.mediaUrl!}
                                alt={item.mediaDescription || "News image"}
                                fill
                                loading="lazy"
                                style={{ objectFit: "cover" }}
                                sizes="(max-width: 768px) 100vw, 320px"
                            />
                        </div>
                    ) : (
                        <div className="relative w-full h-20 mb-4">
                            <Image
                                src="/npr-logo.png"
                                alt="NPR Logo"
                                fill
                                style={{ objectFit: "contain" }}
                            />
                        </div>
                    )}

                    <div className="text-sm text-gray-500 mb-1">{item.section || item.author || "Unknown"}</div>

                    <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-lg font-semibold text-gray-900 mb-2 transition-colors duration-300 hover:text-[#2C63ae] line-clamp-2"
                    >
                        {item.title}
                    </a>

                    <div className="text-xs text-gray-400 mb-4">
                        {new Date(item.pubDate).toLocaleString()}
                    </div>



                    {item.mediaDescription && (
                        <div className="text-xs text-gray-500 mb-4 line-clamp-5">{item.mediaDescription}</div>
                    )}
                </div>
            ))}
        </div>
    );
}
