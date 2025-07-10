import NewsCarousel from "@/components/NewsCarousel";
import * as cheerio from "cheerio";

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
    const RSSParser = (await import("rss-parser")).default;
    const parser = new RSSParser();
    const feed = await parser.parseURL("https://www.npr.org/rss/rss.php?id=1019");

    const news = feed.items.map((item) => {
        const html = item["content:encoded"] || "";
        const $ = cheerio.load(html);
        const mediaUrl = $("img").first().attr("src") || null;
        const mediaDescription = $("img").first().attr("alt") || null;

        return {
            title: item.title || "No title",
            link: item.link || "#",
            pubDate: item.pubDate || new Date().toISOString(),
            author: item.creator || item["dc:creator"] || "Unknown author",
            mediaUrl,
            mediaDescription,
        };
    });

    return { props: { news } };
}