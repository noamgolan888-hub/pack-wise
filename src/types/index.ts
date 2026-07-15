export type TripType = 'adventure' | 'urban' | 'tropical' | 'cold'

export type Category = 'Clothing' | 'Electronics' | 'Documents' | 'Essentials'

export interface TripDetails {
  destination: string
  days: number
  tripType: TripType
}

export interface PackingItem {
  id: string
  name: string
  category: Category
  qty: number
  packed: boolean
  custom: boolean
}

export interface TripState {
  trip: TripDetails
  items: PackingItem[]
}

export const TRIP_TYPES: { value: TripType; label: string; blurb: string }[] = [
  { value: 'adventure', label: 'Adventure / Camping', blurb: 'Trails, gear & the outdoors' },
  { value: 'urban', label: 'Urban / City Break', blurb: 'Museums, cafés & city walks' },
  { value: 'tropical', label: 'Tropical / Beach', blurb: 'Sun, sand & swimwear' },
  { value: 'cold', label: 'Cold Weather', blurb: 'Snow, layers & warmth' },
]

export const CATEGORIES: Category[] = ['Clothing', 'Electronics', 'Documents', 'Essentials']
