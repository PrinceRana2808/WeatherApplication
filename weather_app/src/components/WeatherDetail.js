import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeatherDetail } from '../redux/weatherSlice';

const WeatherDetail = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { weatherDetail, loading } = useSelector((state) => state.weather);
    const weather = location.state?.weather;

    useEffect(() => {
        if (weather) {
            dispatch(fetchWeatherDetail({ lat: weather.coord.lat, lon: weather.coord.lon }));
        }
    }, [dispatch, weather]);

    if (!weather) {
        return (
            <div className="container mx-auto px-4 py-8">
                <button
                    onClick={() => navigate('/')}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    Back to Home 
                </button>
                <p className="mt-4 text-center text-gray-600">No weather data available</p>
            </div>
        );
    }

    const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`;

    return (
        <div className="container mx-auto px-4 py-8">
            <button
                onClick={() => navigate('/')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 mb-6"
            >
                Back to Home
            </button>

            <div className="max-w-4xl mx-auto">
                <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl shadow-lg p-8 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold mb-2">
                                {weather.name}, {weather.sys.country}
                            </h1>
                            <p className="text-xl capitalize">{weather.weather[0].description}</p>
                        </div>
                        <img src={iconUrl} alt={weather.weather[0].description} className="w-32 h-32" />
                    </div>
                    <div className="mt-6">
                        <p className="text-6xl font-bold">{Math.round(weather.main.temp)}°C</p>
                        <p className="text-lg mt-2">Feels like {Math.round(weather.main.feels_like)}°C</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                    <div className="bg-white rounded-lg shadow p-4">
                        <p className="text-gray-600 text-sm">Humidity</p>
                        <p className="text-2xl font-bold text-blue-600">{weather.main.humidity}%</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <p className="text-gray-600 text-sm">Wind Speed</p>
                        <p className="text-2xl font-bold text-blue-600">{weather.wind.speed} m/s</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <p className="text-gray-600 text-sm">Pressure</p>
                        <p className="text-2xl font-bold text-blue-600">{weather.main.pressure} hPa</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <p className="text-gray-600 text-sm">Visibility</p>
                        <p className="text-2xl font-bold text-blue-600">{(weather.visibility / 1000).toFixed(1)} km</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <p className="text-gray-600 text-sm">Min Temperature</p>
                        <p className="text-2xl font-bold text-blue-600">{Math.round(weather.main.temp_min)}°C</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <p className="text-gray-600 text-sm">Max Temperature</p>
                        <p className="text-2xl font-bold text-blue-600">{Math.round(weather.main.temp_max)}°C</p>
                    </div>
                </div>
                {loading && (
                    <div className="mt-8 text-center text-gray-600">Loading forecast...</div>
                )}

                {weatherDetail && (
                    <div className="mt-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">5-Day Forecast</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                            {weatherDetail.list.filter((_, index) => index % 8 === 0).slice(0, 5).map((item, index) => {
                                const date = new Date(item.dt * 1000);
                                const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;
                                return (
                                    <div key={index} className="bg-white rounded-lg shadow p-4 text-center">
                                        <p className="text-sm font-medium text-gray-600">
                                            {date.toLocaleDateString('en-US', { weekday: 'short' })}
                                        </p>
                                        <img src={iconUrl} alt={item.weather[0].description} className="w-16 h-16 mx-auto" />
                                        <p className="text-xl font-bold text-blue-600">{Math.round(item.main.temp)}°C</p>
                                        <p className="text-xs text-gray-600 capitalize">{item.weather[0].description}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WeatherDetail;
