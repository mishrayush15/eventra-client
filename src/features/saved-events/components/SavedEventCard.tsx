import { BookmarkCheck } from 'lucide-react'

type SavedEventCardProps = {
  image: string
  title: string
  date: string
  venue: string
}

const SavedEventCard = ({ image, title, date, venue }: SavedEventCardProps) => {
  return (
    <article className="grid grid-cols-[58px_minmax(0,1fr)_auto] items-center gap-2.5 px-3.5 py-3.5 sm:grid-cols-[132px_minmax(0,1fr)_auto] sm:gap-5 sm:px-7">
      <img
        src={image}
        alt={title}
        className="h-[76px] w-[58px] rounded-[0.7rem] object-cover shadow-[0_8px_18px_rgba(0,0,0,0.12)] sm:h-[170px] sm:w-[132px]"
      />

      <div className="min-w-0">
        <h2 className="font-serif text-[0.88rem] leading-[1.1] tracking-[-0.02em] text-[#1d1d1d] sm:text-[1.95rem]">
          {title}
        </h2>
        <p className="mt-1 text-[0.64rem] leading-snug text-[#8d8d8d] sm:mt-4 sm:text-[1.08rem]">
          <span className="block">Date : {date}</span>
          <span className="block">Venue : {venue}</span>
        </p>
      </div>

      <BookmarkCheck className="size-[18px] shrink-0 text-[#d02c29] sm:size-12" strokeWidth={2.35} />
    </article>
  )
}

export default SavedEventCard
