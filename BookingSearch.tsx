import React from 'react';
import ThomalexWidget from './ThomalexWidget';
import FestivalBanners from './FestivalBanners';
import DestinationScroller from './DestinationScroller';

const BookingSearch: React.FC = () => {
    return (
        <div className="bg-slate-50">
            {/* Widget Section - Moved to top */}
            <section className="py-8 bg-white border-b border-slate-200">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-6xl mx-auto">
                        <div className="bg-black/20 backdrop-blur-lg p-4 md:p-6 rounded-2xl shadow-2xl text-white border border-white/20" 
                             style={{
                                 backgroundImage: "linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%)",
                                 minHeight: "auto"
                             }}>
                            <ThomalexWidget />
                        </div>
                    </div>
                </div>
            </section>

            {/* Page Header - Moved after widget */}
            <section className="bg-slate-50 py-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight animate-slide-in-down">Discover Unbeatable Travel Deals</h1>
                    <p className="mt-4 text-lg text-slate-500 max-w-3xl mx-auto animate-slide-in-up">
                        Search and compare the cheapest flights, hotels, and holiday packages with exceptional discounts. Make your dream destinations budget-friendly with Travelohome.
                    </p>
                </div>
            </section>

            {/* Festival Banners Section */}
            <FestivalBanners />

            {/* Destination Scroller Section */}
            <DestinationScroller />
        </div>
    );
};

export default BookingSearch;
