import NewsCarousel from "@/components/NewsCarousel";
import Layout from "@/components/Layout";
import { fetchRSS } from "@/lib/fetchRSS";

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
    return (
        <div>
            <h1 className={`text-xl tracking-tight text-gray-800 relative pl-4 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-blue-300 before:rounded mb-8`}>NPR Tech News Carousel</h1>
            <NewsCarousel news={news} />
        </div>
    );
}

export async function getServerSideProps() {
    const news = await fetchRSS();
    return { props: { news } };
}