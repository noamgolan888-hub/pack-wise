import { useState } from 'react'
import { NavBar } from './components/layout/NavBar'
import { Footer } from './components/layout/Footer'
import { TripSetupForm } from './components/onboarding/TripSetupForm'
import { TripSummaryHeader } from './components/dashboard/TripSummaryHeader'
import { ProgressBar } from './components/dashboard/ProgressBar'
import { PackingColumn } from './components/dashboard/PackingColumn'
import { usePackingList } from './hooks/usePackingList'
import type { TripType } from './types'

function App() {
  const {
    trip,
    items,
    progress,
    startTrip,
    togglePacked,
    addItem,
    removeItem,
    updateQty,
    resetTrip,
  } = usePackingList()
  const [mobileTab, setMobileTab] = useState<'toPack' | 'packed'>('toPack')

  function handleStart(destination: string, days: number, tripType: TripType) {
    startTrip({ destination, days, tripType })
  }

  const toPack = items.filter((i) => !i.packed)
  const packed = items.filter((i) => i.packed)

  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />

      <main className="flex-1">
        {!trip ? (
          <TripSetupForm onSubmit={handleStart} />
        ) : (
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-6 sm:px-6">
            <TripSummaryHeader trip={trip} onReset={resetTrip} />
            <ProgressBar progress={progress} />

            <div className="flex gap-2 rounded-xl bg-white p-1 shadow-soft sm:hidden">
              <button
                type="button"
                onClick={() => setMobileTab('toPack')}
                className={`flex-1 rounded-lg py-2 text-sm font-semibold transition ${
                  mobileTab === 'toPack' ? 'bg-brand-blue text-white' : 'text-brand-blue/60'
                }`}
              >
                To Pack ({toPack.length})
              </button>
              <button
                type="button"
                onClick={() => setMobileTab('packed')}
                className={`flex-1 rounded-lg py-2 text-sm font-semibold transition ${
                  mobileTab === 'packed' ? 'bg-brand-blue text-white' : 'text-brand-blue/60'
                }`}
              >
                Packed ({packed.length})
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className={mobileTab === 'toPack' ? 'block' : 'hidden sm:block'}>
                <PackingColumn
                  title="Items to Pack"
                  items={toPack}
                  emptyMessage="Everything is packed. Nicely done!"
                  showAddForm
                  onToggle={togglePacked}
                  onRemove={removeItem}
                  onQtyChange={updateQty}
                  onAdd={addItem}
                />
              </div>
              <div className={mobileTab === 'packed' ? 'block' : 'hidden sm:block'}>
                <PackingColumn
                  title="Packed Items"
                  items={packed}
                  emptyMessage="Nothing packed yet — check off items as you go."
                  onToggle={togglePacked}
                  onRemove={removeItem}
                  onQtyChange={updateQty}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default App
