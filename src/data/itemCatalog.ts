import type { Category, TripType } from '../types'

export interface CatalogEntry {
  name: string
  category: Category
  tripTypes: TripType[] | 'all'
  qty: (days: number) => number
}

const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max)

export const ITEM_CATALOG: CatalogEntry[] = [
  // ---- Clothing: shared across every trip ----
  { name: 'T-shirts / tops', category: 'Clothing', tripTypes: 'all', qty: (d) => clamp(d, 2, 7) },
  { name: 'Underwear', category: 'Clothing', tripTypes: 'all', qty: (d) => clamp(d, 2, 7) },
  { name: 'Socks (pairs)', category: 'Clothing', tripTypes: 'all', qty: (d) => clamp(d, 2, 7) },
  { name: 'Sleepwear', category: 'Clothing', tripTypes: 'all', qty: () => 1 },
  { name: 'Comfortable walking shoes', category: 'Clothing', tripTypes: 'all', qty: () => 1 },

  // ---- Clothing: adventure/camping ----
  { name: 'Hiking boots', category: 'Clothing', tripTypes: ['adventure'], qty: () => 1 },
  { name: 'Quick-dry hiking pants', category: 'Clothing', tripTypes: ['adventure'], qty: (d) => clamp(Math.ceil(d / 3), 1, 3) },
  { name: 'Moisture-wicking socks', category: 'Clothing', tripTypes: ['adventure'], qty: (d) => clamp(d, 2, 5) },
  { name: 'Fleece / mid-layer jacket', category: 'Clothing', tripTypes: ['adventure'], qty: () => 1 },
  { name: 'Rain jacket', category: 'Clothing', tripTypes: ['adventure'], qty: () => 1 },

  // ---- Clothing: urban/city ----
  { name: 'Smart-casual outfit', category: 'Clothing', tripTypes: ['urban'], qty: () => 1 },
  { name: 'Light jacket / blazer', category: 'Clothing', tripTypes: ['urban'], qty: () => 1 },
  { name: 'Comfortable dress shoes', category: 'Clothing', tripTypes: ['urban'], qty: () => 1 },

  // ---- Clothing: tropical/beach ----
  { name: 'Swimsuit', category: 'Clothing', tripTypes: ['tropical'], qty: () => 2 },
  { name: 'Light shorts / sundress', category: 'Clothing', tripTypes: ['tropical'], qty: (d) => clamp(d, 2, 6) },
  { name: 'Sandals / flip-flops', category: 'Clothing', tripTypes: ['tropical'], qty: () => 1 },
  { name: 'Sun hat', category: 'Clothing', tripTypes: ['tropical'], qty: () => 1 },
  { name: 'Cover-up / sarong', category: 'Clothing', tripTypes: ['tropical'], qty: () => 1 },

  // ---- Clothing: cold weather ----
  { name: 'Thermal base layers', category: 'Clothing', tripTypes: ['cold'], qty: (d) => clamp(Math.ceil(d / 2), 2, 4) },
  { name: 'Heavy winter coat', category: 'Clothing', tripTypes: ['cold'], qty: () => 1 },
  { name: 'Insulated gloves', category: 'Clothing', tripTypes: ['cold'], qty: () => 1 },
  { name: 'Wool hat / beanie', category: 'Clothing', tripTypes: ['cold'], qty: () => 1 },
  { name: 'Scarf', category: 'Clothing', tripTypes: ['cold'], qty: () => 1 },
  { name: 'Wool socks', category: 'Clothing', tripTypes: ['cold'], qty: (d) => clamp(d, 2, 6) },

  // ---- Electronics: shared ----
  { name: 'Phone charger', category: 'Electronics', tripTypes: 'all', qty: () => 1 },
  { name: 'Power bank', category: 'Electronics', tripTypes: 'all', qty: () => 1 },
  { name: 'Universal travel adapter', category: 'Electronics', tripTypes: 'all', qty: () => 1 },
  { name: 'Headphones', category: 'Electronics', tripTypes: 'all', qty: () => 1 },

  // ---- Electronics: trip-specific ----
  { name: 'Headlamp / flashlight', category: 'Electronics', tripTypes: ['adventure'], qty: () => 1 },
  { name: 'Camera', category: 'Electronics', tripTypes: ['urban', 'tropical'], qty: () => 1 },
  { name: 'Waterproof phone pouch', category: 'Electronics', tripTypes: ['tropical'], qty: () => 1 },

  // ---- Documents: shared ----
  { name: 'Passport / ID', category: 'Documents', tripTypes: 'all', qty: () => 1 },
  { name: 'Travel insurance documents', category: 'Documents', tripTypes: 'all', qty: () => 1 },
  { name: 'Flight / train tickets', category: 'Documents', tripTypes: 'all', qty: () => 1 },
  { name: 'Hotel / booking confirmations', category: 'Documents', tripTypes: 'all', qty: () => 1 },
  { name: 'Emergency contact list', category: 'Documents', tripTypes: 'all', qty: () => 1 },
  { name: "Driver's license", category: 'Documents', tripTypes: ['adventure', 'urban'], qty: () => 1 },

  // ---- Essentials / First Aid: shared ----
  { name: 'Toothbrush & toothpaste', category: 'Essentials', tripTypes: 'all', qty: () => 1 },
  { name: 'Basic first aid kit', category: 'Essentials', tripTypes: 'all', qty: () => 1 },
  { name: 'Personal medications', category: 'Essentials', tripTypes: 'all', qty: () => 1 },
  { name: 'Hand sanitizer', category: 'Essentials', tripTypes: 'all', qty: () => 1 },
  { name: 'Reusable water bottle', category: 'Essentials', tripTypes: 'all', qty: () => 1 },
  { name: 'Sunscreen', category: 'Essentials', tripTypes: 'all', qty: () => 1 },

  // ---- Essentials: trip-specific ----
  { name: 'Insect repellent', category: 'Essentials', tripTypes: ['adventure', 'tropical'], qty: () => 1 },
  { name: 'Multitool', category: 'Essentials', tripTypes: ['adventure'], qty: () => 1 },
  { name: 'Water purification tablets', category: 'Essentials', tripTypes: ['adventure'], qty: () => 1 },
  { name: 'Travel umbrella', category: 'Essentials', tripTypes: ['urban'], qty: () => 1 },
  { name: 'After-sun lotion / aloe vera', category: 'Essentials', tripTypes: ['tropical'], qty: () => 1 },
  { name: 'Lip balm', category: 'Essentials', tripTypes: ['cold'], qty: () => 1 },
  { name: 'Rich moisturizer', category: 'Essentials', tripTypes: ['cold'], qty: () => 1 },
  { name: 'Hand & foot warmers', category: 'Essentials', tripTypes: ['cold'], qty: (d) => clamp(d, 2, 6) },
]
