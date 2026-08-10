import type { ReactNode } from 'react'

type PillButtonProps = {
  children: ReactNode
  className?: string
  onClick?: () => void
}

const PillButton = ({ children, className = '', onClick }: PillButtonProps) => {
  return (
      <button
      type="button"
      onClick={onClick}
      className={[
        'cursor-pointer rounded-full border-0 bg-white text-[#e11d21]',
        'text-[clamp(1.55rem,4.8vw,2.1rem)] font-medium leading-none',
        'min-h-[3.25rem] px-[1.4rem] py-[0.85rem]',
        'shadow-[0_2px_0_rgba(255,255,255,0.08),0_10px_22px_rgba(128,18,20,0.08)]',
        'transition-transform duration-150 ease-out hover:-translate-y-px',
        'hover:shadow-[0_3px_0_rgba(255,255,255,0.12),0_12px_26px_rgba(128,18,20,0.1)]',
        'focus-visible:outline-3 focus-visible:outline-white/90 focus-visible:outline-offset-4',
        className,
      ].join(' ')}
    >
      {children}
    </button>
  )
}

export default PillButton
