type WelcomeScreenProps = {
  onEnterApp: () => void
}

import WelcomeArt from './WelcomeArt'
import WelcomeHero from './WelcomeHero'

const WelcomeScreen = ({ onEnterApp }: WelcomeScreenProps) => {
  return (
    <main className="flex min-h-screen w-[min(100%,430px)] flex-col overflow-hidden bg-white">
      <WelcomeHero onEnterApp={onEnterApp} />
      <WelcomeArt />
    </main>
  )
}

export default WelcomeScreen
