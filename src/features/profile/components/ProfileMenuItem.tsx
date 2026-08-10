import { ChevronRight } from 'lucide-react'

type ProfileMenuItemProps = {
  label: string
}

const ProfileMenuItem = ({ label }: ProfileMenuItemProps) => {
  return (
    <button
      type="button"
      className="flex items-center justify-between border-b border-[#d7d7d7] px-4 py-3 text-left text-[1rem] text-[#202020] transition-colors duration-200 hover:bg-black/2"
    >
      <span>{label}</span>
      <ChevronRight className="size-5 text-[#222]" strokeWidth={2} />
    </button>
  )
}

export default ProfileMenuItem
