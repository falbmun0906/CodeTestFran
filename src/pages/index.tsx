import NewsCarousel from "@/components/NewsCarousel";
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
        <main className="min-h-screen bg-gray-50 p-8">
            <h1 className="text-3xl font-bold mb-6">NPR Tech News Carousel</h1>
            <NewsCarousel news={news} />
        </main>
    );
}

export async function getServerSideProps() {
    const news = await fetchRSS();
    return { props: { news } };
}