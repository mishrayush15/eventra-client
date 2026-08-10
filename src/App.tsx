import { useState } from 'react'
import { LandingPage, WelcomePage } from './pages'
import SavedEventsPage from './pages/saved-events/SavedEventsPage'
import NotificationsPage from './pages/notifications/NotificationsPage'
import SearchPage from './pages/search/SearchPage'
import ProfilePage from './pages/profile/ProfilePage'

type ActivePage = 'welcome' | 'landing' | 'saved-events' | 'notifications' | 'search' | 'profile'

const App = () => {
  const [activePage, setActivePage] = useState<ActivePage>('welcome')

  if (activePage === 'welcome') {
    return <WelcomePage onEnterApp={() => setActivePage('landing')} />
  }

  if (activePage === 'saved-events') {
    return (
      <SavedEventsPage
        onBackToHome={() => setActivePage('landing')}
        onOpenSavedEvents={() => {}}
        onOpenNotifications={() => setActivePage('notifications')}
        onOpenSearch={() => setActivePage('search')}
      />
    )
  }

  if (activePage === 'notifications') {
    return (
      <NotificationsPage
        onBackToHome={() => setActivePage('landing')}
        onOpenSavedEvents={() => setActivePage('saved-events')}
        onOpenSearch={() => setActivePage('search')}
      />
    )
  }

  if (activePage === 'search') {
    return (
      <SearchPage
        onBackToHome={() => setActivePage('landing')}
        onOpenSavedEvents={() => setActivePage('saved-events')}
        onOpenNotifications={() => setActivePage('notifications')}
        onOpenSearch={() => {}}
      />
    )
  }

  if (activePage === 'profile') {
    return (
      <ProfilePage
        onBackToHome={() => setActivePage('landing')}
        onOpenSavedEvents={() => setActivePage('saved-events')}
        onOpenNotifications={() => setActivePage('notifications')}
        onOpenSearch={() => setActivePage('search')}
      />
    )
  }

  return (
    <LandingPage
      onOpenSavedEvents={() => setActivePage('saved-events')}
      onOpenNotifications={() => setActivePage('notifications')}
      onOpenSearch={() => setActivePage('search')}
      onOpenProfile={() => setActivePage('profile')}
    />
  )
}

export default App
