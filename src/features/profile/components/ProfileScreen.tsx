import BottomNavigation from '../../landing/components/BottomNavigation'
import ProfileHeader from './ProfileHeader'
import ProfileMenu from './ProfileMenu'

type ProfileScreenProps = {
  onBackToHome: () => void
  onOpenSavedEvents: () => void
  onOpenNotifications: () => void
  onOpenSearch: () => void
}

const ProfileScreen = ({ onBackToHome, onOpenSavedEvents, onOpenNotifications, onOpenSearch }: ProfileScreenProps) => {
  return (
    <main className="relative flex h-screen w-[min(100%,430px)] flex-col overflow-hidden bg-white">
      <div className="sticky top-0 z-10 bg-white">
        <ProfileHeader onBackToHome={onBackToHome} />
      </div>
      <div className="flex flex-1 min-h-0 flex-col overflow-y-auto">
        <ProfileMenu />
        <div className="flex-1" />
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

export default ProfileScreen
