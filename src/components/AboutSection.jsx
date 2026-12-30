import { Clapperboard, Eye, Ghost, Sparkles } from 'lucide-react'
import { BRAND_ART, CHANNEL_CONFIG } from '../data/stories'
import { useReveal } from '../hooks/useReveal'

const PILLARS = [
  {
    icon: Ghost,
    title: 'Supernatural Mysteries',
    text: 'Folkloric curses, forgotten shadows, and eerie encounters that linger long after the screen goes dark.',
  },
  {
    icon: Eye,
    title: 'Unexpected Twists',
    text: 'Every story is engineered around a final-second reveal that makes you rethink what you just witnessed.',
  },
  {
    icon: Clapperboard,
    title: '3D Horror Animation',
    text: 'Atmospheric lighting, expressive staging, and moody sound design bringing Hindi horror tales to life.',
  },
]

export default function AboutSection() {
  const [sectionRef, visible] = useReveal()

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-20 bg-[#08080b] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Atmospheric Left Visual */}
          <div
            className={`lg:col-span-5 reveal ${visible ? 'is-visible' : ''}`}
          >
            <div className="relative overflow-hidden rounded-sm border border-white/[0.08] bg-black">
              <img
                src={BRAND_ART.catParanormal}
                alt="Candlelit abandoned corridor with antique cracked mirror inside ASH HORROR universe"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-center brightness-[0.84] contrast-[1.1]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(5,5,6,0.22) 0%, transparent 45%, rgba(8,8,11,0.92) 100%)',
                }}
              />
              <div className="absolute bottom-6 left-6 right-6">
                <p
                  className="text-[10px] uppercase tracking-[0.34em] text-red-400"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Est. {CHANNEL_CONFIG.joined} · {CHANNEL_CONFIG.location}
                </p>
                <p
                  className="mt-1.5 text-lg font-semibold italic text-[#edeae4]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  &ldquo;Fear lives in the silence right before the knock.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Copy */}
          <div
            className={`lg:col-span-7 reveal reveal-delay-1 ${
              visible ? 'is-visible' : ''
            }`}
          >
            <p
              className="mb-3 flex items-center gap-2.5 text-[11px] uppercase tracking-[0.38em] text-red-400/90"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <Sparkles className="h-3.5 w-3.5 text-red-500" />
              About The Channel
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold uppercase leading-[1.08] tracking-[0.1em] text-[#f2f0ed]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Crafted For The
              <span className="text-red-500"> Sleepless</span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-neutral-300/90">
              <strong className="font-semibold text-white">ASH HORROR</strong> (
              <span className="text-red-300/90">{CHANNEL_CONFIG.handle}</span>) is an
              independent horror storytelling channel built around slow-burn suspense,
              supernatural mysteries, sharp plot twists, and stylized 3D horror animation.
            </p>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-neutral-400">
              Whether it&rsquo;s a 2:00 AM phone call from the wrong room, a forgotten
              burial secret, or an ancient village curse, every tale is shaped to pull you
              into the shadows in seconds — and stay in your mind long after midnight.
            </p>

            {/* 3 Pillars */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-white/[0.07] pt-9">
              {PILLARS.map(({ icon: Icon, title, text }) => (
                <div key={title} className="space-y-2.5">
                  <Icon className="h-5 w-5 text-red-500" />
                  <h3
                    className="text-sm font-semibold uppercase tracking-[0.08em] text-[#edeae4]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {title}
                  </h3>
                  <p className="text-xs leading-relaxed text-neutral-400">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            {/* Real Stats Row */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-5 border-t border-white/[0.07] pt-8">
              {CHANNEL_CONFIG.stats.map((stat) => (
                <div key={stat.label}>
                  <p
                    className="text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[#f2f0ed]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="mt-1 text-[10px] uppercase tracking-[0.22em] text-neutral-500"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
