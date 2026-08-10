import NotificationsScreen from '../../features/notifications/components/NotificationsScreen'

type NotificationsPageProps = {
  onBackToHome: () => void
  onOpenSavedEvents: () => void
  onOpenSearch: () => void
}

const NotificationsPage = ({ onBackToHome, onOpenSavedEvents, onOpenSearch }: NotificationsPageProps) => {
  return (
    <NotificationsScreen
      onBackToHome={onBackToHome}
      onOpenSavedEvents={onOpenSavedEvents}
      onOpenSearch={onOpenSearch}
    />
  )
}

export default NotificationsPage
