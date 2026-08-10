import ProfileScreen from '../../features/profile/components/ProfileScreen'

type ProfilePageProps = {
  onBackToHome: () => void
  onOpenSavedEvents: () => void
  onOpenNotifications: () => void
  onOpenSearch: () => void
}

const ProfilePage = ({ onBackToHome, onOpenSavedEvents, onOpenNotifications, onOpenSearch }: ProfilePageProps) => {
  return (
    <ProfileScreen
      onBackToHome={onBackToHome}
      onOpenSavedEvents={onOpenSavedEvents}
      onOpenNotifications={onOpenNotifications}
      onOpenSearch={onOpenSearch}
    />
  )
}

export default ProfilePage
