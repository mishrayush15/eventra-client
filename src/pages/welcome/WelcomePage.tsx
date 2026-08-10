import WelcomeScreen from '../../features/welcome/components/WelcomeScreen'

type WelcomePageProps = {
  onEnterApp: () => void
}

const WelcomePage = ({ onEnterApp }: WelcomePageProps) => {
  return <WelcomeScreen onEnterApp={onEnterApp} />
}

export default WelcomePage
