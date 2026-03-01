import { CardStack, CardStackItem } from './ui/card-stack'

const projects: CardStackItem[] = [
  {
    id: 1,
    title: 'Modern E-commerce Platform',
    description: 'A full-stack e-commerce solution with real-time inventory management and secure payments. Next.js • Tailwind CSS • Stripe',
    imageSrc: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop',
    href: '#',
  },
  {
    id: 2,
    title: 'AI Dashboard Architecture',
    description: 'Cloud-native analytics dashboard featuring real-time data visualization and predictive modeling. React • TypeScript • D3.js',
    imageSrc: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
    href: '#',
  },
  {
    id: 3,
    title: 'Aesthetic Portfolio Design',
    description: 'Minimalist developer portfolio focusing on high-contrast design and smooth glassmorphism effects. Framer Motion • Tailwind CSS',
    imageSrc: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop',
    href: '#',
  },
  {
    id: 4,
    title: 'Fintech Management System',
    description: 'Enterprise-grade loan management platform with automated audit logs and client tracking. SaaS • Fintech • React',
    imageSrc: 'https://images.unsplash.com/photo-1551288049-bbda38a109ad?q=80&w=1000&auto=format&fit=crop',
    href: '#',
  },
]

// ProjectCard is kept for reference if needed elsewhere, but we'll use CardStack now.

export default function FeaturedProjects() {
  return (
    <section id="featured-projects" className="max-w-[1100px] mx-auto py-16 px-8 pt-8">
      <h2 className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] font-normal mb-10 text-center tracking-wide">
        Featured Projects
      </h2>
      <div className="flex justify-center mb-16">
        <CardStack
          items={projects}
          initialIndex={0}
          autoAdvance
          intervalMs={4000}
          pauseOnHover
          showDots
          cardWidth={600}
          cardHeight={360}
        />
      </div>
      <a
        href="#featured-projects"
        data-cursor="button"
        className="block w-fit mx-auto inline-block py-3 px-6 border-2 border-beams-cyan text-beams-cyan no-underline font-medium text-sm tracking-wide rounded-md transition-all duration-300 ease-out hover:bg-beams-cyan hover:text-[#030014] hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(24,204,252,0.4)]"
      >
        View All Projects
      </a>
    </section>
  )
}
