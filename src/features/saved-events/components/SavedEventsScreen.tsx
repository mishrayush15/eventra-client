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
    <main className="relative flex min-h-screen w-[min(100%,430px)] flex-col bg-[#f7f4ef]">
      <SavedEventsHeader onBackToHome={onBackToHome} />
      <SavedEventsList />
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
