function scrollToTop(e) {
  e.preventDefault()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className="relative text-center py-12 pb-16 px-8 border-t border-[#e5e3de] dark:border-[#2a2a2a] text-[#5a5a5a] dark:text-[#a0a0a0] text-sm">
      <p className="mb-2">Improving Your Business Potential for Tomorrow!</p>
      <p className="text-[0.85rem] opacity-85">
        © {new Date().getFullYear()} D H R U V  A – MERN DEVELOPER
      </p>
      <a
        href="#"
        onClick={scrollToTop}
        aria-label="Back to top"
        className="absolute bottom-6 right-8 md:right-8 text-xl text-accent dark:text-dark-accent no-underline transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:text-accent-hover dark:hover:text-dark-accent-hover"
      >
        ▲
      </a>
    </footer>
  )
}
