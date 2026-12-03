import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function FinalSection() {
  const [cursorVisible, setCursorVisible] = useState(false)
  const [secretOpen, setSecretOpen] = useState(false)

  return (
    <section
      id="final"
      className="relative flex flex-col items-center justify-center text-center px-6"
      style={{ minHeight: '100svh', background: 'var(--noir)' }}
    >
      {/* Very subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(29,53,87,0.06) 0%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="text-mono mb-14"
          style={{
            fontSize: '0.6rem',
            letterSpacing: '0.3em',
            color: 'rgba(184,193,204,0.2)',
            textTransform: 'uppercase',
          }}
        >
          06 — For Franky
        </motion.p>

        {/* Line 1 */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.4, ease: 'easeOut' }}
          viewport={{ once: true }}
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 300,
            fontStyle: 'italic',
            fontSize: 'clamp(1.3rem, 3.5vw, 2.2rem)',
            color: 'rgba(245,243,239,0.6)',
            lineHeight: 1.7,
            marginBottom: '2rem',
          }}
        >
          Ce site n'était pas fait pour te résumer.
        </motion.p>

        {/* Line 2 */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1.2, ease: 'easeOut' }}
          viewport={{ once: true }}
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 300,
            fontStyle: 'italic',
            fontSize: 'clamp(1.3rem, 3.5vw, 2.2rem)',
            color: 'rgba(245,243,239,0.6)',
            lineHeight: 1.7,
          }}
        >
          Juste pour montrer
        </motion.p>

        {/* Line 3 — main */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          onAnimationComplete={() => setCursorVisible(true)}
          transition={{ duration: 2.4, delay: 2, ease: 'easeOut' }}
          viewport={{ once: true }}
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 300,
            fontStyle: 'italic',
            fontSize: 'clamp(1.3rem, 3.5vw, 2.2rem)',
            color: 'rgba(245,243,239,0.6)',
            lineHeight: 1.7,
          }}
        >
          que j'essaye vraiment de te voir.
          {cursorVisible && (
            <span
              className="animate-blink"
              style={{
                fontStyle: 'normal',
                color: 'rgba(184,193,204,0.35)',
                marginLeft: '2px',
              }}
            >
              |
            </span>
          )}
        </motion.p>

        {/* Signature */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 4, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="text-mono mt-16"
          style={{
            fontSize: '0.55rem',
            letterSpacing: '0.2em',
            color: 'rgba(184,193,204,0.15)',
            textTransform: 'uppercase',
          }}
        >
          FRANKY.EXE — v1.0.0
        </motion.p>

        {/* Discreet final actions */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 4.4, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="mt-8 flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setSecretOpen((o) => !o)}
              className="text-mono transition-colors duration-300"
              style={{
                fontSize: '0.58rem',
                letterSpacing: '0.2em',
                color: secretOpen ? 'rgba(245,243,239,0.75)' : 'rgba(184,193,204,0.32)',
                textTransform: 'uppercase',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {secretOpen ? 'Fermer' : 'Une dernière chose'}
            </button>

            <span style={{ color: 'rgba(184,193,204,0.12)', fontSize: '0.6rem' }}>·</span>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-mono transition-colors duration-300"
              style={{
                fontSize: '0.58rem',
                letterSpacing: '0.2em',
                color: 'rgba(184,193,204,0.32)',
                textTransform: 'uppercase',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(245,243,239,0.75)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(184,193,204,0.32)' }}
            >
              ↑ Rejouer
            </button>
          </div>

          <AnimatePresence>
            {secretOpen && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontWeight: 300,
                  fontStyle: 'italic',
                  fontSize: '1.05rem',
                  color: 'rgba(245,243,239,0.75)',
                  marginTop: '0.5rem',
                }}
              >
                Peu importe le temps que ça prend. Je reste.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
