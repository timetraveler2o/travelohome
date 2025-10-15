import React from 'react';
import { CommitmentIcon, TrustIcon, CourageIcon } from '../constants';
import Faq from './Faq';

const StatsCounter = ({ value, label }: { value: string; label:string }) => (
    <div className="text-center">
        <p className="text-4xl md:text-5xl font-extrabold text-white">{value}</p>
        <p className="text-lg text-blue-200 mt-2">{label}</p>
    </div>
);


const AboutUs: React.FC = () => {
    const partners = [
        { name: 'American Express', logoUrl: 'https://cdn.simpleicons.org/americanexpress/2E77BC' },
        { name: 'Discover', logoUrl: 'https://cdn.simpleicons.org/discover/FF6600' },
        { name: 'IATA', logoUrl: 'https://cdn.simpleicons.org/iata/004E9A' },
        { name: 'Mastercard', logoUrl: 'https://cdn.simpleicons.org/mastercard/EB001B' },
        { name: 'Visa', logoUrl: 'https://cdn.simpleicons.org/visa/1A1F71' },
    ];

    return (
        <div className="bg-slate-50">
            {/* Hero Section */}
            <section 
                className="relative text-white py-28 md:py-40 bg-cover bg-center" 
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2070&auto=format&fit=crop')"}}
            >
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight animate-slide-in-down">About Travelohome</h1>
                    <p className="text-xl mt-4 max-w-3xl mx-auto text-slate-200 animate-slide-in-up">Crafting Journeys, Creating Memories Since 2010.</p>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                             <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">Our Story: Connecting You to the World</h2>
                            <p className="text-slate-600 leading-relaxed text-lg mb-4">
                               At Travelohome, we believe travel should be accessible, enjoyable, and seamless. We provide you with the cheapest fares on flights, hotels, and holidays with exceptional discounts, designed to make your trips budget-friendly.
                            </p>
                             <p className="text-slate-600 leading-relaxed text-lg">
                                With years of hard work and a team of expert travel specialists, we have grown into a reputed and trustworthy company. We're dedicated to assisting you in the best possible ways by providing affordable and pocket-friendly travel deals for your dream destinations.
                            </p>
                        </div>
                         <div className="p-4 bg-white rounded-xl shadow-xl border">
                            <img src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?q=80&w=800&auto=format&fit=crop" alt="Travel planning" className="w-full h-auto rounded-lg" />
                        </div>
                    </div>
                </div>
            </section>

             {/* Stats Section */}
            <section className="bg-blue-600 py-16">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <StatsCounter value="10+" label="Years in Business" />
                        <StatsCounter value="98%" label="Customer Satisfaction" />
                        <StatsCounter value="500k+" label="Flights Booked" />
                        <StatsCounter value="24/7" label="Expert Support" />
                    </div>
                </div>
            </section>
            
            {/* Our Values Section */}
            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-16">Our Core Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        <div className="group text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                            <div className="bg-blue-100 rounded-full p-5 inline-block mb-6 transition-transform duration-300 group-hover:scale-110">
                                <CommitmentIcon />
                            </div>
                            <h3 className="text-2xl font-semibold text-slate-800 mb-3">Commitment</h3>
                            <p className="text-slate-500">We prioritize your needs, providing personalized, attentive service and exceptional travel experiences.</p>
                        </div>
                        <div className="group text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                            <div className="bg-yellow-100 rounded-full p-5 inline-block mb-6 transition-transform duration-300 group-hover:scale-110">
                                <TrustIcon />
                            </div>
                            <h3 className="text-2xl font-semibold text-slate-800 mb-3">Trust</h3>
                            <p className="text-slate-500">We operate with transparency and honesty, maintaining the trust of our customers, partners, and team.</p>
                        </div>
                        <div className="group text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                            <div className="bg-green-100 rounded-full p-5 inline-block mb-6 transition-transform duration-300 group-hover:scale-110">
                                <CourageIcon />
                            </div>
                            <h3 className="text-2xl font-semibold text-slate-800 mb-3">Courage</h3>
                            <p className="text-slate-500">We embrace new technologies and trends to continuously enhance your travel experience.</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <Faq />

            <section className="bg-white py-16">
                <div className="container mx-auto px-4 text-center">
                     <p className="text-blue-600 font-semibold text-lg tracking-wider">PHONE ONLY FLIGHT DEALS</p>
                     <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-2 mb-4">Get a Quote: <span className="text-yellow-400">Under 1 Minute</span></h2>
                     <a href="tel:+18882172872" className="text-4xl lg:text-5xl font-extrabold text-slate-800 my-4 inline-block hover:text-blue-600 transition-colors duration-300 transform hover:scale-105">
                        <i className="fas fa-phone-alt mr-4 text-blue-600"></i>
                        +1 888 217 2872
                     </a>
                     <p className="text-slate-600 font-medium">Call now for exclusive offers you won't find online!</p>
                </div>
            </section>

            {/* Our Partners Section */}
            <section className="py-20 bg-slate-100">
              <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-16">Our Trusted Partners</h2>
                <div className="flex flex-wrap justify-center items-center gap-x-12 sm:gap-x-16 gap-y-8">
                   {partners.map(partner => (
                       <div key={partner.name} title={partner.name} className="grayscale hover:grayscale-0 transition-all duration-300">
                         <img src={partner.logoUrl} alt={`${partner.name} logo`} className="h-10 md:h-12 w-auto object-contain" />
                       </div>
                   ))}
                   <div title="TAAI" className="grayscale hover:grayscale-0 transition-all duration-300">
                       <span className="font-bold text-4xl text-slate-400">TAAI</span>
                   </div>
                </div>
              </div>
            </section>
        </div>
    );
};

export default AboutUs;