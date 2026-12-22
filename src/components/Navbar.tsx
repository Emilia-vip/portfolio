import { useState, useEffect } from "react"

const links = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
]

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setMobileOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 pt-4">
      <nav
        className={`max-w-[1100px] mx-auto flex items-center justify-between rounded-full px-5 sm:px-6 py-3 transition-all duration-500 ${
          scrolled || mobileOpen
            ? "bg-ink-2/80 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.4)]"
            : "bg-transparent border border-transparent"
        }`}
      >
        <button
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" })
            setMobileOpen(false)
          }}
          className="font-display text-xl tracking-tight"
        >
          Eriksson<span className="text-pink">.</span>
          <span className="text-pink animate-cursor">_</span>
        </button>

        {/* desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(link => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="px-4 py-2 rounded-full text-[13px] text-muted hover:text-cream hover:bg-white/5 transition-colors"
            >
              {link.label}
            </button>
          ))}

          <a
            href="https://github.com/Emilia-vip"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-5 py-2 rounded-full text-[13px] font-medium bg-cream text-ink hover:bg-pink transition-colors"
          >
            GitHub ↗
          </a>
        </div>

        {/* mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-full border border-white/15 text-cream"
          onClick={() => setMobileOpen(prev => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          <span className="sr-only">Toggle menu</span>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden fixed inset-0 -z-10 bg-ink/95 backdrop-blur-xl flex flex-col justify-center px-8 gap-2"
        >
          {links.map((link, i) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="flex items-baseline gap-4 py-3 text-left border-b border-white/10"
            >
              <span className="font-display italic text-pink text-sm">0{i + 1}</span>
              <span className="font-display text-4xl font-light">{link.label}</span>
            </button>
          ))}
          <a
            href="https://github.com/Emilia-vip"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 self-start px-6 py-3 rounded-full bg-cream text-ink font-medium"
          >
            GitHub ↗
          </a>
        </div>
      )}
    </header>
  )
}

export default Navbar
