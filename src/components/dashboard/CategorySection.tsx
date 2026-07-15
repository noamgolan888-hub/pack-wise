import type { Category, PackingItem } from '../../types'
import { CATEGORY_ICON } from './categoryMeta'
import { ChecklistItem } from './ChecklistItem'

interface CategorySectionProps {
  category: Category
  items: PackingItem[]
  onToggle: (id: string) => void
  onRemove: (id: string) => void
  onQtyChange: (id: string, qty: number) => void
}

export function CategorySection({
  category,
  items,
  onToggle,
  onRemove,
  onQtyChange,
}: CategorySectionProps) {
  if (items.length === 0) return null
  const Icon = CATEGORY_ICON[category]

  return (
    <div>
      <div className="mb-2 flex items-center gap-2">
        <Icon className="h-4 w-4 text-brand-blue/50" />
        <h3 className="text-xs font-semibold uppercase tracking-wide text-brand-blue/50">
          {category}
        </h3>
        <span className="text-xs text-brand-slate/30">{items.length}</span>
      </div>
      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <ChecklistItem
            key={item.id}
            item={item}
            onToggle={onToggle}
            onRemove={onRemove}
            onQtyChange={onQtyChange}
          />
        ))}
      </div>
    </div>
  )
}
