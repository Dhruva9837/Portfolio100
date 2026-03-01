import { useState, useRef, useEffect } from 'react'

/**
 * Image transition: progressive fade-in on load, optional scroll parallax.
 * Hover uses CSS-only (no RAF) for zero lag.
 */
export default function ImageWithTransition({
  src,
  alt = '',
  className = '',
  containerClassName = '',
  parallaxStrength = 0.04,
  parallaxHover = true,
  children,
  ...imgProps
}) {
  const [loaded, setLoaded] = useState(false)
  const [scrollOffset, setScrollOffset] = useState(0)
  const containerRef = useRef(null)
  const imgRef = useRef(null)
  const layerRef = useRef(null)
  const hoverRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (!src || !containerRef.current) return
    const el = containerRef.current
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && imgRef.current?.dataset.src) {
            imgRef.current.src = imgRef.current.dataset.src
            delete imgRef.current.dataset.src
          }
        })
      },
      { rootMargin: '80px', threshold: 0.01 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [src])

  useEffect(() => {
    let rafId = null
    const onScroll = () => {
      if (rafId != null) return
      rafId = requestAnimationFrame(() => {
        if (!containerRef.current) {
          rafId = null
          return
        }
        const rect = containerRef.current.getBoundingClientRect()
        const centerY = rect.top + rect.height / 2
        const offset = (centerY - window.innerHeight / 2) * parallaxStrength
        setScrollOffset(offset)
        rafId = null
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      if (rafId != null) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [parallaxStrength])

  const handleMouseMove = (e) => {
    if (!parallaxHover || !containerRef.current || !layerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14
    hoverRef.current = { x, y }
    layerRef.current.style.transform = `translate3d(${x}px, ${scrollOffset + y}px, 0)`
  }

  const handleMouseLeave = () => {
    hoverRef.current = { x: 0, y: 0 }
    if (layerRef.current) layerRef.current.style.transform = `translate3d(0, ${scrollOffset}px, 0)`
  }

  useEffect(() => {
    if (!layerRef.current || !src) return
    layerRef.current.style.transform = `translate3d(${hoverRef.current.x}px, ${scrollOffset + hoverRef.current.y}px, 0)`
  }, [scrollOffset])

  const showImage = !!src

  return (
    <div
      ref={containerRef}
      className={`relative min-h-[220px] overflow-hidden ${containerClassName}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br from-[#e5e3de] to-[#f8f7f4] dark:from-[#2a2a2a] dark:to-[#0f0f0f] transition-opacity duration-700 ease-out ${
          loaded && showImage ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      />
      {showImage && (
        <div
          ref={layerRef}
          className="absolute inset-0 transition-transform duration-150 ease-out"
          style={{ transform: `translate3d(0, ${scrollOffset}px, 0)` }}
        >
          <img
            ref={imgRef}
            data-src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={`block w-full h-full object-cover transition-opacity duration-700 ease-out ${
              loaded ? 'opacity-100' : 'opacity-0'
            } ${className}`}
            {...imgProps}
          />
        </div>
      )}
      {children && (
        <div className="relative z-10 flex h-full min-h-[220px] items-center justify-center">
          {children}
        </div>
      )}
    </div>
  )
}
