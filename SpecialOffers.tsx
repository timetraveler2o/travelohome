import React from 'react';
import { SPECIAL_OFFERS } from '../constants';
import { SpecialOffer } from '../types';

const OfferCard: React.FC<{ offer: SpecialOffer }> = ({ offer }) => {
    return (
        <div 
            className="bg-white border border-slate-200/80 rounded-xl p-5 shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer group"
            onClick={() => alert('Booking functionality is not implemented yet.')}
        >
            <div className="flex justify-between items-center mb-4">
                 <div className="flex items-center gap-4 flex-1 w-full">
                    <div className="text-left flex-shrink-0">
                        <p className="font-extrabold text-3xl text-slate-800">{offer.fromCode}</p>
                        <p className="text-sm text-slate-500 truncate" title={offer.fromCity}>{offer.fromCity}</p>
                    </div>
                    <div className="flex-1 text-center text-xs text-slate-400 pt-1">
                        <i className="fas fa-plane text-2xl"></i>
                    </div>
                    <div className="text-right flex-shrink-0">
                        <p className="font-extrabold text-3xl text-slate-800">{offer.toCode}</p>
                        <p className="text-sm text-slate-500 truncate" title={offer.toCity}>{offer.toCity}</p>
                    </div>
                </div>
            </div>
             <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                 <div className="bg-yellow-400 text-slate-900 text-xs font-bold py-1 px-3 rounded-full">
                    Special Offer
                </div>
                <div className="text-right">
                    <span className="text-sm font-medium text-slate-500">from </span>
                    <span className="text-2xl font-extrabold text-slate-800">${offer.price}*</span>
                </div>
            </div>
        </div>
    );
};


const SpecialOffers: React.FC = () => {
    return (
        <section className="bg-slate-100 py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Special Travel Offers</h2>
                    <p className="text-lg text-slate-500 mt-3 max-w-3xl mx-auto">
                        Treat yourself to our exclusive vacation packages. Perfect for relaxing, indulging, or creating memories with friends and family.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {SPECIAL_OFFERS.map((offer, index) => (
                        <OfferCard key={index} offer={offer} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SpecialOffers;