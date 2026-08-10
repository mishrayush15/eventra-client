const WelcomeArt = () => {
  return (
    <section
      className="relative grid min-h-[46vh] flex-1 place-items-center overflow-hidden bg-white px-[0.6rem] pt-[0.4rem] pb-[0.85rem] sm:min-h-[43vh]"
      aria-label="Eventra preview illustration"
    >
      <img
        className="block h-auto max-h-full w-[min(100%,20rem)] object-contain object-center sm:w-[min(100%,24rem)]"
        src="/welcome.png"
        alt="Eventra welcome illustration"
      />
    </section>
  )
}

export default WelcomeArt
