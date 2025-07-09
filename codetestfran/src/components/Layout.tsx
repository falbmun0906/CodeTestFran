import { ReactNode } from "react";

interface LayoutProps {
    children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen flex flex-col bg-gray-100 text-gray-900">
            <header className="bg-gradient-to-r from-blue-800 to-blue-600 text-white shadow p-4 flex items-center justify-between">
                <h1 className="text-xl font-bold">Fran’s React Dashboard</h1>
                <nav className="space-x-4">
                    <a href="#" className="hover:underline text-sm">Home</a>
                    <a href="#" className="hover:underline text-sm">About</a>
                    <a href="#" className="hover:underline text-sm">GitHub</a>
                </nav>
            </header>

            <main className="flex-1 p-6">{children}</main>

            <footer className="bg-blue-900 text-white p-4 text-sm text-center">
                © 2025 - Proyecto técnico de Fran. Todos los derechos reservados.
            </footer>
        </div>
    );
}