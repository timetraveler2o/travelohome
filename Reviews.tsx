import React from 'react';

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    return (
        <div className="flex items-center text-sm">
            {[...Array(5)].map((_, i) => (
                <i key={i} className={`fas fa-star ${i < rating ? 'text-yellow-400' : 'text-slate-300'}`}></i>
            ))}
        </div>
    );
};

const Reviews: React.FC = () => {
    const trustItems = [
        {
            type: 'review' as const,
            logoSrc: "https://cdn.trustpilot.net/brand-assets/4.1.0/logo-black.svg",
            alt: "Trustpilot",
            reviews: "1,234",
            rating: 5,
        },
        {
            type: 'review' as const,
            logoSrc: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
            alt: "Google",
            reviews: "567",
            rating: 5,
        },
        {
            type: 'feature' as const,
            icon: <i className="fas fa-shield-alt text-3xl text-green-500"></i>,
            title: "100% Trusted & Secure",
            subtitle: "Secure online payments"
        },
        {
            type: 'feature' as const,
            icon: <i className="fas fa-headset text-3xl text-blue-600"></i>,
            title: "24/7 Customer Support",
            subtitle: "We're here to help"
        },
    ];

    return (
        <section className="bg-slate-100 py-8 border-y border-slate-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4">
                    {trustItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-center gap-3 sm:gap-4">
                            {item.type === 'review' ? (
                                <>
                                    <img src={item.logoSrc} alt={item.alt} className="h-6 sm:h-7 flex-shrink-0" />
                                    <div className="text-left">
                                        <StarRating rating={item.rating} />
                                        <p className="text-xs text-slate-500 mt-1">Based on <strong>{item.reviews}</strong> reviews</p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="flex-shrink-0">
                                        {item.icon}
                                    </div>
                                    <div className="text-left">
                                        <p className="font-semibold text-slate-800 text-sm">{item.title}</p>
                                        <p className="text-xs text-slate-500">{item.subtitle}</p>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;