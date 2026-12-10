import { useState, useEffect } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/portfolio'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'backdrop-blur-xl bg-white/70 dark:bg-navy-950/70 border-b border-slate-200/60 dark:border-white/10 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <a
          href="#home"
          className="font-display font-bold text-lg md:text-xl text-slate-900 dark:text-white"
        >
          <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent">
            Pramodini A N
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <a
            href={PROFILE.resumeUrl}
            download="Pramodini_A_N_Resume.pdf"
            className="btn-primary !px-4 !py-2 text-sm"
          >
            <Download size={16} /> Download Resume
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="icon-btn"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden backdrop-blur-xl bg-white/80 dark:bg-navy-950/90 border-t border-slate-200/60 dark:border-white/10">
          <div className="px-6 py-4 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-slate-700 dark:text-slate-200 hover:text-violet-600 dark:hover:text-violet-400 py-1.5 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumeUrl}
              download="Pramodini_A_N_Resume.pdf"
              className="btn-primary !justify-center mt-2"
            >
              <Download size={16} /> Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
