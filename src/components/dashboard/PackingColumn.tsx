import { Luggage, PartyPopper } from 'lucide-react'
import { CATEGORIES } from '../../types'
import type { Category, PackingItem } from '../../types'
import { CategorySection } from './CategorySection'
import { AddItemForm } from './AddItemForm'

interface PackingColumnProps {
  title: string
  items: PackingItem[]
  emptyMessage: string
  showAddForm?: boolean
  onToggle: (id: string) => void
  onRemove: (id: string) => void
  onQtyChange: (id: string, qty: number) => void
  onAdd?: (name: string, category: Category, qty: number) => void
}

export function PackingColumn({
  title,
  items,
  emptyMessage,
  showAddForm,
  onToggle,
  onRemove,
  onQtyChange,
  onAdd,
}: PackingColumnProps) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-brand-blue/10 bg-brand-sand/50 p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wide text-brand-blue">{title}</h2>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-brand-blue shadow-soft">
          {items.length}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-10 text-center text-brand-slate/40">
          {title.toLowerCase().includes('packed') && !title.toLowerCase().includes('to pack') ? (
            <Luggage className="h-8 w-8" />
          ) : (
            <PartyPopper className="h-8 w-8" />
          )}
          <p className="text-sm">{emptyMessage}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {CATEGORIES.map((category) => (
            <CategorySection
              key={category}
              category={category}
              items={items.filter((i) => i.category === category)}
              onToggle={onToggle}
              onRemove={onRemove}
              onQtyChange={onQtyChange}
            />
          ))}
        </div>
      )}

      {showAddForm && onAdd && <AddItemForm onAdd={onAdd} />}
    </div>
  )
}
