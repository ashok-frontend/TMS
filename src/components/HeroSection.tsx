import heroImg from '../assets/hero.png'
import reactLogo from '../assets/react.svg'

function HeroSection() {
  return (
    <div className="hero">
      <img src={heroImg} className="base" width="170" height="179" alt="" />
      <img src={reactLogo} className="framework" alt="React logo" />
    </div>
  )
}

export default HeroSection
