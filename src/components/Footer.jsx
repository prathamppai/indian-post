import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Stamp, Feather, MapPin, Mail, Heart, Globe, Send, Link2, Building2 } from 'lucide-react'
import { useRef } from 'react'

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
  const footerRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.footer-section', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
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
    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer
      ref={footerRef}
      className="relative bg-parchment border-t border-antique-gold/30"
    >
      <div className="max-w-7xl mx-auto px-6 py-8">
        <p className="text-center font-cormorant text-lg md:text-xl font-medium text-ink-charcoal">
          Pratham Pai <span className="text-postal-burgundy">IX A</span>
        </p>
      </div>
    </footer>
  )
}