import SearchResultCard from './SearchResultCard'

type SearchResultsListProps = {
  query: string
}

const searchableEvents = [
  {
    image: '/landingPage/first.png',
    title: 'Dream & Innovate by Yuvarth',
    date: '10th August, 2026',
    venue: 'Prayag auditorium',
    keywords: ['dream', 'innovate', 'yuvarth', 'entrepreneurship', 'event'],
  },
  {
    image: '/landingPage/second.png',
    title: "Phoenix' 23 by Leap of Grace",
    date: '20th August, 2026',
    venue: 'Urmila Tai Karad auditorium',
    keywords: ['phoenix', 'grace', 'leap', 'club', 'event'],
  },
  {
    image: '/landingPage/third.png',
    title: 'Poster Making Competition by Design club',
    date: '25th August, 2026',
    venue: 'N505, SOC Building',
    keywords: ['poster', 'design', 'club', 'competition'],
  },
]

const recentSearches = [
  {
    image: '/landingPage/first.png',
    title: 'Dream & Innovate by Yuvarth',
    date: '10th August, 2026',
    venue: 'Prayag auditorium',
  },
  {
    image: '/landingPage/second.png',
    title: "Phoenix' 23 by Leap of Grace",
    date: '20th August, 2026',
    venue: 'Urmila Tai Karad auditorium',
  },
]

const SearchResultsList = ({ query }: SearchResultsListProps) => {
  const normalizedQuery = query.trim().toLowerCase()

  const filteredResults =
    normalizedQuery.length === 0
      ? []
      : searchableEvents.filter((event) => {
          const haystack = `${event.title} ${event.date} ${event.venue} ${event.keywords.join(' ')}`.toLowerCase()
          return haystack.includes(normalizedQuery)
        })

  return (
    <section className="bg-white">
      {normalizedQuery.length > 0 && (
        <>
          <h2 className="px-4 pb-1 pt-2 font-serif text-[0.95rem] text-[#1b1b1b] sm:px-5">Search results</h2>
          <div className="mt-1">
            {filteredResults.length > 0 ? (
              filteredResults.map((result) => <SearchResultCard key={result.title} {...result} />)
            ) : (
              <p className="px-4 py-4 text-[0.9rem] text-[#8f8f8f] sm:px-5">No matching events found.</p>
            )}
          </div>
        </>
      )}

      {normalizedQuery.length === 0 && (
        <>
          <h2 className="px-4 pb-1 pt-5 font-serif text-[0.95rem] text-[#1b1b1b] sm:px-5">Recent searches</h2>
          <div className="mt-1">
            {recentSearches.map((result) => (
              <SearchResultCard key={result.title} {...result} />
            ))}
          </div>
        </>
      )}
      <div className="h-24 bg-white" aria-hidden="true" />
    </section>
  )
}

export default SearchResultsList
