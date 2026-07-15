import { useState, type FormEvent } from 'react'
import { Building2, MapPin, Palmtree, Snowflake, Tent } from 'lucide-react'
import { TRIP_TYPES } from '../../types'
import type { TripType } from '../../types'
import { CompassArt, GlobeArt } from '../icons/decorative'

const TRIP_TYPE_ICONS: Record<TripType, typeof Tent> = {
  adventure: Tent,
  urban: Building2,
  tropical: Palmtree,
  cold: Snowflake,
}

interface TripSetupFormProps {
  onSubmit: (destination: string, days: number, tripType: TripType) => void
}

export function TripSetupForm({ onSubmit }: TripSetupFormProps) {
  const [destination, setDestination] = useState('')
  const [days, setDays] = useState(5)
  const [tripType, setTripType] = useState<TripType | null>(null)
  const [error, setError] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!destination.trim()) {
      setError('Tell us where you’re headed.')
      return
    }
    if (!tripType) {
      setError('Pick a trip type to continue.')
      return
    }
    setError('')
    onSubmit(destination.trim(), days, tripType)
  }

  return (
    <div className="relative flex min-h-[calc(100svh-64px)] items-center justify-center overflow-hidden px-4 py-12">
      <CompassArt className="pointer-events-none absolute -left-16 -top-16 h-72 w-72 text-brand-blue/5" />
      <GlobeArt className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 text-brand-amber/10" />

      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-2xl rounded-3xl border border-brand-blue/10 bg-white/90 p-6 shadow-soft-lg backdrop-blur-sm sm:p-10"
      >
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-brand-blue sm:text-3xl">
            Where are you headed?
          </h1>
          <p className="mt-2 text-sm text-brand-slate/60">
            Tell us about your trip and we&apos;ll build your packing list instantly.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-brand-slate">Destination</span>
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-blue/40" />
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Kyoto, Japan"
                className="w-full rounded-xl border border-brand-blue/15 bg-brand-sand/40 py-2.5 pl-9 pr-3 text-sm text-brand-blue outline-none transition focus:border-brand-blue/40 focus:bg-white focus:ring-2 focus:ring-brand-blue/10"
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-brand-slate">
              Number of days
            </span>
            <input
              type="number"
              min={1}
              max={60}
              value={days}
              onChange={(e) => setDays(Math.max(1, Math.min(60, Number(e.target.value) || 1)))}
              className="w-full rounded-xl border border-brand-blue/15 bg-brand-sand/40 px-3 py-2.5 text-sm text-brand-blue outline-none transition focus:border-brand-blue/40 focus:bg-white focus:ring-2 focus:ring-brand-blue/10"
            />
          </label>
        </div>

        <div className="mt-6">
          <span className="mb-3 block text-sm font-medium text-brand-slate">Trip type</span>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TRIP_TYPES.map(({ value, label, blurb }) => {
              const Icon = TRIP_TYPE_ICONS[value]
              const selected = tripType === value
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setTripType(value)}
                  className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-center transition ${
                    selected
                      ? 'border-brand-blue bg-brand-blue text-white shadow-soft-lg'
                      : 'border-brand-blue/10 bg-brand-sand/40 text-brand-blue hover:border-brand-blue/30 hover:bg-white'
                  }`}
                >
                  <Icon className={`h-6 w-6 ${selected ? 'text-brand-amber' : 'text-brand-blue/70'}`} />
                  <span className="text-xs font-semibold leading-tight">{label}</span>
                  <span className={`text-[11px] leading-tight ${selected ? 'text-white/70' : 'text-brand-slate/50'}`}>
                    {blurb}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          className="mt-8 w-full rounded-xl bg-brand-amber py-3 text-sm font-semibold text-brand-blue-dark shadow-soft transition hover:bg-brand-amber-dark hover:text-white active:scale-[0.99]"
        >
          Generate my packing list
        </button>
      </form>
    </div>
  )
}
