import { ArrowDown, Play } from 'lucide-react'
import YouTubeIcon from './YouTubeIcon'
import { CHANNEL_CONFIG } from '../data/stories'

export default function Hero({ onPlayLatest }) {
  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#050506]"
    >
      {/* Full-bleed haunted mansion & forest backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={CHANNEL_CONFIG.heroImage}
          alt="Abandoned gothic mansion deep inside a fog-shrouded haunted forest at midnight"
          className="h-full w-full object-cover object-center hero-ken-burns opacity-78"
        />

        {/* Deep cinema color grading & vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,5,6,0.72) 0%, rgba(5,5,6,0.28) 38%, rgba(5,5,6,0.58) 74%, #050506 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 42%, rgba(127, 29, 29, 0.16) 0%, rgba(5, 5, 6, 0.32) 48%, rgba(5, 5, 6, 0.92) 100%)',
          }}
        />

        {/* Volumetric drifting fog layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-1/4 h-[52vh] w-[150%] fog-layer-1 opacity-45"
          style={{
            background:
              'radial-gradient(ellipse 46% 60% at 30% 70%, rgba(210, 212, 218, 0.18), transparent 72%), radial-gradient(ellipse 42% 55% at 72% 65%, rgba(185, 190, 200, 0.16), transparent 70%)',
            filter: 'blur(38px)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 -right-1/4 h-[44vh] w-[150%] fog-layer-2 opacity-35"
          style={{
            background:
              'radial-gradient(ellipse 40% 58% at 45% 75%, rgba(185, 28, 28, 0.14), transparent 72%), radial-gradient(ellipse 45% 50% at 78% 72%, rgba(220, 220, 228, 0.15), transparent 70%)',
            filter: 'blur(42px)',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-20 mx-auto flex max-w-5xl flex-col items-center px-6 pt-24 pb-20 text-center">
        {/* Tagline eyebrow */}
        <p
          className="mb-5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.46em] text-red-400/90"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {CHANNEL_CONFIG.tagline}
        </p>

        {/* Primary H1 */}
        <h1
          className="text-5xl sm:text-7xl md:text-8xl lg:text-[6.8rem] font-black uppercase leading-[0.94] tracking-[0.14em] text-[#f2f0ed] title-crimson-glow select-none"
          style={{ fontFamily: 'var(--font-ornate)' }}
        >
          <span className="block">ASH</span>
          <span className="mt-1 block text-red-600 lantern-flicker">HORROR</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-7 max-w-xl text-base sm:text-lg md:text-xl font-light italic tracking-[0.04em] text-neutral-300/95">
          &ldquo;{CHANNEL_CONFIG.heroSubtitle}&rdquo;
        </p>

        {/* Subtle divider */}
        <div className="mt-8 flex items-center gap-4 text-red-700/70" aria-hidden="true">
          <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-red-700/70" />
          <span className="h-1.5 w-1.5 rotate-45 bg-red-600" />
          <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-red-700/70" />
        </div>

        {/* CTAs */}
        <div className="mt-9 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a
            id="hero-enter-btn"
            href="#featured"
            className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-3 overflow-hidden rounded-sm bg-red-700 px-8 py-4 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.24em] text-white transition-all duration-300 hover:bg-red-600 hover:-translate-y-0.5 cta-blood-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            <span className="relative z-10">Enter The Darkness</span>
            <ArrowDown className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            {/* Sheen sweep */}
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>

          <button
            id="hero-watch-latest-btn"
            type="button"
            onClick={onPlayLatest}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-sm border border-white/20 bg-black/45 px-7 py-4 text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-neutral-100 backdrop-blur-md transition-all duration-300 hover:border-red-500/70 hover:bg-red-950/35 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <Play className="h-3.5 w-3.5 fill-red-500 text-red-500" />
            Watch Latest Short
          </button>
        </div>

        {/* Real channel meta line */}
        <a
          href={CHANNEL_CONFIG.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-neutral-400 transition-colors hover:text-red-300"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <YouTubeIcon className="h-3.5 w-3.5 text-red-500" />
          <span>{CHANNEL_CONFIG.handle}</span>
          <span className="text-neutral-600">•</span>
          <span>7.1K+ Views</span>
        </a>
      </div>

      {/* Bottom scroll cue */}
      <a
        href="#featured"
        aria-label="Scroll to Featured Stories"
        className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-500 transition-colors hover:text-red-400"
      >
        <span
          className="text-[9px] uppercase tracking-[0.34em]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          Scroll
        </span>
        <span className="h-10 w-[1px] bg-gradient-to-b from-red-500/80 to-transparent scroll-indicator-line" />
      </a>
    </section>
  )
}
