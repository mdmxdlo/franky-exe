import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { THOUGHTS } from '../../data/mindData'

export default function ThoughtsPanel() {
  const [thoughtIndex, setThoughtIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [phase, setPhase] = useState('typing') // 'typing' | 'holding' | 'fading'
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => { mountedRef.current = false }
  }, [])

  useEffect(() => {
    const thought = THOUGHTS[thoughtIndex]

    if (phase === 'typing') {
      if (displayed.length < thought.length) {
        const t = setTimeout(() => {
          if (mountedRef.current) setDisplayed(thought.slice(0, displayed.length + 1))
        }, 52)
        return () => clearTimeout(t)
      } else {
        // Finished typing — hold
        const t = setTimeout(() => {
          if (mountedRef.current) setPhase('fading')
        }, 2800)
        return () => clearTimeout(t)
      }
    }

    if (phase === 'fading') {
      const t = setTimeout(() => {
        if (!mountedRef.current) return
        setDisplayed('')
        setThoughtIndex(i => (i + 1) % THOUGHTS.length)
        setPhase('typing')
      }, 600)
      return () => clearTimeout(t)
    }
  }, [phase, displayed, thoughtIndex])

  return (
    <div className="flex flex-col h-full">
      <p
        className="text-mono mb-5"
        style={{
          fontSize: '0.6rem',
          letterSpacing: '0.22em',
          color: 'rgba(184,193,204,0.35)',
          textTransform: 'uppercase',
        }}
      >
        Internal Thoughts
      </p>

      <div className="flex-1 flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={thoughtIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'fading' ? 0 : 1 }}
            transition={{ duration: 0.5 }}
          >
            <p
              style={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontWeight: 300,
                fontStyle: 'italic',
                fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
                color: 'rgba(245,243,239,0.85)',
                lineHeight: 1.5,
              }}
            >
              "{displayed}
              {phase === 'typing' && (
                <span className="animate-blink" style={{ color: 'rgba(184,193,204,0.6)' }}>|</span>
              )}
              "
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Thought counter dots */}
      <div className="flex gap-1.5 mt-4">
        {THOUGHTS.map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all duration-500"
            style={{
              width: i === thoughtIndex ? '16px' : '4px',
              height: '4px',
              background: i === thoughtIndex
                ? 'rgba(184,193,204,0.6)'
                : 'rgba(184,193,204,0.15)',
            }}
          />
        ))}
      </div>
    </div>
  )
}
