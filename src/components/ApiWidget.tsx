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
        <div className="bg-white rounded-t-[2px] rounded-b-none shadow p-4 flex flex-col h-128 overflow-auto">
            <h2 className="text-xl tracking-tight text-gray-800 relative pl-4 mb-6
        before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1
        before:bg-blue-300 before:rounded">
                Posts from JSONPlaceholder
            </h2>

            {loading && <p className="text-sm text-gray-500">Loading...</p>}
            {error && <p className="text-sm text-red-500">{error}</p>}

            {!loading && !error && (
                <ul className="space-y-4 text-sm text-gray-800 px-1">
                    {posts.map((post) => (
                        <li key={post.id} className="border-b border-gray-100 pb-2">
                            <p className="font-semibold text-gray-900 mb-1 line-clamp-2">{post.title}</p>
                            <p className="text-gray-600 line-clamp-3">{post.body}</p>
                        </li>
                    ))}
                </ul>
            )}

            <button
                onClick={fetchPosts}
                disabled={loading}
                className="mt-4 self-center bg-blue-400 text-white rounded px-4 py-1.5 text-sm hover:bg-blue-300 disabled:bg-gray-400 transition-colors"
            >
                Refresh
            </button>
        </div>
    );
}