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
        <div className="bg-white rounded-t-[2px] rounded-b-none shadow p-4 flex flex-col overflow-auto">
            <h2 className="text-xl tracking-tight text-gray-800 relative pl-4 mb-6
        before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1
        before:bg-blue-300 before:rounded">
                Open Weather Widget
            </h2>
            <div className="relative w-full max-w-sm mx-auto mb-4">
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

            {loading && <p>Cargando...</p>}
            {error && <p className="text-red-600">{error}</p>}

            {weather && (
                <div className="bg-white p-4 rounded  max-w-sm mx-auto">
                    <h3 className="text-center text-lg font-medium text-gray-800 mb-2">
                        {weather.name}
                    </h3>
                    <div className="text-center mb-4">
                        <div className="text-4xl font-bold">{Math.round(weather.main.temp)}°C</div>
                        <div className="text-gray-600 capitalize">{weather.weather[0].description}</div>
                        <div className="flex justify-center">
                            <Image
                                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                                alt="weather icon"
                                width={64}
                                height={64}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-x-12 gap-y-4 text-gray-800 text-base mt-4">
                        <div className="space-y-2">
                            <div className="relative pl-4 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-blue-300 before:rounded">
                                <span className="font-medium">Máx:</span> {Math.round(weather.main.temp_max)}°C
                            </div>
                            <div className="relative pl-4 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-blue-300 before:rounded">
                                <span className="font-medium">Mín:</span> {Math.round(weather.main.temp_min)}°C
                            </div>
                        </div>
                        <div className="space-y-2">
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