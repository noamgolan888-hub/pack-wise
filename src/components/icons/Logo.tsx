interface LogoProps {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="PackWise logo"
    >
      <rect width="64" height="64" rx="16" fill="var(--color-brand-blue)" />
      <circle
        cx="32"
        cy="32"
        r="19"
        fill="none"
        stroke="var(--color-brand-sand)"
        strokeWidth="3"
      />
      <path d="M32 18 L38 32 L32 46 L26 32 Z" fill="var(--color-brand-amber)" />
      <circle cx="32" cy="32" r="3" fill="var(--color-brand-sand)" />
    </svg>
  )
}
