import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Reviews from './components/Reviews';
import WhyChooseUs from './components/WhyChooseUs';
import UsaToIndiaDeals from './components/UsaToIndiaDeals';
import SpecialOffers from './components/SpecialOffers';
import Testimonials from './components/Testimonials';
import TravelDeals from './components/TravelDeals';
import CallToAction from './components/CallToAction';
import InfoBar from './components/InfoBar';
import PopularDestinations from './components/PopularDestinations';
import PopularAirlines from './components/PopularAirlines';
import TopHolidays from './components/TopHolidays';
import Footer from './components/Footer';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import Legal from './components/Legal';
import OnlineCheckIn from './components/OnlineCheckIn';
import BookingSearch from './components/BookingSearch';
import EnquiryForm from './components/EnquiryForm';


const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    if (currentPage.startsWith('legal:')) {
      const pageSlug = currentPage.split(':')[1];
      return <Legal pageSlug={pageSlug} />;
    }
    
    switch(currentPage) {
      case 'home':
        return (
          <>
            <Hero onNavigate={handleNavigate} />
            <Reviews />
            <WhyChooseUs />
            <UsaToIndiaDeals />
            <SpecialOffers />
            <TravelDeals />
            <Testimonials />
            <CallToAction />
            <InfoBar />
            <PopularDestinations />
            <TopHolidays />
            <PopularAirlines />
          </>
        );
      case 'about':
        return <AboutUs />;
      case 'contact':
        return <ContactUs />;
      case 'enquiry':
        return <EnquiryForm />;
       case 'booking-search':
        return <BookingSearch />;
      case 'online-check-in':
        return <OnlineCheckIn />;
      default:
        return null;
    }
  }

  return (
    <div className="bg-slate-50 font-sans">
      <Header onNavigate={handleNavigate} />
      <main>
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;