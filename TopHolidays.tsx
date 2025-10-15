import React from 'react';
import { TOP_HOLIDAYS } from '../constants';

const HolidayCard: React.FC<{ name: string; location: string; duration: string; price: number; imageUrl: string }> = ({ name, location, duration, price, imageUrl }) => (
    <div className="bg-white rounded-xl overflow-hidden shadow-md group transition-shadow duration-300 hover:shadow-2xl hover:-translate-y-1">
        <div className="overflow-hidden h-64">
            <img src={imageUrl} alt={name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="p-6">
            <p className="text-sm text-blue-600 font-semibold">{location}</p>
            <h3 className="text-xl font-bold text-slate-800 mt-1 mb-3">{name}</h3>
            <div className="flex justify-between items-center border-t pt-4">
                <span className="text-slate-500 font-medium text-sm">{duration}</span>
                <p className="text-xl font-bold text-slate-800">from <span className="text-blue-600">${price}</span></p>
            </div>
        </div>
    </div>
);

const TopHolidays: React.FC = () => {
    return (
        <section className="bg-white py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Top Holiday Packages</h2>
                    <p className="text-lg text-slate-500 mt-3 max-w-2xl mx-auto">Discover our hand-picked selection of holiday deals.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {TOP_HOLIDAYS.map((holiday, index) => (
                        <HolidayCard key={index} {...holiday} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TopHolidays;