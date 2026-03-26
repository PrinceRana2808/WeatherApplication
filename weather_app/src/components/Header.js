import React from 'react';

const Header = () => {
    return (
        <header className="bg-gradient-to-r from-orange-500 to-blue-700 text-white shadow-lg">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="text-2xl font-bold">
                    My Weather App
                </div>
                <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium">Prince Rana</span>
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-blue-600 font-bold">
                        PR
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
