import SavedEventsScreen from '../../features/saved-events/components/SavedEventsScreen'

type SavedEventsPageProps = {
  onBackToHome: () => void
  onOpenSavedEvents: () => void
  onOpenNotifications: () => void
  onOpenSearch: () => void
}

const SavedEventsPage = ({
  onBackToHome,
  onOpenSavedEvents,
  onOpenNotifications,
  onOpenSearch,
}: SavedEventsPageProps) => {
  return (
    <SavedEventsScreen
      onBackToHome={onBackToHome}
      onOpenSavedEvents={onOpenSavedEvents}
      onOpenNotifications={onOpenNotifications}
      onOpenSearch={onOpenSearch}
    />
  )
}

export default SavedEventsPage
