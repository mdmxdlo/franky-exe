import { forwardRef } from 'react'

/**
 * Splits text into individual character spans for GSAP stagger animations.
 * Each char is wrapped: <span.char-wrap><span.char>{char}</span></span>
 */
const SplitText = forwardRef(function SplitText({ text, className = '', charClassName = '', style }, ref) {
  const chars = text.split('')

  return (
    <span ref={ref} className={className} style={style} aria-label={text}>
      {chars.map((char, i) => (
        <span key={i} className="char-wrap">
          <span className={`char ${charClassName}`} aria-hidden="true">
            {char === ' ' ? '\u00A0' : char}
          </span>
        </span>
      ))}
    </span>
  )
})

export default SplitText
