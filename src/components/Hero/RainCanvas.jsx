import { useEffect, useRef } from 'react'

export default function RainCanvas() {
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

    const drops = []
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    const NUM_DROPS = isMobile ? 55 : 140

    function resize() {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      initDrops()
    }

    function initDrops() {
      drops.length = 0
      for (let i = 0; i < NUM_DROPS; i++) {
        drops.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          speed: 1.2 + Math.random() * 2.8,
          length: 14 + Math.random() * 30,
          opacity: 0.04 + Math.random() * 0.14,
          angle: 0.12, // slight diagonal
        })
      }
    }

    function draw() {
      if (!mounted) return

      // Partial clear — creates subtle trailing effect
      ctx.fillStyle = 'rgba(11, 11, 15, 0.3)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw rain drops
      drops.forEach(drop => {
        ctx.beginPath()
        ctx.strokeStyle = `rgba(184, 193, 204, ${drop.opacity})`
        ctx.lineWidth = 0.7
        ctx.moveTo(drop.x, drop.y)
        ctx.lineTo(drop.x + drop.angle * drop.length, drop.y + drop.length)
        ctx.stroke()

        drop.y += drop.speed
        drop.x += drop.angle * 0.5

        if (drop.y > canvas.height + drop.length) {
          drop.y = -drop.length
          drop.x = Math.random() * canvas.width
        }
      })

      // Radial vignette overlay
      const grad = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width * 0.75
      )
      grad.addColorStop(0, 'rgba(29, 53, 87, 0.08)')
      grad.addColorStop(0.5, 'rgba(11, 11, 15, 0.2)')
      grad.addColorStop(1, 'rgba(11, 11, 15, 0.7)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, canvas.width, canvas.height)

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
