import React, { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import HeroContent from './components/HeroContent'
import CoreFeaturesSection from './components/CoreFeaturesSection'
import LiveVoyagesSection from './components/LiveVoyagesSection'
import LiveFeesSection from './components/LiveFeesSection'
import RoleGrid from './components/RoleGrid'
import ProcessTimeline from './components/ProcessTimeline'
import RegisterSection from './components/RegisterSection'
import SiteFooter from './components/SiteFooter'
import useLivePortData from './hooks/useLivePortData'

// Video nền thực tế cảng biển (GIỮ NGUYÊN 100%)
const PORT_VIDEO_SRC = '/port.mp4'
const FALLBACK_POSTER = '/gate-camera-truck.png'

const OBSERVED_SECTION_IDS = ['features', 'voyages', 'fees', 'actors', 'workflow', 'register', 'contact']

export default function App() {
  const videoRef = useRef(null)
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const livePort = useLivePortData()

  // Tự động phát video port.mp4 khi mount (GIỮ NGUYÊN 100%)
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true

    const handleLoadedData = () => {
      setIsVideoLoaded(true)
      video.play().catch((err) => {
        console.warn('Video autoplay prevented:', err)
      })
    }

    video.addEventListener('loadeddata', handleLoadedData)
    if (video.readyState >= 2) {
      handleLoadedData()
    }

    return () => {
      video.removeEventListener('loadeddata', handleLoadedData)
    }
  }, [])

  // Scroll-spy qua IntersectionObserver
  useEffect(() => {
    const elements = OBSERVED_SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    elements.forEach((el) => observer.observe(el))

    const onScrollTop = () => {
      if (window.scrollY < 260) {
        setActiveSection('')
      }
    }
    window.addEventListener('scroll', onScrollTop, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScrollTop)
    }
  }, [])

  const scrollToSection = useCallback((id) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="relative w-full min-h-screen bg-navy text-white font-sans scroll-smooth overflow-x-hidden"
      >
        <ScrollProgress />

        <Navbar activeSection={activeSection} onScrollTo={scrollToSection} />

        <main>
          {/* =========================================================================
              HERO SECTION FULL SCREEN (Video giữ nguyên 100%, chỉ nâng cấp lớp overlay)
              ========================================================================= */}
          <section className="relative w-full min-h-screen overflow-hidden flex flex-col justify-between">
            {/* VIDEO NỀN CẢNG BIỂN CHẠY TỰ ĐỘNG (GIỮ NGUYÊN 100%) */}
            <div className="absolute inset-0 z-0">
              <video
                ref={videoRef}
                poster={FALLBACK_POSTER}
                autoPlay
                muted
                loop
                playsInline
                className={`w-full h-full object-cover brightness-105 contrast-105 transition-opacity duration-1000 ${
                  isVideoLoaded ? 'opacity-95' : 'opacity-60'
                }`}
              >
                <source src={PORT_VIDEO_SRC} type="video/mp4" />
              </video>
            </div>

            <HeroContent onScrollTo={scrollToSection} />
          </section>

          <CoreFeaturesSection />
          <LiveVoyagesSection
            data={livePort.data}
            loading={livePort.loading}
            refreshing={livePort.refreshing}
            error={livePort.error}
            onRefresh={livePort.refresh}
            onRetry={livePort.retry}
          />
          <LiveFeesSection
            data={livePort.data}
            loading={livePort.loading}
            refreshing={livePort.refreshing}
            error={livePort.error}
            onRefresh={livePort.refresh}
            onRetry={livePort.retry}
          />
          <RoleGrid />
          <ProcessTimeline />
          <RegisterSection />
        </main>

        <SiteFooter onScrollTo={scrollToSection} />
      </div>
    </MotionConfig>
  )
}
