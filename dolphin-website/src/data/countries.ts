export interface ServedCountry {
  name: string;
  lat: number;
  lon: number;
}

// PLACEHOLDER — replace with the confirmed export destination list
export const servedCountries: ServedCountry[] = [
  { name: "United States", lat: 38.9, lon: -77.0 },
  { name: "Brazil", lat: -15.8, lon: -47.9 },
  { name: "France", lat: 48.9, lon: 2.4 },
  { name: "Germany", lat: 52.5, lon: 13.4 },
  { name: "Italy", lat: 41.9, lon: 12.5 },
  { name: "Guinea", lat: 9.5, lon: -13.7 },
  { name: "Nigeria", lat: 9.1, lon: 7.5 },
  { name: "South Africa", lat: -26.2, lon: 28.0 },
  { name: "Saudi Arabia", lat: 24.7, lon: 46.7 },
  { name: "United Arab Emirates", lat: 24.4, lon: 54.4 },
  { name: "Oman", lat: 23.6, lon: 58.5 },
  { name: "Indonesia", lat: -6.2, lon: 106.8 },
];

export const originCountry = {
  name: "India",
  lat: 22.3,
  lon: 73.2,
};
