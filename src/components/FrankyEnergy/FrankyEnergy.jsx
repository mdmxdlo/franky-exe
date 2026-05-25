import { motion } from 'framer-motion'

const ENERGY = [
  { text: "J'ai d'autres choses à faire, merci.", accent: false, wide: true },
  { text: "Pas facile à impressionner.", accent: false, wide: false },
  { text: "Je réfléchis trop.", accent: true, wide: false },
  { text: "Ça dépend.", accent: false, wide: false },
  { text: "Le silence > les faux discours.", accent: false, wide: true },
  { text: "Tu parles beaucoup.", accent: false, wide: false },
  { text: "Je garde beaucoup pour moi.", accent: false, wide: false },
  { text: "Non mais continue.", accent: true, wide: false },
  { text: "J'ai noté.", accent: false, wide: false },
]

export default function FrankyEnergy() {
  return (
    <section
      className="relative section-padding"
      style={{ background: 'var(--fumee)' }}
    >
      {/* Subtle top fade */}
      <div
        className="absolute top-0 left-0 right-0 h-20 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, var(--noir), transparent)' }}
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p
            className="text-mono mb-4"
            style={{
              fontSize: '0.65rem',
              letterSpacing: '0.25em',
              color: 'rgba(184,193,204,0.3)',
              textTransform: 'uppercase',
            }}
          >
            Franky energy
          </p>
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontWeight: 300,
              fontStyle: 'italic',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              color: 'var(--blanc)',
              lineHeight: 1.15,
            }}
          >
            Son énergie en phrases.
          </h2>
        </motion.div>

        {/* Moodboard grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))',
            gap: '0.75rem',
          }}
        >
          {ENERGY.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: i * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -4,
                boxShadow: item.accent
                  ? '0 0 30px rgba(29,53,87,0.5), 0 0 60px rgba(29,53,87,0.15)'
                  : '0 0 20px rgba(29,53,87,0.3)',
                background: item.accent
                  ? 'rgba(29,53,87,0.2)'
                  : 'rgba(22,22,29,0.8)',
              }}
              style={{
                background: item.accent
                  ? 'rgba(29,53,87,0.12)'
                  : 'rgba(22,22,29,0.5)',
                border: item.accent
                  ? '1px solid rgba(29,53,87,0.35)'
                  : '1px solid rgba(184,193,204,0.06)',
                borderRadius: '12px',
                backdropFilter: 'blur(8px)',
                padding: '1.1rem 1.3rem',
                cursor: 'default',
                gridColumn: item.wide ? 'span 2' : 'span 1',
                transition: 'background 0.3s ease',
              }}
            >
              <p
                style={{
                  fontFamily: item.accent
                    ? '"Cormorant Garamond", Georgia, serif'
                    : 'Inter, system-ui, sans-serif',
                  fontStyle: item.accent ? 'italic' : 'normal',
                  fontWeight: 300,
                  fontSize: item.accent ? '1.05rem' : '0.82rem',
                  color: item.accent
                    ? 'rgba(245,243,239,0.85)'
                    : 'rgba(184,193,204,0.55)',
                  lineHeight: 1.5,
                  userSelect: 'none',
                }}
              >
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
        style={{ background: 'linear-gradient(to top, var(--noir), transparent)' }}
        aria-hidden="true"
      />
    </section>
  )
}
