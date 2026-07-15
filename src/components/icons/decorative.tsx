interface ArtProps {
  className?: string
}

export function GlobeArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" aria-hidden="true">
      <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="2" />
      <ellipse cx="100" cy="100" rx="38" ry="90" stroke="currentColor" strokeWidth="2" />
      <line x1="10" y1="100" x2="190" y2="100" stroke="currentColor" strokeWidth="2" />
      <path d="M20 65 Q100 95 180 65" stroke="currentColor" strokeWidth="2" />
      <path d="M20 135 Q100 105 180 135" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export function CompassArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" aria-hidden="true">
      <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="2" />
      <circle cx="100" cy="100" r="68" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M100 40 L118 100 L100 160 L82 100 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="100" cy="100" r="5" fill="currentColor" />
    </svg>
  )
}

export function SuitcaseArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" aria-hidden="true">
      <rect x="30" y="70" width="140" height="100" rx="14" stroke="currentColor" strokeWidth="2" />
      <path d="M75 70 V50 a10 10 0 0 1 10-10 h30 a10 10 0 0 1 10 10 v20" stroke="currentColor" strokeWidth="2" />
      <line x1="30" y1="110" x2="170" y2="110" stroke="currentColor" strokeWidth="2" />
      <line x1="100" y1="70" x2="100" y2="170" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function MapArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" aria-hidden="true">
      <path
        d="M30 40 L75 55 L125 38 L170 55 V160 L125 145 L75 162 L30 145 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="75" y1="55" x2="75" y2="162" stroke="currentColor" strokeWidth="1.5" />
      <line x1="125" y1="38" x2="125" y2="145" stroke="currentColor" strokeWidth="1.5" />
      <path d="M55 95 Q90 80 145 105" stroke="currentColor" strokeWidth="2" strokeDasharray="4 5" />
      <circle cx="145" cy="105" r="4" fill="currentColor" />
    </svg>
  )
}
