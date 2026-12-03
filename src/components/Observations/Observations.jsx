import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap, ScrollTrigger } from '../../utils/gsap'
import TraitCard from './TraitCard'
import { TRAITS } from '../../data/traits'

export default function Observations() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    // Heading reveal
    const headingTl = gsap.timeline({
      scrollTrigger: {
        trigger: headingRef.current,
        start: 'top 80%',
        once: true,
      },
    })
    headingTl.fromTo(
      headingRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }
    )

    // Cards batch stagger
    const cards = cardsRef.current.filter(Boolean)
    let cardsTween
    if (cards.length) {
      cardsTween = gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            once: true,
          },
        }
      )
    }

    return () => {
      headingTl.scrollTrigger?.kill()
      headingTl.kill()
      cardsTween?.scrollTrigger?.kill()
      cardsTween?.kill()
    }
  }, [])

  return (
    <section
      id="observation"
      ref={sectionRef}
      className="relative section-padding"
      style={{ background: 'var(--fumee)' }}
    >
      {/* Subtle top fade */}
      <div
        className="absolute top-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, var(--noir), transparent)' }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div ref={headingRef} className="mb-16 opacity-0">
          <p
            className="text-mono mb-4"
            style={{
              fontSize: '0.65rem',
              letterSpacing: '0.25em',
              color: 'rgba(184,193,204,0.35)',
              textTransform: 'uppercase',
            }}
          >
            01 — Observation
          </p>
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontWeight: 300,
              fontStyle: 'italic',
              fontSize: 'clamp(2.2rem, 6vw, 4.5rem)',
              color: 'var(--blanc)',
              lineHeight: 1.1,
              maxWidth: '18ch',
            }}
          >
            Ce que je vois chez toi.
          </h2>
        </div>

        {/* Cards grid */}
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
          }}
        >
          {TRAITS.map((trait, i) => (
            <motion.div
              key={trait.id}
              ref={el => cardsRef.current[i] = el}
              style={{ opacity: 0 }}
            >
              <TraitCard {...trait} index={i} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to top, var(--noir), transparent)' }}
        aria-hidden="true"
      />
    </section>
  )
}
