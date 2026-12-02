import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Introduction from './components/Introduction'
import HistoricalEras from './components/HistoricalEras'
import AncientDak from './components/AncientDak'
import ColonialPostal from './components/ColonialPostal'
import ScindeDawk from './components/ScindeDawk'
import StampGallery from './components/StampGallery'
import RailwayMail from './components/RailwayMail'
import InternationalAirmail from './components/InternationalAirmail'
import Independence from './components/Independence'
import RuralPostal from './components/RuralPostal'
import PinCode from './components/PinCode'
import ModernIndiaPost from './components/ModernIndiaPost'
import Timeline from './components/Timeline'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const tickerRef = useRef(null)

  useEffect(() => {
    // Initialize Lenis smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    })

    // Connect Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => {
      lenis.raf(time * 1000)
      tickerRef.current = requestAnimationFrame(raf)
    }
    tickerRef.current = requestAnimationFrame(raf)

    gsap.ticker.lagSmoothing(0)

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh()

    return () => {
      lenis.destroy()
      if (tickerRef.current) {
        cancelAnimationFrame(tickerRef.current)
      }
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <div className="min-h-screen bg-parchment">
      <Navigation />
      <main>
        <Hero />
        <Introduction />
        <HistoricalEras />
        <AncientDak />
        <ColonialPostal />
        <ScindeDawk />
        <StampGallery />
        <RailwayMail />
        <InternationalAirmail />
        <Independence />
        <RuralPostal />
        <PinCode />
        <ModernIndiaPost />
        <Timeline />
      </main>
      <Footer />
    </div>
  )
}

export default App