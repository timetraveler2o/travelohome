import React from 'react';
import { FESTIVAL_DEALS } from '../promoData';

const FestivalBanners: React.FC = () => {
    return (
        <section className="bg-slate-50 py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Incredible India: Festival Flights</h2>
                    <p className="text-lg text-slate-500 mt-3 max-w-2xl mx-auto">
                        Experience the vibrant culture of India. Book your flights now to be a part of these unforgettable celebrations.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {FESTIVAL_DEALS.map((deal, index) => (
                        <div key={index} className="relative rounded-xl overflow-hidden shadow-lg group h-96 text-white text-center flex flex-col justify-end p-6 bg-black">
                            <img src={deal.imageUrl} alt={deal.name} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-500"/>
                            <div className="relative z-10">
                                <h3 className="text-3xl font-extrabold mb-2" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>{deal.name}</h3>
                                <p className="mb-4 text-slate-200" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}>{deal.description}</p>
                                <button className="bg-yellow-400 text-slate-900 font-bold py-2 px-6 rounded-lg hover:bg-yellow-500 transition-all duration-300 transform hover:scale-105 group-hover:scale-105 group-hover:shadow-xl">
                                    {deal.ctaText}
                                </button>
                                <a 
                                    href="#" 
                                    onClick={(e) => { e.preventDefault(); alert(`Navigating to more details about ${deal.name}...`); }}
                                    className="mt-3 block text-sm text-slate-200 hover:text-white hover:underline transition-colors duration-300"
                                >
                                    Learn More
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FestivalBanners;