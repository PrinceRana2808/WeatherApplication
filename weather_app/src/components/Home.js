import React from 'react';
import { useSelector } from 'react-redux';
import SearchBar from './SearchBar';
import WeatherCard from './WeatherCard';

const Home = () => {
    const { currentWeather } = useSelector((state) => state.weather);

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-8">
            <div className="container mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                        Welcome to My Weather App
                    </h1>
                    <p className="text-gray-600">Search for any city to get current weather information</p>
                </div>

                <SearchBar />
                <WeatherCard weather={currentWeather} />
            </div>
        </div>
    );
};

export default Home;
