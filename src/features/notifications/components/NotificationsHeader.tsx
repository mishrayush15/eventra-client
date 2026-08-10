import { ArrowLeft, Bell } from 'lucide-react'

type NotificationsHeaderProps = {
  onBackToHome: () => void
}

const NotificationsHeader = ({ onBackToHome }: NotificationsHeaderProps) => {
  return (
    <header className="bg-[#d84545] px-5 pb-5 pt-7 text-white sm:px-6 sm:pb-6 sm:pt-8">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToHome}
          aria-label="Back to home"
          className="inline-flex size-10 items-center justify-center rounded-full bg-white/12 text-white transition-transform duration-200 ease-out hover:scale-105 active:scale-95"
        >
          <ArrowLeft className="size-5" strokeWidth={2.2} />
        </button>

        <div className="flex items-center gap-2">
          <Bell className="size-7" strokeWidth={2.2} />
          <h1 className="font-serif text-[1.85rem] leading-none tracking-[-0.03em] sm:text-[2rem]">
            Notifications
          </h1>
        </div>

        <div className="size-10" aria-hidden="true" />
      </div>
    </header>
  )
}

export default NotificationsHeader
