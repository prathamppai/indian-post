import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Stamp, Feather, MapPin, Train, Plane, Building2, Globe, Zap } from 'lucide-react'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

const eras = [
  {
    id: 'ancient',
    title: 'The Ancient Dak',
    period: 'Pre-1766',
    description: 'Traditional messenger systems, runner networks, and the dawk postal tradition that connected kingdoms across the subcontinent.',
    image: '/dawk.jpg',
    icon: Feather,
    href: '#origins',
    color: '#762D2B',
  },
  {
    id: 'colonial',
    title: 'The Colonial Postal Era',
    period: '1766–1854',
    description: 'East India Company establishes formal postal administration, creating the first structured mail network across British territories.',
    image: '/images.jpg',
    icon: Building2,
    href: '#timeline',
    color: '#29251F',
  },
  {
    id: 'stamps',
    title: 'Revolution of Postage Stamps',
    period: '1854–1900',
    description: "India issues Asia's first postage stamps — the Scinde Dawk and subsequent lithographed issues transforming postal history forever.",
    image: '/Half_anna_red_Scinde_Dawk_wax_seal_-_NY2016_Rarities_Auction.jpg',
    icon: Stamp,
    href: '#stamps',
    color: '#762D2B',
  },
  {
    id: 'railway',
    title: 'Railway Mail & Transportation',
    period: '1860–1930',
    description: 'The railway network revolutionizes mail delivery speed and reach, introducing Travelling Post Offices and sorting on the move.',
    image: '/railwam%20mail.jpg',
    icon: Train,
    href: '#railway',
    color: '#29251F',
  },
  {
    id: 'independence',
    title: 'Independent India\'s Postal Identity',
    period: '1947–1970',
    description: 'New nation, new stamps — the Ashoka Lion capital, national symbols, and the assertion of sovereign postal identity.',
    image: '/India_1947_Ashoka_Lions_1_and_half_annas.jpg',
    icon: Globe,
    href: '#independence',
    color: '#762D2B',
  },
  {
    id: 'airmail',
    title: 'Early Indian Airmail',
    period: '1911–1950',
    description: 'World\'s first official airmail flight from Allahabad to Naini in 1911, pioneering aerial postal connections.',
    image: '/Allahabad_airmail1911.jpg',
    icon: Plane,
    href: '#airmail',
    color: '#B68B52',
  },
  {
    id: 'rural',
    title: 'Connecting Rural India',
    period: '1950–1990',
    description: 'Post offices reach every village — the postman becomes a lifeline for rural communities, delivering letters, money orders, and hope.',
    image: '/postman.jpg',
    icon: MapPin,
    href: '#rural',
    color: '#762D2B',
  },
  {
    id: 'modern',
    title: 'Modern India Post',
    period: '1990–Present',
    description: 'PIN codes, Speed Post, digital services, and financial inclusion — India Post transforms into a multi-service national institution.',
    image: '/tLvk6tz1WaoICsy0GOdq.jpg',
    icon: Zap,
    href: '#modern',
    color: '#29251F',
  },
]

export default function HistoricalEras() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.eras-heading .reveal-line', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.eras-heading',
          start: 'top 80%',
        },
      })

      gsap.from('.era-card', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.eras-grid',
          start: 'top 80%',
        },
      })

      gsap.from('.era-decor', {
        scale: 0,
        rotation: -180,
        opacity: 0,
        duration: 1,
        stagger: 0.05,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.eras-grid',
          start: 'top 85%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="timeline" className="relative py-24 md:py-32 lg:py-40 paper-texture">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="eras-heading text-center mb-16 lg:mb-20">
          <span className="archival-label inline-block mb-6 reveal-line">Historical Eras</span>
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-light text-ink-charcoal leading-tight">
            <span className="reveal-line block">CHAPTERS OF A</span>
            <span className="reveal-line block text-postal-burgundy">POSTAL LEGACY</span>
          </h2>
          <div className="mt-8 flex justify-center">
            <div className="decorative-line" />
          </div>
          <p className="mt-8 max-w-2xl mx-auto font-inter text-lg text-ink-charcoal/60 reveal-line">
            Eight transformative eras that shaped how a subcontinent communicated. Each chapter reveals a pivotal moment in the evolution of connection.
          </p>
        </div>

        {/* Eras Grid */}
        <div className="eras-grid grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {eras.map((era, index) => {
            const Icon = era.icon
            return (
              <article
                key={era.id}
                className={`era-card relative group overflow-hidden bg-parchment border border-antique-gold/20 era-card-${index}`}
              >
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={era.image}
                    alt={`Historical photograph: ${era.title}`}
                    className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-charcoal/70 via-ink-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Era badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="archival-label px-3 py-1 bg-ink-charcoal/90 backdrop-blur-sm rounded-full" style={{ borderColor: `${era.color}4D`, color: era.color }}>
                      {era.period}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                    <div className="w-12 h-12 bg-parchment/90 backdrop-blur-sm rounded-full flex items-center justify-center" style={{ borderColor: `${era.color}4D` }}>
                      <Icon className="w-6 h-6" style={{ color: era.color }} aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 relative z-10">
                  <h3 className="font-cormorant text-xl md:text-2xl font-medium text-ink-charcoal mb-3 transition-colors duration-300 group-hover:text-[color:var(--era-color)]" style={{ '--era-color': era.color }}>
                    {era.title}
                  </h3>
                  <p className="font-inter text-sm text-ink-charcoal/70 leading-relaxed mb-6 line-clamp-3">
                    {era.description}
                  </p>

                  {/* Link */}
                  <a
                    href={era.href}
                    className="inline-flex items-center gap-2 font-inter text-sm font-medium hover:gap-3 transition-all duration-300" style={{ color: era.color }}
                  >
                    <span>Explore Era</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" style={{ color: era.color }} />
                  </a>
                </div>

                {/* Decorative corner stamp */}
                <div className="era-decor absolute bottom-4 right-4 w-10 h-10 rounded-full flex items-center justify-center opacity-50" style={{ borderColor: `${era.color}4D` }}>
                  <Stamp className="w-5 h-5" style={{ color: `${era.color}80` }} aria-hidden="true" />
                </div>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" style={{ background: `linear-gradient(to right, transparent, ${era.color}, transparent)` }} />
              </article>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 lg:mt-24 text-center">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-ink-charcoal border border-antique-gold/30 rounded-full">
            <Stamp className="w-5 h-5 text-antique-gold" aria-hidden="true" />
            <span className="font-cormorant text-lg text-parchment">Continue the Journey</span>
            <ArrowRight className="w-5 h-5 text-antique-gold" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-20 left-20 w-64 h-64 border-2 border-postal-burgundy/20 rounded-full" />
        <div className="absolute bottom-20 right-20 w-48 h-48 border border-antique-gold/30 rotate-12" />
      </div>
    </section>
  )
}