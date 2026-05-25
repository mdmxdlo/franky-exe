import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function PolaroidCard({ src, caption, rotation, label, floatDelay = 0 }) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="relative flex-shrink-0 cursor-pointer select-none"
      style={{
        width: 'clamp(180px, 22vw, 240px)',
        animation: `float ${5 + floatDelay}s ease-in-out infinite`,
        animationDelay: `${floatDelay * 0.6}s`,
        // Preserve rotation in float via wrapper
      }}
      onClick={() => setOpen(o => !o)}
    >
      {/* Polaroid frame */}
      <div
        style={{
          background: '#F0EDE8',
          borderRadius: '4px',
          padding: '10px 10px 40px 10px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.55), 0 2px 8px rgba(0,0,0,0.4)',
          transform: `rotate(${rotation}deg)`,
          transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s ease',
        }}
        className="hover:scale-105"
      >
        {/* Image */}
        <div
          className="relative overflow-hidden"
          style={{ borderRadius: '2px', aspectRatio: '1/1' }}
        >
          <img
            src={src}
            alt=""
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              filter: 'brightness(0.88) saturate(0.75)',
            }}
          />
          {/* Subtle inner vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              boxShadow: 'inset 0 0 20px rgba(0,0,0,0.3)',
            }}
          />
        </div>

        {/* Polaroid label */}
        <p
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 300,
            fontStyle: 'italic',
            fontSize: '0.72rem',
            color: 'rgba(40,35,30,0.55)',
            textAlign: 'center',
            marginTop: '10px',
            lineHeight: 1,
          }}
        >
          {label}
        </p>
      </div>

      {/* Caption overlay — click to reveal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 flex items-center justify-center p-5"
            style={{
              background: 'rgba(11,11,15,0.88)',
              backdropFilter: 'blur(10px)',
              borderRadius: '4px',
            }}
          >
            <p
              style={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontWeight: 300,
                fontStyle: 'italic',
                fontSize: '0.85rem',
                color: 'rgba(245,243,239,0.85)',
                lineHeight: 1.7,
                textAlign: 'center',
                whiteSpace: 'pre-line',
              }}
            >
              {caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
