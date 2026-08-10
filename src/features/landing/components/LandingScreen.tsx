import { useState } from 'react'
import { ArrowRight, Bell, BookOpenText, CircleHelp, Settings, UserRound, X } from 'lucide-react'
import BottomNavigation from './BottomNavigation'
import DiscoverCategories from './DiscoverCategories'
import ExploreClubs from './ExploreClubs'
import LandingHeader from './LandingHeader'
import UpcomingEvents from './UpcomingEvents'

type LandingScreenProps = {
  onOpenSavedEvents: () => void
  onOpenNotifications: () => void
  onOpenSearch: () => void
  onOpenProfile: () => void
}

const LandingScreen = ({ onOpenSavedEvents, onOpenNotifications, onOpenSearch, onOpenProfile }: LandingScreenProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const menuItems = [
    { label: 'Attendance', icon: BookOpenText },
    { label: 'Clubs', icon: UserRound },
    { label: 'Registered events', icon: Bell },
    { label: 'Settings', icon: Settings },
    { label: 'Help', icon: CircleHelp },
    { label: 'Log out', icon: ArrowRight },
  ]

  return (
    <main className="relative flex h-screen w-[min(100%,430px)] flex-col overflow-hidden bg-white">
      <div
        className={`absolute inset-0 z-20 bg-black/35 backdrop-blur-[1px] transition-opacity duration-300 ease-out ${
          isMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="landing-side-menu"
        className={`absolute inset-y-0 left-0 z-30 w-[min(84vw,320px)] bg-[#d84545] text-white shadow-[18px_0_45px_rgba(0,0,0,0.18)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="flex h-full flex-col px-6 py-6 sm:px-7">
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
              className="rounded-full p-2 transition-transform duration-200 ease-out hover:scale-105 active:scale-95"
            >
              <X className="size-6" strokeWidth={2.2} />
            </button>
          </div>

          <div className="mt-8 flex flex-1 flex-col gap-6">
            {menuItems.map((item, index) => {
              const Icon = item.icon

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className={`group flex items-center gap-3 text-left text-[2rem] font-medium leading-[1.05] tracking-tight text-white/95 transition-all duration-300 ease-out ${
                    isMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'
                  } hover:translate-x-1`}
                  style={{ transitionDelay: isMenuOpen ? `${90 + index * 40}ms` : '0ms' }}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/12 ring-1 ring-white/14 transition-colors duration-200 group-hover:bg-white/18">
                    <Icon className="size-5" strokeWidth={2.1} />
                  </span>
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </aside>

      <div className="flex flex-1 min-h-0 flex-col overflow-y-auto pb-16 sm:pb-18">
        <div className="sticky top-0 z-10 bg-white">
          <LandingHeader
            isMenuOpen={isMenuOpen}
            onToggleMenu={() => setIsMenuOpen((open) => !open)}
            onOpenProfile={onOpenProfile}
          />
        </div>
        <DiscoverCategories />
        <UpcomingEvents />
        <ExploreClubs />
      </div>
      <BottomNavigation
        onOpenHome={() => {}}
        onOpenSavedEvents={onOpenSavedEvents}
        onOpenNotifications={onOpenNotifications}
        onOpenSearch={onOpenSearch}
      />
    </main>
  )
}

export default LandingScreen
