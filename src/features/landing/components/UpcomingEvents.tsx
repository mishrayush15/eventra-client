import { ChevronRight } from 'lucide-react'

type EventCard = {
  image: string
  title: string
}

const events: EventCard[] = [
  { image: '/landingPage/first.png', title: 'Dream & Innovate by Yuvarth' },
  { image: '/landingPage/second.png', title: 'Phoenix\' 23 by Leap of Grace' },
  { image: '/landingPage/third.png', title: 'Poster Making by Design' },
]

const UpcomingEvents = () => {
  return (
    <section className="px-4 py-5 sm:px-5 sm:py-6">
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-base font-normal leading-tight text-[#11121a] sm:text-lg">Upcoming events</h2>
        <button type="button" aria-label="View upcoming events" className="flex-shrink-0 text-[#d1292c]">
          <ChevronRight className="size-5 sm:size-6" strokeWidth={2.4} />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3 sm:mt-5">
        {events.map((event) => (
          <article key={event.title} className="min-w-0">
            <img src={event.image} alt={event.title} className="block h-20 w-full rounded-lg object-cover sm:h-24" />
            <h3 className="mt-1.5 line-clamp-2 text-xs font-normal leading-snug text-[#11121a] sm:text-sm">{event.title}</h3>
          </article>
        ))}
      </div>
    </section>
  )
}

export default UpcomingEvents
