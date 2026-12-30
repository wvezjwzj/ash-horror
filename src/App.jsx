import { useCallback, useState } from 'react'
import AboutSection from './components/AboutSection'
import AtmosphericBackdrop from './components/AtmosphericBackdrop'
import ContactSocial from './components/ContactSocial'
import CustomCursor from './components/CustomCursor'
import FeaturedStories from './components/FeaturedStories'
import Footer from './components/Footer'
import Hero from './components/Hero'
import LatestEpisodes from './components/LatestEpisodes'
import Navbar from './components/Navbar'
import Preloader from './components/Preloader'
import ScrollProgress from './components/ScrollProgress'
import StoryUniverse from './components/StoryUniverse'
import SubscribeBanner from './components/SubscribeBanner'
import VideoModal from './components/VideoModal'
import { STORIES } from './data/stories'
import { useAmbientAudio } from './hooks/useAmbientAudio'

export default function App() {
  const [selectedStory, setSelectedStory] = useState(null)
  const [loaderDone, setLoaderDone] = useState(false)
  const { isPlaying, toggleAudio } = useAmbientAudio()

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true)
  }, [])

  const handlePlayLatest = useCallback(() => {
    if (STORIES.length > 0) {
      setSelectedStory(STORIES[0])
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-[#050506] text-[#edeae4] overflow-x-clip">
      {!loaderDone && <Preloader onComplete={handleLoaderComplete} />}

      <AtmosphericBackdrop />
      <ScrollProgress />
      <CustomCursor />

      <Navbar isAudioPlaying={isPlaying} onToggleAudio={toggleAudio} />

      <main>
        <Hero onPlayLatest={handlePlayLatest} />
        <FeaturedStories onSelectStory={setSelectedStory} />
        <LatestEpisodes onSelectStory={setSelectedStory} />
        <StoryUniverse onSelectStory={setSelectedStory} />
        <SubscribeBanner />
        <AboutSection />
        <ContactSocial />
      </main>

      <Footer />

      <VideoModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
        onSelectStory={setSelectedStory}
      />
    </div>
  )
}
