import { useState, useEffect, useRef } from 'react'

const LERP = 0.2
const SELECTORS = {
  link: 'a[href], button',
  card: '[data-cursor="card"]',
  button: '[data-cursor="button"]',
}

const ACCENT = { light: '#2d5a3d', dark: '#6bb87d' }

/**
 * Cursor position updated via direct DOM (no React state per frame) for 60fps.
 */
export default function CustomCursor({ theme = 'light' }) {
  const [visible, setVisible] = useState(false)
  const [hoverState, setHoverState] = useState('default')
  const posRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 })
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    if (!mq.matches) return

    const onMove = (e) => {
      posRef.current.targetX = e.clientX
      posRef.current.targetY = e.clientY
      setVisible(true)
      const el = document.elementFromPoint(e.clientX, e.clientY)
      if (el?.closest(SELECTORS.card)) setHoverState('card')
      else if (el?.closest(SELECTORS.button)) setHoverState('button')
      else if (el?.closest(SELECTORS.link)) setHoverState('link')
      else setHoverState('default')
    }

    const onLeave = () => setVisible(false)

    const tick = () => {
      const pos = posRef.current
      pos.x += (pos.targetX - pos.x) * LERP
      pos.y += (pos.targetY - pos.y) * LERP
      const { x, y } = pos
      const t = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      if (dotRef.current) dotRef.current.style.transform = t
      if (ringRef.current) ringRef.current.style.transform = t
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.body.classList.remove('custom-cursor-active')
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  useEffect(() => {
    if (!visible) return
    const mq = window.matchMedia('(pointer: fine)')
    if (mq.matches) document.body.classList.add('custom-cursor-active')
    return () => document.body.classList.remove('custom-cursor-active')
  }, [visible])

  const size = hoverState === 'card' ? 48 : hoverState === 'button' || hoverState === 'link' ? 40 : 8
  const ringSize = hoverState === 'default' ? 32 : 56
  const ringOpacity = hoverState === 'default' ? 0.2 : 0.4
  const ringColor = hoverState === 'default' ? 'white' : ACCENT[theme]

  if (!visible) return null

  return (
    <div className="fixed top-0 left-0 pointer-events-none z-[9999]" aria-hidden>
      <div
        ref={dotRef}
        className="absolute rounded-full bg-white mix-blend-difference transition-[width,height] duration-200 ease-out"
        style={{
          width: size,
          height: size,
          left: 0,
          top: 0,
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div
        ref={ringRef}
        className="absolute rounded-full border-2 transition-[width,height,opacity,border-color] duration-200 ease-out"
        style={{
          width: ringSize,
          height: ringSize,
          left: 0,
          top: 0,
          opacity: ringOpacity,
          borderColor: ringColor,
          transform: 'translate(-50%, -50%)',
        }}
      />
    </div>
  )
}
