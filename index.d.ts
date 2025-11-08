export interface City {
  id: string;
  name: string;
  label: string;
}

export interface Region {
  id: string;
  name: string;
  region: string;
}

export interface CityWithRegion {
  id: string;
  name: string;
  label: string;
  region: string;
}

declare const moroccanCities: {
  cities: City[];
  regions: Region[];
  citiesWithRegion: CityWithRegion[];
};

export = moroccanCities;

