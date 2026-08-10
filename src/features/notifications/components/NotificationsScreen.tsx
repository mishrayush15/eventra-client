import BottomNavigation from '../../landing/components/BottomNavigation'
import NotificationsHeader from './NotificationsHeader'
import NotificationsList from './NotificationsList'

type NotificationsScreenProps = {
  onBackToHome: () => void
  onOpenSavedEvents: () => void
  onOpenSearch: () => void
}

const NotificationsScreen = ({ onBackToHome, onOpenSavedEvents, onOpenSearch }: NotificationsScreenProps) => {
  return (
    <main className="relative flex min-h-screen w-[min(100%,430px)] flex-col bg-white">
      <NotificationsHeader onBackToHome={onBackToHome} />
      <NotificationsList />
      <BottomNavigation
        onOpenHome={onBackToHome}
        onOpenSavedEvents={onOpenSavedEvents}
        onOpenNotifications={onBackToHome}
        onOpenSearch={onOpenSearch}
      />
    </main>
  )
}

export default NotificationsScreen
