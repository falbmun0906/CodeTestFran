import IframeWidget from "./IframeWidget";
import ApiWidget from "./ApiWidget";

export default function DashboardGrid() {
    return (
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <IframeWidget />
            <ApiWidget />
            <div className="bg-gray-100 rounded shadow p-4 flex items-center justify-center text-gray-400">
                Placeholder
            </div>
            <div className="bg-gray-100 rounded shadow p-4 flex items-center justify-center text-gray-400">
                Placeholder
            </div>
        </section>
    );
}