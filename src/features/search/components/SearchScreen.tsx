import { useState } from 'react'
import BottomNavigation from '../../landing/components/BottomNavigation'
import SearchHeader from './SearchHeader'
import SearchResultsList from './SearchResultsList'

type SearchScreenProps = {
  onBackToHome: () => void
  onOpenSavedEvents: () => void
  onOpenNotifications: () => void
  onOpenSearch: () => void
}

const SearchScreen = ({ onBackToHome, onOpenSavedEvents, onOpenNotifications, onOpenSearch }: SearchScreenProps) => {
  const [query, setQuery] = useState('')

  return (
    <main className="relative flex min-h-screen w-[min(100%,430px)] flex-col bg-white">
      <SearchHeader onBackToHome={onBackToHome} query={query} onQueryChange={setQuery} />
      <SearchResultsList query={query} />
      <BottomNavigation
        onOpenHome={onBackToHome}
        onOpenSavedEvents={onOpenSavedEvents}
        onOpenNotifications={onOpenNotifications}
        onOpenSearch={onOpenSearch}
      />
    </main>
  )
}

export default SearchScreen
