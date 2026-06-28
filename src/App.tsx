import { useReveal } from './useReveal'
import Header from './components/Header'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Offer from './components/Offer'
import PlaySection from './components/PlaySection'
import Story from './components/Story'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Visit from './components/Visit'
import Faq from './components/Faq'
import Footer from './components/Footer'
import MobileCallBar from './components/MobileCallBar'

export default function App() {
  useReveal()
  return (
    <>
      <a href="#offer" className="skip-link">
        Skip to content
      </a>
      <span id="top" />
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Offer />
        <PlaySection />
        <Story />
        <Gallery />
        <Reviews />
        <Visit />
        <Faq />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  )
}
