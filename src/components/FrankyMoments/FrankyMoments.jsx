import { motion } from 'framer-motion'
import { FRANKY_MOMENTS } from '../../data/mindData'

export default function FrankyMoments() {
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
          {FRANKY_MOMENTS.map((moment, i) => (
            <motion.div
              key={moment.id}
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
                background: 'rgba(22,22,29,0.6)',
                border: '1px solid rgba(184,193,204,0.07)',
                borderRadius: '10px',
                backdropFilter: 'blur(8px)',
                padding: '0.6rem 1.2rem',
                cursor: 'default',
                transition: 'background 0.3s ease',
              }}
            >
              <span
                className="text-mono"
                style={{
                  fontSize: '0.8rem',
                  color: 'rgba(245,243,239,0.65)',
                  letterSpacing: '0.04em',
                  userSelect: 'none',
                }}
              >
                {moment.text}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
