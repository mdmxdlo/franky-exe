import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { DISLIKES } from '../../data/mindData'

export default function DislikesPanel() {
  const [ref, inView] = useInView({ threshold: 0.2 })

  return (
    <div ref={ref} className="flex flex-col h-full">
      <p
        className="text-mono mb-5"
        style={{
          fontSize: '0.6rem',
          letterSpacing: '0.22em',
          color: 'rgba(184,193,204,0.35)',
          textTransform: 'uppercase',
        }}
      >
        Dislikes
      </p>

      <ul className="flex flex-col gap-2.5">
        {DISLIKES.map((item, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2.5"
          >
            <X
              size={10}
              strokeWidth={2.5}
              style={{ color: 'rgba(184,193,204,0.35)', flexShrink: 0 }}
            />
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontWeight: 300,
                fontSize: '0.8rem',
                color: 'rgba(245,243,239,0.55)',
                letterSpacing: '0.02em',
              }}
            >
              {item}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
