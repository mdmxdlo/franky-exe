import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '../../utils/gsap'
import PolaroidCard from './PolaroidCard'
import { FRAGMENTS } from '../../data/fragments'

export default function FragmentsGallery() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    // Heading reveal
    const headingAnim = gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 80%', once: true },
      }
    )

    // Desktop horizontal scroll
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current
      const section = sectionRef.current
      if (!track || !section) return

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 120)

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.abs(getScrollAmount())}`,
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      return () => tween.kill()
    })

    return () => {
      headingAnim.scrollTrigger?.kill()
      headingAnim.kill()
      mm.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="fragments-section relative overflow-hidden"
      style={{ background: 'var(--fumee)', minHeight: '100vh' }}
    >
      {/* Header — scrolls out via pin on desktop */}
      <div
        ref={headingRef}
        className="opacity-0 px-6 md:px-16 pt-20 pb-10"
      >
        <p
          className="text-mono mb-4"
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.25em',
            color: 'rgba(184,193,204,0.35)',
            textTransform: 'uppercase',
          }}
        >
          03 — Fragments
        </p>
        <h2
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 300,
            fontStyle: 'italic',
            fontSize: 'clamp(2.2rem, 6vw, 4.5rem)',
            color: 'var(--blanc)',
            lineHeight: 1.1,
          }}
        >
          Des instants.
        </h2>
        <p
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontWeight: 300,
            fontSize: '0.8rem',
            color: 'rgba(184,193,204,0.4)',
            marginTop: '0.75rem',
          }}
        >
          Clique sur une photo.
        </p>
      </div>

      {/* Polaroid track */}
      <div
        ref={trackRef}
        className="polaroid-track flex items-center gap-8 px-16"
        style={{
          paddingTop: '2rem',
          paddingBottom: '4rem',
          width: 'max-content',
        }}
      >
        {FRAGMENTS.map((fragment, i) => (
          <PolaroidCard
            key={fragment.id}
            src={fragment.src}
            caption={fragment.caption}
            rotation={fragment.rotation}
            label={fragment.label}
            floatDelay={i}
          />
        ))}
      </div>

      {/* Mobile — vertical stacked layout override */}
      <style>{`
        @media (max-width: 767px) {
          .fragments-section {
            overflow: visible;
            min-height: unset;
          }
          .polaroid-track {
            flex-direction: column;
            align-items: center;
            width: 100% !important;
            padding: 2rem 1.5rem 4rem !important;
          }
        }
      `}</style>
    </section>
  )
}
