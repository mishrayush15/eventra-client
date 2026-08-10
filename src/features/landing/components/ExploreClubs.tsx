import { ChevronRight } from 'lucide-react'

type Club = {
  name: string
}

const clubs: Club[] = [
  { name: 'School of Computing' },
  { name: 'IOD' },
  { name: 'School of films & drama' },
]

const ExploreClubs = () => {
  return (
    <section className="px-4 py-5 sm:px-5 sm:py-6">
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-base font-normal leading-tight text-[#11121a] sm:text-lg">Explore clubs</h2>
        <button type="button" aria-label="View clubs" className="flex-shrink-0 text-[#11121a]">
          <ChevronRight className="size-5 sm:size-6" strokeWidth={2.2} />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3 sm:mt-5">
        {clubs.map((club) => (
          <article
            key={club.name}
            className="flex min-h-20 items-center justify-center rounded-lg border border-[#df6a6e] px-2 text-center sm:min-h-24"
          >
            <h3 className="line-clamp-3 text-xs font-normal leading-snug text-[#11121a] sm:text-sm">{club.name}</h3>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ExploreClubs
