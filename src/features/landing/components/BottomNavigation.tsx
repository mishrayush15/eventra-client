import { House, BookmarkCheck, BellRing, Search } from 'lucide-react'

type BottomNavigationProps = {
  onOpenHome: () => void
  onOpenSavedEvents: () => void
  onOpenNotifications: () => void
  onOpenSearch: () => void
}

const BottomNavigation = ({ onOpenHome, onOpenSavedEvents, onOpenNotifications, onOpenSearch }: BottomNavigationProps) => {
  return (
    <nav className="fixed bottom-0 left-1/2 grid h-16 w-[min(100%,430px)] -translate-x-1/2 grid-cols-4 items-center bg-[#d93f42] px-4 text-white sm:h-18 sm:px-5" aria-label="Primary navigation">
      <button
        type="button"
        aria-label="Home"
        onClick={onOpenHome}
        className="grid place-items-center rounded-md transition-colors hover:bg-red-700/30"
      >
        <House className="size-[18px] sm:size-6" strokeWidth={2.6} />
      </button>
      <button
        type="button"
        aria-label="Bookmarks"
        onClick={onOpenSavedEvents}
        className="grid place-items-center rounded-md transition-colors hover:bg-red-700/30"
      >
        <BookmarkCheck className="size-[18px] sm:size-6" strokeWidth={2.6} />
      </button>
      <button
        type="button"
        aria-label="Notifications"
        onClick={onOpenNotifications}
        className="grid place-items-center rounded-md transition-colors hover:bg-red-700/30"
      >
        <BellRing className="size-[18px] sm:size-6" strokeWidth={2.6} />
      </button>
      <button
        type="button"
        aria-label="Search"
        onClick={onOpenSearch}
        className="grid place-items-center rounded-md transition-colors hover:bg-red-700/30"
      >
        <Search className="size-[18px] sm:size-6" strokeWidth={2.8} />
      </button>
    </nav>
  )
}

export default BottomNavigation
