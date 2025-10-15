import React, { useState } from 'react';
import { LocationPinIcon, PhoneIcon, EmailIcon } from '../constants';

const ContactUs: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '', optIn: false });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log('Form Submitted:', formData);
        alert('Thank you for your message! We will get back to you shortly.');
        setFormData({ name: '', email: '', phone: '', message: '', optIn: false });
    };
    
    const otherLocations = [
        {
            title: "USA Address",
            lines: ["Explore Wisely LLC", "7260 AZURE SR STE 140 4082", "Las Vegas NV 81930"]
        },
        {
            title: "Australia Address", 
            lines: ["Five associations PTY LTD", "TFN: 572801 761", "43 Strickland Avenue Mill park", "Postcode 3082 Victoria", "ABN: 41630553365"]
        },
        {
            title: "Canada Address",
            lines: ["Five Association Consulting INC.", "8332 Mayday link SW", "Edmonton AB T6X2K9"]
        },
    ];

    return (
        <div className="bg-slate-50">
            {/* Header Section */}
            <section className="relative text-white py-24 md:py-32 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1520182236901-44421074a814?q=80&w=2070&auto=format&fit=crop')"}}>
                 <div className="absolute inset-0 bg-blue-800/70"></div>
                 <div className="container mx-auto px-4 text-center relative z-10">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight animate-slide-in-down">Get In Touch</h1>
                    <p className="text-lg md:text-xl mt-4 max-w-2xl mx-auto text-blue-200 animate-slide-in-up">We're here to help you plan your next adventure. Reach out to us anytime!</p>
                </div>
            </section>
            
            <section className="py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-5 gap-16 items-start">
                        {/* Left Side: Contact Form */}
                        <div className="bg-white p-8 sm:p-10 rounded-xl shadow-2xl lg:col-span-3">
                            <h2 className="text-3xl font-bold text-slate-800 mb-6">Send us a Message</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-600 mb-1">Name</label>
                                    <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"/>
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-slate-600 mb-1">Email</label>
                                    <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"/>
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-slate-600 mb-1">Phone Number</label>
                                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} required className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"/>
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-slate-600 mb-1">Message</label>
                                    <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleInputChange} required className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"></textarea>
                                </div>
                                <div className="flex items-start">
                                    <input type="checkbox" id="optIn" name="optIn" checked={formData.optIn} onChange={handleInputChange} className="h-4 w-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500 mt-1" />
                                    <label htmlFor="optIn" className="ml-3 text-xs text-slate-500">
                                        By checking this, you agree to receive SMS messages from us. Reply STOP to opt-out. Message and data rates may apply. See Privacy Policy & SMS Terms.
                                    </label>
                                </div>
                                <div>
                                    <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition duration-300 text-lg transform hover:scale-105">Submit</button>
                                </div>
                            </form>
                        </div>
                        
                        {/* Right Side: Contact Info & Map */}
                        <div className="space-y-12 lg:col-span-2">
                            <div className="space-y-8 bg-white p-8 rounded-xl shadow-xl">
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 text-blue-600 mt-1"><LocationPinIcon /></div>
                                    <div>
                                        <h3 className="font-bold text-slate-800 text-lg">Our Main Office</h3>
                                        <p className="text-slate-500">Unit 1, 4th floor, Sushma Infinum, opposite Best Price, Zirakpur, Punjab 140603</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 text-blue-600 mt-1"><PhoneIcon /></div>
                                    <div>
                                        <h3 className="font-bold text-slate-800 text-lg">Call Us</h3>
                                        <a href="tel:+18882172872" className="block text-slate-500 hover:text-blue-600">+1 888 217 2872</a>
                                        <a href="tel:+13232845558" className="block text-slate-500 hover:text-blue-600">+1 323 284 5558</a>
                                        <a href="tel:+917986319193" className="block text-slate-500 hover:text-blue-600">+91 798 631 9193</a>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 text-blue-600 mt-1"><EmailIcon /></div>
                                    <div>
                                        <h3 className="font-bold text-slate-800 text-lg">Email Us</h3>
                                        <a href="mailto:info@travelohome.com" className="text-slate-500 hover:text-blue-600">info@travelohome.com</a>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl overflow-hidden shadow-lg border">
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.4!2d76.8225717!3d30.6411838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f92df04eaaaab%3A0x4bcc00ad490544b2!2sUnit%201%2C%204th%20floor%2C%20Sushma%20Infinum%2C%20opposite%20Best%20Price%2C%20Zirakpur%2C%20Punjab%20140603!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin" 
                                    width="100%" 
                                    height="300" 
                                    style={{border:0}} 
                                    allowFullScreen
                                    loading="lazy" 
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Office Locations Section */}
            <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mb-4">
                            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Global Offices</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">Connecting you to the world from multiple locations</p>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {/* USA Office */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                            <div className="text-center">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full mb-4">
                                    <span className="text-2xl font-bold">🇺🇸</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-3">United States</h3>
                                <div className="space-y-2 text-gray-600">
                                    <div className="flex items-center justify-center text-sm">
                                        <svg className="w-4 h-4 mr-2 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                        </svg>
                                        <span>30 N Gould St, Ste R</span>
                                    </div>
                                    <p className="text-sm">Sheridan, WY 82801</p>
                                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mt-3">
                                        North America
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Australia Office */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                            <div className="text-center">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full mb-4">
                                    <span className="text-2xl font-bold">🇦🇺</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-3">Australia</h3>
                                <div className="space-y-2 text-gray-600">
                                    <div className="flex items-center justify-center text-sm">
                                        <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                        </svg>
                                        <span>Level 1, 470 St Kilda Rd</span>
                                    </div>
                                    <p className="text-sm">Melbourne, VIC 3004</p>
                                    <div className="mt-3 pt-3 border-t border-gray-200 space-y-1">
                                        <p className="text-xs text-gray-500">TFN: 123 456 789</p>
                                        <p className="text-xs text-gray-500">ABN: 12 345 678 901</p>
                                    </div>
                                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-2">
                                        Oceania
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Canada Office */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                            <div className="text-center">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-full mb-4">
                                    <span className="text-2xl font-bold">🇨🇦</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-3">Canada</h3>
                                <div className="space-y-2 text-gray-600">
                                    <div className="flex items-center justify-center text-sm">
                                        <svg className="w-4 h-4 mr-2 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                        </svg>
                                        <span>1 Yonge Street, Suite 1801</span>
                                    </div>
                                    <p className="text-sm">Toronto, ON M5E 1W7</p>
                                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 mt-3">
                                        North America
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Illustration */}
                    <div className="text-center mt-12">
                        <div className="inline-flex items-center space-x-4 text-gray-400">
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                            </svg>
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" clipRule="evenodd"/>
                            </svg>
                            <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                        </div>
                        <p className="text-sm text-gray-500 mt-2">Trusted by travelers worldwide</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactUs;