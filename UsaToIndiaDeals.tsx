import React from 'react';
import { FLIGHT_DEALS } from '../constants';
import { FlightDeal } from '../types';

const FlightDealCard: React.FC<{ deal: FlightDeal }> = ({ deal }) => {
    return (
        <div 
            className="bg-white border border-slate-200/80 rounded-xl p-5 shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer group"
            onClick={() => alert('Booking functionality is not implemented yet.')}
        >
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    <img src={deal.airlineLogoUrl} alt={deal.airlineName} className="h-7 w-7 object-contain rounded-full" />
                    <span className="text-sm text-slate-600 font-semibold">{deal.airlineName}</span>
                </div>
                <div className="bg-slate-100 text-slate-700 text-xs font-bold py-1 px-3 rounded-full">
                    {deal.tripType}
                </div>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch justify-between gap-4">
                <div className="flex items-center gap-4 flex-1 w-full">
                    <div className="text-left flex-shrink-0">
                        <p className="font-extrabold text-4xl text-slate-800">{deal.fromCode}</p>
                        <p className="text-sm text-slate-500 truncate" title={deal.fromCity}>{deal.fromCity}</p>
                    </div>
                    <div className="flex-1 text-center text-xs text-slate-500 pt-2">
                        <p className="mb-1 font-medium text-slate-600">{deal.travelClass}</p>
                        <div className="relative flex items-center">
                            <div className="w-2.5 h-2.5 rounded-full bg-slate-300 border-2 border-white outline outline-1 outline-slate-300"></div>
                            <div className="flex-1 border-b-2 border-dotted border-slate-300 mx-1"></div>
                            <i className="fas fa-plane text-slate-400 text-lg transform -translate-y-1"></i>
                            <div className="flex-1 border-b-2 border-dotted border-slate-300 mx-1"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-slate-300 border-2 border-white outline outline-1 outline-slate-300"></div>
                        </div>
                        <p className="mt-1 font-medium">{deal.dates}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                        <p className="font-extrabold text-4xl text-slate-800">{deal.toCode}</p>
                        <p className="text-sm text-slate-500 truncate" title={deal.toCity}>{deal.toCity}</p>
                    </div>
                </div>
                <div className="flex flex-col items-center justify-center bg-slate-50 border-2 border-transparent group-hover:border-blue-500 rounded-lg p-2 sm:ml-4 text-center w-full sm:w-[120px] h-[90px] flex-shrink-0 transition-all duration-300">
                    <span className="text-sm font-medium text-slate-500">USD</span>
                    <span className="text-3xl font-extrabold text-slate-800">${deal.price}</span>
                </div>
            </div>
        </div>
    );
};


const UsaToIndiaDeals: React.FC = () => {
    return (
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Make Your India Trip Happen!</h2>
                    <p className="text-lg text-slate-500 mt-3 max-w-3xl mx-auto">
                        Book USA to India <strong className="font-semibold text-slate-700">Round-Trip</strong> flights starting from just <strong className="font-semibold text-blue-600">($433)</strong> and enjoy exclusive MTI discounts.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
                    {FLIGHT_DEALS.map((deal, index) => (
                        <FlightDealCard key={index} deal={deal} />
                    ))}
                </div>
                <div className="text-center mt-10">
                    <p className="text-xs text-slate-400">
                        *Fares last updated on October 12, 2025, at 03:10 PM (UTC) & cannot be guaranteed at the time of booking.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default UsaToIndiaDeals;