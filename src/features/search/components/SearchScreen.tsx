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
    <main className="relative flex h-screen w-[min(100%,430px)] flex-col overflow-hidden bg-white">
      <div className="sticky top-0 z-10 bg-white">
        <SearchHeader onBackToHome={onBackToHome} query={query} onQueryChange={setQuery} />
      </div>
      <div className="flex flex-1 min-h-0 flex-col overflow-y-auto">
        <SearchResultsList query={query} />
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

export default SearchScreen
