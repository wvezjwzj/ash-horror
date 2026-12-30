import { Menu, Volume2, VolumeX, X } from 'lucide-react'
import YouTubeIcon from './YouTubeIcon'
import { useEffect, useState } from 'react'
import { CHANNEL_CONFIG } from '../data/stories'

const NAV_LINKS = [
  { label: 'Featured', href: '#featured' },
  { label: 'Episodes', href: '#episodes' },
  { label: 'Universe', href: '#universe' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ isAudioPlaying, onToggleAudio }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? 'bg-[#050506]/90 backdrop-blur-xl border-b border-white/[0.06] py-3.5'
          : 'bg-gradient-to-b from-[#050506]/85 via-[#050506]/40 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Logo */}
        <a
          id="nav-brand-logo"
          href="#top"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 rounded"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:scale-105"
          >
            <path
              d="M32 10L14 52H21.8L25.8 42H38.2L42.2 52H50L32 10ZM28 35.8L32 24.6L36 35.8H28Z"
              fill="#edeae4"
            />
            <circle cx="32" cy="30.5" r="3" fill="#dc2626" />
          </svg>
          <div className="flex flex-col leading-none">
            <span
              className="text-base sm:text-lg font-bold tracking-[0.22em] text-[#edeae4] transition-colors group-hover:text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              ASH HORROR
            </span>
            <span
              className="mt-0.5 text-[9px] tracking-[0.28em] text-red-400/80 uppercase"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {CHANNEL_CONFIG.handle}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-xs uppercase tracking-[0.22em] text-neutral-300/85 hover:text-white transition-colors duration-200 py-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-red-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Optional ambient audio toggle (OFF by default) */}
          <button
            id="audio-toggle-btn"
            type="button"
            onClick={onToggleAudio}
            aria-pressed={isAudioPlaying}
            aria-label={isAudioPlaying ? 'Mute ambient horror sound' : 'Enable ambient horror sound'}
            title={isAudioPlaying ? 'Sound: ON (click to mute)' : 'Sound: OFF (click for ambience)'}
            className={`inline-flex h-9 items-center gap-2 rounded-full border px-3 text-[11px] uppercase tracking-[0.18em] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/80 ${
              isAudioPlaying
                ? 'border-red-600/60 bg-red-950/50 text-red-200'
                : 'border-white/10 bg-white/[0.03] text-neutral-400 hover:border-white/25 hover:text-white'
            }`}
          >
            {isAudioPlaying ? (
              <Volume2 className="h-3.5 w-3.5 text-red-400" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {isAudioPlaying ? 'Audio On' : 'Audio Off'}
            </span>
          </button>

          {/* Subscribe pill */}
          <a
            id="nav-subscribe-btn"
            href={CHANNEL_CONFIG.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex h-9 items-center gap-2 rounded-sm bg-red-700 px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-red-600 cta-blood-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            <YouTubeIcon className="h-3.5 w-3.5" />
            Subscribe
          </a>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-btn"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/10 text-neutral-200 transition-colors hover:border-red-700/60 hover:text-white md:hidden"
          >
            {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-out md:hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-1 border-t border-white/[0.06] bg-[#08080b]/95 px-5 pt-4 pb-6 backdrop-blur-xl"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-white/[0.04] py-3 text-xs uppercase tracking-[0.26em] text-neutral-200 transition-colors hover:text-red-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CHANNEL_CONFIG.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-sm bg-red-700 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-red-600"
          >
            <YouTubeIcon className="h-4 w-4" />
            Subscribe on YouTube
          </a>
        </nav>
      </div>
    </header>
  )
}
