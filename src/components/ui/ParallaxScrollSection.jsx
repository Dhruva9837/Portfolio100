'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

// Unsplash images (known to exist)
const SECTIONS = [
  {
    id: 1,
    title: 'Featured Projects',
    description:
      'A collection of work spanning design systems, B2B platforms, and user-centered experiences. Each project focuses on clarity, consistency, and measurable impact.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    reverse: false,
  },
  {
    id: 2,
    title: 'Design Systems',
    description:
      'Scalable design systems that unify brand and product. From tokens to components, ensuring consistency across teams and platforms.',
    imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
    reverse: true,
  },
  {
    id: 3,
    title: 'User Experience',
    description:
      'Research-driven UX that simplifies complex flows. Information architecture, prototyping, and usability testing for lasting improvements.',
    imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
    reverse: false,
  },
]

export function ParallaxScrollSection({ theme = 'light' }) {
  const isDark = theme === 'dark'
  const sectionRef1 = useRef(null)
  const sectionRef2 = useRef(null)
  const sectionRef3 = useRef(null)
  const sectionRefs = [sectionRef1, sectionRef2, sectionRef3]

  const scroll1 = useScroll({
    target: sectionRef1,
    offset: ['start end', 'center start'],
  })
  const scroll2 = useScroll({
    target: sectionRef2,
    offset: ['start end', 'center start'],
  })
  const scroll3 = useScroll({
    target: sectionRef3,
    offset: ['start end', 'center start'],
  })
  const scrollYProgresses = [scroll1.scrollYProgress, scroll2.scrollYProgress, scroll3.scrollYProgress]

  const opacity1 = useTransform(scrollYProgresses[0], [0, 0.7], [0, 1])
  const opacity2 = useTransform(scrollYProgresses[1], [0, 0.7], [0, 1])
  const opacity3 = useTransform(scrollYProgresses[2], [0, 0.7], [0, 1])
  const opacityContents = [opacity1, opacity2, opacity3]

  const clip1 = useTransform(scrollYProgresses[0], [0, 0.7], ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'])
  const clip2 = useTransform(scrollYProgresses[1], [0, 0.7], ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'])
  const clip3 = useTransform(scrollYProgresses[2], [0, 0.7], ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'])
  const clipProgresses = [clip1, clip2, clip3]

  const translate1 = useTransform(scrollYProgresses[0], [0, 1], [-50, 0])
  const translate2 = useTransform(scrollYProgresses[1], [0, 1], [-50, 0])
  const translate3 = useTransform(scrollYProgresses[2], [0, 1], [-50, 0])
  const translateContents = [translate1, translate2, translate3]

  return (
    <div className={`${isDark ? 'bg-[#0f0f0f] text-white' : 'bg-[#1a1a1a] text-white'}`}>
      <div className="flex flex-col md:px-0 px-6 pb-16">
        {SECTIONS.map((section, index) => (
          <div
            key={section.id}
            ref={sectionRefs[index]}
            className={`min-h-screen flex items-center justify-center md:gap-40 gap-12 py-20 ${section.reverse ? 'flex-row-reverse' : ''
              }`}
          >
            <motion.div style={{ y: translateContents[index] }}>
              <div className="text-4xl md:text-5xl max-w-sm font-serif">{section.title}</div>
              <motion.p
                style={{ y: translateContents[index] }}
                className="text-white/70 max-w-sm mt-6 leading-relaxed"
              >
                {section.description}
              </motion.p>
            </motion.div>
            <motion.div
              style={{
                opacity: opacityContents[index],
                clipPath: clipProgresses[index],
              }}
              className="relative shrink-0"
            >
              <img
                src={section.imageUrl}
                alt={`Section ${section.id}`}
                className="size-64 md:size-80 object-cover rounded-lg"
              />
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  )
}
