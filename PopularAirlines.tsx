import React from 'react';
import { POPULAR_AIRLINES } from '../constants';

const PopularAirlines: React.FC = () => {
  return (
    <section className="py-20 bg-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-16">Popular Airlines We Work With</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6 items-center">
          {POPULAR_AIRLINES.map((airline, index) => (
            <div key={index} className="text-center p-4 bg-white rounded-xl border border-slate-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
              <img src={airline.logoUrl} alt={`${airline.name} logo`} className="h-10 w-auto mx-auto object-contain transition-transform duration-300 group-hover:scale-110" />
              <p className="text-sm font-medium text-slate-600 mt-4 group-hover:text-blue-600">{airline.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularAirlines;