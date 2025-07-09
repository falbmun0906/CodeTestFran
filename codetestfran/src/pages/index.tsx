export default function Home() {
    return (
        <div className="min-h-screen bg-gray-100 text-gray-900 p-8 space-y-6">
            <section className="bg-blue-200 p-4 rounded shadow">
                <h2 className="text-lg font-bold text-blue-800">Esto es un test</h2>
                <p className="text-sm">Si ves fondo azul claro y texto azul, Tailwind funciona.</p>
            </section>

            <section className="grid grid-cols-2 gap-4">
                <div className="bg-red-100 p-6 rounded shadow text-center text-red-800 font-semibold">
                    Placeholder 1
                </div>
                <div className="bg-green-100 p-6 rounded shadow text-center text-green-800 font-semibold">
                    Placeholder 2
                </div>
                <div className="bg-yellow-100 p-6 rounded shadow text-center text-yellow-800 font-semibold">
                    Placeholder 3
                </div>
                <div className="bg-purple-100 p-6 rounded shadow text-center text-purple-800 font-semibold">
                    Placeholder 4
                </div>
            </section>
        </div>
    );
}