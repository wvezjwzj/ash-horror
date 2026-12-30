import catChudail from '../assets/cat-chudail.jpg'
import catHauntedVillage from '../assets/cat-haunted-village.jpg'
import catMystery from '../assets/cat-mystery.jpg'
import catParanormal from '../assets/cat-paranormal.jpg'
import catYakshini from '../assets/cat-yakshini.jpg'
import heroMansion from '../assets/hero-mansion.jpg'
import posterCall from '../assets/poster-call.jpg'
import posterGrave from '../assets/poster-grave.jpg'
import posterSuhaagraat from '../assets/poster-suhaagraat.jpg'

/**
 * ──────────────────────────────────────────────────────────────────────────
 * ASH HORROR — CENTRAL CONTENT & VIDEO CONFIGURATION
 * ──────────────────────────────────────────────────────────────────────────
 * HOW TO ADD A NEW YOUTUBE VIDEO OR SHORT:
 *
 * 1. Copy the video ID from your YouTube URL:
 *      https://www.youtube.com/shorts/ABC123xyz  ->  id: 'ABC123xyz'
 *      https://www.youtube.com/watch?v=ABC123xyz ->  id: 'ABC123xyz'
 *
 * 2. Paste a new object at the TOP of `STORIES` below:
 *    {
 *      id: 'ABC123xyz',
 *      episode: 'EP. 04',
 *      title: 'Your Horror Story Title',
 *      shortTitle: 'Short Display Title',
 *      description: 'One chilling sentence teasing the twist without spoiling it.',
 *      category: 'yakshini', // 'yakshini' | 'chudail' | 'haunted-village' | 'paranormal' | 'mystery' | '3d-horror'
 *      format: 'Short',      // 'Short' | 'Episode'
 *      featured: true,
 *      // Optional: if omitted, YouTube thumbnail loads automatically!
 *      // poster: yourImportedImage,
 *    }
 *
 * 3. Watch URLs, embed URLs, and fallback thumbnails are generated automatically!
 * ──────────────────────────────────────────────────────────────────────────
 */

export const CHANNEL_CONFIG = {
  brandName: 'ASH HORROR',
  youtubeDisplayName: 'Ash X HORROR',
  handle: '@ash_horror.x',
  tagline: 'ENTER IF YOU DARE...',
  heroSubtitle: 'Some Stories Are Better Left Untold...',
  url: 'https://www.youtube.com/@ash_horror.x',
  shortsUrl: 'https://www.youtube.com/@ash_horror.x/shorts',
  communityUrl: 'https://www.youtube.com/@ash_horror.x/community',
  subscribeUrl: 'https://www.youtube.com/@ash_horror.x?sub_confirmation=1',
  location: 'India',
  joined: 'Mar 2024',
  heroImage: heroMansion,
  stats: [
    { label: 'Channel Views', value: '7.1K+' },
    { label: 'Published Stories', value: '3' },
    { label: 'Subscribers', value: '20+' },
    { label: 'Story Universes', value: '6' },
  ],
}

export const getWatchUrl = (story) =>
  story.format === 'Short'
    ? `https://www.youtube.com/shorts/${story.id}`
    : `https://www.youtube.com/watch?v=${story.id}`

export const getEmbedUrl = (id) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`

export const getThumbnailUrl = (story) =>
  story.poster || `https://i.ytimg.com/vi/${story.id}/oar1.jpg`

/**
 * REAL VIDEOS VERIFIED DIRECTLY FROM https://www.youtube.com/@ash_horror.x
 * Zero invented URLs or titles.
 */
export const STORIES = [
  {
    id: '--7YuOlUsD4',
    episode: 'EP. 03',
    title: 'DO BAJE WALA CALL | Papa Saamne So Rahe The...',
    shortTitle: 'Do Baje Wala Call',
    originalTitle: '📞 DO BAJE WALA CALL 😨 | Papa Saamne So Rahe The... #Horror #HindiHorror #Shorts',
    description:
      'A phone rings at 2:00 AM with a voice coming from the other side of the bedroom door — while Father is fast asleep right in front of his eyes.',
    category: 'paranormal',
    categoryLabel: 'Paranormal Activities',
    secondaryCategory: '3d-horror',
    views: '4.5K views',
    format: 'Short',
    language: 'Hindi',
    featured: true,
    poster: posterCall,
  },
  {
    id: 'XuQ4pWqmQLk',
    episode: 'EP. 02',
    title: 'Teen Din Pehle Jinhe Dafnaya Tha... Wo Kaun Tha?',
    shortTitle: 'Teen Din Pehle...',
    originalTitle: 'तीन दिन पहले जिन्हें दफनाया था... वो कौन था? आखिर तक देखना। बताओ, असली पापा कौन से थे?👇',
    description:
      'Three nights after the burial, someone returns wearing a familiar face. Watch till the final second and decide who was really standing in the dark.',
    category: 'mystery',
    categoryLabel: 'Mystery & Suspense',
    secondaryCategory: '3d-horror',
    views: '2.8K views',
    format: 'Short',
    language: 'Hindi',
    featured: true,
    poster: posterGrave,
  },
  {
    id: 'o89Htg9Jf-Q',
    episode: 'EP. 01',
    title: 'Suhaagraat Ki Dastak | Shaadi Ki Pehli Raat Ka Raaz',
    shortTitle: 'Suhaagraat Ki Dastak',
    originalTitle: 'Suhaagraat ki Dastak| Shaadi ki pehli raat ka raaz',
    description:
      'On the first night after the wedding, a knock shatters the silence — unveiling a chilling secret behind the bride’s veil that was never meant to survive dawn.',
    category: '3d-horror',
    categoryLabel: '3D Cartoon Horror Stories',
    secondaryCategory: 'mystery',
    views: '287 views',
    format: 'Short',
    language: 'Hindi',
    featured: true,
    poster: posterSuhaagraat,
  },
]

export const UNIVERSE_CATEGORIES = [
  {
    slug: 'yakshini',
    title: 'Yakshini Stories',
    tagline: 'Ancient forest spirits bound by forgotten vows beneath sacred banyan shadows.',
    image: catYakshini,
    archiveCode: 'ARC // 01',
    accent: 'Folklore Terror',
  },
  {
    slug: 'chudail',
    title: 'Chudail Stories',
    tagline: 'Lonely midnight roads, weeping lanterns, and encounters after the final bell strikes.',
    image: catChudail,
    archiveCode: 'ARC // 02',
    accent: 'Midnight Legends',
  },
  {
    slug: 'haunted-village',
    title: 'Haunted Village',
    tagline: 'Abandoned stone havelis where entire settlements vanished before sunrise.',
    image: catHauntedVillage,
    archiveCode: 'ARC // 03',
    accent: 'Cursed Lands',
  },
  {
    slug: 'paranormal',
    title: 'Paranormal Activities',
    tagline: 'Unexplained voices, midnight calls, cracked reflections, and restless presences.',
    image: catParanormal,
    archiveCode: 'ARC // 04',
    accent: 'Active Files',
  },
  {
    slug: 'mystery',
    title: 'Mystery & Suspense',
    tagline: 'Twisted whodunits in the dark where every familiar face hides a second shadow.',
    image: catMystery,
    archiveCode: 'ARC // 05',
    accent: 'Mind Bending',
  },
  {
    slug: '3d-horror',
    title: '3D Cartoon Horror Stories',
    tagline: 'Signature stylized Hindi 3D horror animation crafted for suspenseful late-night viewing.',
    image: posterSuhaagraat,
    collageImages: [posterCall, posterGrave, posterSuhaagraat],
    archiveCode: 'ARC // 06',
    accent: 'Channel Signature',
  },
]

/**
 * Add your real social handles here whenever you launch them.
 * Empty URLs are safely omitted so the site never renders broken links.
 */
export const SOCIAL_LINKS = [
  {
    id: 'youtube-channel',
    label: 'YouTube Channel',
    handle: '@ash_horror.x',
    url: CHANNEL_CONFIG.url,
    description: 'Watch all releases & subscribe',
  },
  {
    id: 'youtube-shorts',
    label: 'YouTube Shorts',
    handle: 'Midnight Shorts Feed',
    url: CHANNEL_CONFIG.shortsUrl,
    description: 'Binge bite-sized horror twists',
  },
  {
    id: 'youtube-community',
    label: 'Community Tab',
    handle: 'Polls & Teasers',
    url: CHANNEL_CONFIG.communityUrl,
    description: 'Vote on upcoming dark stories',
  },
]

export const BRAND_ART = {
  heroMansion,
  catParanormal,
  catMystery,
  catYakshini,
  catChudail,
  catHauntedVillage,
}
