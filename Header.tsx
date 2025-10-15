import React, { useState } from 'react';

interface HeaderProps {
    onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", page: "home" },
    { label: "Booking Search", page: "booking-search" },
    { label: "Enquiry Form", page: "enquiry" },
    { label: "About Us", page: "about" },
    { label: "Contact Us", page: "contact" },
    { label: "Online Check-In", page: "online-check-in" },
  ];
  
  const handleNavClick = (e: React.MouseEvent, page: string) => {
      e.preventDefault();
      onNavigate(page);
      setIsMenuOpen(false);
  }

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          {/* Logo */}
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }} className="flex items-center flex-shrink-0" aria-label="Travelohome Home">
            <div className="h-12 w-auto mr-3">
              <img 
                src="/components/travelohomelogo.png" 
                alt="TraveloHome Logo" 
                className="h-full w-auto object-contain"
              />
            </div>
          </a>
          
          {/* Centered navigation for desktop */}
          <div className="hidden lg:flex items-center space-x-8">
             {navLinks.map(link => (
                  <a href="#" key={link.label} onClick={(e) => handleNavClick(e, link.page)} className="text-slate-800 hover:text-blue-600 font-medium transition-colors">
                      {link.label}
                  </a>
              ))}
          </div>

          {/* Contact info on the right for desktop */}
          <div className="hidden lg:flex items-center space-x-3">
            <i className="fas fa-headset text-4xl text-cyan-600"></i>
            <div>
                <p className="text-sm text-slate-600">call now 24/7 Toll Free:</p>
                <a href="tel:+18882172872" className="font-bold text-slate-800 text-lg hover:text-blue-600">+1 888-217-2872</a>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-700 focus:outline-none">
              <i className={isMenuOpen ? "fas fa-times text-2xl" : "fas fa-bars text-2xl"}></i>
            </button>
          </div>
        </div>
      </div>
      
       {/* Mobile Menu */}
      <div className={`${isMenuOpen ? 'block' : 'hidden'} lg:hidden bg-white border-t border-slate-200`}>
        <nav className="flex flex-col items-center space-y-4 py-6">
          {navLinks.map(link => (
              <a href="#" key={link.label} onClick={(e) => handleNavClick(e, link.page)} className="text-slate-700 hover:text-blue-600 font-semibold transition-colors text-lg">
                  {link.label}
              </a>
          ))}
           <a href="tel:+18882172872" className="text-slate-800 font-bold px-4 py-2 rounded-md transition-colors mt-4 text-center">
            <p className="text-sm font-medium">call now 24/7 Toll Free:</p> 
            <span className="text-lg">+1 888-217-2872</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;