const categories = [
  'Technical </>',
  'Cultural',
  'Entrepreneurship',
  'Sports',
  'Adventure',
  'Design',
]

const DiscoverCategories = () => {
  return (
    <section className="px-4 py-5 sm:px-5 sm:py-6">
      <h2 className="m-0 text-center text-lg font-semibold leading-tight text-[#d1292c] sm:text-xl">Discover events</h2>

      <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3.5 sm:mt-6">
        {categories.map((label) => (
          <button
            key={label}
            type="button"
            className="rounded-full border border-[#df6a6e] px-1.5 py-2 text-center text-xs font-normal leading-tight text-[#14151d] sm:px-2 sm:py-2.5 sm:text-sm"
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  )
}

export default DiscoverCategories
