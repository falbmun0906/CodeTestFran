import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import Image from "next/image";
import type { NewsItem } from "@/types/news";

type Props = {
    news: NewsItem[];
};

const isValidImage = (url: string | null | undefined): url is string => {
    return !!url && !url.includes("npr.org/include/images/tracking");
};

export default function NewsCarousel({ news }: Props) {
    const [sliderRef, slider] = useKeenSlider<HTMLDivElement>({
        mode: "snap",
        breakpoints: {
            "(min-width: 640px)": { slides: { perView: 1.5, spacing: 12 } },
            "(min-width: 768px)": { slides: { perView: 2.5, spacing: 12 } },
            "(min-width: 1024px)": { slides: { perView: 3.5, spacing: 12 } },
        },
        slides: { perView: 1, spacing: 12 },
    });

    return (
        <section>
            <h1 className="text-2xl tracking-tight text-gray-800 relative
            before:absolute before:left-[2rem] before:top-0 before:bottom-0 before:w-1 before:bg-blue-300 before:rounded
            mb-8 pl-12">NPR Tech News Carousel
            </h1>
            <div className="relative flex items-center">
                {/* Left arrow */}
                <button
                    onClick={() => slider.current?.prev()}
                    className="z-20 w-8 h-16 flex items-center justify-center text-gray-700 hover:text-[#2C63ae]"
                    aria-label="Scroll left"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                    >
                        <path d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                {/* Slider container with padding so arrows don’t cover content */}
                <div
                    ref={sliderRef}
                    className="keen-slider flex-1"
                    style={{ overflow: "hidden" }}
                >
                    {news.map((item, i) => (
                        <div
                            key={i}
                            className="keen-slider__slide max-w-xs w-full bg-white rounded-t-[2px] rounded-b-none shadow flex flex-col flex-shrink-0 scroll-snap-align-start"
                        >
                            <div className="relative w-full h-48 rounded-t-[2px] overflow-hidden mb-2">
                                <Image
                                    src={isValidImage(item.mediaUrl) ? item.mediaUrl : "/npr-logo.png"}
                                    alt={item.mediaDescription ?? "News image"}
                                    fill
                                    style={{
                                        objectFit: isValidImage(item.mediaUrl) ? "cover" : "contain",
                                    }}
                                    sizes="(max-width: 768px) 100vw, 320px"
                                    loading="lazy"
                                />
                            </div>

                            <div className="px-4 text-sm text-gray-500 mb-1">
                                {item.section || item.author || "Unknown"}
                            </div>

                            <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 block text-lg font-semibold text-gray-900 mb-2 transition-colors duration-300 hover:text-[#2C63ae] line-clamp-2"
                            >
                                {item.title}
                            </a>

                            <div className="px-4 text-xs text-gray-400 mb-4">
                                {new Date(item.pubDate).toLocaleString()}
                            </div>

                            {item.mediaDescription && (
                                <div className="px-4 text-xs text-gray-500 mb-4 line-clamp-3">
                                    {item.mediaDescription}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Right arrow */}
                <button
                    onClick={() => slider.current?.next()}
                    className="z-20 w-8 h-16 flex items-center justify-center text-gray-700 hover:text-[#2C63ae]"
                    aria-label="Scroll right"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                    >
                        <path d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </section>
    );
}