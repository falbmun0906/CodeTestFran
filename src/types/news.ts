export type NewsItem = {
    section?: string;
    title: string;
    pubDate: string;
    author?: string;
    authorImg?: string;
    image?: string;
    imageCaption?: string;
    link: string;
    mediaUrl?: string | null;
    mediaDescription?: string | null;
};