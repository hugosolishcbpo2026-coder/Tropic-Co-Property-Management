import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Properties', href: '#properties' },
  { label: 'Experience', href: '#experience' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el && window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -80, duration: 1.6 })
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled ? 'py-3' : 'py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`flex items-center justify-between px-6 py-4 rounded-full transition-all duration-700 ${
              scrolled
                ? 'glass-strong shadow-cinematic'
                : 'bg-transparent border border-transparent'
            }`}
          >
            <button
              onClick={() => handleNav('#hero')}
              className="cursor-pointer"
              aria-label="Tropic Co. home"
            >
              <Logo size={36} withText />
            </button>

            <nav className="hidden lg:flex items-center gap-1">
              {links.map((l, i) => (
                <motion.button
                  key={l.href}
                  onClick={() => handleNav(l.href)}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.07, duration: 0.6 }}
                  className="relative px-4 py-2 group"
                >
                  <span className="font-sans text-[11px] tracking-ultra uppercase text-ivory/70 group-hover:text-gold-300 transition-colors duration-500">
                    {l.label}
                  </span>
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gradient-to-r from-transparent via-gold-300 to-transparent group-hover:w-3/4 transition-all duration-500" />
                </motion.button>
              ))}
            </nav>

            <div className="hidden lg:block">
              <button
                onClick={() => handleNav('#contact')}
                className="btn-luxe-primary !py-2.5 !px-5 !text-[10px]"
              >
                Book Concierge
              </button>
            </div>

            <button
              className="lg:hidden text-ivory p-2"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] lg:hidden bg-abyss-950/95 backdrop-blur-3xl"
          >
            <div className="absolute inset-0 overflow-hidden">
              <div className="blob blob-emerald w-[400px] h-[400px] -top-20 -right-20 opacity-40" />
              <div className="blob blob-gold w-[300px] h-[300px] -bottom-20 -left-20 opacity-30" />
            </div>
            <div className="relative h-full flex flex-col">
              <div className="flex items-center justify-between p-6">
                <Logo size={36} withText />
                <button
                  className="text-ivory p-2"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={26} />
                </button>
              </div>
              <nav className="flex-1 flex flex-col items-center justify-center gap-2">
                {links.map((l, i) => (
                  <motion.button
                    key={l.href}
                    onClick={() => handleNav(l.href)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.6 }}
                    className="font-display text-4xl text-ivory/90 hover:text-gold-300 transition-colors"
                  >
                    {l.label}
                  </motion.button>
                ))}
                <motion.button
                  onClick={() => handleNav('#contact')}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="btn-luxe-primary mt-6"
                >
                  Book Concierge
                </motion.button>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
