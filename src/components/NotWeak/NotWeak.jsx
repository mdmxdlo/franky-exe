import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '../../utils/gsap'
import SplitText from '../ui/SplitText'

export default function NotWeak() {
  const sectionRef = useRef(null)
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)
  const subRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 60%',
        once: true,
      },
    })

    // Animate line 1 chars
    if (line1Ref.current) {
      const chars1 = line1Ref.current.querySelectorAll('.char')
      tl.to(
        chars1,
        {
          y: '0%',
          stagger: 0.028,
          duration: 0.85,
          ease: 'power3.out',
        },
        0
      )
    }

    // Animate line 2 chars
    if (line2Ref.current) {
      const chars2 = line2Ref.current.querySelectorAll('.char')
      tl.to(
        chars2,
        {
          y: '0%',
          stagger: 0.018,
          duration: 0.75,
          ease: 'power3.out',
        },
        0.5
      )
    }

    // Animate sub text
    if (subRef.current) {
      tl.fromTo(
        subRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        1.5
      )
    }

    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative section-padding flex flex-col items-center justify-center text-center"
      style={{
        background: 'var(--noir)',
        minHeight: '80vh',
      }}
    >
      {/* Subtle background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(29,53,87,0.08) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section label */}
        <p
          className="text-mono mb-12"
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.25em',
            color: 'rgba(184,193,204,0.3)',
            textTransform: 'uppercase',
          }}
        >
          04 — Vérité
        </p>

        {/* Main text — split char */}
        <div className="mb-3">
          <SplitText
            ref={line1Ref}
            text="Tu n'es pas fragile."
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontWeight: 300,
              fontSize: 'clamp(2.8rem, 9vw, 7rem)',
              color: 'var(--blanc)',
              lineHeight: 1,
              display: 'block',
            }}
          />
        </div>

        {/* Transition word */}
        <div className="mb-4">
          <SplitText
            ref={line2Ref}
            text="Juste humaine."
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontWeight: 300,
              fontStyle: 'italic',
              fontSize: 'clamp(2rem, 6vw, 4.5rem)',
              color: 'rgba(184,193,204,0.55)',
              display: 'block',
            }}
          />
        </div>

        {/* Sub text */}
        <p
          ref={subRef}
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontWeight: 300,
            fontSize: 'clamp(0.85rem, 1.8vw, 1rem)',
            color: 'rgba(245,243,239,0.4)',
            lineHeight: 1.9,
            maxWidth: '44ch',
            margin: '2.5rem auto 0',
            opacity: 0,
          }}
        >
          Tu ressens juste profondément<br />
          dans un monde qui force les gens à devenir froids.
        </p>
      </div>
    </section>
  )
}
