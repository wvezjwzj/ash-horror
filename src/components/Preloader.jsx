import { useEffect, useState } from 'react'

export default function Preloader({ onComplete }) {
  const [phase, setPhase] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done'
    }
    return 'enter'
  })

  useEffect(() => {
    if (phase === 'done') {
      onComplete?.()
      return
    }
    if (phase !== 'enter') return

    const exitTimer = setTimeout(() => setPhase('exit'), 1150)
    const doneTimer = setTimeout(() => {
      setPhase('done')
      onComplete?.()
    }, 1780)

    return () => {
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
    }
  }, [phase, onComplete])

  const handleSkip = () => {
    setPhase('exit')
    setTimeout(() => {
      setPhase('done')
      onComplete?.()
    }, 280)
  }

  if (phase === 'done') return null

  return (
    <div
      id="cinematic-preloader"
      role="status"
      aria-label="Loading ASH HORROR"
      onClick={handleSkip}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050506] cursor-pointer transition-opacity duration-700 ease-out ${
        phase === 'exit' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Faint radial crimson vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(127, 29, 29, 0.22) 0%, rgba(5, 5, 6, 0.96) 58%, #050506 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-6 text-center select-none">
        {/* Monogram mark */}
        <svg
          width="48"
          height="48"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="mb-6 opacity-90 lantern-flicker"
        >
          <path
            d="M32 10L14 52H21.8L25.8 42H38.2L42.2 52H50L32 10ZM28 35.8L32 24.6L36 35.8H28Z"
            fill="#edeae4"
          />
          <circle cx="32" cy="30.5" r="2.8" fill="#dc2626" />
        </svg>

        <h2
          className="text-3xl sm:text-5xl font-semibold tracking-[0.28em] text-[#edeae4] title-crimson-glow"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          ASH HORROR
        </h2>

        <p
          className="mt-3 text-[11px] sm:text-xs uppercase tracking-[0.42em] text-red-400/80"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          Enter If You Dare...
        </p>

        {/* Minimal thin crimson progress bar */}
        <div className="mt-9 h-[1px] w-44 overflow-hidden bg-white/10">
          <div className="h-full w-full origin-left bg-gradient-to-r from-red-900 via-red-500 to-red-900 animate-[growBar_1.15s_cubic-bezier(0.22,1,0.36,1)_forwards]" />
        </div>

        <span className="mt-5 text-[10px] tracking-[0.28em] uppercase text-neutral-500">
          Click anywhere to enter
        </span>
      </div>

      <style>{`
        @keyframes growBar {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
      `}</style>
    </div>
  )
}
