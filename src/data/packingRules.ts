import { ITEM_CATALOG } from './itemCatalog'
import { generateId } from '../lib/id'
import type { PackingItem, TripType } from '../types'

export function generateChecklist(tripType: TripType, days: number): PackingItem[] {
  return ITEM_CATALOG.filter(
    (entry) => entry.tripTypes === 'all' || entry.tripTypes.includes(tripType),
  ).map((entry) => ({
    id: generateId(),
    name: entry.name,
    category: entry.category,
    qty: entry.qty(days),
    packed: false,
    custom: false,
  }))
}
