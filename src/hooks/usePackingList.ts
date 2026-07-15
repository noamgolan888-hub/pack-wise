import { useCallback, useMemo } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { generateChecklist } from '../data/packingRules'
import { generateId } from '../lib/id'
import type { Category, PackingItem, TripDetails, TripState } from '../types'

type Action =
  | { type: 'START_TRIP'; trip: TripDetails }
  | { type: 'TOGGLE_PACKED'; id: string }
  | { type: 'ADD_ITEM'; name: string; category: Category; qty: number }
  | { type: 'REMOVE_ITEM'; id: string }
  | { type: 'UPDATE_QTY'; id: string; qty: number }
  | { type: 'RESET_TRIP' }

function reducer(state: TripState | null, action: Action): TripState | null {
  switch (action.type) {
    case 'START_TRIP':
      return {
        trip: action.trip,
        items: generateChecklist(action.trip.tripType, action.trip.days),
      }
    case 'RESET_TRIP':
      return null
    case 'TOGGLE_PACKED': {
      if (!state) return state
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id ? { ...item, packed: !item.packed } : item,
        ),
      }
    }
    case 'ADD_ITEM': {
      if (!state) return state
      const newItem: PackingItem = {
        id: generateId(),
        name: action.name,
        category: action.category,
        qty: action.qty,
        packed: false,
        custom: true,
      }
      return { ...state, items: [...state.items, newItem] }
    }
    case 'REMOVE_ITEM': {
      if (!state) return state
      return { ...state, items: state.items.filter((item) => item.id !== action.id) }
    }
    case 'UPDATE_QTY': {
      if (!state) return state
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id ? { ...item, qty: Math.max(1, action.qty) } : item,
        ),
      }
    }
    default:
      return state
  }
}

const STORAGE_KEY = 'packwise:active-trip'

export function usePackingList() {
  const [state, setState] = useLocalStorage<TripState | null>(STORAGE_KEY, null)

  const dispatch = useCallback(
    (action: Action) => setState((current) => reducer(current, action)),
    [setState],
  )

  const progress = useMemo(() => {
    if (!state || state.items.length === 0) return 0
    const packed = state.items.filter((i) => i.packed).length
    return Math.round((packed / state.items.length) * 100)
  }, [state])

  return {
    trip: state?.trip ?? null,
    items: state?.items ?? [],
    progress,
    startTrip: (trip: TripDetails) => dispatch({ type: 'START_TRIP', trip }),
    togglePacked: (id: string) => dispatch({ type: 'TOGGLE_PACKED', id }),
    addItem: (name: string, category: Category, qty: number) =>
      dispatch({ type: 'ADD_ITEM', name, category, qty }),
    removeItem: (id: string) => dispatch({ type: 'REMOVE_ITEM', id }),
    updateQty: (id: string, qty: number) => dispatch({ type: 'UPDATE_QTY', id, qty }),
    resetTrip: () => dispatch({ type: 'RESET_TRIP' }),
  }
}
