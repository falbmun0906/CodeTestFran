import { ReactNode } from "react";
import { Inter } from "next/font/google";
import Image from "next/image";

interface LayoutProps {
    children: ReactNode;
}

const inter = Inter({
    weight: "600",
    subsets: ["latin"],
});

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen flex flex-col bg-gray-100 text-gray-900">
            <header className="bg-gradient-to-r from-blue-100 to-gray-200 text-gray-800 shadow-md p-5 flex items-center justify-between font-nunito">
                <div className="flex items-center space-x-4">
                    {/* React Logo */}
                    <a
                        href="https://react.dev"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative w-10 h-10 hover:scale-110 transition-transform"
                    >
                        <Image
                            src="/react-icon.png"
                            alt="React Logo"
                            fill
                            style={{ objectFit: "contain" }}
                        />
                    </a>

                    {/* Next.js Logo */}
                    <a
                        href="https://nextjs.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative w-28 h-10 hover:scale-105 transition-transform"
                    >
                        <Image
                            src="/next-js-logo.png"
                            alt="Next.js Logo"
                            fill
                            style={{ objectFit: "contain" }}
                        />
                    </a>

                    <div className="relative overflow-hidden inline-block">
                        <h1
                            className={`${inter.className} text-xl tracking-tight text-gray-800 relative pl-4
                            before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-blue-300 before:rounded
                            animate-slide-door`}
                        >
                            Fran’s React Test
                        </h1>
                    </div>
                </div>

                <nav className="flex items-center space-x-6 text-sm font-medium">
                    <a href="#" className="hover:text-[#2C63ae] transition-colors duration-300">
                        Home
                    </a>
                    <a href="https://github.com/Olcina/CodeTestFran"
                       className="hover:text-[#2C63ae] transition-colors duration-300"
                       target="_blank"
                       rel="noopener noreferrer"
                    >
                        Proyecto
                    </a>
                    <a
                        href="https://github.com/falbmun0906"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center hover:text-[#2C63ae] transition-colors duration-300"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 mr-1"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path d="M12 .5C5.649.5.5 5.65.5 12c0 5.095 3.292 9.417 7.865 10.958.575.105.786-.25.786-.555 0-.275-.01-1.19-.015-2.156-3.2.695-3.875-1.54-3.875-1.54-.523-1.33-1.277-1.685-1.277-1.685-1.043-.714.08-.7.08-.7 1.152.08 1.758 1.184 1.758 1.184 1.025 1.755 2.69 1.248 3.344.955.105-.742.4-1.248.726-1.537-2.555-.29-5.244-1.277-5.244-5.685 0-1.255.448-2.283 1.183-3.089-.118-.29-.513-1.455.11-3.033 0 0 .964-.308 3.16 1.18a10.983 10.983 0 012.88-.39c.977.005 1.96.13 2.88.39 2.195-1.488 3.156-1.18 3.156-1.18.625 1.58.23 2.745.112 3.033.74.806 1.18 1.834 1.18 3.09 0 4.42-2.695 5.39-5.26 5.676.412.355.778 1.056.778 2.13 0 1.54-.015 2.78-.015 3.16 0 .31.21.67.79.555A10.507 10.507 0 0023.5 12c0-6.35-5.15-11.5-11.5-11.5z" />
                        </svg>
                        GitHub
                    </a>
                </nav>
            </header>

            <main className="flex-1 min-h-screen bg-gray-100 p-8">{children}</main>

            <footer className="bg-gray-100 border-t border-gray-200 text-gray-600 text-sm py-6 px-8 mt-12">
                <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
                    <div>
                        <p className="font-medium text-gray-700">Fran’s React Test</p>
                        <p className="text-xs mt-1">
                            Proyecto técnico desarrollado con React, Next.js y Tailwind CSS.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-xs">
                        <span className="text-gray-500">© 2025 · Todos los derechos reservados.</span>
                        <div className="flex items-center gap-4">
                            <a
                                href="https://github.com/falbmun0906"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-black transition-colors"
                            >
                                GitHub
                            </a>
                            <a
                                href="https://react.dev"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-black transition-colors"
                            >
                                React
                            </a>
                            <a
                                href="https://nextjs.org"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-black transition-colors"
                            >
                                Next.js
                            </a>
                            <a
                                href="https://tailwindcss.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-black transition-colors"
                            >
                                Tailwind
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}