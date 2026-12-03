export default function PolaroidCard({ src, rotation, label, floatDelay = 0, onSelect }) {
  return (
    <div
      className="relative flex-shrink-0 cursor-pointer select-none group"
      style={{
        width: 'clamp(180px, 22vw, 240px)',
        animation: `float ${5 + floatDelay}s ease-in-out infinite`,
        animationDelay: `${floatDelay * 0.6}s`,
      }}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect?.()
        }
      }}
      aria-label={`Ouvrir ${label}`}
    >
      {/* Polaroid frame */}
      <div
        style={{
          background: '#F0EDE8',
          borderRadius: '4px',
          padding: '10px 10px 38px 10px',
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
            alt={label}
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

        {/* Polaroid label + subtle open hint */}
        <div className="relative mt-2.5 flex items-center justify-center">
          <p
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontWeight: 300,
              fontStyle: 'italic',
              fontSize: '0.76rem',
              color: 'rgba(40,35,30,0.6)',
              textAlign: 'center',
              lineHeight: 1,
            }}
          >
            {label}
          </p>
          <span
            className="text-mono absolute right-0 opacity-0 group-hover:opacity-60 transition-opacity duration-300"
            style={{
              fontSize: '0.5rem',
              letterSpacing: '0.12em',
              color: 'rgba(40,35,30,0.55)',
              textTransform: 'uppercase',
            }}
          >
            ↗
          </span>
        </div>
      </div>
    </div>
  )
}
