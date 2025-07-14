import { useState, useEffect } from "react";

type Post = {
    id: number;
    title: string;
    body: string;
};

export default function ApiWidget() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fullscreen, setFullscreen] = useState(false);

    const fetchPosts = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
            if (!res.ok) throw new Error("Failed to fetch posts");
            const data = await res.json();
            setPosts(data);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    return (
        <>
            {fullscreen && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                    onClick={() => setFullscreen(false)}
                />
            )}

            <div
                className={`${
                    fullscreen
                        ? "fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-2/3 h-[80%] z-50 bg-white rounded-xl shadow-xl p-6 flex flex-col transition-all duration-300"
                        : "bg-white rounded-t-[2px] rounded-b-none shadow p-4 flex flex-col h-92 transition-all duration-300 relative"
                }`}
            >
                <button
                    onClick={() => setFullscreen(!fullscreen)}
                    className="absolute top-3 right-3 z-20 text-gray-600 hover:text-black"
                    aria-label="Pantalla completa"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-6 h-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"
                        />
                    </svg>
                </button>

                <h2
                    className="text-xl tracking-tight text-gray-800 relative pl-4 mb-6
                    before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1
                    before:bg-blue-300 before:rounded"
                >
                    Posts from JSONPlaceholder
                </h2>

                {loading && <p className="text-sm text-gray-500">Loading...</p>}
                {error && <p className="text-sm text-red-500">{error}</p>}

                <ul className="flex-1 overflow-auto space-y-4 text-sm text-gray-800 px-1">
                    {posts.map((post) => (
                        <li key={post.id} className="border-b border-gray-100 pb-2">
                            <p className="font-semibold text-gray-900 mb-1 line-clamp-2">{post.title}</p>
                            <p className="text-gray-600 line-clamp-3">{post.body}</p>
                        </li>
                    ))}
                </ul>

                <button
                    onClick={fetchPosts}
                    disabled={loading}
                    className="mt-4 self-center bg-blue-400 text-white rounded px-4 py-1.5 text-sm hover:bg-blue-300 disabled:bg-gray-400 transition-colors"
                >
                    Recargar
                </button>
            </div>
        </>
    );
}
