import { useState, useEffect } from 'react'

const constructionImages = [
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80',
  'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1920&q=80',
  'https://images.unsplash.com/photo-1590644360272-7a5e0a5d1c55?w=1920&q=80',
  'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1920&q=80',
  'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1920&q=80',
]

export default function Hero() {
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % constructionImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0d1525]"
    >
      {/* Construction images background - cycling with low opacity */}
      <div className="absolute inset-0">
        {constructionImages.map((src, index) => (
          <div
            key={src}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000"
            style={{
              backgroundImage: `url(${src})`,
              opacity: index === activeImageIndex ? 0.12 : 0,
              zIndex: index === activeImageIndex ? 1 : 0,
            }}
          />
        ))}
      </div>

      {/* Subtle speckle/stars overlay */}
      <div
        className="absolute inset-0 opacity-40 z-[2]"
        style={{
          backgroundImage: `radial-gradient(1.5px 1.5px at 20px 30px, rgba(255,255,255,0.4), transparent),
            radial-gradient(1.5px 1.5px at 40px 70px, rgba(255,255,255,0.3), transparent),
            radial-gradient(1px 1px at 90px 40px, rgba(255,255,255,0.5), transparent),
            radial-gradient(1.5px 1.5px at 130px 80px, rgba(255,255,255,0.2), transparent),
            radial-gradient(1px 1px at 200px 120px, rgba(255,255,255,0.4), transparent)`,
          backgroundSize: '250px 250px',
        }}
      />

      {/* 3D Floating Blob */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none z-[3]">
        <div
          className="hero-blob absolute w-[800px] h-[600px] md:w-[1000px] md:h-[750px] lg:w-[1200px] lg:h-[900px] opacity-70"
          style={{
            background: `
              radial-gradient(ellipse 80% 50% at 50% 20%, rgba(212, 160, 23, 0.4), transparent 50%),
              radial-gradient(ellipse 60% 80% at 30% 60%, rgba(212, 160, 23, 0.15), transparent 50%),
              radial-gradient(ellipse 50% 60% at 70% 70%, rgba(59, 130, 246, 0.2), transparent 50%),
              radial-gradient(ellipse 70% 40% at 80% 30%, rgba(139, 92, 246, 0.15), transparent 50%),
              radial-gradient(circle at 50% 50%, rgba(10, 31, 68, 0.6), rgba(15, 23, 42, 0.9))
            `,
            filter: 'blur(1px)',
            boxShadow: '0 0 120px rgba(212, 160, 23, 0.2), inset 0 0 80px rgba(255,255,255,0.05)',
          }}
        />
        <div
          className="hero-blob-delayed absolute w-[600px] h-[450px] md:w-[700px] md:h-[550px] opacity-50"
          style={{
            top: '50%',
            left: '50%',
            marginTop: '-225px',
            marginLeft: '-300px',
            background: `
              radial-gradient(ellipse at 60% 40%, rgba(212, 160, 23, 0.25), transparent),
              radial-gradient(ellipse at 40% 80%, rgba(99, 102, 241, 0.15), transparent),
              radial-gradient(circle at center, rgba(10, 31, 68, 0.4), transparent 70%)
            `,
            filter: 'blur(2px)',
          }}
        />
      </div>

      {/* Floating glassmorphic cards */}
      <div className="absolute bottom-[20%] left-[8%] w-[200px] md:w-[240px] float-card-1 pointer-events-none hidden sm:block z-10">
        <div
          className="relative rounded-2xl p-4 h-full"
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
          }}
        >
          <p className="text-white/50 text-xs mb-0.5">Established</p>
          <p className="text-white text-sm md:text-base font-medium leading-snug">12+ Years of Engineering Excellence</p>
          <span className="text-gold/90 text-xs font-medium">Since 2012</span>
          <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-white/5 flex items-center justify-center">
            <svg className="w-3 h-3 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7h-10v10" />
            </svg>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[15%] right-[8%] w-[180px] md:w-[220px] float-card-2 pointer-events-none hidden sm:block z-10">
        <div
          className="relative rounded-2xl p-4 h-full"
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
          }}
        >
          <p className="text-white/50 text-xs mb-0.5">Partners</p>
          <p className="text-white text-base md:text-lg font-medium">Italy & Croatia</p>
          <div className="w-8 h-px bg-white/30 my-2" />
          <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-white/5 flex items-center justify-center">
            <svg className="w-3 h-3 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7h-10v10" />
            </svg>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-center pt-20">
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-semibold italic text-white mb-6 tracking-tight leading-[1.1]">
          Powering Nigeria's<br />Future
        </h1>
        <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-4">
          Unlock your project potential with world-class engineering — transformers, solar, and infrastructure powered by Four Quest.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-navy font-semibold rounded-xl hover:bg-white/95 transition-all hover:scale-105 shadow-xl"
        >
          Get in Touch
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </section>
  )
}
