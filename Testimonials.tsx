import React, { useState, useEffect, useRef } from 'react';
import { TESTIMONIALS } from '../constants';

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    return (
        <div className="flex items-center text-yellow-400">
            {[...Array(5)].map((_, i) => (
                <i key={i} className={`fas fa-star ${i < rating ? '' : 'text-slate-300'}`}></i>
            ))}
        </div>
    );
};

const Testimonials: React.FC = () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    // FIX: Changed NodeJS.Timeout to number for browser compatibility, as setInterval in browsers returns a number.
    const timeoutRef = useRef<number | null>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const { current: container } = scrollContainerRef;
            const scrollAmount = container.clientWidth;
            const newScrollLeft = direction === 'left' ? container.scrollLeft - scrollAmount : container.scrollLeft + scrollAmount;
            
            container.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
        }
    };

    const resetTimeout = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
    };

    useEffect(() => {
        const autoScroll = () => {
            if (scrollContainerRef.current) {
                const { current: container } = scrollContainerRef;
                // Check if we are at the end (with a small tolerance)
                if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 1) {
                    container.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    scroll('right');
                }
            }
        };

        timeoutRef.current = setInterval(autoScroll, 5000);

        return () => {
            resetTimeout();
        };
    }, []);


    return (
        <section className="bg-white py-20 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full bg-repeat bg-center opacity-5" style={{backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%239C92AC\" fill-opacity=\"0.12\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"}}></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800">What Our Customers Say</h2>
                    <p className="text-lg text-slate-500 mt-3 max-w-2xl mx-auto">Real stories from our satisfied travelers.</p>
                </div>

                <div className="relative max-w-7xl mx-auto">
                    <div 
                        ref={scrollContainerRef}
                        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 no-scrollbar"
                        onMouseEnter={resetTimeout}
                    >
                        {TESTIMONIALS.map((testimonial, index) => (
                            <div key={index} className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 snap-start px-3">
                                <div className="bg-white p-6 rounded-xl shadow-lg h-full flex flex-col justify-between border border-slate-200/80 relative overflow-hidden">
                                     <i className="fas fa-quote-left text-6xl text-blue-50 absolute -top-2 -left-2 z-0"></i>
                                    <p className="text-slate-600 italic text-base mb-6 relative z-10">"{testimonial.text}"</p>
                                    <div className="flex items-center mt-auto relative z-10">
                                        <div className="h-11 w-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg mr-4 flex-shrink-0">
                                            {testimonial.initials}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-800">{testimonial.author}</h4>
                                            <StarRating rating={testimonial.rating} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button 
                        onClick={() => scroll('left')}
                        className="absolute top-1/2 -left-4 -translate-y-1/2 bg-white/80 backdrop-blur-sm h-12 w-12 rounded-full shadow-lg hover:bg-white transition flex items-center justify-center z-20"
                        aria-label="Previous testimonial"
                    >
                        <i className="fas fa-chevron-left text-slate-600"></i>
                    </button>
                     <button 
                        onClick={() => scroll('right')}
                        className="absolute top-1/2 -right-4 -translate-y-1/2 bg-white/80 backdrop-blur-sm h-12 w-12 rounded-full shadow-lg hover:bg-white transition flex items-center justify-center z-20"
                        aria-label="Next testimonial"
                    >
                        <i className="fas fa-chevron-right text-slate-600"></i>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;