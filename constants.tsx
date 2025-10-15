import React from 'react';
import { Destination, HolidayPackage, Airline, Testimonial, FlightDeal, SpecialOffer } from './types';

export const AtolIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

export const SecureBookingIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

export const IataIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M12 14l9-5-9-5-9 5 9 5z" />
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20" />
    </svg>
);

export const PriceGuaranteeIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h1a2 2 0 002-2v-2a2 2 0 00-2-2h-1m-4-6a2 2 0 11-4 0 2 2 0 014 0zM17 17l-6-6-6 6" />
    </svg>
);

export const CertifiedIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
);

export const SecurePaymentIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
);

export const QuickResponseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
);

export const NoHiddenChargesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18.5A6.5 6.5 0 1012 5.5a6.5 6.5 0 000 13z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.5 12.5l-2.5 2.5-2.5-2.5" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.5 12.5l2.5 2.5 2.5-2.5" /></svg>
);

export const CommitmentIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
);
export const TrustIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
export const CourageIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
);

export const LocationPinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
);

export const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
);

export const EmailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
);


export const POPULAR_DESTINATIONS: Destination[] = [
  { city: 'Dubai', country: 'United Arab Emirates', price: 350, imageUrl: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=400&h=300&auto=format&fit=crop' },
  { city: 'New York', country: 'USA', price: 420, imageUrl: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=400&h=300&auto=format&fit=crop' },
  { city: 'London', country: 'United Kingdom', price: 150, imageUrl: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?q=80&w=400&h=300&auto=format&fit=crop' },
  { city: 'Bangkok', country: 'Thailand', price: 550, imageUrl: 'https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=400&h=300&auto=format&fit=crop' },
  { city: 'Paris', country: 'France', price: 180, imageUrl: 'https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=400&h=300&auto=format&fit=crop' },
  { city: 'Istanbul', country: 'Turkey', price: 280, imageUrl: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?q=80&w=400&h=300&auto=format&fit=crop' },
];

export const TOP_HOLIDAYS: HolidayPackage[] = [
    { name: 'Maldives Getaway', location: 'Maldives', duration: '7 Nights', price: 1200, imageUrl: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=400&h=300&auto=format&fit=crop' },
    { name: 'Rome Historical Tour', location: 'Italy', duration: '5 Nights', price: 850, imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=400&h=300&auto=format&fit=crop' },
    { name: 'Singapore Spectacle', location: 'Singapore', duration: '6 Nights', price: 1100, imageUrl: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=400&h=300&auto=format&fit=crop' },
    { name: 'Tokyo Adventure', location: 'Japan', duration: '10 Nights', price: 2100, imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=400&h=300&auto=format&fit=crop' },
];

export const POPULAR_AIRLINES: Airline[] = [
    { name: 'Emirates', logoUrl: 'https://cdn.simpleicons.org/emirates/C81018' },
    { name: 'Qatar Airways', logoUrl: 'https://cdn.simpleicons.org/qatarairways/5C0D35' },
    { name: 'British Airways', logoUrl: 'https://cdn.simpleicons.org/britishairways/003366' },
    { name: 'Turkish Airlines', logoUrl: 'https://cdn.simpleicons.org/turkishairlines/C60C0C' },
    { name: 'Etihad Airways', logoUrl: 'https://cdn.simpleicons.org/etihadairways/B58A31' },
    { name: 'Lufthansa', logoUrl: 'https://cdn.simpleicons.org/lufthansa/05164D' },
    { name: 'KLM', logoUrl: 'https://cdn.simpleicons.org/klm/00A1DE' },
    { name: 'Singapore Airlines', logoUrl: 'https://cdn.simpleicons.org/singaporeairlines/F99900' },
];

export const TESTIMONIALS: Testimonial[] = [
    {
        author: 'Jasmine',
        initials: 'J',
        rating: 5,
        text: 'Best service at very competitive rates. The agent was patient, clearly understood my needs, and communicated the ticket limitations and cancellation policy effectively.'
    },
    {
        author: 'Sahil Kalia',
        initials: 'SK',
        rating: 5,
        text: 'A great experience working with the team. They are knowledgeable, patient, and professional. I went back and forth multiple times before finalizing, and they were helpful throughout.'
    },
    {
        author: 'Sourav',
        initials: 'S',
        rating: 5,
        text: 'Sourav made my first trip to India after a long time memorable. He was kind, courteous, and patient, making recommendations to get my money’s worth.'
    },
    {
        author: 'Priya Sharma',
        initials: 'PS',
        rating: 5,
        text: 'Fantastic customer service! They found me an amazing deal on a last-minute flight to Mumbai. The entire process was seamless and stress-free. Highly recommended!'
    },
    {
        author: 'David Chen',
        initials: 'DC',
        rating: 4,
        text: 'Good prices and helpful staff. The website is easy to navigate. I would use Travelohome again for my future travel plans to Asia.'
    },
    {
        author: 'Maria Garcia',
        initials: 'MG',
        rating: 5,
        text: 'I was struggling to find a good holiday package for my family, but Travelohome made it so easy. They customized a trip to the Maldives that was perfect for us. Thank you!'
    },
    {
        author: 'Liam O\'Connell',
        initials: 'LO',
        rating: 5,
        text: 'The 24/7 support is not a joke. I had to make a change to my booking late at night and their team was immediately available and incredibly helpful. Five stars!'
    },
    {
        author: 'Aisha Ahmed',
        initials: 'AA',
        rating: 5,
        text: 'The price match guarantee gave me peace of mind. I found a slightly cheaper flight elsewhere, and they honored their promise without any hassle. Excellent service.'
    },
    {
        author: 'Emily White',
        initials: 'EW',
        rating: 5,
        text: 'Absolutely seamless booking process from start to finish. The team was incredibly responsive and found us a deal that beat every other site. Will definitely book with Travelohome again!'
    },
    {
        author: 'Michael B.',
        initials: 'MB',
        rating: 4,
        text: 'Very happy with the holiday package to Thailand. Everything was well-organized, and the price was very reasonable. The only small issue was a slight delay on one of our transfers.'
    },
    {
        author: 'Samantha Lee',
        initials: 'SL',
        rating: 5,
        text: 'Travelohome is my go-to for flights to India. They consistently find the best prices and their customer support is top-notch. They make international travel so much less stressful.'
    },
    {
        author: 'Chris Johnson',
        initials: 'CJ',
        rating: 5,
        text: 'Used them for a multi-city trip across Europe and it was flawless. The platform was easy to use and the agents on the phone were knowledgeable and friendly. 10/10 service.'
    }
];

export const FLIGHT_DEALS: FlightDeal[] = [
  { airlineName: 'Etihad', airlineLogoUrl: 'https://logo.clearbit.com/etihad.com', fromCode: 'NYC', fromCity: 'New York', toCode: 'BLR', toCity: 'Bangalore', travelClass: 'Economy', dates: 'Jan 21 – Feb 11', tripType: 'Round Trip', price: 433 },
  { airlineName: 'Virgin Atlantic', airlineLogoUrl: 'https://logo.clearbit.com/virginatlantic.com', fromCode: 'SEA', fromCity: 'Seattle', toCode: 'BOM', toCity: 'Mumbai', travelClass: 'Economy', dates: 'Oct 29 – Nov 07', tripType: 'Round Trip', price: 699 },
  { airlineName: 'American Airline', airlineLogoUrl: 'https://logo.clearbit.com/aa.com', fromCode: 'DFW', fromCity: 'Dallas-Fort Worth', toCode: 'DEL', toCity: 'Delhi', travelClass: 'Economy', dates: 'Nov 04 – Nov 18', tripType: 'Round Trip', price: 766 },
  { airlineName: 'Saudi Arabian Airlines', airlineLogoUrl: 'https://logo.clearbit.com/saudia.com', fromCode: 'IAD', fromCity: 'Washington, DC', toCode: 'BOM', toCity: 'Mumbai', travelClass: 'Economy', dates: 'Nov 06 – Nov 16', tripType: 'Round Trip', price: 766 },
  { airlineName: 'United Airlines', airlineLogoUrl: 'https://logo.clearbit.com/united.com', fromCode: 'DTW', fromCity: 'Detroit', toCode: 'DEL', toCity: 'Delhi', travelClass: 'Economy', dates: 'Nov 10 – Dec 05', tripType: 'Round Trip', price: 769 },
  { airlineName: 'American Airline', airlineLogoUrl: 'https://logo.clearbit.com/aa.com', fromCode: 'BOS', fromCity: 'Boston', toCode: 'DEL', toCity: 'Delhi', travelClass: 'Economy', dates: 'Nov 24 – Dec 12', tripType: 'Round Trip', price: 779 },
];


export const SPECIAL_OFFERS: SpecialOffer[] = [
    { fromCode: 'IAD', fromCity: 'Washington', toCode: 'BOM', toCity: 'Mumbai', price: 552 },
    { fromCode: 'DFW', fromCity: 'Dallas', toCode: 'DEL', toCity: 'Delhi', price: 552 },
    { fromCode: 'ORD', fromCity: 'Chicago', toCode: 'BLR', toCity: 'Bangalore', price: 552 },
];

export const FAQS = [
    {
        question: "How can I find the cheapest flights?",
        answer: "To find the cheapest flights, be flexible with your travel dates, book in advance (usually 2-3 months), and compare prices using our search engine. Signing up for our newsletter also gives you access to exclusive deals."
    },
    {
        question: "What is your cancellation policy?",
        answer: "Cancellation policies vary depending on the airline and fare type. You can find the specific cancellation policy for your ticket during the booking process and in your confirmation email. For more details, please visit our 'Cancellation' page in the footer."
    },
    {
        question: "Are my payments secure?",
        answer: "Yes, absolutely. We use industry-standard SSL encryption for all transactions to protect your personal and payment information. Your security is our top priority."
    },
    {
        question: "Can I book a multi-city trip?",
        answer: "Yes, you can easily book a multi-city trip using our booking form. Simply select the 'Multi City' option in the flights tab and add as many legs to your journey as you need."
    },
    {
        question: "How do I manage my booking after purchase?",
        answer: "You can view, modify, or get details about your booking by visiting the 'Manage My Booking' page. You will need your booking reference number and the last name used for the reservation."
    },
    {
        question: "Do you offer holiday packages?",
        answer: "Yes, we offer a wide range of holiday packages that include flights, hotels, and sometimes tours and activities. You can browse our curated packages under the 'Holidays' tab."
    }
];
