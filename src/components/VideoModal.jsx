import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Share2,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { getEmbedUrl, getWatchUrl, STORIES } from '../data/stories'

export default function VideoModal({ story, onClose, onSelectStory }) {
  const [copied, setCopied] = useState(false)
  const currentIndex = story
    ? STORIES.findIndex((s) => s.id === story.id)
    : -1

  const handleCopyLink = async () => {
    if (!story) return
    try {
      await navigator.clipboard.writeText(getWatchUrl(story))
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  useEffect(() => {
    if (!story) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && STORIES.length > 1) {
        onSelectStory(STORIES[(currentIndex + 1) % STORIES.length])
      }
      if (e.key === 'ArrowLeft' && STORIES.length > 1) {
        onSelectStory(
          STORIES[(currentIndex - 1 + STORIES.length) % STORIES.length]
        )
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [story, currentIndex, onClose, onSelectStory])

  if (!story) return null

  const goPrev = () =>
    onSelectStory(STORIES[(currentIndex - 1 + STORIES.length) % STORIES.length])
  const goNext = () =>
    onSelectStory(STORIES[(currentIndex + 1) % STORIES.length])

  return (
    <div
      id="video-theater-modal"
      role="dialog"
      aria-modal="true"
      aria-label={story.title}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/92 p-4 sm:p-6 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-4xl flex-col lg:flex-row overflow-hidden rounded-sm border border-red-900/50 bg-[#0a0a0e] shadow-[0_0_80px_rgba(127,29,29,0.28)] max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          id="modal-close-btn"
          type="button"
          onClick={onClose}
          aria-label="Close video player"
          className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/75 text-neutral-200 transition-colors hover:border-red-500 hover:bg-red-700 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Real YouTube embed */}
        <div className="relative flex-1 bg-black flex items-center justify-center min-h-[380px] sm:min-h-[480px] lg:min-h-[540px]">
          <iframe
            key={story.id}
            src={getEmbedUrl(story.id)}
            title={story.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className={`w-full h-full border-0 ${
              story.format === 'Short'
                ? 'aspect-[9/16] max-h-[62vh] lg:max-h-[560px] mx-auto'
                : 'aspect-video'
            }`}
          />
        </div>

        {/* Details Sidebar */}
        <div className="flex w-full lg:w-[330px] shrink-0 flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/[0.07] bg-[#0d0d12] p-6 overflow-y-auto">
          <div>
            <div
              className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.24em] text-red-400"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span>{story.episode}</span>
              <span className="text-neutral-600">·</span>
              <span>{story.format}</span>
            </div>

            <h3
              className="mt-3 text-xl font-bold leading-snug text-[#f2f0ed]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {story.title}
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-neutral-400">
              <span className="inline-flex items-center gap-1.5">
                <Eye className="h-3.5 w-3.5 text-red-500" />
                {story.views}
              </span>
              <span className="text-neutral-600">•</span>
              <span>{story.categoryLabel}</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-neutral-300/90">
              {story.description}
            </p>
          </div>

          <div className="mt-8 space-y-3 pt-5 border-t border-white/[0.07]">
            <a
              href={getWatchUrl(story)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-red-700 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-red-600"
            >
              Open On YouTube
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-white/12 bg-white/[0.03] px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-neutral-200 transition-colors hover:border-red-700/60 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Link Copied
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5 text-red-400" />
                  Copy Story Link
                </>
              )}
            </button>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] uppercase tracking-[0.16em] text-neutral-300 transition-colors hover:border-red-700/60 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] uppercase tracking-[0.16em] text-neutral-300 transition-colors hover:border-red-700/60 hover:text-white"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
