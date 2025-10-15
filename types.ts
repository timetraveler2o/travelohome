export interface Destination {
  city: string;
  country: string;
  price: number;
  imageUrl: string;
}

export interface HolidayPackage {
  name: string;
  location: string;
  duration: string;
  price: number;
  imageUrl: string;
}

export interface Airline {
  name: string;
  logoUrl: string;
}

export enum BookingType {
  Flights = 'Flights',
  Hotels = 'Hotels',
  Holidays = 'Holidays',
}

export interface Testimonial {
  author: string;
  initials: string;
  rating: number;
  text: string;
}

export interface FlightDeal {
  airlineName: string;
  airlineLogoUrl: string;
  fromCode: string;
  fromCity: string;
  toCode: string;
  toCity: string;
  travelClass: string;
  dates: string;
  tripType: string;
  price: number;
}


export interface SpecialOffer {
  fromCode: string;
  fromCity: string;
  toCode: string;
  toCity: string;
  price: number;
}

export interface ContentItem {
    type: 'h2' | 'h3' | 'p' | 'ul' | 'ol';
    text?: string;
    items?: string[];
}