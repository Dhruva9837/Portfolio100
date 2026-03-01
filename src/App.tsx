import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import { ParallaxScrollSection } from './components/ui/ParallaxScrollSection'
import FeaturedProjects from './components/FeaturedProjects'
import TechStack from './components/TechStack'
import About from './components/About'
import WhyMe from './components/WhyMe'
import Contact from './components/Contact'
import Footer from './components/Footer'
const STORAGE_KEY = 'portfolio-theme'

function getPreferredTheme() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(() => getPreferredTheme())

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  return (
    <div className="min-h-screen bg-[#f8f7f4] dark:bg-[#0f0f0f] text-[#1a1a1a] dark:text-[#f0f0f0] transition-colors duration-300 font-sans">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <ParallaxScrollSection theme={theme} />
        <FeaturedProjects />
        <TechStack />
        <About />
        <WhyMe />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
