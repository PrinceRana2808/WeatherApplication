import React from 'react';
import { useNavigate } from 'react-router-dom';

const WeatherCard = ({ weather }) => {
    const navigate = useNavigate();

    if (!weather) return null;

    const handleClick = () => {
        navigate('/detail', { state: { weather } });
    };

    const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

    return (
        <div
            onClick={handleClick}
            className="max-w-2xl mx-auto mt-8 px-4 cursor-pointer"
        >
            <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-gray-200">
                <div className="flex items-center justify-between">
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold text-gray-800">
                            {weather.name}, {weather.sys.country}
                        </h2>
                        <p className="text-gray-600 capitalize mt-2">
                            {weather.weather[0].description}
                        </p>
                        <div className="mt-4 space-y-2">
                            <p className="text-5xl font-bold text-blue-600">
                                {Math.round(weather.main.temp)}°C
                            </p>
                            <div className="flex gap-4 text-sm text-gray-600">
                                <span>Feels like: {Math.round(weather.main.feels_like)}°C</span>
                                <span>Humidity: {weather.main.humidity}%</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center">
                        <img
                            src={iconUrl}
                            alt={weather.weather[0].description}
                            className="w-24 h-24"
                        />
                        <p className="text-sm text-gray-500 mt-2">Click for details</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WeatherCard;
