import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeatherByCity } from '../redux/weatherSlice';

const SearchBar = () => {
    const [city, setCity] = useState('');
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.weather);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (city.trim()) {
            dispatch(fetchWeatherByCity(city));
            setCity('');
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-8 px-4">
            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Enter city name..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={loading}
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors font-medium"
                >
                    {loading ? 'Searching...' : 'Search'}
                </button>
            </form>
            {error && (
                <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                    {error}
                </div>
            )}
        </div>
    );
};

export default SearchBar;
