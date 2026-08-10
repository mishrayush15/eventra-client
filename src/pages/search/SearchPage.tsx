import SearchScreen from '../../features/search/components/SearchScreen'

type SearchPageProps = {
  onBackToHome: () => void
  onOpenSavedEvents: () => void
  onOpenNotifications: () => void
  onOpenSearch: () => void
}

const SearchPage = ({ onBackToHome, onOpenSavedEvents, onOpenNotifications, onOpenSearch }: SearchPageProps) => {
  return (
    <SearchScreen
      onBackToHome={onBackToHome}
      onOpenSavedEvents={onOpenSavedEvents}
      onOpenNotifications={onOpenNotifications}
      onOpenSearch={onOpenSearch}
    />
  )
}

export default SearchPage
