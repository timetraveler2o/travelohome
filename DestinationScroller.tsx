import React from 'react';
import { POPULAR_DESTINATIONS } from '../constants';

const DestinationScroller: React.FC = () => {
  const destinations = [...POPULAR_DESTINATIONS, ...POPULAR_DESTINATIONS]; // Duplicate for seamless loop

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Get Inspired for Your Next Trip</h2>
        <p className="text-lg text-slate-500 mt-3 max-w-2xl mx-auto mb-16">Explore breathtaking destinations around the globe.</p>
      </div>
      <div className="w-full inline-flex flex-nowrap">
        <div className="flex items-center justify-center md:justify-start [&_li]:mx-4 scroller-inner">
          {destinations.map((dest, index) => (
            <div key={index} className="relative w-80 h-96 flex-shrink-0 rounded-2xl overflow-hidden shadow-xl mx-4">
              <img src={dest.imageUrl} alt={dest.city} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-5 text-white">
                <h3 className="text-2xl font-bold">{dest.city}</h3>
                <p className="text-slate-200">{dest.country}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationScroller;
