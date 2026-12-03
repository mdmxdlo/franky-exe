import { useState, useEffect } from 'react'

const CHAPTERS = [
  { id: 'observation', label: '01 — Observation' },
  { id: 'interface', label: '02 — Interface mentale' },
  { id: 'contradictions', label: '03 — Contradictions' },
  { id: 'fragments', label: '04 — Fragments' },
  { id: 'univers', label: '05 — L\'univers silencieux' },
  { id: 'final', label: '06 — For Franky' },
]

export default function ChapterIndicator({ onNavigate }) {
  const [progress, setProgress] = useState(0)
  const [activeId, setActiveId] = useState('')
  const [hoveredId, setHoveredId] = useState(null)

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) return
      setProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)))
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const elements = CHAPTERS.map(c => document.getElementById(c.id)).filter(Boolean)
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) {
          setActiveId(visible[0].target.id)
        }
      },
      { threshold: [0.2, 0.5], rootMargin: '-15% 0px -35% 0px' }
    )

    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleClick = (id) => {
    if (onNavigate) {
      onNavigate(id)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Top hairline progress bar */}
      <div
        className="fixed top-0 left-0 right-0 z-40 pointer-events-none"
        style={{ height: '2px', background: 'rgba(184,193,204,0.05)' }}
        aria-hidden="true"
      >
        <div
          style={{
            height: '100%',
            width: `${progress * 100}%`,
            background: 'linear-gradient(90deg, rgba(29,53,87,0.7), rgba(184,193,204,0.45))',
            transition: 'width 0.1s linear',
          }}
        />
      </div>

      {/* Desktop right-side chapter dots */}
      <nav
        aria-label="Chapitres"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-3.5"
      >
        {CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id
          const isHovered = hoveredId === chapter.id
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => handleClick(chapter.id)}
              onMouseEnter={() => setHoveredId(chapter.id)}
              onMouseLeave={() => setHoveredId(null)}
              aria-label={chapter.label}
              className="group flex items-center gap-3 py-0.5 focus:outline-none"
              style={{ cursor: 'pointer', background: 'transparent', border: 'none' }}
            >
              <span
                className="text-mono transition-all duration-300 pointer-events-none"
                style={{
                  fontSize: '0.58rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: isActive ? 'rgba(245,243,239,0.7)' : 'rgba(184,193,204,0.45)',
                  opacity: isHovered ? 1 : 0,
                  transform: isHovered ? 'translateX(0)' : 'translateX(6px)',
                  whiteSpace: 'nowrap',
                }}
              >
                {chapter.label}
              </span>
              <span
                className="block rounded-full transition-all duration-300"
                style={{
                  width: isActive ? '7px' : '5px',
                  height: isActive ? '7px' : '5px',
                  background: isActive
                    ? 'rgba(245,243,239,0.85)'
                    : isHovered
                      ? 'rgba(184,193,204,0.6)'
                      : 'rgba(184,193,204,0.2)',
                  boxShadow: isActive ? '0 0 10px rgba(184,193,204,0.35)' : 'none',
                }}
              />
            </button>
          )
        })}
      </nav>
    </>
  )
}
