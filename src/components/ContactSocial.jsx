import {
  ArrowUpRight,
  Check,
  Copy,
  Film,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react'
import YouTubeIcon from './YouTubeIcon'
import { useState } from 'react'
import { CHANNEL_CONFIG, SOCIAL_LINKS } from '../data/stories'
import { useReveal } from '../hooks/useReveal'

const ICON_MAP = {
  'youtube-channel': YouTubeIcon,
  'youtube-shorts': Film,
  'youtube-community': MessageSquare,
}

export default function ContactSocial() {
  const [sectionRef, visible] = useReveal()
  const [copied, setCopied] = useState(false)
  const [copiedMsg, setCopiedMsg] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: 'Story Suggestion', message: '' })
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CHANNEL_CONFIG.url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2600)
    } catch {
      setCopied(false)
    }
  }

  const handleCopyMessage = async () => {
    const formatted = `[${form.subject}] from ${form.name}${
      form.email ? ` (${form.email})` : ''
    }:\n${form.message}`
    try {
      await navigator.clipboard.writeText(formatted)
      setCopiedMsg(true)
      setTimeout(() => setCopiedMsg(false), 2600)
    } catch {
      setCopiedMsg(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.message.trim()) {
      setError('Please enter your name and message before sending into the darkness.')
      return
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please provide a valid email address or leave it blank.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative z-20 bg-[#050506] py-24 sm:py-32 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Real YouTube & Social Links */}
          <div className={`lg:col-span-5 reveal ${visible ? 'is-visible' : ''}`}>
            <p
              className="mb-3 flex items-center gap-2.5 text-[11px] uppercase tracking-[0.38em] text-red-400/90"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <Mail className="h-3.5 w-3.5 text-red-500" />
              Connect
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold uppercase leading-[1.08] tracking-[0.1em] text-[#f2f0ed]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Enter The Circle
            </h2>
            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-neutral-400">
              Follow the official YouTube destinations for{' '}
              <span className="text-neutral-200">{CHANNEL_CONFIG.handle}</span>, vote on
              upcoming stories, or share a real chilling experience below.
            </p>

            {/* Verified Channel Links */}
            <div className="mt-9 space-y-3">
              {SOCIAL_LINKS.map((item) => {
                const Icon = ICON_MAP[item.id] || YouTubeIcon
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-sm border border-white/[0.08] bg-[#0c0c10] px-5 py-4 transition-all duration-300 hover:border-red-800/75 hover:bg-[#120e12]"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-red-900/40 bg-red-950/35 text-red-400 transition-colors group-hover:bg-red-700 group-hover:text-white">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#edeae4] group-hover:text-white truncate">
                          {item.label}
                        </p>
                        <p
                          className="text-[11px] text-neutral-400 truncate"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {item.handle} · {item.description}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-400" />
                  </a>
                )
              })}

              {/* Copy Channel Link Utility */}
              <button
                id="copy-channel-link-btn"
                type="button"
                onClick={handleCopy}
                className="flex w-full items-center justify-between rounded-sm border border-white/[0.06] bg-white/[0.02] px-5 py-3.5 text-left text-xs uppercase tracking-[0.2em] text-neutral-300 transition-colors hover:border-white/20 hover:text-white"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span className="flex items-center gap-3">
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4 text-red-400" />
                  )}
                  {copied ? 'Channel Link Copied!' : 'Copy Channel URL'}
                </span>
                <span className="text-[10px] text-neutral-500">Share</span>
              </button>
            </div>
          </div>

          {/* Right: Contact & Story Suggestion Form */}
          <div
            className={`lg:col-span-7 reveal reveal-delay-1 ${
              visible ? 'is-visible' : ''
            }`}
          >
            <div className="rounded-sm border border-white/[0.08] bg-[#0b0b0f] p-6 sm:p-9">
              <h3
                className="text-xl sm:text-2xl font-bold uppercase tracking-[0.08em] text-[#f2f0ed]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Whisper A Story Or Inquiry
              </h3>
              <p className="mt-2 text-sm text-neutral-400">
                Got a terrifying true incident, collaboration idea, or feedback? Send a note.
              </p>

              {submitted ? (
                <div
                  id="contact-confirmation"
                  className="mt-8 rounded-sm border border-red-800/55 bg-red-950/25 p-7 text-center"
                >
                  <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-red-600/60 bg-red-900/40 text-red-300">
                    <Check className="h-6 w-6" />
                  </span>
                  <h4
                    className="text-lg font-bold uppercase tracking-[0.1em] text-white"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Message Received In The Shadows
                  </h4>
                  <p className="mt-2 text-sm text-neutral-300/90 max-w-md mx-auto">
                    Thank you, <span className="text-white font-medium">{form.name}</span>. Your{' '}
                    {form.subject.toLowerCase()} has been recorded locally for preview. For direct
                    channel replies, reach out via the YouTube Community tab too.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-neutral-100 transition-colors hover:border-red-600 hover:text-white"
                    >
                      {copiedMsg ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-red-400" />
                          Copy Message
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setCopiedMsg(false)
                        setForm({ name: '', email: '', subject: 'Story Suggestion', message: '' })
                      }}
                      className="rounded-sm border border-white/15 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-neutral-200 transition-colors hover:border-red-600 hover:text-white"
                    >
                      Send Another
                    </button>
                    <a
                      href={CHANNEL_CONFIG.communityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-red-700 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-red-600"
                    >
                      Community Tab
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-[10px] uppercase tracking-[0.26em] text-neutral-400"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Aarav Verma"
                        className="w-full rounded-sm border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 transition-colors focus:border-red-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-[10px] uppercase tracking-[0.26em] text-neutral-400"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-sm border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 transition-colors focus:border-red-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-[10px] uppercase tracking-[0.26em] text-neutral-400"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      Topic
                    </label>
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full rounded-sm border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-neutral-100 transition-colors focus:border-red-600 focus:outline-none"
                    >
                      <option value="Story Suggestion">Horror Story Suggestion</option>
                      <option value="Real Incident">True Paranormal Experience</option>
                      <option value="Collaboration">Collaboration / Voiceover</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-[10px] uppercase tracking-[0.26em] text-neutral-400"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us the story that kept you awake last night..."
                      className="w-full resize-none rounded-sm border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 transition-colors focus:border-red-600 focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs text-red-400 border border-red-900/50 bg-red-950/25 px-3.5 py-2.5 rounded-sm"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-sm bg-red-700 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-white transition-all duration-300 hover:bg-red-600 cta-blood-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
