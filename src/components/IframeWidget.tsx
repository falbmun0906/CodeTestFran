"use client";
import { useState } from "react";

export default function IframeWidget() {
    const [fullscreen, setFullscreen] = useState(false);

    return (
        <>
            {fullscreen && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-60"
                    onClick={() => setFullscreen(false)}
                />
            )}

            <div
                className={`${
                    fullscreen
                        ? "fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-2/3 h-[80%] z-60 bg-white rounded-xl shadow-xl p-6"
                        : "relative bg-white rounded shadow p-4 h-92"
                } transition-all duration-300 overflow-hidden`}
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

                <h2 className="text-xl tracking-tight text-gray-800 relative pl-4 mb-6
                    before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1
                    before:bg-blue-300 before:rounded"
                >
                    OpenAI Website
                </h2>

                <iframe
                    src="https://openai.com"
                    title="OpenAI"
                    className="w-full h-full border-none rounded"
                    loading="lazy"
                />
            </div>
        </>
    );
}
