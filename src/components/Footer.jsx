import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Stamp, Feather, MapPin, Mail, Heart, Globe, Send, Link2, Building2 } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const footerLinks = {
  explore: [
    { label: 'The Ancient Dak', href: '#origins' },
    { label: 'Colonial Era', href: '#timeline' },
    { label: 'Postage Stamps', href: '#stamps' },
    { label: 'Railway Mail', href: '#railway' },
    { label: 'Independence Era', href: '#independence' },
    { label: 'Modern India Post', href: '#modern' },
  ],
  resources: [
    { label: 'Historical Archives', href: '#' },
    { label: 'Philatelic Records', href: '#' },
    { label: 'Postal Maps', href: '#' },
    { label: 'Oral Histories', href: '#' },
    { label: 'Research Papers', href: '#' },
    { label: 'Educational Resources', href: '#' },
  ],
  connect: [
    { label: 'Visit India Post', href: 'https://www.indiapost.gov.in', external: true },
    { label: 'Philatelic Bureau', href: '#', external: true },
    { label: 'Postal Museum', href: '#' },
    { label: 'Digital Archives', href: '#' },
    { label: 'Contact Curator', href: '#' },
  ],
}

export default function Footer() {
  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.footer-section', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: 'footer',
          start: 'top 90%',
        },
      })

      gsap.from('.footer-bottom .reveal-item', {
        x: -30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.footer-bottom',
          start: 'top 95%',
        },
      })
    }, document.querySelector('footer'))

    return () => ctx.revert()
  }, [])

  return (
    <footer className="relative bg-ink-charcoal text-parchment paper-texture">
      <div className="absolute inset-0 bg-gradient-to-t from-ink-charcoal via-ink-charcoal/90 to-transparent" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 border-2 border-antique-gold/20 rounded-full" />
        <div className="absolute bottom-20 right-10 w-48 h-48 border border-postal-burgundy/30 rotate-12" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
          {/* Brand */}
          <div className="footer-section lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <Stamp className="w-10 h-10 text-postal-burgundy" aria-hidden="true" />
                <span className="absolute -top-1 -right-1 w-6 h-6 border border-postal-burgundy/50 rounded-full flex items-center justify-center">
                  <span className="text-[9px] font-ibm-mono text-postal-burgundy">1854</span>
                </span>
              </div>
              <span className="font-cormorant text-2xl font-semibold tracking-wide">INDIA POST HISTORY</span>
            </div>
            <p className="font-inter text-base text-parchment/60 leading-relaxed mb-8 max-w-xs">
              A digital archive preserving the remarkable journey of India's postal heritage — from ancient messengers to the world's largest postal network.
            </p>
            <div className="flex items-center gap-2 text-parchment/50 text-sm font-ibm-mono">
              <Feather className="w-4 h-4" aria-hidden="true" />
              <span>Curated with historical accuracy</span>
            </div>
          </div>

          {/* Explore */}
          <nav className="footer-section" aria-label="Explore sections">
            <h3 className="font-cormorant text-lg font-medium mb-6 text-antique-gold">EXPLORE ERAS</h3>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-inter text-sm text-parchment/70 hover:text-antique-gold transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-antique-gold/30 rounded-full group-hover:w-2 group-hover:bg-antique-gold transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources */}
          <nav className="footer-section" aria-label="Resources">
            <h3 className="font-cormorant text-lg font-medium mb-6 text-antique-gold">RESOURCES</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-inter text-sm text-parchment/70 hover:text-antique-gold transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-antique-gold/30 rounded-full group-hover:w-2 group-hover:bg-antique-gold transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div className="footer-section">
            <h3 className="font-cormorant text-lg font-medium mb-6 text-antique-gold">CONNECT</h3>
            <ul className="space-y-3 mb-8">
              {footerLinks.connect.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="font-inter text-sm text-parchment/70 hover:text-antique-gold transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <MapPin className="w-4 h-4 group-hover:text-antique-gold transition-colors" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Social */}
            <div className="flex items-center gap-4 pt-6 border-t border-antique-gold/20">
              <a href="#" className="w-10 h-10 border border-antique-gold/30 rounded-full flex items-center justify-center text-parchment/60 hover:text-antique-gold hover:border-antique-gold transition-all duration-300" aria-label="Website">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 border border-antique-gold/30 rounded-full flex items-center justify-center text-parchment/60 hover:text-antique-gold hover:border-antique-gold transition-all duration-300" aria-label="Contact">
                <Send className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 border border-antique-gold/30 rounded-full flex items-center justify-center text-parchment/60 hover:text-antique-gold hover:border-antique-gold transition-all duration-300" aria-label="Archives">
                <Building2 className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 border border-antique-gold/30 rounded-full flex items-center justify-center text-parchment/60 hover:text-antique-gold hover:border-antique-gold transition-all duration-300" aria-label="Links">
                <Link2 className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom relative pt-12 border-t border-antique-gold/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="reveal-item flex flex-col items-center md:items-start gap-2">
              <p className="font-inter text-sm text-parchment/50">
                © 2024 India Post History Digital Archive
              </p>
              <p className="font-ibm-mono text-xs text-parchment/40">
                Non-commercial educational project · Historical preservation
              </p>
            </div>

            <div className="reveal-item flex items-center gap-6">
              <a href="#" className="font-inter text-sm text-parchment/60 hover:text-antique-gold transition-colors">Privacy</a>
              <a href="#" className="font-inter text-sm text-parchment/60 hover:text-antique-gold transition-colors">Terms</a>
              <a href="#" className="font-inter text-sm text-parchment/60 hover:text-antique-gold transition-colors">Credits</a>
              <a href="#" className="font-inter text-sm text-parchment/60 hover:text-antique-gold transition-colors">Accessibility</a>
            </div>

            <div className="reveal-item flex items-center gap-2 text-parchment/40">
              <Heart className="w-4 h-4 text-postal-burgundy" aria-hidden="true" />
              <span className="font-ibm-mono text-xs">Built for India's postal heritage</span>
            </div>
          </div>

          {/* Decorative stamp */}
          <div className="absolute bottom-8 right-8 w-16 h-16 border-2 border-antique-gold/20 rounded-full flex items-center justify-center opacity-30">
            <Stamp className="w-7 h-7 text-antique-gold/30" aria-hidden="true" />
          </div>
        </div>
      </div>
    </footer>
  )
}