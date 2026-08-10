import { ArrowLeft } from 'lucide-react'

type SavedEventsHeaderProps = {
  onBackToHome: () => void
}

const SavedEventsHeader = ({ onBackToHome }: SavedEventsHeaderProps) => {
  return (
    <header className="bg-[#d84545] px-4 pb-4 pt-5 text-white sm:px-7 sm:pb-8 sm:pt-10">
      <button
        type="button"
        onClick={onBackToHome}
        aria-label="Back to home"
        className="mb-3 inline-flex size-9 items-center justify-center rounded-full bg-white/12 text-white transition-transform duration-200 ease-out hover:scale-105 active:scale-95"
      >
        <ArrowLeft className="size-4.5" strokeWidth={2.2} />
      </button>

      <h1 className="font-serif text-[1.55rem] leading-[0.95] tracking-[-0.03em] sm:text-[3.7rem]">
        Saved events
      </h1>
    </header>
  )
}

export default SavedEventsHeader
