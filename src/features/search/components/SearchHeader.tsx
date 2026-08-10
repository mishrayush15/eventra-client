import { ArrowLeft, Search as SearchIcon } from 'lucide-react'

type SearchHeaderProps = {
  onBackToHome: () => void
  query: string
  onQueryChange: (value: string) => void
}

const SearchHeader = ({ onBackToHome, query, onQueryChange }: SearchHeaderProps) => {
  return (
    <header className="bg-white px-4 pt-3 sm:px-5 sm:pt-4">
      <button
        type="button"
        onClick={onBackToHome}
        aria-label="Back to home"
        className="mb-3 inline-flex size-10 items-center justify-center rounded-full bg-transparent text-[#d83e3e] transition-transform duration-200 ease-out hover:scale-105 active:scale-95"
      >
        <ArrowLeft className="size-5" strokeWidth={2.2} />
      </button>

      <label className="flex h-14 items-center gap-3 rounded-2xl border border-[#c8c8c8] bg-white px-4 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
        <SearchIcon className="size-6 shrink-0 text-[#d83e3e]" strokeWidth={2.4} />
        <input
          type="search"
          placeholder="Search events or clubs"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="w-full border-0 bg-transparent text-[0.95rem] leading-none text-[#1d1d1d] outline-none placeholder:text-[#8f8f8f]"
        />
      </label>
    </header>
  )
}

export default SearchHeader
