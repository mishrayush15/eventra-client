import LandingScreen from '../../features/landing/components/LandingScreen'

type LandingPageProps = {
  onOpenSavedEvents: () => void
  onOpenNotifications: () => void
  onOpenSearch: () => void
  onOpenProfile: () => void
}

const LandingPage = ({ onOpenSavedEvents, onOpenNotifications, onOpenSearch, onOpenProfile }: LandingPageProps) => {
  return (
    <LandingScreen
      onOpenSavedEvents={onOpenSavedEvents}
      onOpenNotifications={onOpenNotifications}
      onOpenSearch={onOpenSearch}
      onOpenProfile={onOpenProfile}
    />
  )
}

export default LandingPage
