/**
 * Location service — geolocation + mall detection logic.
 * Keeps all geo-math out of UI components.
 */

import { malls } from "./mockDb";
import type { Mall } from "./types";

/** Calculate distance in meters between two coordinates (Haversine) */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371e3;
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(Δφ / 2) ** 2 +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export const locationService = {
  /** Detect which mall (if any) the user is inside based on coordinates */
  detectMall(lat: number, lon: number): Mall | null {
    for (const mall of malls) {
      if (calculateDistance(lat, lon, mall.latitude, mall.longitude) <= mall.radius) {
        return mall;
      }
    }
    return null;
  },

  /** Get a mall by ID (synchronous, for simulated entry) */
  getMallById(mallId: string): Mall | undefined {
    return malls.find((m) => m.id === mallId);
  },

  /** Request the browser's geolocation (returns a promise) */
  getCurrentPosition(): Promise<GeolocationPosition> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation not supported"));
        return;
      }
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      });
    });
  },
};
