import { useEffect, useRef } from 'react'

export default function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Respect reduced motion preference — static background only
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const ctx = canvas.getContext('2d')
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      ctx.fillStyle = 'rgba(11, 11, 15, 1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      return
    }

    const ctx = canvas.getContext('2d')
    let animId
    let mounted = true

    const stars = []
    const streaks = []
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    const NUM_STARS = isMobile ? 70 : 180
    const NUM_STREAKS = isMobile ? 25 : 70

    function resize() {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      init()
    }

    function init() {
      stars.length = 0
      streaks.length = 0

      for (let i = 0; i < NUM_STARS; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.04,
          vy: (Math.random() - 0.5) * 0.025,
          r: 0.4 + Math.random() * 1.2,
          alpha: 0.1 + Math.random() * 0.5,
          twinkleSpeed: 0.003 + Math.random() * 0.006,
          twinkleDir: Math.random() > 0.5 ? 1 : -1,
        })
      }

      for (let i = 0; i < NUM_STREAKS; i++) {
        streaks.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          speed: 0.4 + Math.random() * 0.8,
          length: 18 + Math.random() * 25,
          alpha: 0.03 + Math.random() * 0.08,
          angle: 0.15,
        })
      }
    }

    function draw() {
      if (!mounted) return

      // Incomplete clear — motion trails
      ctx.fillStyle = 'rgba(11, 11, 15, 0.18)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Stars
      stars.forEach(s => {
        s.alpha += s.twinkleSpeed * s.twinkleDir
        if (s.alpha > 0.65 || s.alpha < 0.08) s.twinkleDir *= -1

        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(184,193,204,${s.alpha})`
        ctx.fill()

        s.x += s.vx
        s.y += s.vy

        if (s.x < 0) s.x = canvas.width
        if (s.x > canvas.width) s.x = 0
        if (s.y < 0) s.y = canvas.height
        if (s.y > canvas.height) s.y = 0
      })

      // Rain streaks
      streaks.forEach(st => {
        ctx.beginPath()
        ctx.strokeStyle = `rgba(184,193,204,${st.alpha})`
        ctx.lineWidth = 0.6
        ctx.moveTo(st.x, st.y)
        ctx.lineTo(st.x + st.angle * st.length, st.y + st.length)
        ctx.stroke()

        st.y += st.speed
        st.x += st.angle * 0.4

        if (st.y > canvas.height + st.length) {
          st.y = -st.length
          st.x = Math.random() * canvas.width
        }
      })

      animId = requestAnimationFrame(draw)
    }

    resize()
    draw()

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    return () => {
      mounted = false
      cancelAnimationFrame(animId)
      ro.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  )
}
