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
    <main className="relative flex min-h-screen w-[min(100%,430px)] flex-col bg-white">
      <ProfileHeader onBackToHome={onBackToHome} />
      <ProfileMenu />
      <div className="flex-1" />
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
