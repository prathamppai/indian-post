import { useState, useEffect, useRef } from 'react'
import { Menu, X, Stamp } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Origins', href: '#origins' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Stamps', href: '#stamps' },
  { label: 'Railway Mail', href: '#railway' },
  { label: 'Independence', href: '#independence' },
  { label: 'Modern India', href: '#modern' },
]

export default function Navigation() {
  const navRef = useRef(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nav-link', {
        y: -20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.5,
      })

      gsap.from('.nav-logo', {
        x: -30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })

      gsap.from('.nav-stamp', {
        scale: 0,
        rotation: -180,
        opacity: 0,
        duration: 1,
        ease: 'back.out(1.7)',
        delay: 0.3,
      })
    }, navRef)

    return () => ctx.revert()
  }, [])

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-parchment/95 backdrop-blur-sm border-b border-antique-gold/30 shadow-lg'
          : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 nav-logo">
            <div className="nav-stamp relative">
              <Stamp className="w-8 h-8 text-postal-burgundy" aria-hidden="true" />
              <span className="absolute -top-1 -right-1 w-5 h-5 border border-postal-burgundy/50 rounded-full flex items-center justify-center">
                <span className="text-[8px] font-ibm-mono text-postal-burgundy">1854</span>
              </span>
            </div>
            <span className="font-cormorant text-2xl font-semibold text-ink-charcoal tracking-wide">
              INDIA POST HISTORY
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 nav-links">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(item.href)
                }}
                className="nav-link font-inter text-sm font-medium text-ink-charcoal/80 hover:text-postal-burgundy transition-colors duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-antique-gold hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            className="md:hidden p-2 text-ink-charcoal hover:text-postal-burgundy transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? 'max-h-96 opacity-100 mt-4 pt-4 border-t border-antique-gold/30' : 'max-h-0 opacity-0'
          }`}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(item.href)
                }}
                className="font-inter text-base font-medium text-ink-charcoal/80 hover:text-postal-burgundy transition-colors duration-300 pb-2 border-b border-antique-gold/20"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative line */}
      {isScrolled && (
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-antique-gold/50 to-transparent" />
      )}
    </nav>
  )
}