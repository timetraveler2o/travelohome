import React, { useState, useRef, useEffect } from 'react';
import { BookingType } from '../types';
import AirportAutocomplete from './AirportAutocomplete';
import { AirportSuggestion } from '../utils/airportData';
import { generateAgentEmailTemplate, formatTravelType, formatBudget } from '../utils/emailTemplates';

interface MultiCityLeg {
    from: string;
    to: string;
    date: string;
}

interface BookingFormProps {
    onSearch: (params: any) => void;
}


const BookingForm: React.FC<BookingFormProps> = ({ onSearch }) => {
  const [activeTab, setActiveTab] = useState<BookingType>(BookingType.Flights);
  const [flightType, setFlightType] = useState('Return');
  const [multiCityLegs, setMultiCityLegs] = useState<MultiCityLeg[]>([
      { from: '', to: '', date: '' },
      { from: '', to: '', date: '' },
  ]);
  const [passengers, setPassengers] = useState({ adults: 1, children: 0, infants: 0 });
  const [isPassengerPopoverOpen, setIsPassengerPopoverOpen] = useState(false);
  const passengerPopoverRef = useRef<HTMLDivElement>(null);

  // State for form inputs
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [departDate, setDepartDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [hotelDestination, setHotelDestination] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [holidayDestination, setHolidayDestination] = useState('');
  const [holidayDepartDate, setHolidayDepartDate] = useState('');

  // New state for contact info
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitError, setSubmitError] = useState('');

  // Validation states
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');

  // Airport selection handlers
  const handleFromAirportChange = (value: string, airport?: AirportSuggestion) => {
    setFrom(value);
  };

  const handleToAirportChange = (value: string, airport?: AirportSuggestion) => {
    setTo(value);
  };

  const handleMultiCityFromChange = (index: number, value: string, airport?: AirportSuggestion) => {
    handleLegChange(index, 'from', value);
  };

  const handleMultiCityToChange = (index: number, value: string, airport?: AirportSuggestion) => {
    handleLegChange(index, 'to', value);
  };

  // Validation functions
  const validateName = (value: string) => {
    if (value.length > 10) {
      setNameError('Name must be 10 characters or less');
      return false;
    }
    setNameError('');
    return true;
  };

  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value && !emailRegex.test(value)) {
      setEmailError('Please enter a valid email address');
      return false;
    }
    setEmailError('');
    return true;
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length <= 10) {
      setName(value);
      validateName(value);
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
  };


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (passengerPopoverRef.current && !passengerPopoverRef.current.contains(event.target as Node)) {
            setIsPassengerPopoverOpen(false);
        }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
        document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  const handleSearchClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    
    // Validate form before submission
    const isNameValid = validateName(name);
    const isEmailValid = validateEmail(email);
    
    if (!isNameValid || !isEmailValid || !name || !email) {
      setSubmitError('Please fill in all required fields correctly.');
      return;
    }
    
    setIsSubmitting(true);
    setSubmitError('');
    setSubmitMessage('');
    
    let searchParams = {};
    
    const contactInfo = { name, email, phone };

    if (activeTab === BookingType.Flights) {
      searchParams = {
        ...contactInfo,
        type: 'flight',
        flightType,
        from,
        to,
        departDate,
        returnDate: flightType === 'Return' ? returnDate : undefined,
        multiCityLegs: flightType === 'Multi City' ? multiCityLegs : undefined,
        passengers,
      };
    } else if (activeTab === BookingType.Hotels) {
      searchParams = {
        ...contactInfo,
        type: 'hotel',
        destination: hotelDestination,
        checkInDate,
        checkOutDate,
        passengers,
      };
    } else if (activeTab === BookingType.Holidays) {
      searchParams = {
        ...contactInfo,
        type: 'holiday',
        destination: holidayDestination,
        departDate: holidayDepartDate,
        passengers,
      };
    }

    try {
      // Submit to Web3Forms
      const formData = new FormData();
      const accessKey = (import.meta as any).env?.VITE_WEB3FORMS_ACCESS_KEY;
      
      console.log('🔍 Debug Info:');
      console.log('Access Key:', accessKey ? 'Present' : 'Missing');
      console.log('Form Data:', { name, email, phone, activeTab });
      
      if (!accessKey) {
        throw new Error('Web3Forms access key not configured. Please add VITE_WEB3FORMS_ACCESS_KEY to your .env.local file.');
      }
      
      formData.append('access_key', accessKey);
      formData.append('subject', `Travel Enquiry - ${formatTravelType(activeTab)}`);
      formData.append('from_name', name);
      formData.append('email', email);
      formData.append('phone', phone || 'Not provided');
      
      // Generate professional email content
      const emailContent = generateAgentEmailTemplate({
        name,
        email,
        phone: phone || 'Not provided',
        travelType: activeTab,
        flyingFrom: from || 'Not provided',
        flyingTo: to || 'Not provided',
        departureDate: departDate || holidayDepartDate || checkInDate || 'Not provided',
passengers: passengers,
        budget: 'Not provided',
        message: `Travel enquiry for ${formatTravelType(activeTab)}`,
        ...searchParams
      });
      
      formData.append('message', emailContent);
      formData.append('content_type', 'text/html');

      console.log('📤 Sending request to Web3Forms...');
      
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      console.log('📥 Response status:', response.status);
      console.log('📥 Response ok:', response.ok);
      
      const result = await response.json();
      console.log('📥 Response data:', result);

      if (result.success) {
        console.log('✅ Form submitted successfully');
        setSubmitMessage('Thank you for your submission! Our dedicated team will reach you shortly with better travel deals and discounted fares.');
        // Reset form
        setName('');
        setEmail('');
        setPhone('');
        setFrom('');
        setTo('');
        setDepartDate('');
        setReturnDate('');
        setHotelDestination('');
        setCheckInDate('');
        setCheckOutDate('');
        setHolidayDestination('');
        setHolidayDepartDate('');
        setMultiCityLegs([{ from: '', to: '', date: '' }, { from: '', to: '', date: '' }]);
        setPassengers({ adults: 1, children: 0, infants: 0 });
      } else {
        console.error('❌ Form submission failed:', result);
        setSubmitError(`Failed to send enquiry: ${result.message || 'Unknown error'}. Please try again.`);
      }
    } catch (error) {
      console.error('❌ Error during form submission:', error);
      setSubmitError(`An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}. Please try again.`);
    } finally {
      setIsSubmitting(false);
    }
    
    // Don't call onSearch to prevent navigation to booking search page
    // onSearch(searchParams);
  };

  const handleAddLeg = () => {
      if (multiCityLegs.length < 6) { // Limit to 6 legs
          setMultiCityLegs([...multiCityLegs, { from: '', to: '', date: '' }]);
      }
  };

  const handleRemoveLeg = (index: number) => {
      const newLegs = [...multiCityLegs];
      newLegs.splice(index, 1);
      setMultiCityLegs(newLegs);
  };

  const handleLegChange = (index: number, field: keyof MultiCityLeg, value: string) => {
      const newLegs = [...multiCityLegs];
      newLegs[index][field] = value;
      setMultiCityLegs(newLegs);
  };

  const handlePassengerChange = (type: 'adults' | 'children' | 'infants', value: number) => {
      const numValue = Number(value);
      if (numValue < 0) return;
      if (type === 'adults' && numValue < 1) return; // Must have at least one adult
      setPassengers(prev => ({ ...prev, [type]: numValue }));
  };

  const inputClasses = "w-full p-3 h-12 rounded-lg border border-white/20 bg-white/10 placeholder-slate-300 text-white focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition";
  const labelClasses = "block text-sm font-medium text-slate-200 mb-1.5";
  
  const renderContactInfo = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 mt-4 border-t border-white/10">
        <div>
            <label className={labelClasses}>Your Name</label>
            <input 
              type="text" 
              placeholder="Full Name" 
              className={`${inputClasses} ${nameError ? 'border-red-400 focus:ring-red-400 focus:border-red-400' : ''}`}
              value={name} 
              onChange={handleNameChange} 
              maxLength={10}
              required 
            />
            {nameError && <p className="text-red-400 text-xs mt-1">{nameError}</p>}
            <p className="text-slate-400 text-xs mt-1">{name.length}/10 characters</p>
        </div>
        <div>
            <label className={labelClasses}>Email Address</label>
            <input 
              type="email" 
              placeholder="example@email.com" 
              className={`${inputClasses} ${emailError ? 'border-red-400 focus:ring-red-400 focus:border-red-400' : ''}`}
              value={email} 
              onChange={handleEmailChange} 
              required 
            />
            {emailError && <p className="text-red-400 text-xs mt-1">{emailError}</p>}
        </div>
        <div>
            <label className={labelClasses}>Phone Number</label>
            <input type="tel" placeholder="+1 (555) 123-4567" className={inputClasses} value={phone} onChange={e => setPhone(e.target.value)} required />
        </div>
        
        {/* Submission feedback messages */}
        {(submitMessage || submitError) && (
          <div className="md:col-span-3 mt-4">
            {submitMessage && (
              <div className="bg-green-500/20 border border-green-400 text-green-300 px-6 py-4 rounded-lg flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-green-300 mb-2">
                    <i className="fas fa-check-circle mr-2"></i>
                    Submission Successful!
                  </h3>
                  <p className="text-green-200 leading-relaxed">
                    {submitMessage}
                  </p>
                  <div className="mt-3 flex items-center text-green-300 text-sm">
                    <i className="fas fa-phone mr-2"></i>
                    <span>We'll contact you within 24 hours</span>
                  </div>
                </div>
              </div>
            )}
            {submitError && (
              <div className="bg-red-500/20 border border-red-400 text-red-300 px-4 py-3 rounded-lg">
                <i className="fas fa-exclamation-circle mr-2"></i>
                {submitError}
              </div>
            )}
          </div>
        )}
    </div>
  );

  const renderPassengerSelector = () => {
    const totalPassengers = passengers.adults + passengers.children + passengers.infants;
    return (
        <div className="relative" ref={passengerPopoverRef}>
            <label className={labelClasses}>Passengers</label>
            <button
                type="button"
                onClick={() => setIsPassengerPopoverOpen(!isPassengerPopoverOpen)}
                className={`${inputClasses} text-left flex items-center`}
            >
                <i className="fas fa-user-friends mr-2 opacity-70"></i>
                <span className="truncate">
                    {totalPassengers} Traveller{totalPassengers > 1 ? 's' : ''}
                </span>
            </button>
            {isPassengerPopoverOpen && (
                <div className="absolute top-full mt-2 w-full sm:w-80 bg-slate-900/80 backdrop-blur-sm border border-slate-600 rounded-lg shadow-2xl p-4 z-20">
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <label className="text-slate-200">Adults (12+ yrs)</label>
                            <input type="number" min="1" value={passengers.adults} onChange={(e) => handlePassengerChange('adults', parseInt(e.target.value))} className="w-20 p-2 rounded bg-slate-700/50 border border-slate-600 text-white text-center focus:ring-yellow-400 focus:border-yellow-400" />
                        </div>
                        <div className="flex justify-between items-center">
                            <label className="text-slate-200">Children (2-12 yrs)</label>
                            <input type="number" min="0" value={passengers.children} onChange={(e) => handlePassengerChange('children', parseInt(e.target.value))} className="w-20 p-2 rounded bg-slate-700/50 border border-slate-600 text-white text-center focus:ring-yellow-400 focus:border-yellow-400" />
                        </div>
                        <div className="flex justify-between items-center">
                            <label className="text-slate-200">Infants (0-2 yrs)</label>
                            <input type="number" min="0" value={passengers.infants} onChange={(e) => handlePassengerChange('infants', parseInt(e.target.value))} className="w-20 p-2 rounded bg-slate-700/50 border border-slate-600 text-white text-center focus:ring-yellow-400 focus:border-yellow-400" />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};


  const renderMultiCityForm = () => (
    <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
                {renderPassengerSelector()}
            </div>
        </div>
        {multiCityLegs.map((leg, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-7 gap-4 items-end">
                <div className="md:col-span-2">
                    <AirportAutocomplete
                        label="Flying From"
                        labelClassName={labelClasses}
                        value={leg.from}
                        onChange={(value, airport) => handleMultiCityFromChange(index, value, airport)}
                        placeholder="City or Airport"
                        className={inputClasses}
                    />
                </div>
                <div className="md:col-span-2">
                    <AirportAutocomplete
                        label="Flying To"
                        labelClassName={labelClasses}
                        value={leg.to}
                        onChange={(value, airport) => handleMultiCityToChange(index, value, airport)}
                        placeholder="City or Airport"
                        className={inputClasses}
                    />
                </div>
                <div className="md:col-span-2">
                    <label className={labelClasses}>Depart</label>
                    <input type="date" className={inputClasses} value={leg.date} onChange={(e) => handleLegChange(index, 'date', e.target.value)} />
                </div>
                <div className="md:col-span-1 flex items-center h-full">
                    {index > 1 && (
                        <button type="button" onClick={() => handleRemoveLeg(index)} className="w-full bg-red-500/30 text-white font-bold p-3 rounded-md hover:bg-red-500/60 transition duration-300 h-12">
                            <i className="fas fa-trash"></i>
                        </button>
                    )}
                </div>
            </div>
        ))}
         {renderContactInfo()}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-4 pt-4 border-t border-white/10 gap-4">
            <button type="button" onClick={handleAddLeg} className="bg-blue-600/30 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-600/60 transition-colors w-full sm:w-auto">
                <i className="fas fa-plus mr-2"></i>Add another flight
            </button>
            <button 
              onClick={handleSearchClick} 
              disabled={isSubmitting}
              className={`w-full sm:w-auto font-bold p-3 px-8 rounded-lg transition duration-300 text-lg transform ${
                isSubmitting 
                  ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
                  : 'bg-yellow-400 text-slate-900 hover:bg-yellow-500 hover:scale-105'
              }`}
            >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>Sending...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane mr-2"></i>Send Enquiry
                  </>
                )}
            </button>
        </div>
    </div>
  );

  const renderFlightForm = () => (
    <div>
        <div className="flex space-x-4 mb-6">
            {['Return', 'One Way', 'Multi City'].map(type => (
                <label key={type} className="flex items-center space-x-2 cursor-pointer">
                    <input type="radio" name="flightType" value={type} checked={flightType === type} onChange={(e) => setFlightType(e.target.value)} className="form-radio h-4 w-4 text-yellow-400 bg-transparent border-slate-400 focus:ring-yellow-500" />
                    <span className="font-medium">{type}</span>
                </label>
            ))}
        </div>
        
        {flightType === 'Multi City' ? renderMultiCityForm() : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
                <div className="lg:col-span-3">
                    <AirportAutocomplete
                        label="Flying From"
                        labelClassName={labelClasses}
                        value={from}
                        onChange={handleFromAirportChange}
                        placeholder="City or Airport"
                        className={inputClasses}
                    />
                </div>
                <div className="lg:col-span-3">
                    <AirportAutocomplete
                        label="Flying To"
                        labelClassName={labelClasses}
                        value={to}
                        onChange={handleToAirportChange}
                        placeholder="City or Airport"
                        className={inputClasses}
                    />
                </div>
                <div className="lg:col-span-2">
                    <label className={labelClasses}>Depart</label>
                    <input type="date" className={inputClasses} value={departDate} onChange={e => setDepartDate(e.target.value)} />
                </div>
                <div className="lg:col-span-2">
                    <label className={labelClasses}>Return</label>
                    <input type="date" className={inputClasses} disabled={flightType === 'One Way'} value={returnDate} onChange={e => setReturnDate(e.target.value)} />
                </div>
                 <div className="md:col-span-2 lg:col-span-2">
                    {renderPassengerSelector()}
                </div>
                <div className="col-span-full">
                    {renderContactInfo()}
                </div>
                <div className="col-span-full pt-4 mt-2 flex justify-end">
                    <button 
                      onClick={handleSearchClick} 
                      disabled={isSubmitting}
                      className={`w-full md:w-auto font-bold p-3 px-10 rounded-lg transition duration-300 text-lg transform ${
                        isSubmitting 
                          ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
                          : 'bg-yellow-400 text-slate-900 hover:bg-yellow-500 hover:scale-105'
                      }`}
                    >
                        {isSubmitting ? (
                          <>
                            <i className="fas fa-spinner fa-spin mr-2"></i>Sending...
                          </>
                        ) : (
                          <>
                            <i className="fas fa-paper-plane mr-2"></i>Send Enquiry
                          </>
                        )}
                    </button>
                </div>
            </div>
        )}
    </div>
  );

  const renderHotelForm = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
        <div className="lg:col-span-2">
            <label className={labelClasses}>Destination</label>
            <input type="text" placeholder="City, e.g. New York" className={inputClasses} value={hotelDestination} onChange={e => setHotelDestination(e.target.value)} />
        </div>
        <div>
            <label className={labelClasses}>Check-in</label>
            <input type="date" className={inputClasses} value={checkInDate} onChange={e => setCheckInDate(e.target.value)} />
        </div>
        <div>
            <label className={labelClasses}>Check-out</label>
            <input type="date" className={inputClasses} value={checkOutDate} onChange={e => setCheckOutDate(e.target.value)} />
        </div>
        <div>
            {renderPassengerSelector()}
        </div>
        <div className="lg:col-span-5">
            {renderContactInfo()}
        </div>
        <div className="lg:col-span-5 flex justify-end pt-4 mt-2">
            <button 
              onClick={handleSearchClick} 
              disabled={isSubmitting}
              className={`w-full lg:w-auto font-bold p-3 px-8 rounded-lg transition duration-300 text-lg transform ${
                isSubmitting 
                  ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
                  : 'bg-yellow-400 text-slate-900 hover:bg-yellow-500 hover:scale-105'
              }`}
            >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>Sending...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane mr-2"></i>Send Enquiry
                  </>
                )}
            </button>
        </div>
    </div>
  );
  
  const renderHolidayForm = () => (
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
        <div className="lg:col-span-2">
            <label className={labelClasses}>Destination</label>
            <input type="text" placeholder="City or Country" className={inputClasses} value={holidayDestination} onChange={e => setHolidayDestination(e.target.value)} />
        </div>
        <div>
            <label className={labelClasses}>Departure Date</label>
            <input type="date" className={inputClasses} value={holidayDepartDate} onChange={e => setHolidayDepartDate(e.target.value)} />
        </div>
        <div>
            {renderPassengerSelector()}
        </div>
         <div className="lg:col-span-5">
             {renderContactInfo()}
         </div>
         <div className="lg:col-span-5 flex justify-end pt-4 mt-2">
            <button 
              onClick={handleSearchClick} 
              disabled={isSubmitting}
              className={`w-full lg:w-auto font-bold p-3 px-8 rounded-lg transition duration-300 text-lg transform ${
                isSubmitting 
                  ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
                  : 'bg-yellow-400 text-slate-900 hover:bg-yellow-500 hover:scale-105'
              }`}
            >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>Sending...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane mr-2"></i>Send Enquiry
                  </>
                )}
            </button>
        </div>
    </div>
  );

  return (
    <div className="bg-black/20 backdrop-blur-lg p-4 md:p-6 rounded-2xl shadow-2xl text-white border border-white/20">
      <div className="flex border-b border-white/20 mb-6">
        {(Object.values(BookingType)).map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 sm:px-4 py-3 text-base sm:text-lg font-semibold transition-colors duration-300 relative ${activeTab === tab ? 'text-white' : 'text-slate-300 hover:text-white'}`}
          >
            {tab === BookingType.Flights && <i className="fas fa-plane-departure mr-2"></i>}
            {tab === BookingType.Hotels && <i className="fas fa-hotel mr-2"></i>}
            {tab === BookingType.Holidays && <i className="fas fa-umbrella-beach mr-2"></i>}
            {tab}
            {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-400 rounded-t-full"></div>}
          </button>
        ))}
      </div>
      
      <form>
        {activeTab === BookingType.Flights && renderFlightForm()}
        {activeTab === BookingType.Hotels && renderHotelForm()}
        {activeTab === BookingType.Holidays && renderHolidayForm()}
      </form>
    </div>
  );
};

export default BookingForm;