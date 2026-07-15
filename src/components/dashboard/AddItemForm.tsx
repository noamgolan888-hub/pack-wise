import { useState, type FormEvent } from 'react'
import { Plus } from 'lucide-react'
import { CATEGORIES } from '../../types'
import type { Category } from '../../types'

interface AddItemFormProps {
  onAdd: (name: string, category: Category, qty: number) => void
}

export function AddItemForm({ onAdd }: AddItemFormProps) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState<Category>('Essentials')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onAdd(trimmed, category, 1)
    setName('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-3 flex items-center gap-2 rounded-xl border border-dashed border-brand-blue/20 bg-brand-sand/30 p-2"
    >
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Add your own item…"
        className="min-w-0 flex-1 bg-transparent px-2 py-1.5 text-sm text-brand-slate outline-none placeholder:text-brand-slate/40"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value as Category)}
        className="rounded-lg border border-brand-blue/10 bg-white px-2 py-1.5 text-xs font-medium text-brand-blue outline-none"
      >
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <button
        type="submit"
        aria-label="Add item"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-blue text-white transition hover:bg-brand-blue-light active:scale-95"
      >
        <Plus className="h-4 w-4" />
      </button>
    </form>
  )
}
