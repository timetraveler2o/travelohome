import React from 'react';

const deals = [
    { name: 'Last Minute Deals', icon: <i className="fas fa-bolt text-3xl text-yellow-400"></i> },
    { name: 'Call Only Deals', icon: <i className="fas fa-phone-alt text-3xl text-yellow-400"></i> },
    { name: 'Festive Deals', icon: <i className="fas fa-gift text-3xl text-yellow-400"></i> },
    { name: 'Business Class', icon: <i className="fas fa-briefcase text-3xl text-yellow-400"></i> },
    { name: 'Group Deals', icon: <i className="fas fa-users text-3xl text-yellow-400"></i> },
    { name: 'Great Discounts', icon: <i className="fas fa-tags text-3xl text-yellow-400"></i> },
];

const TravelDeals: React.FC = () => {
    return (
        <section 
            className="py-24 bg-cover bg-center text-white relative" 
            style={{backgroundImage: "url('https://images.unsplash.com/photo-1505898393319-58b548b11c52?q=80&w=2070&auto=format&fit=crop')"}}
        >
            <div className="absolute inset-0 bg-blue-900/80 backdrop-blur-sm"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="animate-slide-in-down">
                        <h2 className="text-4xl font-bold mb-6">Our Travel Deals Can Be A Lifesaver</h2>
                        <p className="mb-4 text-slate-200 leading-relaxed text-lg">
                            Last-minute travel requires quick planning. Let us handle the burden of finding cheap tickets to India so you can focus on packing.
                        </p>
                        <p className="text-slate-200 leading-relaxed text-lg">
                           We'll find you the best one-way or round-trip flights, even at the last minute. Whether it's a spontaneous trip or an urgent journey, we're here to help with direct, connecting, or non-stop options. Book now!
                        </p>
                    </div>
                    <div className="animate-slide-in-up">
                         <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                            {deals.map((deal, index) => (
                                <div key={index} className="bg-white/10 backdrop-blur-md p-6 rounded-xl text-center hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer flex flex-col justify-center items-center h-40">
                                    <div className="mb-3">{deal.icon}</div>
                                    <h3 className="font-semibold text-base sm:text-lg text-white">{deal.name}</h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TravelDeals;