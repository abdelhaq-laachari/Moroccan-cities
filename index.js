const citiesWithRegion = require("./data/cities_with_region.json");

const cities = citiesWithRegion.map((city) => ({
  id: city.id,
  name: city.name,
  label: city.label,
}));

const uniqueRegions = [...new Set(citiesWithRegion.map((city) => city.region))].sort();
const regions = uniqueRegions.map((regionName, index) => ({
  id: String(index + 1),
  name: regionName,
  region: regionName,
}));

module.exports = {
  cities,
  regions,
  citiesWithRegion,
};
