import React from 'react';

const CallToAction: React.FC = () => {
    return (
        <section className="bg-slate-800 text-white py-20" style={{background: 'linear-gradient(45deg, #1e3a8a, #3b82f6, #2563eb)'}}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">Still Haven't Found The Best Deal?</h2>
                <p className="text-lg md:text-xl text-yellow-300 mb-8 font-semibold">Get Our Absolute Lowest Fares — Available Only On Call</p>
                <a href="tel:+18882172872" className="inline-block bg-white text-blue-600 font-extrabold text-2xl md:text-4xl py-4 px-10 rounded-lg shadow-2xl hover:scale-105 transform transition-transform duration-300">
                    <i className="fas fa-phone-alt mr-4 animate-pulse"></i>
                    +1 888-217-2872
                </a>
            </div>
        </section>
    );
};

export default CallToAction;