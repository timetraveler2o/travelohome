import React from 'react';
import BookingForm from './BookingForm';

interface HeroProps {
    onNavigate: (page: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  
  const handleSearch = (params: any) => {
    console.log("Search initiated with params:", params);
    // Navigate to the booking search page to show results.
    onNavigate('booking-search');
  };

  return (
    <section className="relative text-white h-auto min-h-screen flex items-center py-20">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=2070&auto-format&fit=crop"
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-flying-through-the-clouds-in-a-clear-sky-4640-large.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="absolute inset-0 bg-black/50"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-4xl text-center md:text-left mb-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 leading-tight tracking-tight animate-slide-in-down">
            Your Journey Starts Here
          </h1>
          <p className="text-lg md:text-xl text-slate-200 animate-slide-in-up">
            Search, compare, and book cheap flights, hotels, and holidays.
          </p>
        </div>
        <BookingForm onSearch={handleSearch} />
      </div>
    </section>
  );
};

export default Hero;