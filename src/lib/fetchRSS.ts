import { NewsItem } from "@/types/news";
import * as cheerio from "cheerio";

const RSS_URL = "https://www.npr.org/rss/rss.php?id=1019";

export async function fetchRSS(): Promise<NewsItem[]> {
    const RSSParser = (await import("rss-parser")).default;
    const parser = new RSSParser();
    const feed = await parser.parseURL(RSS_URL);

    return feed.items.map((item) => {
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
}