import { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap, ScrollTrigger } from '../../utils/gsap'
import PolaroidCard from './PolaroidCard'
import { FRAGMENTS } from '../../data/fragments'

export default function FragmentsGallery() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const trackRef = useRef(null)
  const [selectedIndex, setSelectedIndex] = useState(null)

  const closeLightbox = () => setSelectedIndex(null)
  const showPrev = () =>
    setSelectedIndex((i) => (i === null ? null : (i - 1 + FRAGMENTS.length) % FRAGMENTS.length))
  const showNext = () =>
    setSelectedIndex((i) => (i === null ? null : (i + 1) % FRAGMENTS.length))

  useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex])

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
      id="fragments"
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
          04 — Fragments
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
            rotation={fragment.rotation}
            label={fragment.label}
            floatDelay={i}
            onSelect={() => setSelectedIndex(i)}
          />
        ))}
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            style={{
              background: 'rgba(11,11,15,0.92)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }}
          >
            <motion.div
              key={FRAGMENTS[selectedIndex].id}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md flex flex-col items-center"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Fermer"
                className="text-mono self-end mb-3 px-2 py-1 transition-colors duration-200"
                style={{
                  fontSize: '0.65rem',
                  letterSpacing: '0.2em',
                  color: 'rgba(184,193,204,0.45)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                }}
              >
                Fermer [ESC]
              </button>

              {/* Polaroid enlarged */}
              <div
                style={{
                  background: '#F0EDE8',
                  borderRadius: '4px',
                  padding: '14px 14px 44px 14px',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.75)',
                  width: '100%',
                }}
              >
                <div
                  className="relative overflow-hidden"
                  style={{ borderRadius: '2px', maxHeight: '55vh' }}
                >
                  <img
                    src={FRAGMENTS[selectedIndex].src}
                    alt={FRAGMENTS[selectedIndex].label}
                    style={{
                      width: '100%',
                      maxHeight: '55vh',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                </div>
                <p
                  style={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontWeight: 300,
                    fontStyle: 'italic',
                    fontSize: '0.95rem',
                    color: 'rgba(40,35,30,0.65)',
                    textAlign: 'center',
                    marginTop: '14px',
                    lineHeight: 1,
                  }}
                >
                  {FRAGMENTS[selectedIndex].label}
                </p>
              </div>

              {/* Caption */}
              <p
                className="mt-6 text-center"
                style={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontWeight: 300,
                  fontStyle: 'italic',
                  fontSize: 'clamp(1.05rem, 2.5vw, 1.35rem)',
                  color: 'rgba(245,243,239,0.88)',
                  lineHeight: 1.65,
                  whiteSpace: 'pre-line',
                }}
              >
                {FRAGMENTS[selectedIndex].caption}
              </p>

              {/* Prev / Counter / Next */}
              <div className="mt-6 flex items-center gap-6">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Photo précédente"
                  className="text-mono px-3 py-1 rounded-full transition-colors duration-200"
                  style={{
                    fontSize: '0.7rem',
                    color: 'rgba(184,193,204,0.6)',
                    border: '1px solid rgba(184,193,204,0.14)',
                    background: 'rgba(22,22,29,0.6)',
                    cursor: 'pointer',
                  }}
                >
                  ←
                </button>
                <span
                  className="text-mono"
                  style={{
                    fontSize: '0.62rem',
                    letterSpacing: '0.2em',
                    color: 'rgba(184,193,204,0.35)',
                  }}
                >
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(FRAGMENTS.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Photo suivante"
                  className="text-mono px-3 py-1 rounded-full transition-colors duration-200"
                  style={{
                    fontSize: '0.7rem',
                    color: 'rgba(184,193,204,0.6)',
                    border: '1px solid rgba(184,193,204,0.14)',
                    background: 'rgba(22,22,29,0.6)',
                    cursor: 'pointer',
                  }}
                >
                  →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
