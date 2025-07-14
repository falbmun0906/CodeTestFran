import IframeWidget from "./IframeWidget";
import ApiWidget from "./ApiWidget";
import WeatherWidget from "@/components/WeatherWidget";
import QuizWidget from "@/components/QuizWidget";

type DashboardGridProps = {
    gridSize: number;
};

export default function DashboardGrid({ gridSize }: DashboardGridProps) {
    const components = [
        <IframeWidget key="iframe" />,
        <ApiWidget key="api" />,
        <QuizWidget key="quiz" />,
        <WeatherWidget key="weather" />,
    ];

    const totalCells = gridSize * gridSize;
    const cells = [];

    if (gridSize === 1) {
        // Mostrar todos en columna vertical
        return (
            <section className="grid grid-cols-1 gap-6">
                {components.map((comp, i) => (
                    <div key={i}>{comp}</div>
                ))}
            </section>
        );
    }

    for (let i = 0; i < totalCells; i++) {
        if (i < components.length) {
            cells.push(components[i]);
        } else {
            cells.push(
                <div
                    key={`placeholder-${i}`}
                    className="bg-gray-100 rounded shadow p-4 flex items-center justify-center text-gray-400"
                >
                    Placeholder
                </div>
            );
        }
    }

    return (
        <section
            className="grid gap-6"
            style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` }}
        >
            {cells}
        </section>
    );
}
