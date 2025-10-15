import Papa from 'papaparse';

export interface AirportSuggestion {
  id: string;
  name: string;
  city: string;
  country: string;
  iataCode: string;
  icaoCode: string;
  region: string;
  continent: string;
  displayText: string;
}

export interface CountryData {
  id: string;
  code: string;
  name: string;
  continent: string;
}

export interface RegionData {
  id: string;
  code: string;
  name: string;
  continent: string;
  iso_country: string;
}

let airportsData: AirportSuggestion[] = [];
let countriesData: CountryData[] = [];
let regionsData: RegionData[] = [];
let isDataLoaded = false;

// Load CSV data
const loadCSVData = async () => {
  if (isDataLoaded) return;

  try {
    // Load airports data
    const airportsResponse = await fetch('/airports.csv');
    const airportsText = await airportsResponse.text();
    
    // Load countries data
    const countriesResponse = await fetch('/countries.csv');
    const countriesText = await countriesResponse.text();
    
    // Load regions data
    const regionsResponse = await fetch('/regions.csv');
    const regionsText = await regionsResponse.text();

    // Parse countries data
    Papa.parse(countriesText, {
      header: true,
      complete: (results) => {
        countriesData = results.data.map((row: any) => ({
          id: row.id,
          code: row.code,
          name: row.name,
          continent: row.continent
        }));
      }
    });

    // Parse regions data
    Papa.parse(regionsText, {
      header: true,
      complete: (results) => {
        regionsData = results.data.map((row: any) => ({
          id: row.id,
          code: row.code,
          name: row.name,
          continent: row.continent,
          iso_country: row.iso_country
        }));
      }
    });

    // Parse airports data
    Papa.parse(airportsText, {
      header: true,
      complete: (results) => {
        airportsData = results.data
          .filter((row: any) => row.iata_code && row.iata_code.trim() !== '') // Only airports with IATA codes
          .map((row: any) => {
            const country = countriesData.find(c => c.code === row.iso_country);
            const region = regionsData.find(r => r.code === row.iso_region);
            
            return {
              id: row.id,
              name: row.name,
              city: row.municipality || '',
              country: country?.name || row.iso_country,
              iataCode: row.iata_code,
              icaoCode: row.icao_code || '',
              region: region?.name || row.iso_region,
              continent: row.continent,
              displayText: `${row.name} (${row.iata_code}) - ${row.municipality || ''}, ${country?.name || row.iso_country}`
            };
          });
        
        isDataLoaded = true;
      }
    });

  } catch (error) {
    console.error('Error loading CSV data:', error);
  }
};

// Initialize data loading
loadCSVData();

export const searchAirports = async (query: string): Promise<AirportSuggestion[]> => {
  // Ensure data is loaded
  if (!isDataLoaded) {
    await loadCSVData();
    // Wait a bit for parsing to complete
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  if (!query || query.length < 2) return [];

  const searchTerm = query.toLowerCase();
  
  return airportsData
    .filter(airport => 
      airport.name.toLowerCase().includes(searchTerm) ||
      airport.city.toLowerCase().includes(searchTerm) ||
      airport.country.toLowerCase().includes(searchTerm) ||
      airport.iataCode.toLowerCase().includes(searchTerm) ||
      airport.icaoCode.toLowerCase().includes(searchTerm)
    )
    .slice(0, 10); // Limit to 10 results
};

export const getAirportByCode = async (code: string): Promise<AirportSuggestion | null> => {
  if (!isDataLoaded) {
    await loadCSVData();
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  return airportsData.find(airport => 
    airport.iataCode.toLowerCase() === code.toLowerCase() ||
    airport.icaoCode.toLowerCase() === code.toLowerCase()
  ) || null;
};