import React, { useRef } from 'react';

interface FooterProps {
    onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const emailInputRef = useRef<HTMLInputElement>(null);

  const footerLinks = {
    'Top Airlines': [
        { label: 'Air Canada Flights', page: 'home' },
        { label: 'Air India Flights', page: 'home' },
        { label: 'American Airlines', page: 'home' },
        { label: 'British Airways', page: 'home' },
        { label: 'Emirates Flights', page: 'home' },
        { label: 'United Airlines', page: 'home' },
    ],
    'Quick Links': [
        { label: 'USA to Delhi Flights', page: 'home' },
        { label: 'USA to Mumbai Flights', page: 'home' },
        { label: 'USA to Chennai Flights', page: 'home' },
        { label: 'USA to Bangalore Flights', page: 'home' },
        { label: 'USA to Hyderabad Flights', page: 'home' },
        { label: 'USA to Ahmedabad Flights', page: 'home' },
    ],
    'Legal/Privacy': [
        { label: 'Privacy Policy', page: 'legal:privacy-policy' },
        { label: 'Disclaimer', page: 'legal:disclaimer' },
        { label: 'Terms & Conditions', page: 'legal:terms-conditions' },
        { label: 'Refund Policy', page: 'legal:refund-policy' },
        { label: 'Cancellation', page: 'legal:cancellation' },
    ],
  };

  const paymentLogos = [
    { name: 'Visa', url: 'https://cdn.simpleicons.org/visa/FFFFFF' },
    { name: 'Mastercard', url: 'https://cdn.simpleicons.org/mastercard/FFFFFF' },
    { name: 'American Express', url: 'https://cdn.simpleicons.org/americanexpress/FFFFFF' },
    { name: 'Zelle', url: 'https://cdn.simpleicons.org/zelle/FFFFFF' },
    { name: 'Bank of America', url: 'https://cdn.simpleicons.org/bankofamerica/FFFFFF' },
    { name: 'IATA', url: 'https://cdn.simpleicons.org/iata/FFFFFF' },
  ];
  
  const handleNavClick = (e: React.MouseEvent, page: string) => {
      e.preventDefault();
      onNavigate(page);
  }

  const handleJoinNow = () => {
    const email = emailInputRef.current?.value;
    if (email && /\S+@\S+\.\S+/.test(email)) {
        alert(`Thank you for subscribing with ${email}!`);
        if (emailInputRef.current) {
            emailInputRef.current.value = '';
        }
    } else {
        alert('Please enter a valid email address.');
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Travelohome */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-white mb-4">Travelohome</h3>
            <p className="text-slate-400 mb-6 text-sm leading-relaxed">
              Travelohome provides the cheapest airfares, hotel deals, and holiday packages with exceptional discounts, designed to make your trips budget-friendly.
            </p>
             <div className="flex space-x-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-xl h-10 w-10 flex items-center justify-center bg-slate-800 rounded-full hover:bg-blue-600 transition-colors"><i className="fab fa-facebook-f"></i></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-xl h-10 w-10 flex items-center justify-center bg-slate-800 rounded-full hover:bg-sky-500 transition-colors"><i className="fab fa-twitter"></i></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-xl h-10 w-10 flex items-center justify-center bg-slate-800 rounded-full hover:bg-pink-600 transition-colors"><i className="fab fa-instagram"></i></a>
            </div>
          </div>

          {/* Link Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}><a href="#" onClick={(e) => handleNavClick(e, link.page)} className="hover:text-white transition-colors text-slate-400 text-sm">{link.label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-slate-800 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                 <h4 className="font-semibold text-white">Subscribe for deals and updates</h4>
                 <div className="mt-2 flex rounded-lg shadow-sm">
                    <input ref={emailInputRef} type="email" placeholder="Enter your email" className="bg-slate-800 text-white px-4 py-2.5 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full text-sm" />
                    <button onClick={handleJoinNow} className="bg-blue-600 text-white px-5 py-2.5 rounded-r-lg hover:bg-blue-700 font-semibold text-sm">Subscribe</button>
                 </div>
             </div>
             <div className="text-center md:text-right">
                <p className="mb-2 text-slate-400 text-sm">We Accept:</p>
                <div className="flex justify-center items-center flex-wrap gap-x-4 gap-y-2">
                    {paymentLogos.map(logo => (
                        <img 
                            key={logo.name}
                            src={logo.url} 
                            alt={logo.name} 
                            className="h-7 object-contain"
                            title={logo.name}
                        />
                    ))}
                </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 text-center text-sm text-slate-500">
            <p>&copy; {new Date().getFullYear()} Travelohome. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;