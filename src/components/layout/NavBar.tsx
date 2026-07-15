import { Logo } from '../icons/Logo'

export function NavBar() {
  return (
    <header className="sticky top-0 z-20 border-b border-brand-blue/10 bg-brand-sand/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Logo className="h-9 w-9 rounded-2xl shadow-soft" />
          <div className="leading-tight">
            <p className="text-lg font-semibold tracking-tight text-brand-blue">PackWise</p>
            <p className="hidden text-xs text-brand-slate/60 sm:block">Pack smart. Travel light.</p>
          </div>
        </div>
      </div>
    </header>
  )
}
