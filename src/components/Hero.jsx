import { useRef, useEffect } from 'react'
import { BackgroundBeams } from './ui/BackgroundBeams'

export default function Hero() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    if (!section || !content) return

    let rafId = null
    const onScroll = () => {
      if (rafId != null) return
      rafId = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect()
        const viewportH = window.innerHeight
        const progress = Math.min(Math.max(-rect.top / (viewportH * 0.7), 0), 1)
        const ease = 1 - (1 - progress) ** 1.5
        const opacity = 1 - ease * 0.92
        const translateY = -ease * 56
        const scale = 1 - ease * 0.06
        content.style.opacity = String(opacity)
        content.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`
        rafId = null
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      if (rafId != null) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center items-center text-center pt-24 pb-16 px-8 overflow-hidden bg-black"
    >
      <BackgroundBeams />
      <div
        ref={contentRef}
        className="relative z-10 will-change-transform transition-opacity duration-100 text-white"
        style={{ opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }}
      >
        <p className="text-[0.85rem] tracking-[0.3em] text-white/80 mb-6 uppercase">

        </p>
        <h1 className="font-serif text-[clamp(2rem,5vw,3rem)] font-normal mb-2 tracking-wide">
          D H R U V A
        </h1>
        <h2 className="font-sans text-[clamp(1.5rem,3.5vw,2.25rem)] font-medium leading-tight mb-4 max-w-[20ch]">
          MERN Developer
          <br />
          & Software Engineer <span className="text-beams-cyan font-semibold">{'{ }'}</span>
        </h2>
        <p className="text-lg text-white/80 italic leading-relaxed">
          Designing with PASSION,
          <br />
          Building with PURPOSE
        </p>
      </div>
    </section>
  )
}
