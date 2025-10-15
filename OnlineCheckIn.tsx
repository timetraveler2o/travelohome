import React from 'react';
import { airlineData } from '../airlineData';
import { EmailIcon, PhoneIcon, LocationPinIcon } from '../constants';

const OnlineCheckIn: React.FC = () => {
    return (
        <div className="bg-slate-50">
            {/* Hero Section */}
            <section className="bg-slate-100 py-12 border-b border-slate-200">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold text-slate-800">Online Check-In</h1>
                    <p className="text-slate-500 mt-2">
                        <span className="text-blue-600 font-medium">Home</span> / Online Check In
                    </p>
                </div>
            </section>

            {/* Airlines Grid Section */}
            <section className="py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {airlineData.map((airline) => (
                            <div key={airline.name} className="bg-white rounded-xl shadow-md border border-slate-200/80 p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                                <img src={airline.logoUrl} alt={`${airline.name} logo`} className="h-16 w-auto object-contain mb-4" />
                                <h2 className="text-xl font-bold text-slate-800">{airline.name}</h2>
                                <a href={`tel:${airline.phone.replace(/-/g, '')}`} className="text-slate-500 my-2 hover:text-blue-600">
                                    <i className="fas fa-phone-alt mr-2 text-sm"></i>{airline.phone}
                                </a>
                                <div className="flex space-x-4 mt-4 w-full">
                                    <a href={airline.checkInUrl} target="_blank" rel="noopener noreferrer" className="flex-1 bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center">
                                        Online Check-In
                                    </a>
                                    <a href={airline.baggageInfoUrl} target="_blank" rel="noopener noreferrer" className="flex-1 bg-slate-200 text-slate-700 font-semibold py-2.5 px-4 rounded-lg hover:bg-slate-300 transition-colors text-center">
                                        Baggage Info
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Info Section */}
            <section className="bg-white py-16 border-t border-slate-200">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-slate-800 mb-10">Contact Information</h2>
                    <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-5xl mx-auto">
                        <div className="flex items-center gap-3 text-slate-600">
                            <EmailIcon />
                            <a href="mailto:info@travelohome.com" className="hover:text-blue-600 font-medium">info@travelohome.com</a>
                        </div>
                        <div className="flex items-center gap-3 text-slate-600">
                            <PhoneIcon />
                             <a href="tel:+18882172872" className="hover:text-blue-600 font-medium">+1 888 217 2872</a>
                        </div>
                         <div className="flex items-start md:items-center gap-3 text-slate-600 text-left md:text-center max-w-xs">
                            <LocationPinIcon />
                            <span className="font-medium">Unit 1, 4th floor, Sushma Infinium, Zirakpur, Punjab 140603</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default OnlineCheckIn;