import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FRANKY_MOMENTS } from '../../data/mindData'

const MOMENT_NOTES = {
  1: 'Traduction : elle a déjà un avis, et il est définitif.',
  2: 'Le silence juste avant qu’elle change de sujet.',
  3: 'Signifie littéralement : « développe, je t’observe ».',
  4: 'À prendre comme une invitation urgente à être intéressant.',
  5: 'Batterie sociale à 3 %, mais toujours polie.',
  6: 'Elle n’a pas oublié. Elle a juste choisi sa paix.',
  7: 'Spoiler : ce n’est pas toujours bon.',
  8: 'Traduction : elle préfère encore se débrouiller seule.',
  9: 'Le regard qui te demande d’aller droit au but.',
}

export default function FrankyMoments() {
  const [selectedId, setSelectedId] = useState(null)
  return (
    <section
      style={{ background: 'var(--noir)', paddingTop: '5rem', paddingBottom: '6rem' }}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <p
            className="text-mono"
            style={{
              fontSize: '0.6rem',
              letterSpacing: '0.3em',
              color: 'rgba(184,193,204,0.3)',
              textTransform: 'uppercase',
              marginBottom: '0.5rem',
            }}
          >
            Franky moments
          </p>
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontWeight: 300,
              fontSize: '0.75rem',
              color: 'rgba(184,193,204,0.2)',
              letterSpacing: '0.05em',
            }}
          >
            phrases réelles. humeur réelle.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div
          className="flex flex-wrap gap-3"
          style={{ justifyContent: 'flex-start' }}
        >
          {FRANKY_MOMENTS.map((moment, i) => {
            const isSelected = selectedId === moment.id
            return (
              <motion.button
                key={moment.id}
                type="button"
                onClick={() => setSelectedId(isSelected ? null : moment.id)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                viewport={{ once: true }}
                whileHover={{
                  rotate: (i % 2 === 0 ? 1 : -1) * (0.8 + (i % 3) * 0.4),
                  boxShadow: '0 0 24px rgba(29,53,87,0.45), 0 0 48px rgba(29,53,87,0.12)',
                  background: 'rgba(29,53,87,0.18)',
                  y: -3,
                }}
                style={{
                  background: isSelected ? 'rgba(29,53,87,0.28)' : 'rgba(22,22,29,0.6)',
                  border: isSelected
                    ? '1px solid rgba(184,193,204,0.28)'
                    : '1px solid rgba(184,193,204,0.07)',
                  borderRadius: '10px',
                  backdropFilter: 'blur(8px)',
                  padding: '0.6rem 1.2rem',
                  cursor: 'pointer',
                  transition: 'background 0.3s ease, border-color 0.3s ease',
                }}
              >
                <span
                  className="text-mono"
                  style={{
                    fontSize: '0.8rem',
                    color: isSelected ? 'rgba(245,243,239,0.92)' : 'rgba(245,243,239,0.65)',
                    letterSpacing: '0.04em',
                    userSelect: 'none',
                  }}
                >
                  {moment.text}
                </span>
              </motion.button>
            )
          })}
        </div>

        {/* Decoded note on click */}
        <div className="mt-6 min-h-[1.75rem]">
          <AnimatePresence mode="wait">
            {selectedId && (
              <motion.p
                key={selectedId}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.3 }}
                style={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontStyle: 'italic',
                  fontWeight: 300,
                  fontSize: '0.98rem',
                  color: 'rgba(184,193,204,0.65)',
                }}
              >
                {MOMENT_NOTES[selectedId]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
