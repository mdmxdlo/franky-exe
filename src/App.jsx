import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import { gsap } from './utils/gsap'

import GrainOverlay from './components/ui/GrainOverlay'
import AmbientAudio from './components/ui/AmbientAudio'
import ChapterIndicator from './components/ui/ChapterIndicator'
import CursorGlow from './components/ui/CursorGlow'
import IntroLoader from './components/IntroLoader/IntroLoader'
import Hero from './components/Hero/Hero'
import Observations from './components/Observations/Observations'
import MindInterface from './components/MindInterface/MindInterface'
import FragmentsGallery from './components/FragmentsGallery/FragmentsGallery'
import FrankyMoments from './components/FrankyMoments/FrankyMoments'
import Contradictions from './components/Contradictions/Contradictions'
import NotWeak from './components/NotWeak/NotWeak'
import FrankyEnergy from './components/FrankyEnergy/FrankyEnergy'
import QuietUniverse from './components/QuietUniverse/QuietUniverse'
import FinalSection from './components/FinalSection/FinalSection'

export default function App() {
  const [loaderComplete, setLoaderComplete] = useState(false)
  const lenisRef = useRef(null)

  // Initialize Lenis smooth scroll + GSAP ticker integration
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    })
    lenisRef.current = lenis

    // Feed Lenis into GSAP ticker for ScrollTrigger sync
    const lenisRafFn = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(lenisRafFn)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(lenisRafFn)
      lenis.destroy()
    }
  }, [])

  const handleNavigate = (id) => {
    const target = document.getElementById(id)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.4 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Film grain overlay — always on top */}
      <GrainOverlay />

      {/* Subtle cursor glow (desktop) */}
      <CursorGlow />

      {/* Ambient audio toggle & chapter navigation */}
      {loaderComplete && (
        <>
          <AmbientAudio />
          <ChapterIndicator onNavigate={handleNavigate} />
        </>
      )}

      {/* Intro loader */}
      <AnimatePresence>
        {!loaderComplete && (
          <IntroLoader onComplete={() => setLoaderComplete(true)} />
        )}
      </AnimatePresence>

      {/* Main content — fades in after loader */}
      <AnimatePresence>
        {loaderComplete && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            <Hero />
            <Observations />
            <MindInterface />
            <FrankyMoments />
            <Contradictions />
            <FragmentsGallery />
            <FrankyEnergy />
            <NotWeak />
            <QuietUniverse />
            <FinalSection />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  )
}
