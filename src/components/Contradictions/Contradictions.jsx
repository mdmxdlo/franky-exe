import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from '../../utils/gsap'

const CONTRADICTIONS = [
  { left: 'Semble froide', right: 'ressent énormément' },
  { left: 'Veut être seule', right: 'déteste se sentir abandonnée' },
  { left: 'Dit "ça va"', right: 'réfléchit toute la nuit' },
  { left: 'Fait la forte', right: 'garde juste tout pour elle' },
  { left: 'Sèche dans ses mots', right: 'douce dans ses actes' },
]

function ContradictionRow({ left, right, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{
        duration: 1,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      viewport={{ once: true }}
      className="flex items-center gap-4 md:gap-8 py-5"
      style={{ borderBottom: '1px solid rgba(184,193,204,0.06)' }}
    >
      {/* Left — the mask */}
      <div className="flex-1 text-right">
        <span
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 300,
            fontStyle: 'italic',
            fontSize: 'clamp(1rem, 2.8vw, 1.5rem)',
            color: 'rgba(184,193,204,0.35)',
            lineHeight: 1.3,
          }}
        >
          {left}
        </span>
      </div>

      {/* Arrow */}
      <div
        style={{
          flexShrink: 0,
          color: 'rgba(29,53,87,0.7)',
          fontSize: 'clamp(0.7rem, 1.5vw, 0.9rem)',
          fontFamily: '"JetBrains Mono", monospace',
          letterSpacing: '-0.02em',
        }}
      >
        →
      </div>

      {/* Right — the truth */}
      <div className="flex-1">
        <span
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 300,
            fontStyle: 'italic',
            fontSize: 'clamp(1rem, 2.8vw, 1.5rem)',
            color: 'rgba(245,243,239,0.85)',
            lineHeight: 1.3,
          }}
        >
          {right}
        </span>
      </div>
    </motion.div>
  )
}

export default function Contradictions() {
  const sectionRef = useRef(null)

  return (
    <section
      id="contradictions"
      ref={sectionRef}
      className="relative section-padding"
      style={{ background: 'var(--fumee)' }}
    >
      {/* Top fade */}
      <div
        className="absolute top-0 left-0 right-0 h-20 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, var(--noir), transparent)' }}
        aria-hidden="true"
      />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p
            className="text-mono mb-4"
            style={{
              fontSize: '0.65rem',
              letterSpacing: '0.25em',
              color: 'rgba(184,193,204,0.3)',
              textTransform: 'uppercase',
            }}
          >
            03 — Contradictions
          </p>
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontWeight: 300,
              fontStyle: 'italic',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              color: 'var(--blanc)',
              lineHeight: 1.15,
            }}
          >
            Les deux sont vrais.
          </h2>
        </motion.div>

        {/* Contradiction rows */}
        <div>
          {CONTRADICTIONS.map((c, i) => (
            <ContradictionRow key={i} {...c} index={i} />
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
        style={{ background: 'linear-gradient(to top, var(--noir), transparent)' }}
        aria-hidden="true"
      />
    </section>
  )
}
