export default function IframeWidget() {
    return (
        <div className="bg-white rounded shadow p-4 h-128 overflow-hidden">
            <h2 className="text-xl tracking-tight text-gray-800 relative pl-4 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-blue-300 before:rounded mb-8">OpenAI Website</h2>
            <iframe
                src="https://openai.com"
                title="OpenAI"
                className="w-full h-full border-none"
                loading="lazy"
            />
        </div>
    );
}