import { useEffect, useState } from 'react'

/**
 * Razor-thin blood-red cinema scroll progress bar fixed to the top viewport edge.
 */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0
      setProgress(pct)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[70] h-[2px] pointer-events-none bg-white/[0.03]"
    >
      <div
        className="h-full bg-gradient-to-r from-red-900 via-red-600 to-red-400 transition-[width] duration-75 ease-out"
        style={{
          width: `${progress}%`,
          boxShadow: progress > 0 ? '0 0 10px rgba(220, 38, 38, 0.75)' : 'none',
        }}
      />
    </div>
  )
}
