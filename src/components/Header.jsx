import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#featured-projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

function scrollToSection(e) {
  const href = e.currentTarget.getAttribute('href')
  if (href === '#') return
  const target = document.querySelector(href)
  if (target) {
    e.preventDefault()
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export default function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-8 py-5 bg-[#f8f7f4] dark:bg-[#0f0f0f] border-b border-[#e5e3de] dark:border-[#2a2a2a] transition-colors duration-300">
      <a href="#" className="font-serif text-base font-normal tracking-[0.25em] text-inherit no-underline uppercase transition-opacity duration-300 hover:opacity-80">
        D H R U V A
      </a>

      <nav
        className={`
          flex items-center gap-8
          md:flex
          fixed md:static top-0 right-0
          w-[280px] md:w-auto h-screen md:h-auto
          flex-col md:flex-row items-start md:items-center
          pt-20 md:pt-0 px-8 md:px-0 pb-8 md:pb-0
          bg-white dark:bg-[#1a1a1a] md:bg-transparent
          border-l border-[#e5e3de] dark:border-[#2a2a2a] md:border-0
          shadow-[-4px_0_24px_rgba(0,0,0,0.08)] md:shadow-none
          transition-[right] duration-300 ease-out
          ${menuOpen ? 'right-0' : '-right-full md:right-0'}
        `}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => {
              scrollToSection(e)
              closeMenu()
            }}
            className="relative text-[#5a5a5a] dark:text-[#a0a0a0] no-underline font-medium text-sm tracking-wide hover:text-accent dark:hover:text-dark-accent transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-[-2px] after:h-px after:w-0 after:bg-accent dark:after:bg-dark-accent after:transition-all after:duration-300 hover:after:w-full"
          >
            {link.label}
          </a>
        ))}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          className="bg-transparent border-none cursor-pointer py-1.5 px-2 text-xs text-[#5a5a5a] dark:text-[#a0a0a0] tracking-wide transition-colors duration-300 hover:text-accent dark:hover:text-dark-accent"
        >
          {theme === 'light' ? 'Enable dark mode' : 'Enable light mode'}
        </button>
      </nav>

      <button
        type="button"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        className="md:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-2 z-[101]"
      >
        <span
          className={`block w-[22px] h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
        />
        <span className={`block w-[22px] h-0.5 bg-current transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
        <span
          className={`block w-[22px] h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
        />
      </button>
    </header>
  )
}
