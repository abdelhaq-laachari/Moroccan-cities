const { cities, regions, citiesWithRegion } = require("../index.js");

describe("list-of-moroccan-cities", () => {
  describe("Exports", () => {
    test("should export cities", () => {
      expect(cities).toBeDefined();
    });

    test("should export regions", () => {
      expect(regions).toBeDefined();
    });

    test("should export citiesWithRegion", () => {
      expect(citiesWithRegion).toBeDefined();
    });
  });

  describe("Data Types", () => {
    test("cities should be an array", () => {
      expect(Array.isArray(cities)).toBe(true);
    });

    test("regions should be an array", () => {
      expect(Array.isArray(regions)).toBe(true);
    });

    test("citiesWithRegion should be an array", () => {
      expect(Array.isArray(citiesWithRegion)).toBe(true);
    });

    test("cities should not be empty", () => {
      expect(cities.length).toBeGreaterThan(0);
    });

    test("regions should not be empty", () => {
      expect(regions.length).toBeGreaterThan(0);
    });

    test("citiesWithRegion should not be empty", () => {
      expect(citiesWithRegion.length).toBeGreaterThan(0);
    });
  });

  describe("Cities Data Structure", () => {
    test("each city should have required properties", () => {
      cities.forEach((city) => {
        expect(city).toHaveProperty("id");
        expect(city).toHaveProperty("name");
        expect(city).toHaveProperty("label");
      });
    });

    test("city id should be a string", () => {
      cities.forEach((city) => {
        expect(typeof city.id).toBe("string");
      });
    });

    test("city name should be a non-empty string", () => {
      cities.forEach((city) => {
        expect(typeof city.name).toBe("string");
        expect(city.name.length).toBeGreaterThan(0);
      });
    });

    test("city label should be a non-empty string", () => {
      cities.forEach((city) => {
        expect(typeof city.label).toBe("string");
        expect(city.label.length).toBeGreaterThan(0);
      });
    });

    test("city name and label should match", () => {
      cities.forEach((city) => {
        expect(city.name).toBe(city.label);
      });
    });

    test("cities should have unique IDs", () => {
      const ids = cities.map((city) => city.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    test("cities should have unique names", () => {
      const names = cities.map((city) => city.name);
      const uniqueNames = new Set(names);
      expect(uniqueNames.size).toBe(names.length);
    });
  });

  describe("Regions Data Structure", () => {
    test("each region should have required properties", () => {
      regions.forEach((region) => {
        expect(region).toHaveProperty("id");
        expect(region).toHaveProperty("name");
        expect(region).toHaveProperty("region");
      });
    });

    test("region id should be a string", () => {
      regions.forEach((region) => {
        expect(typeof region.id).toBe("string");
      });
    });

    test("region name should be a non-empty string", () => {
      regions.forEach((region) => {
        expect(typeof region.name).toBe("string");
        expect(region.name.length).toBeGreaterThan(0);
      });
    });

    test("region.region should be a non-empty string", () => {
      regions.forEach((region) => {
        expect(typeof region.region).toBe("string");
        expect(region.region.length).toBeGreaterThan(0);
      });
    });

    test("region name and region.region should match", () => {
      regions.forEach((region) => {
        expect(region.name).toBe(region.region);
      });
    });

    test("regions should have unique IDs", () => {
      const ids = regions.map((region) => region.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    test("regions should have unique names", () => {
      const names = regions.map((region) => region.name);
      const uniqueNames = new Set(names);
      expect(uniqueNames.size).toBe(names.length);
    });
  });

  describe("Cities with Regions Data Structure", () => {
    test("each cityWithRegion should have required properties", () => {
      citiesWithRegion.forEach((city) => {
        expect(city).toHaveProperty("id");
        expect(city).toHaveProperty("name");
        expect(city).toHaveProperty("label");
        expect(city).toHaveProperty("region");
      });
    });

    test("cityWithRegion id should be a string", () => {
      citiesWithRegion.forEach((city) => {
        expect(typeof city.id).toBe("string");
      });
    });

    test("cityWithRegion name should be a non-empty string", () => {
      citiesWithRegion.forEach((city) => {
        expect(typeof city.name).toBe("string");
        expect(city.name.length).toBeGreaterThan(0);
      });
    });

    test("cityWithRegion label should be a non-empty string", () => {
      citiesWithRegion.forEach((city) => {
        expect(typeof city.label).toBe("string");
        expect(city.label.length).toBeGreaterThan(0);
      });
    });

    test("cityWithRegion region should be a non-empty string", () => {
      citiesWithRegion.forEach((city) => {
        expect(typeof city.region).toBe("string");
        expect(city.region.length).toBeGreaterThan(0);
      });
    });

    test("cityWithRegion name and label should match", () => {
      citiesWithRegion.forEach((city) => {
        expect(city.name).toBe(city.label);
      });
    });

    test("citiesWithRegion should have unique IDs", () => {
      const ids = citiesWithRegion.map((city) => city.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });
  });

  describe("Data Consistency", () => {
    test("cities and citiesWithRegion should have the same length", () => {
      expect(cities.length).toBe(citiesWithRegion.length);
    });

    test("all cities should have a corresponding entry in citiesWithRegion", () => {
      const citiesIds = new Set(cities.map((c) => c.id));
      const citiesWithRegionIds = new Set(
        citiesWithRegion.map((c) => c.id)
      );

      citiesIds.forEach((id) => {
        expect(citiesWithRegionIds.has(id)).toBe(true);
      });
    });

    test("city IDs should match between cities and citiesWithRegion", () => {
      const citiesMap = new Map(cities.map((c) => [c.id, c]));
      citiesWithRegion.forEach((cityWithRegion) => {
        const city = citiesMap.get(cityWithRegion.id);
        expect(city).toBeDefined();
        expect(city.name).toBe(cityWithRegion.name);
        expect(city.label).toBe(cityWithRegion.label);
      });
    });

    test("all regions in citiesWithRegion should exist in regions array", () => {
      const regionNames = new Set(regions.map((r) => r.region));
      citiesWithRegion.forEach((city) => {
        expect(regionNames.has(city.region)).toBe(true);
      });
    });
  });

  describe("Sample Data Validation", () => {
    test("first city should have correct structure", () => {
      const firstCity = cities[0];
      expect(firstCity).toMatchObject({
        id: expect.any(String),
        name: expect.any(String),
        label: expect.any(String),
      });
      expect(firstCity.name).toBe(firstCity.label);
    });

    test("first region should have correct structure", () => {
      const firstRegion = regions[0];
      expect(firstRegion).toMatchObject({
        id: expect.any(String),
        name: expect.any(String),
        region: expect.any(String),
      });
      expect(firstRegion.name).toBe(firstRegion.region);
    });

    test("first cityWithRegion should have correct structure", () => {
      const firstCityWithRegion = citiesWithRegion[0];
      expect(firstCityWithRegion).toMatchObject({
        id: expect.any(String),
        name: expect.any(String),
        label: expect.any(String),
        region: expect.any(String),
      });
      expect(firstCityWithRegion.name).toBe(firstCityWithRegion.label);
    });
  });

  describe("Data Statistics", () => {
    test("should have at least 100 cities", () => {
      expect(cities.length).toBeGreaterThanOrEqual(100);
    });

    test("should have at least 10 regions", () => {
      expect(regions.length).toBeGreaterThanOrEqual(10);
    });

    test("should have same number of cities and citiesWithRegion", () => {
      expect(cities.length).toBe(citiesWithRegion.length);
    });
  });

  describe("Specific Data Checks", () => {
    test("should contain Casablanca", () => {
      const casablanca = cities.find((city) =>
        city.name.toLowerCase().includes("casablanca")
      );
      expect(casablanca).toBeDefined();
    });

    test("should contain Rabat", () => {
      const rabat = cities.find((city) =>
        city.name.toLowerCase().includes("rabat")
      );
      expect(rabat).toBeDefined();
    });

    test("should contain Marrakech", () => {
      const marrakech = cities.find((city) =>
        city.name.toLowerCase().includes("marrakech")
      );
      expect(marrakech).toBeDefined();
    });
  });
});

