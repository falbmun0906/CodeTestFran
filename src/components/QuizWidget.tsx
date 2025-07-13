"use client";

import { useState } from "react";

const aspects = [
    "Diseño visual",
    "Organización del contenido",
    "Facilidad de navegación",
    "Claridad de los textos",
    "Interactividad",
];

export default function QuizWidget() {
    const [ratings, setRatings] = useState<number[]>(Array(aspects.length).fill(0));
    const [submitted, setSubmitted] = useState(false);
    const [feedback, setFeedback] = useState("");
    const [finished, setFinished] = useState(false);

    const handleRating = (index: number, value: number) => {
        const updated = [...ratings];
        updated[index] = value;
        setRatings(updated);
    };

    const handleSubmit = () => {
        if (ratings.every((r) => r > 0)) {
            setSubmitted(true);
        } else {
            alert("Por favor, puntúa todos los elementos antes de enviar.");
        }
    };

    const handleFinalSubmit = () => {
        console.log("Puntuaciones:", ratings);
        console.log("Comentario:", feedback);
        setFinished(true);
    };

    return (
        <div className="flex flex-col justify-between bg-white rounded-t-[2px] h-92 rounded-b-none shadow p-4 overflow-auto">
            <h2 className="text-xl tracking-tight text-gray-800 relative pl-4 mb-6
        before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1
        before:bg-blue-300 before:rounded">
                Cuestionario sobre la UI
            </h2>

            <div className="flex-grow overflow-auto">
                {!submitted ? (
                <table className="w-full text-sm text-gray-700 mb-4 border-collapse">
                    <thead>
                    <tr>
                        <th className="text-left p-2">Elemento</th>
                        {[1, 2, 3, 4, 5].map((n) => (
                            <th key={n} className="text-center p-2">{n}</th>
                        ))}
                    </tr>
                    </thead>
                    <tbody>
                    {aspects.map((aspect, idx) => (
                        <tr key={aspect} className="border-t">
                            <td className="p-2">{aspect}</td>
                            {[1, 2, 3, 4, 5].map((val) => (
                                <td key={val} className="text-center">
                                    <input
                                        type="radio"
                                        name={`rating-${idx}`}
                                        value={val}
                                        checked={ratings[idx] === val}
                                        onChange={() => handleRating(idx, val)}
                                    />
                                </td>
                            ))}
                        </tr>
                    ))}
                    </tbody>
                </table>
                ) : !finished ? (
                    <div className="flex flex-col space-y-4">
                        <label htmlFor="feedback" className="text-sm font-medium text-gray-700">
                            ¿Qué mejorarías o destacarías de la UI?
                        </label>
                        <textarea
                            id="feedback"
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                            className="w-full border rounded p-2 h-24"
                            placeholder="Escribe tu valoración..."
                        />
                        <button
                            onClick={handleFinalSubmit}
                            className="self-center bg-blue-400 text-white rounded px-4 py-1.5 mb-4 text-sm hover:bg-blue-300 transition-colors"
                        >
                            Finalizar valoración
                        </button>
                    </div>
                ) : (
                    <div className="flex-1 flex items-center justify-center min-h-[300px]">
                        <p className="text-[#0d2614] text-3xl font-light text-center">
                            ¡Gracias por tu valoración!
                        </p>
                    </div>
                )}
            </div>

            {!submitted && (
                <div className="mt-4 flex justify-center">
                    <button
                        onClick={handleSubmit}
                        className="bg-blue-400 text-white rounded px-4 py-1.5 mb-4 text-sm hover:bg-blue-300 disabled:bg-gray-400 transition-colors"
                    >
                        Enviar puntuaciones
                    </button>
                </div>
            )}
        </div>
    );
}
