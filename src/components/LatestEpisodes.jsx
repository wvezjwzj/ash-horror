import { ArrowUpRight, Bell, Clock, Film, Play } from 'lucide-react'
import {
  CHANNEL_CONFIG,
  getThumbnailUrl,
  getWatchUrl,
  STORIES,
} from '../data/stories'
import { useReveal } from '../hooks/useReveal'

export default function LatestEpisodes({ onSelectStory }) {
  const [sectionRef, visible] = useReveal()

  return (
    <section
      id="episodes"
      ref={sectionRef}
      className="relative z-20 bg-[#08080b] py-24 sm:py-32 border-y border-white/[0.05]"
    >
      {/* Faint ambient side glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-96 w-96 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(153,27,27,0.45), transparent 70%)',
          filter: 'blur(90px)',
        }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div
          className={`flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p
              className="mb-3 flex items-center gap-2.5 text-[11px] uppercase tracking-[0.38em] text-red-400/90"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <Film className="h-3.5 w-3.5 text-red-500" />
              Now Streaming · Season 01
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold uppercase tracking-[0.12em] text-[#f2f0ed]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Latest Episodes
            </h2>
          </div>

          <a
            href={CHANNEL_CONFIG.shortsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-neutral-300 transition-colors hover:text-red-400"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            View All On YouTube
            <ArrowUpRight className="h-4 w-4 text-red-500" />
          </a>
        </div>

        {/* Streaming Platform Episode Rows */}
        <div className="flex flex-col gap-4">
          {STORIES.map((story, idx) => (
            <div
              key={story.id}
              className={`group relative grid grid-cols-1 md:grid-cols-[auto_168px_1fr_auto] items-center gap-5 md:gap-7 rounded-sm border border-white/[0.06] bg-[#0d0d12]/80 p-4 sm:p-5 transition-all duration-400 hover:border-red-900/70 hover:bg-[#111118] reveal reveal-delay-${
                idx + 1
              } ${visible ? 'is-visible' : ''}`}
            >
              {/* Episode Number Index */}
              <div className="flex items-center justify-between md:justify-center md:w-20">
                <span
                  className="text-2xl sm:text-3xl font-bold tracking-[0.06em] text-neutral-600 transition-colors duration-300 group-hover:text-red-500"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {String(STORIES.length - idx).padStart(2, '0')}
                </span>
                <span
                  className="md:hidden rounded-sm border border-white/10 bg-black/60 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.2em] text-red-400"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {story.format}
                </span>
              </div>

              {/* Thumbnail */}
              <button
                type="button"
                onClick={() => onSelectStory(story)}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <img
                  src={getThumbnailUrl(story)}
                  alt={story.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center opacity-85 transition-opacity group-hover:opacity-100">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/65 text-white transition-all duration-300 group-hover:border-red-500 group-hover:bg-red-700">
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  </span>
                </span>
              </button>

              {/* Episode Info */}
              <div className="min-w-0">
                <div
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.22em] text-neutral-400"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <span className="text-red-400 font-medium">{story.episode}</span>
                  <span>·</span>
                  <span>{story.categoryLabel}</span>
                  <span>·</span>
                  <span>{story.views}</span>
                </div>

                <h3
                  onClick={() => onSelectStory(story)}
                  className="mt-2 cursor-pointer text-lg sm:text-xl font-semibold tracking-[0.02em] text-[#f2f0ed] transition-colors group-hover:text-red-100"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {story.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-neutral-400 line-clamp-2">
                  {story.description}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 md:flex-col md:items-stretch md:min-w-[146px]">
                <button
                  id={`episode-play-${story.id}`}
                  type="button"
                  onClick={() => onSelectStory(story)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-white/[0.06] border border-white/12 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-100 transition-all duration-300 hover:bg-red-700 hover:border-red-600 hover:text-white"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Play
                </button>
                <a
                  href={getWatchUrl(story)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-white/[0.07] px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-neutral-400 transition-colors hover:border-white/25 hover:text-white"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  YouTube
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}

          {/* Honest upcoming teaser slot (no fake video link) */}
          <a
            href={CHANNEL_CONFIG.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`group grid grid-cols-1 md:grid-cols-[auto_168px_1fr_auto] items-center gap-5 md:gap-7 rounded-sm border border-dashed border-red-900/45 bg-gradient-to-r from-[#0e0708]/90 via-[#0a0a0e]/85 to-[#0d0d12]/80 p-4 sm:p-5 transition-all duration-300 hover:border-red-600/75 reveal reveal-delay-4 ${
              visible ? 'is-visible' : ''
            }`}
          >
            <div className="md:w-20 text-left md:text-center">
              <span
                className="text-2xl sm:text-3xl font-bold text-red-900/80 transition-colors group-hover:text-red-500"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                04
              </span>
            </div>

            <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 rounded-sm border border-red-900/30 bg-black/70 text-red-500/80">
              <Clock className="h-6 w-6 lantern-flicker" />
              <span
                className="text-[9px] uppercase tracking-[0.26em]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Coming Soon
              </span>
            </div>

            <div>
              <p
                className="text-[10px] uppercase tracking-[0.28em] text-red-400/90"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Next Midnight Premiere
              </p>
              <h3
                className="mt-1.5 text-lg sm:text-xl font-semibold text-[#edeae4] group-hover:text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Episode 04 — Something Darker Is Awakening
              </h3>
              <p className="mt-1.5 text-sm text-neutral-400">
                Subscribe with notifications turned on at{' '}
                <span className="text-neutral-200">{CHANNEL_CONFIG.handle}</span> so you don&rsquo;t
                miss the next drop.
              </p>
            </div>

            <div className="md:min-w-[146px]">
              <span className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-red-800/70 bg-red-950/40 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-red-200 transition-colors group-hover:bg-red-700 group-hover:text-white">
                <Bell className="h-3.5 w-3.5" />
                Notify Me
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
