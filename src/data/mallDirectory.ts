export interface MallLocation {
  id: string;
  name: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  radius: number;
}

export interface CityMalls {
  city: string;
  malls: MallLocation[];
}

export interface CountryData {
  country: string;
  flag: string;
  cities: CityMalls[];
}

// Global mall directory - scalable structure for worldwide support
export const MALL_DIRECTORY: CountryData[] = [
  {
    country: "Israel",
    flag: "🇮🇱",
    cities: [
      {
        city: "Tel Aviv",
        malls: [
          { id: "azrieli-tlv", name: "Azrieli Mall", city: "Tel Aviv", country: "Israel", latitude: 32.0749, longitude: 34.7919, radius: 300 },
          { id: "dizengoff-center", name: "Dizengoff Center", city: "Tel Aviv", country: "Israel", latitude: 32.0772, longitude: 34.7740, radius: 250 },
          { id: "ramat-aviv", name: "Ramat Aviv Mall", city: "Tel Aviv", country: "Israel", latitude: 32.1133, longitude: 34.8044, radius: 200 },
        ],
      },
      {
        city: "Haifa",
        malls: [
          { id: "grand-canyon", name: "Grand Canyon", city: "Haifa", country: "Israel", latitude: 32.7922, longitude: 35.0418, radius: 350 },
        ],
      },
    ],
  },
  {
    country: "United States",
    flag: "🇺🇸",
    cities: [
      {
        city: "Los Angeles",
        malls: [
          { id: "westfield-century", name: "Westfield Century City", city: "Los Angeles", country: "United States", latitude: 34.0575, longitude: -118.4175, radius: 400 },
          { id: "beverly-center", name: "Beverly Center", city: "Los Angeles", country: "United States", latitude: 34.0761, longitude: -118.3617, radius: 300 },
        ],
      },
      {
        city: "New York",
        malls: [
          { id: "westfield-wtc", name: "Westfield World Trade Center", city: "New York", country: "United States", latitude: 40.7127, longitude: -74.0134, radius: 250 },
          { id: "hudson-yards", name: "Hudson Yards", city: "New York", country: "United States", latitude: 40.7539, longitude: -74.0014, radius: 300 },
        ],
      },
      {
        city: "Miami",
        malls: [
          { id: "aventura-mall", name: "Aventura Mall", city: "Miami", country: "United States", latitude: 25.9566, longitude: -80.1414, radius: 400 },
        ],
      },
    ],
  },
  {
    country: "United Kingdom",
    flag: "🇬🇧",
    cities: [
      {
        city: "London",
        malls: [
          { id: "westfield-london", name: "Westfield London", city: "London", country: "United Kingdom", latitude: 51.5074, longitude: -0.2215, radius: 350 },
          { id: "westfield-stratford", name: "Westfield Stratford City", city: "London", country: "United Kingdom", latitude: 51.5433, longitude: -0.0059, radius: 400 },
        ],
      },
    ],
  },
  {
    country: "Germany",
    flag: "🇩🇪",
    cities: [
      {
        city: "Berlin",
        malls: [
          { id: "mall-of-berlin", name: "Mall of Berlin", city: "Berlin", country: "Germany", latitude: 52.5096, longitude: 13.3761, radius: 300 },
        ],
      },
    ],
  },
  {
    country: "United Arab Emirates",
    flag: "🇦🇪",
    cities: [
      {
        city: "Dubai",
        malls: [
          { id: "dubai-mall", name: "The Dubai Mall", city: "Dubai", country: "United Arab Emirates", latitude: 25.1972, longitude: 55.2744, radius: 500 },
          { id: "mall-of-emirates", name: "Mall of the Emirates", city: "Dubai", country: "United Arab Emirates", latitude: 25.1181, longitude: 55.2006, radius: 400 },
        ],
      },
    ],
  },
];

// Flat list of all malls for search
export const getAllMalls = (): MallLocation[] => {
  return MALL_DIRECTORY.flatMap(country =>
    country.cities.flatMap(city => city.malls)
  );
};

// Get all countries
export const getCountries = (): string[] => {
  return MALL_DIRECTORY.map(c => c.country);
};

// Get cities for a country
export const getCitiesForCountry = (country: string): string[] => {
  const data = MALL_DIRECTORY.find(c => c.country === country);
  return data ? data.cities.map(c => c.city) : [];
};

// Get malls for a city
export const getMallsForCity = (country: string, city: string): MallLocation[] => {
  const countryData = MALL_DIRECTORY.find(c => c.country === country);
  if (!countryData) return [];
  const cityData = countryData.cities.find(c => c.city === city);
  return cityData ? cityData.malls : [];
};

// Get a mall by ID
export const getMallById = (mallId: string): MallLocation | undefined => {
  return getAllMalls().find(m => m.id === mallId);
};
