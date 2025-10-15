import React from 'react';
import { AtolIcon, SecureBookingIcon, IataIcon, PriceGuaranteeIcon } from '../constants';

const features = [
  { icon: <AtolIcon />, title: 'ATOL Protected', description: 'Your bookings are financially protected.' },
  { icon: <SecureBookingIcon />, title: 'Secure Online Booking', description: 'We use secure encryption for all transactions.' },
  { icon: <IataIcon />, title: 'IATA Accredited', description: 'A recognised and trusted travel agency.' },
  { icon: <PriceGuaranteeIcon />, title: 'Price Match Guarantee', description: 'We promise the best prices for your travel.' },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Why Choose Travelohome?</h2>
            <p className="text-lg text-slate-500 mt-3 max-w-2xl mx-auto">Your peace of mind is our top priority. Here's how we ensure your journey is seamless and secure.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-8 bg-slate-50 rounded-xl transition-all duration-300 hover:bg-white hover:shadow-xl hover:-translate-y-2">
              <div className="flex justify-center mb-5">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;