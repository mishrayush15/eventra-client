import SavedEventCard from './SavedEventCard'

const savedEvents = [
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
  {
    image: '/landingPage/third.png',
    title: 'Poster Making Competition by Design club',
    date: '25th August, 2026',
    venue: 'N505, SOC Building',
  },
  {
    image: '/landingPage/first.png',
    title: 'Voltra 2k26 by Impact Club',
    date: '25th August, 2026',
    venue: 'N505, SOC Building',
  },
]

const SavedEventsList = () => {
  return (
    <section className="bg-white pb-20">
      <div className="divide-y divide-transparent">
        {savedEvents.map((event) => (
          <SavedEventCard key={event.title} {...event} />
        ))}
      </div>
    </section>
  )
}

export default SavedEventsList
