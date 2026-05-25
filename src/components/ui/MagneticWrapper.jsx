import { useRef } from 'react'
import { gsap } from '../../utils/gsap'

export default function MagneticWrapper({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null)
  const isTouchDevice = typeof window !== 'undefined'
    && window.matchMedia('(hover: none)').matches

  const handleMouseMove = (e) => {
    if (isTouchDevice) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const deltaX = (e.clientX - centerX) * strength
    const deltaY = (e.clientY - centerY) * strength
    gsap.to(el, { x: deltaX, y: deltaY, duration: 0.4, ease: 'power2.out' })
  }

  const handleMouseLeave = () => {
    if (isTouchDevice) return
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)' })
  }

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  )
}
