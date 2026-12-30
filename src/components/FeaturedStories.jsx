import { ExternalLink, Eye, Play, Sparkles } from 'lucide-react'
import { getThumbnailUrl, getWatchUrl, STORIES } from '../data/stories'
import { useReveal } from '../hooks/useReveal'

export default function FeaturedStories({ onSelectStory }) {
  const [sectionRef, visible] = useReveal()
  const featured = STORIES.filter((s) => s.featured)

  return (
    <section
      id="featured"
      ref={sectionRef}
      className="relative z-20 bg-[#050506] py-24 sm:py-32"
    >
      {/* Subtle top divider glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[1px] w-3/4 max-w-4xl -translate-x-1/2 bg-gradient-to-r from-transparent via-red-900/55 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p
              className="mb-3 flex items-center gap-2.5 text-[11px] uppercase tracking-[0.38em] text-red-400/90"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <Sparkles className="h-3.5 w-3.5 text-red-500" />
              Featured Tales
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold uppercase tracking-[0.12em] text-[#f2f0ed]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Featured Horror Stories
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-neutral-400">
            Real animated horror tales streamed directly from{' '}
            <span className="text-neutral-200 font-medium">@ash_horror.x</span>. Dim the lights,
            put on headphones, and hit play if you dare.
          </p>
        </div>

        {/* 3-Column Cinema Poster Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {featured.map((story, idx) => (
            <article
              key={story.id}
              className={`group relative flex flex-col overflow-hidden rounded-sm bg-[#0c0c10] border border-white/[0.06] transition-all duration-500 hover:border-red-900/70 hover:-translate-y-1.5 reveal reveal-delay-${
                idx + 1
              } ${visible ? 'is-visible' : ''}`}
            >
              {/* Poster Image (portrait crop tuned for 9:16 real Shorts) */}
              <div
                className="relative aspect-[4/5] w-full overflow-hidden bg-black cursor-pointer"
                onClick={() => onSelectStory(story)}
              >
                <img
                  src={getThumbnailUrl(story)}
                  alt={story.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = `https://i.ytimg.com/vi/${story.id}/hqdefault.jpg`
                  }}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 brightness-[0.86] contrast-[1.08] group-hover:brightness-100"
                />

                {/* Cinematic dark vignette */}
                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(5,5,6,0.48) 0%, rgba(5,5,6,0.06) 42%, rgba(12,12,16,0.92) 92%, #0c0c10 100%)',
                  }}
                />

                {/* Top metadata row */}
                <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
                  <span
                    className="rounded-sm bg-black/75 border border-white/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] text-red-400 backdrop-blur-sm"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {story.episode}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-sm bg-black/70 border border-white/10 px-2.5 py-1 text-[10px] tracking-[0.1em] text-neutral-300 backdrop-blur-sm"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    <Eye className="h-3 w-3 text-red-400" />
                    {story.views}
                  </span>
                </div>

                {/* Centered play hover veil */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-red-500 group-hover:bg-red-700/90 group-hover:shadow-[0_0_32px_rgba(220,38,38,0.65)]">
                    <Play className="h-6 w-6 fill-current ml-0.5" />
                  </span>
                </div>

                {/* Bottom category label inside image */}
                <div className="absolute bottom-3 left-4 right-4">
                  <span
                    className="text-[10px] uppercase tracking-[0.26em] text-neutral-400"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {story.categoryLabel} · {story.language} {story.format}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3
                  className="text-lg sm:text-xl font-semibold leading-snug tracking-[0.04em] text-[#f2f0ed] transition-colors group-hover:text-red-100"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {story.shortTitle}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-400">
                  {story.description}
                </p>

                {/* Actions */}
                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                  <button
                    id={`featured-watch-${story.id}`}
                    type="button"
                    onClick={() => onSelectStory(story)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-red-800/90 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Watch Now
                  </button>

                  <a
                    href={getWatchUrl(story)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${story.shortTitle} on YouTube`}
                    title="Open on YouTube"
                    className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-sm border border-white/12 bg-white/[0.02] text-neutral-300 transition-colors hover:border-red-600/70 hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
