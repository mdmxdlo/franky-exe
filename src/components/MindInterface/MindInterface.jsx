import { useRef, useEffect } from 'react'
import { gsap } from '../../utils/gsap'
import LikesPanel from './LikesPanel'
import DislikesPanel from './DislikesPanel'
import ThoughtsPanel from './ThoughtsPanel'
import SocialMaskPanel from './SocialMaskPanel'

const panels = [
  { id: 'likes', component: <LikesPanel /> },
  { id: 'dislikes', component: <DislikesPanel /> },
  { id: 'thoughts', component: <ThoughtsPanel /> },
  { id: 'mask', component: <SocialMaskPanel /> },
]

export default function MindInterface() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
        once: true,
      },
    })

    tl.fromTo(
      headingRef.current,
      { opacity: 0, y: 35 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    ).fromTo(
      gridRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
      '-=0.5'
    )

    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
    }
  }, [])

  return (
    <section
      id="interface"
      ref={sectionRef}
      className="relative section-padding"
      style={{ background: 'var(--noir)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div ref={headingRef} className="mb-14 opacity-0">
          <p
            className="text-mono mb-4"
            style={{
              fontSize: '0.65rem',
              letterSpacing: '0.25em',
              color: 'rgba(184,193,204,0.35)',
              textTransform: 'uppercase',
            }}
          >
            02 — Interface mentale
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
            Inside Franky's Mind.
          </h2>
        </div>

        {/* 2×2 dashboard grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 opacity-0"
          style={{
            border: '1px solid rgba(184,193,204,0.07)',
            borderRadius: '20px',
            overflow: 'hidden',
            gap: '1px',
            background: 'rgba(184,193,204,0.07)',
          }}
        >
          {panels.map(({ id, component }) => (
            <div
              key={id}
              className="p-6 md:p-8"
              style={{
                background: 'var(--fumee)',
                minHeight: '220px',
              }}
            >
              {component}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
