import { ArrowUpRight, Bell, Compass, Play, X } from 'lucide-react'
import { useState } from 'react'
import {
  CHANNEL_CONFIG,
  getThumbnailUrl,
  STORIES,
  UNIVERSE_CATEGORIES,
} from '../data/stories'
import { useReveal } from '../hooks/useReveal'

export default function StoryUniverse({ onSelectStory }) {
  const [sectionRef, visible] = useReveal()
  const [activeSlug, setActiveSlug] = useState(null)

  const activeCategory = UNIVERSE_CATEGORIES.find((c) => c.slug === activeSlug)
  const matchingStories = activeSlug
    ? STORIES.filter(
        (s) => s.category === activeSlug || s.secondaryCategory === activeSlug
      )
    : []

  const toggleCategory = (slug) => {
    setActiveSlug((prev) => (prev === slug ? null : slug))
  }

  return (
    <section
      id="universe"
      ref={sectionRef}
      className="relative z-20 bg-[#050506] py-24 sm:py-32 overflow-hidden"
    >
      {/* Subtle drifting low mist across bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-full opacity-25 fog-layer-1"
        style={{
          background:
            'radial-gradient(ellipse 55% 65% at 50% 80%, rgba(153, 27, 27, 0.28), transparent 72%)',
          filter: 'blur(55px)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div
          className={`max-w-2xl mb-14 reveal ${visible ? 'is-visible' : ''}`}
        >
          <p
            className="mb-3 flex items-center gap-2.5 text-[11px] uppercase tracking-[0.38em] text-red-400/90"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <Compass className="h-3.5 w-3.5 text-red-500" />
            Explore The Archives
          </p>
          <h2
            className="text-3xl sm:text-5xl font-bold uppercase tracking-[0.12em] text-[#f2f0ed]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Horror Story Universe
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-neutral-400">
            Six realms of darkness — from ancient Indian folklore spirits to chilling 3D animated
            mysteries. Select any realm to inspect its archives.
          </p>
        </div>

        {/* 6-Category Atmospheric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {UNIVERSE_CATEGORIES.map((cat, idx) => {
            const count = STORIES.filter(
              (s) => s.category === cat.slug || s.secondaryCategory === cat.slug
            ).length
            const isSelected = activeSlug === cat.slug

            return (
              <button
                key={cat.slug}
                id={`universe-card-${cat.slug}`}
                type="button"
                onClick={() => toggleCategory(cat.slug)}
                className={`group relative aspect-[16/10] w-full overflow-hidden rounded-sm border text-left transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 reveal reveal-delay-${
                  (idx % 3) + 1
                } ${visible ? 'is-visible' : ''} ${
                  isSelected
                    ? 'border-red-500/90 shadow-[0_0_32px_rgba(185,28,28,0.28)]'
                    : 'border-white/[0.08] hover:border-red-800/75'
                }`}
              >
                {/* Background image OR real 3D triptych collage */}
                {cat.collageImages ? (
                  <div className="absolute inset-0 grid grid-cols-3 gap-0.5 bg-black transition-transform duration-700 ease-out group-hover:scale-105">
                    {cat.collageImages.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover object-top brightness-[0.68] contrast-[1.12]"
                      />
                    ))}
                  </div>
                ) : (
                  <img
                    src={cat.image}
                    alt={cat.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 brightness-[0.76] contrast-[1.08] group-hover:brightness-[0.92]"
                  />
                )}

                {/* Deep cinematic shadow scrim */}
                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(5,5,6,0.42) 0%, rgba(5,5,6,0.28) 42%, rgba(5,5,6,0.92) 92%, rgba(5,5,6,0.98) 100%)',
                  }}
                />
                {isSelected && (
                  <div className="absolute inset-0 bg-red-950/25 pointer-events-none" />
                )}

                {/* Top archive code & count */}
                <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                  <span
                    className="text-[10px] uppercase tracking-[0.26em] text-red-400/90"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {cat.archiveCode}
                  </span>
                  <span
                    className="rounded-sm bg-black/70 border border-white/10 px-2 py-0.5 text-[9px] uppercase tracking-[0.2em] text-neutral-300 backdrop-blur-sm"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {count > 0 ? `${count} Live` : 'Upcoming'}
                  </span>
                </div>

                {/* Bottom title & description */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span
                    className="text-[10px] uppercase tracking-[0.26em] text-neutral-400"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {cat.accent}
                  </span>
                  <h3
                    className="mt-1.5 text-lg sm:text-xl font-bold uppercase tracking-[0.06em] text-[#f2f0ed] transition-colors group-hover:text-red-100"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-neutral-300/85 line-clamp-2">
                    {cat.tagline}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Interactive Expanded Archive Panel */}
        {activeCategory && (
          <div
            id="universe-detail-panel"
            className="mt-8 rounded-sm border border-red-900/55 bg-[#0c0c11]/95 p-6 sm:p-8 backdrop-blur-md transition-all duration-300"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.06] pb-5">
              <div>
                <span
                  className="text-[10px] uppercase tracking-[0.28em] text-red-400"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {activeCategory.archiveCode} · Selected Realm
                </span>
                <h3
                  className="mt-1 text-2xl sm:text-3xl font-bold uppercase tracking-[0.08em] text-[#f2f0ed]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activeCategory.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-neutral-400">
                  {activeCategory.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveSlug(null)}
                aria-label="Close realm preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/10 text-neutral-400 transition-colors hover:border-red-600/60 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {matchingStories.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                {matchingStories.map((story) => (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => onSelectStory(story)}
                    className="group flex items-center gap-4 rounded-sm border border-white/[0.07] bg-black/50 p-3 text-left transition-all hover:border-red-700/70 hover:bg-[#131015]"
                  >
                    <div className="relative h-20 w-14 shrink-0 overflow-hidden rounded-sm bg-black">
                      <img
                        src={getThumbnailUrl(story)}
                        alt={story.shortTitle}
                        className="h-full w-full object-cover object-top"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                        <Play className="h-4 w-4 fill-white text-white" />
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span
                        className="text-[10px] uppercase tracking-[0.2em] text-red-400"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {story.episode} · {story.views}
                      </span>
                      <p className="mt-1 truncate text-sm font-semibold text-neutral-100 group-hover:text-white">
                        {story.shortTitle}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-neutral-400 group-hover:text-red-300">
                        Watch Now
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-sm border border-dashed border-red-900/40 bg-black/40 p-6">
                <div>
                  <p className="text-sm font-medium text-neutral-200">
                    New chapters for <span className="text-red-300">{activeCategory.title}</span> are
                    currently being conjured.
                  </p>
                  <p className="mt-1 text-xs text-neutral-400">
                    We only publish real uploaded videos here — subscribe on YouTube to watch the
                    premiere first.
                  </p>
                </div>
                <a
                  href={CHANNEL_CONFIG.subscribeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-red-700 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-red-600"
                >
                  <Bell className="h-3.5 w-3.5" />
                  Subscribe For Alerts
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
