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
    <main className="relative flex h-screen w-[min(100%,430px)] flex-col overflow-hidden bg-white">
      <div className="sticky top-0 z-10">
        <NotificationsHeader onBackToHome={onBackToHome} />
      </div>
      <div className="flex flex-1 min-h-0 flex-col overflow-y-auto">
        <NotificationsList />
      </div>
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
