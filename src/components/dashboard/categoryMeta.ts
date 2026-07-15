import { FileText, HeartPulse, Plug, Shirt } from 'lucide-react'
import type { Category } from '../../types'

export const CATEGORY_ICON: Record<Category, typeof Shirt> = {
  Clothing: Shirt,
  Electronics: Plug,
  Documents: FileText,
  Essentials: HeartPulse,
}
