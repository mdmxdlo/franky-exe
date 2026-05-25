import { useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from '../../utils/gsap'
import MagneticWrapper from '../ui/MagneticWrapper'
import {
  Eye, Wind, MessageSquare, RefreshCw, Minus,
  Search, LogOut, Lock, Link, Sparkles,
} from 'lucide-react'

const ICON_MAP = { Eye, Wind, MessageSquare, RefreshCw, Minus, Search, LogOut, Lock, Link, Sparkles }

export default function TraitCard({ label, sub, icon, index = 0 }) {
  const cardRef = useRef(null)

  const IconComponent = ICON_MAP[icon] || ICON_MAP.Sparkles

  const handleMouseEnter = () => {
    gsap.to(cardRef.current, {
      boxShadow: '0 0 35px rgba(29, 53, 87, 0.5), 0 0 70px rgba(29, 53, 87, 0.15), inset 0 1px 0 rgba(184,193,204,0.1)',
      borderColor: 'rgba(184,193,204,0.2)',
      duration: 0.4,
      ease: 'power2.out',
    })
  }

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      boxShadow: '0 0 0px rgba(29,53,87,0)',
      borderColor: 'rgba(184,193,204,0.08)',
      duration: 0.6,
      ease: 'power2.out',
    })
  }

  return (
    <MagneticWrapper strength={0.25}>
      <motion.div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group glass rounded-xl p-6 cursor-default h-full flex flex-col gap-3"
        style={{
          border: '1px solid rgba(184,193,204,0.08)',
          transition: 'background 0.4s ease',
          // Subtle breathing: staggered delay per card
          animation: `breathe ${4 + (index % 3) * 0.8}s ease-in-out infinite`,
          animationDelay: `${index * 0.4}s`,
        }}
        whileHover={{
          background: 'rgba(29,53,87,0.12)',
          scale: 1.015,
          transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
        }}
      >
        {/* Icon */}
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center mb-1"
          style={{ background: 'rgba(29,53,87,0.25)', border: '1px solid rgba(29,53,87,0.4)' }}
        >
          <IconComponent
            size={14}
            style={{ color: 'rgba(184,193,204,0.7)' }}
            strokeWidth={1.5}
          />
        </div>

        {/* Label */}
        <p
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 400,
            fontStyle: 'italic',
            fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
            color: 'var(--blanc)',
            lineHeight: 1.4,
          }}
        >
          {label}
        </p>

        {/* Sub */}
        <p
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontWeight: 300,
            fontSize: '0.75rem',
            lineHeight: 1.7,
            color: 'rgba(184,193,204,0.45)',
          }}
        >
          {sub}
        </p>
      </motion.div>
    </MagneticWrapper>
  )
}
