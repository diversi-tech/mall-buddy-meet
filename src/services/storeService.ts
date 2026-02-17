/**
 * Store service — async API for store-related operations.
 */

import { stores } from "./mockDb";
import type { Store, StoreCategory } from "./types";

const LATENCY = 100;
const delay = () => new Promise<void>((r) => setTimeout(r, LATENCY));

export const storeService = {
  /** Get all stores for a specific mall */
  async getStoresByMall(mallId: string): Promise<Store[]> {
    await delay();
    return stores.filter((s) => s.mallId === mallId);
  },

  /** Get stores grouped by category for a mall */
  async getStoresByCategory(mallId: string): Promise<Record<StoreCategory, Store[]>> {
    await delay();
    const mallStores = stores.filter((s) => s.mallId === mallId);
    const grouped: Record<StoreCategory, Store[]> = {
      beauty: [],
      fashion: [],
      food: [],
      electronics: [],
      home: [],
      other: [],
    };
    mallStores.forEach((store) => grouped[store.category].push(store));
    return grouped;
  },

  /** Search stores within a mall by name */
  async searchStores(mallId: string, query: string): Promise<Store[]> {
    await delay();
    const q = query.toLowerCase().trim();
    const mallStores = stores.filter((s) => s.mallId === mallId);
    if (!q) return mallStores;
    return mallStores.filter((s) => s.name.toLowerCase().includes(q));
  },

  /** Filter stores by category within a mall */
  async filterByCategory(mallId: string, category: StoreCategory): Promise<Store[]> {
    await delay();
    return stores.filter((s) => s.mallId === mallId && s.category === category);
  },

  /** Get a single store by ID */
  async getStoreById(storeId: string): Promise<Store | null> {
    await delay();
    return stores.find((s) => s.id === storeId) ?? null;
  },
};
