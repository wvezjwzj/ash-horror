import { useEffect, useRef } from 'react'

/**
 * Renders ultra-subtle drifting ash particles and faint rising embers
 * across the viewport. Lightweight, pauses when tab is hidden,
 * and disables itself under prefers-reduced-motion.
 */
export default function AtmosphericBackdrop() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    let rafId = null

    const count = width < 640 ? 24 : 44
    const particles = Array.from({ length: count }, (_, i) => {
      const isEmber = i % 5 === 0
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isEmber ? Math.random() * 1.6 + 0.8 : Math.random() * 1.4 + 0.5,
        vy: isEmber
          ? -(Math.random() * 0.42 + 0.16)
          : -(Math.random() * 0.18 + 0.05),
        vx: (Math.random() - 0.5) * 0.25,
        alpha: isEmber
          ? Math.random() * 0.5 + 0.22
          : Math.random() * 0.22 + 0.05,
        ember: isEmber,
        driftPhase: Math.random() * Math.PI * 2,
      }
    })

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height)
      const t = time * 0.0005

      for (const p of particles) {
        p.y += p.vy
        p.x += p.vx + Math.sin(t + p.driftPhase) * 0.16

        if (p.y < -12) {
          p.y = height + 12
          p.x = Math.random() * width
        }
        if (p.x < -12) p.x = width + 12
        if (p.x > width + 12) p.x = -12

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        if (p.ember) {
          ctx.fillStyle = `rgba(220, 38, 38, ${p.alpha})`
          ctx.shadowBlur = 8
          ctx.shadowColor = 'rgba(220, 38, 38, 0.7)'
        } else {
          ctx.fillStyle = `rgba(214, 210, 205, ${p.alpha})`
          ctx.shadowBlur = 0
        }
        ctx.fill()
      }

      ctx.shadowBlur = 0
      rafId = requestAnimationFrame(draw)
    }

    window.addEventListener('resize', handleResize, { passive: true })
    rafId = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-10 pointer-events-none opacity-80"
      />
      <div className="film-grain" aria-hidden="true" />
    </>
  )
}
