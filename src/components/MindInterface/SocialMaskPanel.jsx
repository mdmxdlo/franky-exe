import { useState } from 'react'
import { motion } from 'framer-motion'
import { SOCIAL_MASK } from '../../data/mindData'

export default function SocialMaskPanel() {
  const [revealed, setRevealed] = useState(false)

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
        Social Mask
      </p>

      <div
        className="flex-1 grid grid-cols-2 gap-px cursor-pointer"
        style={{ minHeight: '140px' }}
        onClick={() => setRevealed(r => !r)}
        onMouseEnter={() => setRevealed(true)}
        onMouseLeave={() => setRevealed(false)}
      >
        {/* Outside */}
        <div
          className="flex flex-col gap-2 p-3 rounded-l-lg"
          style={{ background: 'rgba(11,11,15,0.5)' }}
        >
          <p
            className="text-mono"
            style={{
              fontSize: '0.55rem',
              letterSpacing: '0.18em',
              color: 'rgba(184,193,204,0.3)',
              textTransform: 'uppercase',
              marginBottom: '4px',
            }}
          >
            Ce qu'ils voient
          </p>
          {SOCIAL_MASK.outside.map((item, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              style={{
                fontSize: '0.72rem',
                color: 'rgba(245,243,239,0.65)',
                fontWeight: 300,
                fontFamily: 'Inter, system-ui, sans-serif',
              }}
            >
              {item}
            </motion.p>
          ))}
        </div>

        {/* Inside — revealed on hover */}
        <div
          className="flex flex-col gap-2 p-3 rounded-r-lg relative overflow-hidden"
          style={{ background: 'rgba(29,53,87,0.15)' }}
        >
          <p
            className="text-mono"
            style={{
              fontSize: '0.55rem',
              letterSpacing: '0.18em',
              color: 'rgba(184,193,204,0.3)',
              textTransform: 'uppercase',
              marginBottom: '4px',
            }}
          >
            Ce qu'elle vit
          </p>

          {/* Blur mask when not revealed */}
          <motion.div
            animate={{ opacity: revealed ? 0 : 1 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 rounded-r-lg pointer-events-none"
            style={{
              backdropFilter: 'blur(8px)',
              background: 'rgba(11,11,15,0.6)',
              zIndex: 2,
            }}
            aria-hidden="true"
          />

          {SOCIAL_MASK.inside.map((item, i) => (
            <p
              key={i}
              style={{
                fontSize: '0.72rem',
                color: 'rgba(245,243,239,0.75)',
                fontWeight: 300,
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontStyle: 'italic',
              }}
            >
              {item}
            </p>
          ))}
        </div>
      </div>

      <p
        className="text-mono mt-3 text-center"
        style={{
          fontSize: '0.55rem',
          color: 'rgba(184,193,204,0.2)',
          letterSpacing: '0.12em',
        }}
      >
        {revealed ? 'révélé' : 'hover pour révéler'}
      </p>
    </div>
  )
}
