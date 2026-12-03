import { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from '../../utils/gsap'

const LINES = [
  'Accessing emotional archive…',
  'Loading personality fragments…',
  'FRANKY.EXE initialized.',
]

export default function IntroLoader({ onComplete }) {
  const containerRef = useRef(null)
  const [visibleLines, setVisibleLines] = useState([])
  const [currentTyping, setCurrentTyping] = useState('')
  const [lineIndex, setLineIndex] = useState(0)
  const [allDone, setAllDone] = useState(false)
  const mountedRef = useRef(true)
  const exitingRef = useRef(false)

  const exitLoader = () => {
    if (exitingRef.current || !mountedRef.current) return
    exitingRef.current = true
    gsap.to(containerRef.current, {
      opacity: 0,
      y: -16,
      duration: 0.9,
      ease: 'power3.inOut',
      onComplete: () => {
        if (mountedRef.current) onComplete()
      },
    })
  }

  useEffect(() => {
    mountedRef.current = true
    return () => { mountedRef.current = false }
  }, [])

  // Type current line character by character
  useEffect(() => {
    if (lineIndex >= LINES.length) return
    const target = LINES[lineIndex]
    let charIdx = 0
    setCurrentTyping('')

    const interval = setInterval(() => {
      if (!mountedRef.current) return
      charIdx++
      setCurrentTyping(target.slice(0, charIdx))
      if (charIdx >= target.length) {
        clearInterval(interval)
        // Pause then move to next line
        setTimeout(() => {
          if (!mountedRef.current) return
          setVisibleLines(prev => [...prev, target])
          setCurrentTyping('')
          if (lineIndex + 1 >= LINES.length) {
            setAllDone(true)
          } else {
            setLineIndex(i => i + 1)
          }
        }, 550)
      }
    }, 45)

    return () => clearInterval(interval)
  }, [lineIndex])

  // Fade out when all lines typed
  useEffect(() => {
    if (!allDone) return
    const timeout = setTimeout(() => {
      exitLoader()
    }, 1200)
    return () => clearTimeout(timeout)
  }, [allDone, onComplete])

  // Allow skipping with Escape or Enter
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        exitLoader()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'var(--noir)' }}
    >
      <div className="w-full max-w-lg px-8">
        {/* Terminal prompt header */}
        <div className="mb-6 flex items-center gap-2">
          <span
            className="text-mono text-xs"
            style={{ color: 'rgba(184,193,204,0.35)', letterSpacing: '0.15em' }}
          >
            SYSTEM://EMOTIONAL_ARCHIVE
          </span>
        </div>

        {/* Completed lines */}
        <div className="space-y-3">
          {visibleLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="text-mono text-sm"
              style={{ color: 'rgba(184,193,204,0.55)', letterSpacing: '0.05em' }}
            >
              <span style={{ color: 'rgba(29,53,87,0.9)', marginRight: '0.75rem' }}>›</span>
              {line}
            </motion.div>
          ))}

          {/* Currently typing line */}
          {!allDone && lineIndex < LINES.length && (
            <div
              className="text-mono text-sm"
              style={{ color: 'var(--argent)', letterSpacing: '0.05em' }}
            >
              <span style={{ color: 'var(--nuit)', marginRight: '0.75rem' }}>›</span>
              {currentTyping}
              <span
                className="animate-blink inline-block"
                style={{ marginLeft: '1px', color: 'var(--argent)' }}
              >
                |
              </span>
            </div>
          )}

          {/* Final state — no cursor, show completed last line */}
          {allDone && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-mono text-sm mt-6"
              style={{ color: 'rgba(184,193,204,0.3)', letterSpacing: '0.1em', fontSize: '0.6rem' }}
            >
              STATUS: READY
            </motion.div>
          )}
        </div>

        {/* Subtle skip button */}
        <button
          type="button"
          onClick={exitLoader}
          className="text-mono mt-10 transition-colors duration-300"
          style={{
            fontSize: '0.6rem',
            letterSpacing: '0.2em',
            color: 'rgba(184,193,204,0.28)',
            textTransform: 'uppercase',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(245,243,239,0.7)' }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(184,193,204,0.28)' }}
        >
          Passer →
        </button>
      </div>
    </div>
  )
}
