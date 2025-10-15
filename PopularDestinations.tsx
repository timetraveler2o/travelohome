import React from 'react';
import { POPULAR_DESTINATIONS } from '../constants';

const DestinationCard: React.FC<{ city: string; country: string; price: number; imageUrl: string }> = ({ city, country, price, imageUrl }) => (
    <div className="relative rounded-xl overflow-hidden shadow-lg group h-96">
        <img src={imageUrl} alt={city} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 text-white w-full">
            <h3 className="text-2xl font-bold">{city}</h3>
            <p className="text-slate-300 mb-4">{country}</p>
            <div className="flex justify-between items-center bg-white/10 backdrop-blur-sm p-3 rounded-lg">
                <span className="text-slate-200 font-medium">Flights from</span>
                <p className="text-2xl font-bold text-yellow-300">${price}</p>
            </div>
        </div>
    </div>
);


const PopularDestinations: React.FC = () => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Book Your Dream Destination</h2>
          <p className="text-lg text-slate-500 mt-3 max-w-2xl mx-auto">We have the best deals for the most popular destinations.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {POPULAR_DESTINATIONS.map((dest, index) => (
            <DestinationCard key={index} {...dest} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;