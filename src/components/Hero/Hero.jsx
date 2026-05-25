import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap, ScrollTrigger } from '../../utils/gsap'
import RainCanvas from './RainCanvas'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.6, ease: [0.16, 1, 0.3, 1], delay },
})

export default function Hero() {
  const textRef = useRef(null)

  useEffect(() => {
    const el = textRef.current
    if (!el) return
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
      onUpdate: (self) => {
        gsap.set(el, { y: self.progress * 90 })
      },
    })
    return () => trigger.kill()
  }, [])

  const scrollToNext = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  return (
    <section
      className="relative w-full overflow-hidden flex items-center justify-center"
      style={{ minHeight: '100svh', background: 'var(--noir)' }}
    >
      {/* Rain canvas background */}
      <RainCanvas />

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,11,15,0.3) 0%, rgba(11,11,15,0.1) 40%, rgba(11,11,15,0.6) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div
        ref={textRef}
        className="relative z-10 w-full max-w-5xl px-6 md:px-12 text-center"
      >
        {/* Eyebrow */}
        <motion.p
          {...fadeUp(0.1)}
          className="text-mono mb-6"
          style={{
            fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)',
            letterSpacing: '0.3em',
            color: 'rgba(184,193,204,0.4)',
            textTransform: 'uppercase',
          }}
        >
          FRANKY.EXE — portrait émotionnel
        </motion.p>

        {/* Line 1 */}
        <motion.h1
          {...fadeUp(0.3)}
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontWeight: 300,
            fontSize: 'clamp(1.1rem, 3.5vw, 2rem)',
            letterSpacing: '0.18em',
            color: 'var(--argent)',
            textTransform: 'uppercase',
            marginBottom: '0.3em',
          }}
        >
          Difficile à comprendre.
        </motion.h1>

        {/* Line 2 */}
        <motion.h2
          {...fadeUp(0.6)}
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 300,
            fontStyle: 'italic',
            fontSize: 'clamp(3.2rem, 11vw, 9rem)',
            lineHeight: 0.92,
            letterSpacing: '-0.02em',
            color: 'var(--blanc)',
            marginBottom: '2.5rem',
          }}
        >
          Impossible à ignorer.
        </motion.h2>

        {/* Sub text */}
        <motion.p
          {...fadeUp(0.9)}
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontWeight: 300,
            fontSize: 'clamp(0.85rem, 1.8vw, 1.05rem)',
            lineHeight: 1.8,
            color: 'rgba(245,243,239,0.45)',
            maxWidth: '38ch',
            margin: '0 auto 3.5rem',
          }}
        >
          Certaines personnes parlent beaucoup.<br />
          D'autres observent tout.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          {...fadeUp(1.1)}
          onClick={scrollToNext}
          whileHover={{ scale: 1.04, borderColor: 'rgba(184,193,204,0.55)' }}
          whileTap={{ scale: 0.97 }}
          className="inline-block rounded-full text-mono"
          style={{
            padding: '0.9rem 2.4rem',
            fontSize: '0.7rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--argent)',
            border: '1px solid rgba(184,193,204,0.2)',
            background: 'rgba(22,22,29,0.4)',
            backdropFilter: 'blur(12px)',
            cursor: 'pointer',
            transition: 'border-color 0.4s ease',
          }}
        >
          Entrer dans son univers
        </motion.button>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span
          className="text-mono"
          style={{ fontSize: '0.55rem', letterSpacing: '0.2em', color: 'rgba(184,193,204,0.25)' }}
        >
          SCROLL
        </span>
        <div
          className="w-px animate-breathe"
          style={{ height: '40px', background: 'linear-gradient(to bottom, rgba(184,193,204,0.3), transparent)' }}
        />
      </motion.div>
    </section>
  )
}
