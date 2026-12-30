import { Bell } from 'lucide-react'
import YouTubeIcon from './YouTubeIcon'
import { BRAND_ART, CHANNEL_CONFIG } from '../data/stories'
import { useReveal } from '../hooks/useReveal'

export default function SubscribeBanner() {
  const [sectionRef, visible] = useReveal()

  return (
    <section
      id="subscribe"
      ref={sectionRef}
      className="relative z-20 overflow-hidden bg-[#050506] py-28 sm:py-36 border-y border-red-950/50"
    >
      {/* Dramatic darkened background still */}
      <img
        src={BRAND_ART.catChudail}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-32 scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(127,29,29,0.34) 0%, rgba(5,5,6,0.86) 62%, #050506 100%)',
        }}
      />

      {/* Content */}
      <div
        className={`relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        <span
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-700/45 bg-red-950/45 px-4 py-1.5 text-[10px] uppercase tracking-[0.34em] text-red-300 backdrop-blur-sm"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <Bell className="h-3 w-3 text-red-400 lantern-flicker" />
          Midnight Broadcast
        </span>

        <h2
          className="text-3xl sm:text-5xl md:text-6xl font-black uppercase leading-[1.08] tracking-[0.1em] text-[#f2f0ed] title-crimson-glow"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Don&rsquo;t Watch Alone.
          <span className="mt-2 block text-red-500">
            Subscribe Before Midnight!
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-neutral-300/90">
          Join the growing night-owl circle at{' '}
          <span className="font-semibold text-white">{CHANNEL_CONFIG.handle}</span> for fresh
          Hindi horror stories, haunting twists, and 3D animated nightmares straight to your feed.
        </p>

        <a
          id="main-subscribe-cta"
          href={CHANNEL_CONFIG.subscribeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative mt-10 inline-flex items-center justify-center gap-3.5 overflow-hidden rounded-sm bg-red-700 px-10 sm:px-12 py-5 text-sm sm:text-[15px] font-bold uppercase tracking-[0.28em] text-white transition-all duration-300 hover:bg-red-600 hover:-translate-y-0.5 cta-blood-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
        >
          <YouTubeIcon className="relative z-10 h-5 w-5" />
          <span className="relative z-10">Subscribe</span>
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        </a>

        <p
          className="mt-5 text-[11px] uppercase tracking-[0.24em] text-neutral-500"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {CHANNEL_CONFIG.url.replace('https://', '')}
        </p>
      </div>
    </section>
  )
}
