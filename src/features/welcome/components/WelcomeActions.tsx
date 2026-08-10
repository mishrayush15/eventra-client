import { PillButton } from '../../../components'

type WelcomeActionsProps = {
  onEnterApp: () => void
}

const WelcomeActions = ({ onEnterApp }: WelcomeActionsProps) => {
  return (
    <div className="grid justify-items-center gap-[0.55rem] pt-[0.45rem] sm:gap-[0.8rem]" aria-label="Authentication actions">
      <PillButton onClick={onEnterApp} className="min-w-[min(100%,10.6rem)] px-[1.2rem] py-[0.7rem] text-[clamp(1.2rem,4vw,1.6rem)] sm:min-w-[min(100%,12.6rem)] sm:px-[1.75rem]">
        Create account
      </PillButton>

      <span
        className="text-[1.35rem] leading-none tracking-[0.085em] sm:text-[clamp(1.7rem,5.5vw,2.2rem)]"
        aria-hidden="true"
      >
        OR
      </span>

      <PillButton onClick={onEnterApp} className="min-w-[6.8rem] px-[1rem] py-[0.7rem] text-[clamp(1.1rem,3.6vw,1.45rem)] sm:min-w-[8.4rem] sm:px-[1.65rem]">
        Login
      </PillButton>
    </div>
  )
}

export default WelcomeActions
