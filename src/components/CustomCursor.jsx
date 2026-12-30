import { useEffect, useRef, useState } from 'react'

/**
 * Refined desktop-only crimson cursor dot + trailing ring.
 * Automatically disabled on touch screens and reduced motion devices.
 */
export default function CustomCursor() {
  const [enabled] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return fine && !reduced
  })
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (!enabled) return
    document.body.classList.add('custom-cursor-active')

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let rafId = null

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setVisible(true)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }
      const interactive = e.target?.closest?.(
        'a, button, input, textarea, select, [role="button"]'
      )
      setHovering(Boolean(interactive))
    }

    const onLeave = () => setVisible(false)

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.14
      ringY += (mouseY - ringY) * 0.14
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(animateRing)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = requestAnimationFrame(animateRing)

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color,opacity] duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          hovering
            ? 'h-11 w-11 border-red-500/80 bg-red-600/10'
            : 'h-7 w-7 border-red-500/35 bg-transparent'
        }`}
      />
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 rounded-full bg-red-500 transition-[width,height,opacity] duration-150 ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${hovering ? 'h-1.5 w-1.5' : 'h-2 w-2'}`}
        style={{ boxShadow: '0 0 12px rgba(220, 38, 38, 0.85)' }}
      />
    </div>
  )
}
