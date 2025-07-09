import { ReactNode } from "react";

interface LayoutProps {
    children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen flex flex-col bg-gray-100 text-gray-900">
            <header className="bg-blue-800 text-white p-4 shadow">
                <h1 className="text-xl font-bold">React Dashboard</h1>
            </header>

            <main className="flex-1 p-6">{children}</main>

            <footer className="bg-blue-900 text-white p-4 text-sm text-center">
                © 2025 - Junior React Dashboard Test
            </footer>
        </div>
    );
}