import NewsCarousel from "@/components/NewsCarousel";
import { fetchRSS } from "@/lib/fetchRSS";
import DashboardGrid from "@/components/DashboardGrid";
import {useEffect} from "react";

type NewsItem = {
    title: string;
    link: string;
    pubDate: string;
    author: string;
    mediaUrl?: string;
    mediaDescription?: string;
};

type Props = {
    news: NewsItem[];
};

export default function Home({ news }: Props) {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div>
            <h1 className="text-2xl tracking-tight text-gray-800 relative
            before:absolute before:left-[2rem] before:top-0 before:bottom-0 before:w-1 before:bg-blue-300 before:rounded
            mb-8 pl-12">NPR Tech News Carousel</h1>
            <NewsCarousel news={news} />

            <h1 className="text-2xl tracking-tight text-gray-800 relative
            before:absolute before:left-[2rem] before:top-0 before:bottom-0 before:w-1 before:bg-blue-300 before:rounded
            my-8 pl-12">Dashboard Grid</h1>
            <div className="px-8">
                <DashboardGrid />
            </div>
        </div>
    );
}

export async function getServerSideProps() {
    const news = await fetchRSS();
    return { props: { news } };
}