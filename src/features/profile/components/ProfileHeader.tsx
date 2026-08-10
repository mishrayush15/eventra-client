import { ArrowLeft, CircleUserRound } from 'lucide-react'

type ProfileHeaderProps = {
  onBackToHome: () => void
}

const ProfileHeader = ({ onBackToHome }: ProfileHeaderProps) => {
  return (
    <header className="flex flex-col items-center px-5 pb-6 pt-8">
      <button
        type="button"
        onClick={onBackToHome}
        aria-label="Back to home"
        className="self-start inline-flex size-10 items-center justify-center rounded-full text-[#222] transition-transform duration-200 ease-out hover:scale-105 active:scale-95"
      >
        <ArrowLeft className="size-5" strokeWidth={2.2} />
      </button>

      <CircleUserRound className="mt-2 size-16 text-[#222]" strokeWidth={1.9} />
      <button
        type="button"
        className="mt-4 rounded-full bg-[#d84545] px-5 py-2 text-[0.95rem] text-white transition-transform duration-200 ease-out hover:scale-105 active:scale-95"
      >
        Edit profile
      </button>
    </header>
  )
}

export default ProfileHeader
