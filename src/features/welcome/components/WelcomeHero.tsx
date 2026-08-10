import WelcomeActions from './WelcomeActions'

type WelcomeHeroProps = {
  onEnterApp: () => void
}

const WelcomeHero = ({ onEnterApp }: WelcomeHeroProps) => {
  return (
    <section
      className="flex min-h-[52vh] items-center justify-center bg-[#e11d21] px-[clamp(1rem,4vw,1.15rem)] pt-[clamp(1.8rem,6vw,2.8rem)] pb-[1.45rem] text-center text-white sm:min-h-[57vh]"
      aria-labelledby="welcome-title"
    >
      <div className="grid w-full max-w-[16rem] justify-items-center gap-[0.6rem] sm:max-w-[19rem] sm:gap-[0.85rem]">
        <h1
          id="welcome-title"
          className="m-0 text-[clamp(3.35rem,14vw,5.2rem)] leading-[0.86] font-medium tracking-[-0.055em]"
        >
          Welcome
        </h1>

        <p className="m-0 max-w-[15ch] text-[clamp(1.25rem,4.2vw,1.75rem)] leading-[1.08] font-normal tracking-[-0.025em]">
          Create and manage events easily using eventra
        </p>

        <WelcomeActions onEnterApp={onEnterApp} />
      </div>
    </section>
  )
}

export default WelcomeHero
