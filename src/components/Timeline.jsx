import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Stamp, Feather, Building2, Train, Plane, Flag, MapPin, Hash, Zap, Award, Globe, Users } from 'lucide-react'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

const colorMap = {
  'postal-burgundy': '#762D2B',
  'ink-charcoal': '#29251F',
  'antique-gold': '#B68B52',
}

const getColor = (colorKey) => colorMap[colorKey] || '#762D2B'
const getColorWithOpacity = (colorKey, opacity) => {
  const hex = colorMap[colorKey] || '#762D2B'
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${opacity})`
}

const timelineData = [
  { year: 'Pre-1766', era: 'Ancient', title: 'Traditional Dak Systems', detail: 'Runner relays, royal messengers, merchant networks connect the subcontinent', icon: Feather, color: 'postal-burgundy', type: 'ancient' },
  { year: '1766', era: 'Colonial', title: 'First Company Post Office', detail: 'Robert Clive establishes Calcutta post office at Fort William', icon: Building2, color: 'ink-charcoal', type: 'colonial' },
  { year: '1774', era: 'Colonial', title: 'Posts Opened to Public', detail: 'Warren Hastings makes postal services available to all citizens', icon: Building2, color: 'ink-charcoal', type: 'colonial' },
  { year: '1793', era: 'Colonial', title: 'Cornwallis Post Office Act', detail: 'First comprehensive postal legislation standardising rates and administration', icon: Stamp, color: 'ink-charcoal', type: 'colonial' },
  { year: '1837', era: 'Colonial', title: 'Auckland Post Office Act', detail: 'Uniform weight-based rates replace distance-based system', icon: Stamp, color: 'ink-charcoal', type: 'colonial' },
  { year: '1852', era: 'Philatelic', title: 'Scinde Dawk Issued', detail: "Asia's first adhesive stamp — circular ½ anna red/blue in Sindh", icon: Award, color: 'postal-burgundy', type: 'philatelic' },
  { year: '1854', era: 'Philatelic', title: 'All-India Stamps & Uniform Rate', detail: 'First general issues: ½a, 1a, 2a, 4a. Uniform ½ anna per ½ tola nationwide', icon: Stamp, color: 'postal-burgundy', type: 'philatelic' },
  { year: '1864', era: 'Transport', title: 'First Railway Mail Sorting', detail: 'Travelling Post Offices begin on Calcutta–Delhi line', icon: Train, color: 'antique-gold', type: 'transport' },
  { year: '1866', era: 'International', title: 'Bombay–London in 28 Days', detail: 'Overland route via Suez revolutionises imperial mail transit', icon: Globe, color: 'ink-charcoal', type: 'international' },
  { year: '1869', era: 'Transport', title: 'Suez Canal Opens', detail: 'Steamship transit cut to 14–21 days. P&O weekly sailings established', icon: Globe, color: 'antique-gold', type: 'transport' },
  { year: '1874', era: 'International', title: 'India Joins UPU', detail: 'Universal Postal Union membership — standardised international rates', icon: Globe, color: 'ink-charcoal', type: 'international' },
  { year: '1882', era: 'Services', title: 'Post Office Savings Bank', detail: 'Banking services through post offices — financial inclusion begins', icon: Building2, color: 'antique-gold', type: 'services' },
  { year: '1911', era: 'Airmail', title: "World's First Official Airmail", detail: 'Henri Pequet flies 6,500 letters Allahabad→Naini (10 km, 13 minutes)', icon: Plane, color: 'antique-gold', type: 'airmail' },
  { year: '1929', era: 'Airmail', title: 'Imperial Airways India–UK', detail: 'Regular airmail service London–Karachi–Delhi–Calcutta (7 days)', icon: Plane, color: 'antique-gold', type: 'airmail' },
  { year: '1937', era: 'Airmail', title: 'Empire Air Mail Scheme', detail: '1½ anna per ½ oz anywhere in British Empire. Flying boats on Indian rivers', icon: Plane, color: 'antique-gold', type: 'airmail' },
  { year: '1947', era: 'Independence', title: 'First Independence Stamps', detail: 'Ashoka Lion Capital 1½a, 3½a, 12a issued 21 Nov — sovereign identity', icon: Flag, color: 'postal-burgundy', type: 'independence' },
  { year: '1948', era: 'Independence', title: 'Gandhi Memorial Issue', detail: "Four stamps including iconic 10 Rupee — nation's grief in philately", icon: Award, color: 'postal-burgundy', type: 'independence' },
  { year: '1950', era: 'Independence', title: 'Republic Stamps', detail: 'Constitution adopted. Stamps drop "POSTAGE" — simply "INDIA"', icon: Flag, color: 'postal-burgundy', type: 'independence' },
  { year: '1972', era: 'Modern', title: 'PIN Codes Introduced', detail: "Six-digit Postal Index Numbers (15 Aug) — Shriram Bhikaji Velankar's system", icon: Hash, color: 'antique-gold', type: 'modern' },
  { year: '1986', era: 'Modern', title: 'Speed Post Launched', detail: 'Domestic express service begins — 24 major cities initially', icon: Zap, color: 'postal-burgundy', type: 'modern' },
  { year: '2000', era: 'Modern', title: 'Project Arrow', detail: 'Modernisation of 1,000+ post offices — tech, infrastructure, citizen-centric', icon: Building2, color: 'ink-charcoal', type: 'modern' },
  { year: '2013', era: 'Modern', title: 'ATM & Core Banking', detail: 'Post office ATMs, CBS — any office, any account banking', icon: Building2, color: 'ink-charcoal', type: 'modern' },
  { year: '2016', era: 'Modern', title: 'DARPAN Digitalisation', detail: '1.3 lakh branch offices digitised — Rural ICT transformation', icon: Users, color: 'antique-gold', type: 'modern' },
  { year: '2018', era: 'Modern', title: 'IPPB Launched', detail: 'India Post Payments Bank — 7+ crore accounts, 1.6L postmen as correspondents', icon: Building2, color: 'postal-burgundy', type: 'modern' },
  { year: '2024', era: 'Modern', title: 'Digital Future', detail: 'Drone delivery trials, AI sorting, blockchain tracking, ONDC logistics', icon: Zap, color: 'antique-gold', type: 'modern' },
]

const eraOrder = ['Ancient', 'Colonial', 'Philatelic', 'Transport', 'International', 'Services', 'Airmail', 'Independence', 'Modern']
const eraColors = {
  'Ancient': 'postal-burgundy',
  'Colonial': 'ink-charcoal',
  'Philatelic': 'postal-burgundy',
  'Transport': 'antique-gold',
  'International': 'ink-charcoal',
  'Services': 'antique-gold',
  'Airmail': 'antique-gold',
  'Independence': 'postal-burgundy',
  'Modern': 'postal-burgundy',
}

const eraIcons = {
  'Ancient': Feather,
  'Colonial': Building2,
  'Philatelic': Stamp,
  'Transport': Train,
  'International': Globe,
  'Services': Building2,
  'Airmail': Plane,
  'Independence': Flag,
  'Modern': Zap,
}

export default function Timeline() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Section header animation
      gsap.from('.timeline-heading .reveal-line', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.timeline-heading',
          start: 'top 80%',
        },
      })

      // Central line drawing animation
      gsap.fromTo('.timeline-central-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 85%',
            endTrigger: '.timeline-item:last-of-type',
            end: 'bottom 50%',
            scrub: 0.3,
            transformOrigin: 'top center',
          },
        }
      )

      // Measure the last 2024 marker and end the central line exactly there
      const timelineContainer = document.querySelector('.timeline-container')
      const lastTimelineItem = document.querySelector('.timeline-item:last-child')
      const lastYearMarker = lastTimelineItem?.querySelector('.year-badge')
      const timelineLine = document.querySelector('.timeline-central-line')

      if (timelineContainer && lastYearMarker && timelineLine) {
        const containerTop = timelineContainer.getBoundingClientRect().top
        const markerTop = lastYearMarker.getBoundingClientRect().top
        const markerCenter = markerTop - containerTop + (lastYearMarker.offsetHeight / 2)
        timelineLine.style.height = `${Math.max(0, markerCenter)}px`
      }

      // Timeline items - staggered entrance with scrub
      gsap.utils.toArray('.timeline-item').forEach((item, index) => {
        const isLeft = index % 2 === 0

        // Card entrance animation
        gsap.from(item.querySelector('.timeline-card'), {
          x: isLeft ? -100 : 100,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            end: 'top 30%',
            scrub: 0.5,
            toggleActions: 'play none none reverse',
          },
        })

        // Year badge animation
        gsap.from(item.querySelector('.year-badge'), {
          scale: 0,
          opacity: 0,
          duration: 0.8,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })

        // Connecting line to center
        gsap.fromTo(item.querySelector('.connector-line'),
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              end: 'top 40%',
              scrub: 0.5,
              transformOrigin: isLeft ? 'right center' : 'left center',
            },
          }
        )
      })

      // Era legend animation
      gsap.from('.era-legend-item', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.era-legend',
          start: 'top 90%',
        },
      })

      // Parallax background elements
      gsap.to('.timeline-bg-circle-1', {
        yPercent: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      gsap.to('.timeline-bg-circle-2', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="full-timeline" className="relative py-24 md:py-32 lg:py-40 pb-[20rem] md:pb-[24rem] paper-texture overflow-x-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="timeline-bg-circle-1 absolute top-20 left-10 w-72 h-72 border-2 border-antique-gold/20 rounded-full" />
        <div className="timeline-bg-circle-2 absolute bottom-20 right-10 w-48 h-48 border border-postal-burgundy/30 rotate-12" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-antique-gold/10 rounded-full opacity-50" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="timeline-heading text-center mb-16 lg:mb-20">
          <span className="archival-label inline-block mb-6 reveal-line">Complete Chronology · 1766–2024</span>
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-light text-ink-charcoal leading-tight">
            <span className="reveal-line block">INTERACTIVE</span>
            <span className="reveal-line block text-postal-burgundy">HISTORICAL TIMELINE</span>
          </h2>
          <div className="mt-8 flex justify-center">
            <div className="decorative-line" />
          </div>
          <p className="mt-8 max-w-2xl mx-auto font-inter text-lg text-ink-charcoal/60 reveal-line">
            Two and a half centuries of postal evolution — from Company monopoly to digital payments bank. Every milestone that shaped how a subcontinent communicates.
          </p>
        </div>

        {/* Timeline */}
        <div className="timeline-container relative">
          {/* Central line */}
          <div className="timeline-central-line absolute left-1/2 top-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-postal-burgundy via-antique-gold to-postal-burgundy origin-top" />

          <div className="relative space-y-10 lg:space-y-12">
            {timelineData.map((item, index) => {
              const isLeft = index % 2 === 0
              const Icon = item.icon
              const color = getColor(item.color)
              const colorRgba10 = getColorWithOpacity(item.color, 0.1)
              const colorRgba20 = getColorWithOpacity(item.color, 0.2)
              const colorRgba30 = getColorWithOpacity(item.color, 0.3)
              const colorRgba50 = getColorWithOpacity(item.color, 0.5)

              return (
                <article
                  key={`${item.year}-${item.title}`}
                  className="timeline-item relative lg:grid lg:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] lg:items-start"
                >
                  <div className="lg:col-start-2 lg:row-start-1 z-20 flex flex-col items-center lg:pt-3">
                    <div className="year-badge w-6 h-6 rounded-full border-4 border-parchment shadow-lg flex items-center justify-center" style={{ backgroundColor: colorRgba10, borderColor: colorRgba30 }} />
                    <span className="font-ibm-mono text-xs mt-1.5 whitespace-nowrap text-ink-charcoal" style={{ color }}>{item.year}</span>
                  </div>

                  <div className={`${isLeft ? 'lg:col-start-1 lg:row-start-1 lg:pr-8' : 'lg:col-start-3 lg:row-start-1 lg:pl-8'}`}>
                    <div className="timeline-card relative p-5 lg:p-6 bg-parchment group hover:border transition-colors duration-300 rounded-xl" style={{ borderColor: colorRgba30, borderWidth: '1px' }}>
                      <div className={`flex items-center gap-2 mb-3 ${isLeft ? 'lg:justify-end' : ''}`}>
                        {isLeft && <span className="archival-label" style={{ color }}>{item.era}</span>}
                        <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                        {!isLeft && <span className="archival-label" style={{ color }}>{item.era}</span>}
                      </div>

                      <div className={`flex items-start gap-3 mb-2.5 ${isLeft ? 'lg:flex-row-reverse' : ''}`}>
                        <div className="w-10 h-10 flex-shrink-0 rounded-lg flex items-center justify-center" style={{ backgroundColor: colorRgba10, borderColor: colorRgba30, borderWidth: '1px' }}>
                          <Icon className="w-5 h-5" style={{ color }} />
                        </div>
                        <h3 className={`font-cormorant text-lg lg:text-xl font-medium text-ink-charcoal leading-tight ${isLeft ? 'lg:text-right' : ''}`}>{item.title}</h3>
                      </div>

                      <p className={`font-inter text-sm lg:text-base text-ink-charcoal/80 leading-relaxed ${isLeft ? 'lg:text-right' : ''}`}>{item.detail}</p>

                      <div className="absolute bottom-0 left-6 right-6 h-[1px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" style={{ background: `linear-gradient(to right, transparent, ${colorRgba30}, transparent)` }} />
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* Era Legend */}
        <div className="era-legend mt-16 lg:mt-20">
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {eraOrder.map((era) => {
              const Icon = eraIcons[era]
              const colorKey = eraColors[era]
              const color = getColor(colorKey)
              return (
                <div key={era} className="era-legend-item px-4 py-2.5 bg-parchment border border-antique-gold/20 rounded-full hover:border-postal-burgundy/30 hover:bg-postal-burgundy/5 transition-all duration-300">
                  <Icon className="w-4 h-4" style={{ color }} />
                  <span className="font-inter text-sm font-medium text-ink-charcoal/80">{era}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}