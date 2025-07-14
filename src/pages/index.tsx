import NewsCarousel from "@/components/NewsCarousel";
import { fetchRSS } from "@/lib/fetchRSS";
import {useEffect} from "react";
import DashboardPage from "@/components/DashboardPage";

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
            <NewsCarousel news={news} />
            <div className="px-8">
                <DashboardPage />
            </div>
        </div>
    );
}

export async function getServerSideProps() {
    const news = await fetchRSS();
    return { props: { news } };
}