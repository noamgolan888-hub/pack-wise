import { useState } from 'react'
import { CalendarDays, MapPin, RotateCcw } from 'lucide-react'
import { TRIP_TYPES } from '../../types'
import type { TripDetails } from '../../types'

interface TripSummaryHeaderProps {
  trip: TripDetails
  onReset: () => void
}

export function TripSummaryHeader({ trip, onReset }: TripSummaryHeaderProps) {
  const [confirming, setConfirming] = useState(false)
  const tripTypeLabel = TRIP_TYPES.find((t) => t.value === trip.tripType)?.label ?? trip.tripType

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-blue/10 bg-white px-4 py-3 shadow-soft sm:px-5">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
        <div className="flex items-center gap-1.5 text-brand-blue">
          <MapPin className="h-4 w-4 text-brand-amber" />
          <span className="font-semibold">{trip.destination}</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-brand-slate/60">
          <CalendarDays className="h-4 w-4" />
          {trip.days} {trip.days === 1 ? 'day' : 'days'}
        </div>
        <span className="rounded-full bg-brand-blue/5 px-2.5 py-1 text-xs font-medium text-brand-blue">
          {tripTypeLabel}
        </span>
      </div>

      {confirming ? (
        <div className="flex items-center gap-2 text-sm">
          <span className="text-brand-slate/60">Discard this trip?</span>
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg bg-red-500 px-3 py-1.5 font-medium text-white hover:bg-red-600"
          >
            Yes, start over
          </button>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            className="rounded-lg border border-brand-blue/15 px-3 py-1.5 font-medium text-brand-blue hover:bg-brand-sand"
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="flex items-center gap-1.5 rounded-full border border-brand-blue/15 px-3 py-1.5 text-sm font-medium text-brand-blue transition hover:border-brand-blue/30 hover:bg-brand-sand"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          New trip
        </button>
      )}
    </div>
  )
}
