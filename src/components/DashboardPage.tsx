import { useState, useRef, useEffect } from "react";
import DashboardGrid from "./DashboardGrid";

const gridOptions = [
    { label: "2 columnas", value: 2 },
    { label: "3 columnas", value: 3 },
    { label: "4 columnas", value: 4 },
];

export default function DashboardPage() {
    const [gridSize, setGridSize] = useState(2);
    const [open, setOpen] = useState(false);
    const [windowWidth, setWindowWidth] = useState(0);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        const updateWidth = () => {
            setWindowWidth(window.innerWidth);
        };
        updateWidth();
        window.addEventListener("resize", updateWidth);
        return () => window.removeEventListener("resize", updateWidth);
    }, []);

    // Define el máximo grid permitido según ancho
    let maxGridSize;
    if (windowWidth < 770) maxGridSize = 1;
    else if (windowWidth < 1036) maxGridSize = 2;
    else if (windowWidth < 1340) maxGridSize = 3;
    else maxGridSize = 4;

    // Tamaño real usado por DashboardGrid
    const effectiveGridSize = Math.min(gridSize, maxGridSize);

    // Filtra opciones que se muestran en el selector
    const filteredOptions = gridOptions.filter((opt) => opt.value <= maxGridSize);

    // Ajusta gridSize si el elegido ya no es válido
    useEffect(() => {
        if (!filteredOptions.some((opt) => opt.value === gridSize)) {
            setGridSize(filteredOptions[filteredOptions.length - 1]?.value ?? 1);
        }
    }, [filteredOptions, gridSize]);

    // Oculta selector si solo hay 1 opción (no tiene sentido)
    const showSelector = filteredOptions.length > 1;

    return (
        <section>
            <div className="flex items-center justify-between my-8">
                <h1
                    className="text-2xl tracking-tight text-gray-800 relative
          before:absolute before:left-[0rem] before:top-0 before:bottom-0 before:w-1 before:bg-blue-300 before:rounded
          pl-4"
                >
                    Dashboard Grid
                </h1>

                {showSelector && (
                    <div ref={dropdownRef} className="relative z-40">
                        <button
                            onClick={() => setOpen((o) => !o)}
                            className="px-4 py-2 bg-gray-200 rounded"
                            aria-haspopup="true"
                            aria-expanded={open}
                        >
                            Mostrar {gridSize} columnas ▼
                        </button>

                        {open && (
                            <ul className="absolute right-0 mt-1 bg-white border rounded shadow">
                                {filteredOptions.map(({ label, value }) => (
                                    <li key={value}>
                                        <button
                                            onClick={() => {
                                                setGridSize(value);
                                                setOpen(false);
                                            }}
                                            className={`block w-full px-4 py-2 text-left hover:bg-gray-100 ${
                                                gridSize === value ? "bg-gray-100" : ""
                                            }`}
                                        >
                                            {label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}
            </div>

            <DashboardGrid gridSize={effectiveGridSize} />
        </section>
    );
}
