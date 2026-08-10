import { Menu, CircleUserRound } from 'lucide-react'

type LandingHeaderProps = {
  isMenuOpen: boolean
  onToggleMenu: () => void
  onOpenProfile: () => void
}

const LandingHeader = ({ isMenuOpen, onToggleMenu, onOpenProfile }: LandingHeaderProps) => {
  return (
    <header className="flex items-center justify-between gap-2 px-4 py-3 sm:px-5 sm:py-4">
      <button
        type="button"
        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMenuOpen}
        aria-controls="landing-side-menu"
        onClick={onToggleMenu}
        className="flex-shrink-0 rounded-full p-2 text-[#1f2028] transition-transform duration-200 ease-out hover:scale-105 active:scale-95"
      >
        <Menu className="size-6 sm:size-7" strokeWidth={2.2} />
      </button>

      <h1 className="m-0 flex-1 text-center text-lg font-normal leading-tight tracking-tight text-[#10111a] sm:text-xl">
        Hello Manasi !
      </h1>

      <button
        type="button"
        aria-label="Open profile"
        onClick={onOpenProfile}
        className="flex-shrink-0 rounded-full p-2 text-[#1f2028] transition-transform duration-200 ease-out hover:scale-105 active:scale-95"
      >
        <CircleUserRound className="size-6 sm:size-7" strokeWidth={2.1} />
      </button>
    </header>
  )
}

export default LandingHeader
