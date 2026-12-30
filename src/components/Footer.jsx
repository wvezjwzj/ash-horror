import { ArrowUp } from 'lucide-react'
import YouTubeIcon from './YouTubeIcon'
import { CHANNEL_CONFIG } from '../data/stories'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {

  return (
    <footer className="relative z-20 border-t border-white/[0.06] bg-[#040405] py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center text-center">
          {/* Brand Monogram & Wordmark */}
          <a href="#top" className="group inline-flex flex-col items-center gap-3">
            <svg
              width="38"
              height="38"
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
            <span
              className="text-2xl sm:text-3xl font-bold tracking-[0.26em] text-[#edeae4] title-crimson-glow"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              ASH HORROR
            </span>
          </a>

          <p className="mt-4 text-sm sm:text-base italic tracking-[0.06em] text-neutral-400">
            &ldquo;Thanks for Entering the Darkness.&rdquo;
          </p>

          {/* Footer Nav */}
          <nav
            aria-label="Footer navigation"
            className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[11px] uppercase tracking-[0.22em] text-neutral-400"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <a href="#featured" className="hover:text-red-400 transition-colors">
              Featured
            </a>
            <a href="#episodes" className="hover:text-red-400 transition-colors">
              Episodes
            </a>
            <a href="#universe" className="hover:text-red-400 transition-colors">
              Universe
            </a>
            <a href="#about" className="hover:text-red-400 transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-red-400 transition-colors">
              Contact
            </a>
            <a
              href={CHANNEL_CONFIG.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-red-400 hover:text-red-300 transition-colors"
            >
              <YouTubeIcon className="h-3.5 w-3.5" />
              YouTube
            </a>
          </nav>

          {/* Divider */}
          <div className="mt-10 flex w-full max-w-4xl flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.06] pt-7">
            <p className="text-xs text-neutral-500">
              &copy; {CURRENT_YEAR} ASH HORROR ({CHANNEL_CONFIG.handle}). All rights reserved.
            </p>
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-neutral-400 transition-colors hover:text-red-400"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Back To Top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
