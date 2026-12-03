import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from '../../utils/gsap'
import ParticleCanvas from './ParticleCanvas'

const textLines = [
  'Je ne prétends pas encore',
  'tout comprendre de toi.',
  '',
  'Mais j\'ai envie de découvrir',
  'la personne derrière toutes les couches.',
]

export default function QuietUniverse() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const anim = gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          once: true,
        },
      }
    )

    return () => {
      anim.scrollTrigger?.kill()
      anim.kill()
    }
  }, [])

  const scrollToEnd = () => {
    document.getElementById('final')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="univers"
      ref={sectionRef}
      className="relative overflow-hidden flex items-center justify-center text-center section-padding"
      style={{ minHeight: '90vh', background: 'var(--fumee)' }}
    >
      {/* Particle canvas background */}
      <ParticleCanvas />

      {/* Dark overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(11,11,15,0.3) 0%, rgba(11,11,15,0.75) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 max-w-2xl mx-auto opacity-0">
        <p
          className="text-mono mb-10"
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.25em',
            color: 'rgba(184,193,204,0.3)',
            textTransform: 'uppercase',
          }}
        >
          05 — L'univers silencieux
        </p>

        {textLines.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: i * 0.18, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            style={{
              fontFamily: line === ''
                ? 'inherit'
                : '"Cormorant Garamond", Georgia, serif',
              fontWeight: 300,
              fontStyle: 'italic',
              fontSize: 'clamp(1.3rem, 3.5vw, 2.2rem)',
              color: 'rgba(245,243,239,0.75)',
              lineHeight: line === '' ? '0.8' : 1.5,
              marginBottom: line === '' ? '1rem' : '0',
            }}
          >
            {line || '\u00A0'}
          </motion.p>
        ))}

        {/* Continue button */}
        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          viewport={{ once: true }}
          onClick={scrollToEnd}
          whileHover={{ opacity: 0.8 }}
          className="mt-14 text-mono"
          style={{
            fontSize: '0.6rem',
            letterSpacing: '0.25em',
            color: 'rgba(184,193,204,0.35)',
            textTransform: 'uppercase',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            margin: '3.5rem auto 0',
          }}
        >
          <span
            style={{
              display: 'block',
              width: '32px',
              height: '1px',
              background: 'rgba(184,193,204,0.25)',
            }}
          />
          Continue…
          <span
            style={{
              display: 'block',
              width: '32px',
              height: '1px',
              background: 'rgba(184,193,204,0.25)',
            }}
          />
        </motion.button>
      </div>
    </section>
  )
}
