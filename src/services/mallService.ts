/**
 * Mall service — async API for mall-related operations.
 * Swap the mock implementation for real fetch calls when backend is ready.
 */

import { countries, cities, malls } from "./mockDb";
import type { Country, City, Mall, MallWithLocation } from "./types";

/** Simulated network latency (ms) */
const LATENCY = 120;
const delay = () => new Promise<void>((r) => setTimeout(r, LATENCY));

// ── Public API ───────────────────────────────────────────────

export const mallService = {
  /** Get all countries that have malls */
  async getCountries(): Promise<Country[]> {
    await delay();
    // Only return countries that actually have malls
    const countryIdsWithMalls = new Set(malls.map((m) => m.countryId));
    return countries.filter((c) => countryIdsWithMalls.has(c.id));
  },

  /** Get cities for a given country */
  async getCitiesByCountry(countryId: string): Promise<City[]> {
    await delay();
    const cityIdsWithMalls = new Set(
      malls.filter((m) => m.countryId === countryId).map((m) => m.cityId)
    );
    return cities.filter((c) => c.countryId === countryId && cityIdsWithMalls.has(c.id));
  },

  /** Get malls for a given city */
  async getMallsByCity(cityId: string): Promise<Mall[]> {
    await delay();
    return malls.filter((m) => m.cityId === cityId);
  },

  /** Get a single mall by ID */
  async getMallById(mallId: string): Promise<Mall | null> {
    await delay();
    return malls.find((m) => m.id === mallId) ?? null;
  },

  /** Get all malls (flat list) */
  async getAllMalls(): Promise<MallWithLocation[]> {
    await delay();
    return malls.map(enrichMall);
  },

  /** Search malls globally by name, city, or country */
  async searchMalls(query: string): Promise<MallWithLocation[]> {
    await delay();
    const q = query.toLowerCase().trim();
    if (!q) return malls.map(enrichMall);

    return malls
      .filter((m) => {
        const city = cities.find((c) => c.id === m.cityId);
        const country = countries.find((c) => c.id === m.countryId);
        return (
          m.name.toLowerCase().includes(q) ||
          city?.name.toLowerCase().includes(q) ||
          country?.name.toLowerCase().includes(q)
        );
      })
      .map(enrichMall);
  },

  /** Get country + city count info for directory display */
  async getDirectory(): Promise<
    Array<Country & { cityCount: number; mallCount: number; cities: Array<City & { mallCount: number }> }>
  > {
    await delay();
    const countryIdsWithMalls = new Set(malls.map((m) => m.countryId));

    return countries
      .filter((c) => countryIdsWithMalls.has(c.id))
      .map((country) => {
        const countryCities = cities.filter((c) => c.countryId === country.id);
        const countryMalls = malls.filter((m) => m.countryId === country.id);
        return {
          ...country,
          cityCount: countryCities.length,
          mallCount: countryMalls.length,
          cities: countryCities.map((city) => ({
            ...city,
            mallCount: countryMalls.filter((m) => m.cityId === city.id).length,
          })),
        };
      });
  },
};

// ── Helpers ──────────────────────────────────────────────────

function enrichMall(mall: Mall): MallWithLocation {
  const city = cities.find((c) => c.id === mall.cityId);
  const country = countries.find((c) => c.id === mall.countryId);
  return {
    ...mall,
    cityName: city?.name ?? "Unknown",
    countryName: country?.name ?? "Unknown",
  };
}
