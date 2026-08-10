import BottomNavigation from '../../landing/components/BottomNavigation'
import SavedEventsHeader from './SavedEventsHeader'
import SavedEventsList from './SavedEventsList'

type SavedEventsScreenProps = {
  onBackToHome: () => void
  onOpenSavedEvents: () => void
  onOpenNotifications: () => void
  onOpenSearch: () => void
}

const SavedEventsScreen = ({
  onBackToHome,
  onOpenSavedEvents,
  onOpenNotifications,
  onOpenSearch,
}: SavedEventsScreenProps) => {
  return (
    <main className="relative flex h-screen w-[min(100%,430px)] flex-col overflow-hidden bg-[#f7f4ef]">
      <div className="sticky top-0 z-10">
        <SavedEventsHeader onBackToHome={onBackToHome} />
      </div>
      <div className="flex flex-1 min-h-0 flex-col overflow-y-auto">
        <SavedEventsList />
      </div>
      <BottomNavigation
        onOpenHome={onBackToHome}
        onOpenSavedEvents={onOpenSavedEvents}
        onOpenNotifications={onOpenNotifications}
        onOpenSearch={onOpenSearch}
      />
    </main>
  )
}

export default SavedEventsScreen
