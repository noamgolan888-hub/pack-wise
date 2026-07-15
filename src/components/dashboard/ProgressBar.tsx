import { motion } from 'framer-motion'
import { PartyPopper } from 'lucide-react'

interface ProgressBarProps {
  progress: number
}

export function ProgressBar({ progress }: ProgressBarProps) {
  const isDone = progress >= 100

  return (
    <div className="rounded-2xl border border-brand-blue/10 bg-white p-4 shadow-soft sm:p-5">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-semibold text-brand-blue">
          {isDone ? 'All packed!' : 'Packing progress'}
        </span>
        <span className="flex items-center gap-1.5 text-sm font-bold text-brand-blue">
          {isDone && <PartyPopper className="h-4 w-4 text-brand-amber" />}
          {progress}% Packed
        </span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-brand-sand">
        <motion.div
          className={`h-full rounded-full ${
            isDone
              ? 'bg-brand-green'
              : 'bg-gradient-to-r from-brand-amber to-brand-blue'
          }`}
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>
    </div>
  )
}
