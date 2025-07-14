import { useState, useEffect } from "react";
import Image from "next/image";

type WeatherData = {
    name: string;
    main: { temp: number; humidity: number; temp_min: number; temp_max: number; feels_like: number; };
    weather: { description: string; icon: string }[];
};

export default function WeatherWidget() {
    const [city, setCity] = useState("Cádiz");
    const [searchTerm, setSearchTerm] = useState("Cádiz");
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchWeather = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.NEXT_PUBLIC_WEATHER_KEY}&units=metric&lang=es`
                );
                if (!res.ok) throw new Error("Ciudad no encontrada");
                const data: WeatherData = await res.json();
                setWeather(data);
            } catch (err) {
                setError((err as Error).message);
                setWeather(null);
            } finally {
                setLoading(false);
            }
        };
        fetchWeather();
    }, [city]);

    const handleSearch = () => {
        if (searchTerm.trim() !== "") {
            setCity(searchTerm.trim());
        }
    };

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    return (
        <div className="bg-white rounded-t-[2px] rounded-b-none shadow p-4 h-[23rem] flex flex-col">
            <h2 className="text-xl tracking-tight text-gray-800 relative pl-4 mb-6
        before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1
        before:bg-blue-300 before:rounded">
                Open Weather Widget
            </h2>

            <div className="relative w-full max-w-sm mx-auto mb-2">
                <input
                    type="text"
                    placeholder="Busca ciudad"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={onKeyDown}
                    className="w-full border rounded px-3 py-2 pr-20"
                />
                <button
                    onClick={handleSearch}
                    className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-400 text-white rounded px-4 py-1.5 text-sm hover:bg-blue-300 disabled:bg-gray-400 transition-colors"
                >
                    Buscar
                </button>
            </div>

            {loading && <p className="text-sm text-gray-600 text-center mt-2">Cargando...</p>}
            {error && <p className="text-sm text-red-600 text-center mt-2">{error}</p>}

            {/* Scroll solo en esta zona */}
            {weather && (
                <div className="flex h-full gap-8 flex-col sm:flex-row">
                    {/* Columna izquierda, siempre visible y centrada */}
                    <div className="flex-1 flex flex-col items-center justify-center space-y-1">
                        <h3 className="text-lg font-medium text-gray-800">{weather.name}</h3>
                        <div className="text-5xl font-bold">{Math.round(weather.main.temp)}°C</div>
                        <div className="text-gray-600 capitalize text-base">
                            {weather.weather[0].description}
                        </div>
                        <Image
                            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                            alt="weather icon"
                            width={64}
                            height={64}
                        />
                    </div>

                    {/* Columna derecha: solo visible en sm+ */}
                    <div className="hidden sm:flex flex-1 justify-center">
                        <div className="flex flex-col justify-center text-gray-800 text-sm space-y-3 max-w-xs">
                            <div className="relative pl-4 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-blue-300 before:rounded">
                                <span className="font-medium">Máx:</span> {Math.round(weather.main.temp_max)}°C
                            </div>
                            <div className="relative pl-4 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-blue-300 before:rounded">
                                <span className="font-medium">Mín:</span> {Math.round(weather.main.temp_min)}°C
                            </div>
                            <div className="relative pl-4 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-blue-300 before:rounded">
                                <span className="font-medium">Sensación:</span> {Math.round(weather.main.feels_like)}°C
                            </div>
                            <div className="relative pl-4 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-blue-300 before:rounded">
                                <span className="font-medium">Humedad:</span> {weather.main.humidity}%
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}