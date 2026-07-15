import { useEffect, useState } from 'react'
import { Check, Minus, Plus, Trash2 } from 'lucide-react'
import type { PackingItem } from '../../types'

interface ChecklistItemProps {
  item: PackingItem
  onToggle: (id: string) => void
  onRemove: (id: string) => void
  onQtyChange: (id: string, qty: number) => void
}

const TRANSITION_MS = 220

export function ChecklistItem({ item, onToggle, onRemove, onQtyChange }: ChecklistItemProps) {
  const [visible, setVisible] = useState(false)
  const [exiting, setExiting] = useState(false)

  // Direction hints where the item is arriving *from* / leaving *to*, so toggling
  // reads as a move between columns rather than a plain fade. We drive this with a
  // plain CSS transition (mount-triggered via rAF) rather than a library, since it
  // needs to work reliably for both entering and exiting instances across two
  // separate column trees.
  const arriveX = item.packed ? -24 : 24

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  function handleToggle() {
    if (exiting) return
    setExiting(true)
    window.setTimeout(() => onToggle(item.id), TRANSITION_MS)
  }

  function handleRemove() {
    if (exiting) return
    setExiting(true)
    window.setTimeout(() => onRemove(item.id), TRANSITION_MS)
  }

  const translateX = exiting ? -arriveX : visible ? 0 : arriveX
  const opacity = exiting ? 0 : visible ? 1 : 0
  const scale = exiting ? 0.95 : visible ? 1 : 0.95

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${translateX}px) scale(${scale})`,
        transition: `opacity ${TRANSITION_MS}ms ease, transform ${TRANSITION_MS}ms ease`,
      }}
      className="group flex items-center gap-3 rounded-xl border border-brand-blue/8 bg-white px-3 py-2.5 shadow-soft"
    >
      <button
        type="button"
        aria-label={item.packed ? `Mark ${item.name} as not packed` : `Mark ${item.name} as packed`}
        onClick={handleToggle}
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
          item.packed
            ? 'border-brand-green bg-brand-green text-white'
            : 'border-brand-blue/25 text-transparent hover:border-brand-blue/50'
        }`}
      >
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </button>

      <button
        type="button"
        onClick={handleToggle}
        className={`flex-1 text-left text-sm ${
          item.packed ? 'text-brand-slate/40 line-through' : 'text-brand-slate'
        }`}
      >
        {item.name}
      </button>

      <div className="flex shrink-0 items-center gap-1 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100">
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => onQtyChange(item.id, item.qty - 1)}
          disabled={item.qty <= 1}
          className="flex h-5 w-5 items-center justify-center rounded-full text-brand-blue/50 hover:bg-brand-sand disabled:opacity-30"
        >
          <Minus className="h-3 w-3" />
        </button>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => onQtyChange(item.id, item.qty + 1)}
          className="flex h-5 w-5 items-center justify-center rounded-full text-brand-blue/50 hover:bg-brand-sand"
        >
          <Plus className="h-3 w-3" />
        </button>
      </div>

      <span className="shrink-0 rounded-full bg-brand-sand px-2 py-0.5 text-xs font-semibold text-brand-blue/70">
        ×{item.qty}
      </span>

      <button
        type="button"
        aria-label={`Remove ${item.name}`}
        onClick={handleRemove}
        className="shrink-0 text-brand-slate/30 opacity-0 transition hover:text-red-500 group-hover:opacity-100 focus-visible:opacity-100"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  )
}
