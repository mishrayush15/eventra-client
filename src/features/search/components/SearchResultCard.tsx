type SearchResultCardProps = {
  image: string
  title: string
  date: string
  venue: string
}

const SearchResultCard = ({ image, title, date, venue }: SearchResultCardProps) => {
  return (
    <article className="grid grid-cols-[58px_minmax(0,1fr)] items-start gap-3 px-4 py-4 sm:px-5">
      <img
        src={image}
        alt={title}
        className="h-[72px] w-[58px] rounded-[0.6rem] object-cover shadow-[0_10px_22px_rgba(0,0,0,0.12)]"
      />

      <div className="min-w-0">
        <h2 className="max-w-[10rem] font-serif text-[0.92rem] leading-[1.2] text-[#222]">
          {title}
        </h2>
        <p className="mt-1 text-[0.7rem] leading-[1.35] text-[#9a9a9a]">
          <span className="block">Date : {date}</span>
          <span className="block">Venue : {venue}</span>
        </p>
      </div>
    </article>
  )
}

export default SearchResultCard
