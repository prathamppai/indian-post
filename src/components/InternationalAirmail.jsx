import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Plane, Globe, Mail, MapPin, Clock, ArrowRight, Ship, Anchor } from 'lucide-react'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

export default function InternationalAirmail() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.international-heading .reveal-line', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.international-heading',
          start: 'top 80%',
        },
      })

      gsap.from('.era-panel', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.eras-container',
          start: 'top 80%',
        },
      })

      gsap.from('.mail-image-wrapper', {
        x: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.mail-visual',
          start: 'top 80%',
        },
      })

      gsap.to('.mail-main-image', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      gsap.from('.route-card', {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.routes-grid',
          start: 'top 85%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const eraColors = {
    'postal-burgundy': '#762D2B',
    'ink-charcoal': '#29251F',
    'antique-gold': '#B68B52',
  }

  const eras = [
    {
      id: 'overland',
      title: 'Overland Routes',
      period: '1830s–1869',
      description: 'Before Suez, mail travelled overland via Egypt — the "Overland Route" from Bombay to Alexandria, then by steamer to Europe. 28–40 days transit.',
      image: '/1866_Bombay_to_London_28_days.jpg',
      icon: Ship,
      color: '#29251F',
      stats: [
        { label: 'Bombay–London', value: '28–40 days' },
        { label: 'Via Suez', value: 'Overland + Sea' },
        { label: 'Key Port', value: 'Alexandria' },
      ],
    },
    {
      id: 'suez',
      title: 'Suez Canal Era',
      period: '1869–1910',
      description: 'Suez Canal opening (1869) revolutionised imperial mail. Steamship lines (P&O, British India Steam Navigation) cut transit to 14–21 days. Regular weekly sailings.',
      image: '/1866_Bombay_to_London_28_days.jpg',
      icon: Anchor,
      color: '#762D2B',
      stats: [
        { label: 'Bombay–London', value: '14–21 days' },
        { label: 'Weekly Sailings', value: 'P&O Line' },
        { label: 'Sorting at Sea', value: 'Ship Letter Offices' },
      ],
    },
    {
      id: 'airmail',
      title: 'First Airmail',
      period: '1911–1930',
      description: "18 February 1911: Henri Pequet flies 6,500 letters Allahabad→Naini (10 km) — world's first official airmail. Regular airmail services begin 1920s. Imperial Airways connects India to UK by 1929.",
      image: '/Allahabad_airmail1911.jpg',
      icon: Plane,
      color: '#B68B52',
      stats: [
        { label: 'First Flight', value: '18 Feb 1911' },
        { label: 'Distance', value: '10 km' },
        { label: 'Letters Carried', value: '6,500' },
      ],
    },
    {
      id: 'empire-airmail',
      title: 'Empire Airmail Scheme',
      period: '1930–1939',
      description: 'All-India airmail network links major cities. Empire Air Mail Scheme (1937) offers 1½ anna per ½ oz to anywhere in British Empire. Flying boats land on Indian rivers and lakes.',
      image: '/Allahabad_airmail1911.jpg',
      icon: Globe,
      color: '#29251F',
      stats: [
        { label: 'Rate', value: '1½ anna/½ oz' },
        { label: 'Network', value: 'All major cities' },
        { label: 'Aircraft', value: 'Flying boats' },
      ],
    },
  ]

  const historicRoutes = [
    { from: 'Bombay', to: 'London', via: 'Suez / Overland', era: '1830–1914', time: '14–40 days', type: 'sea' },
    { from: 'Calcutta', to: 'London', via: 'Suez / Cape', era: '1850–1914', time: '21–45 days', type: 'sea' },
    { from: 'Madras', to: 'Singapore', via: 'Straits Settlements', era: '1860–1940', time: '7–10 days', type: 'sea' },
    { from: 'Allahabad', to: 'Naini', via: 'First Airmail', era: '1911', time: '13 minutes', type: 'air' },
    { from: 'Karachi', to: 'London', via: 'Imperial Airways', era: '1929–1939', time: '7 days', type: 'air' },
    { from: 'Calcutta', to: 'Rangoon', via: 'Empire Airmail', era: '1935–1942', time: '1 day', type: 'air' },
  ]

  return (
    <section ref={sectionRef} id="international" className="relative py-24 md:py-32 lg:py-40 paper-texture">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 border-2 border-antique-gold/20 rounded-full" />
        <div className="absolute bottom-20 left-10 w-48 h-48 border border-postal-burgundy/30 rotate-12" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="international-heading text-center mb-16 lg:mb-20">
          <span className="archival-label inline-block mb-6 reveal-line">Global Connections · 1830–1940</span>
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-light text-ink-charcoal leading-tight">
            <span className="reveal-line block">INTERNATIONAL MAIL</span>
            <span className="reveal-line block text-postal-burgundy">& AIRMAIL</span>
          </h2>
          <div className="mt-8 flex justify-center">
            <div className="decorative-line" />
          </div>
          <p className="mt-8 max-w-2xl mx-auto font-inter text-lg text-ink-charcoal/60 reveal-line">
            From camel caravans to flying boats — the story of how India's mail bridged oceans and continents, shrinking the world letter by letter.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Visual Column - Era Panels */}
          <div className="lg:col-span-7">
            <div className="eras-container space-y-8">
              {eras.map((era, index) => (
                <article
                  key={era.id}
                  className="era-panel relative bg-parchment border border-antique-gold/20 overflow-hidden group"
                >
                  <div className="grid md:grid-cols-12 gap-0">
                    {/* Image */}
                    <div className="md:col-span-5 mail-visual relative">
                      <div className="mail-image-wrapper relative aspect-[3/4] overflow-hidden">
                        <img
                          src={era.image}
                          alt={era.title}
                          className="w-full h-full object-cover mail-main-image"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink-charcoal/50 via-transparent to-transparent" />

                        {/* Era badge */}
                        <div className="absolute top-4 left-4 z-10">
                          <span className="archival-label px-3 py-1 bg-ink-charcoal/90 backdrop-blur-sm rounded-full" style={{ borderColor: `${era.color}4D`, color: era.color }}>
                            {era.period}
                          </span>
                        </div>

                        {/* Icon */}
                        <div className="absolute top-4 right-4 z-10">
                          <div className="w-12 h-12 bg-parchment/90 backdrop-blur-sm rounded-full flex items-center justify-center" style={{ borderColor: `${era.color}4D` }}>
                            <era.icon className="w-6 h-6" style={{ color: era.color }} />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="md:col-span-7 p-6 lg:p-8">
                      <h3 className="font-cormorant text-2xl md:text-3xl font-light text-ink-charcoal mb-3 transition-colors group-hover:text-[color:var(--era-color)]" style={{ '--era-color': era.color }}>
                        {era.title}
                      </h3>
                      <p className="font-inter text-base text-ink-charcoal/70 leading-relaxed mb-6">{era.description}</p>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-antique-gold/20">
                        {era.stats.map((stat, i) => (
                          <div key={i} className="text-center">
                            <p className="font-cormorant text-xl font-semibold" style={{ color: era.color }}>{stat.value}</p>
                            <p className="font-ibm-mono text-xs text-ink-charcoal/50">{stat.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Decorative line */}
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" style={{ background: `linear-gradient(to right, transparent, ${era.color}, transparent)` }} />
                </article>
              ))}
            </div>
          </div>

          {/* Routes Column */}
          <div className="lg:col-span-5 sticky top-32">
            <div className="bg-ink-charcoal/95 border border-antique-gold/30 p-6 relative overflow-hidden">
              <div className="absolute top-4 right-4 w-16 h-16 border border-antique-gold/20 rounded-full opacity-50" />
              <div className="relative z-10">
                <h3 className="font-cormorant text-2xl font-light text-parchment mb-6 flex items-center gap-2">
                  <Globe className="w-6 h-6 text-antique-gold" />
                  Historic Mail Routes
                </h3>

                <div className="routes-grid space-y-4">
                  {historicRoutes.map((route, index) => (
                    <div
                      key={index}
                      className="route-card p-4 bg-parchment/10 border border-antique-gold/20 relative overflow-hidden group"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 flex-shrink-0 rounded-lg flex items-center justify-center ${
                          route.type === 'air'
                            ? 'bg-antique-gold/20 border border-antique-gold/30'
                            : 'bg-postal-burgundy/20 border border-postal-burgundy/30'
                        }`}>
                          {route.type === 'air' ? <Plane className="w-5 h-5 text-antique-gold" /> : <Ship className="w-5 h-5 text-postal-burgundy" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-inter text-sm font-medium text-parchment">{route.from}</span>
                            <span className="text-antique-gold/60">{route.type === 'air' ? '✈' : '⟶'}</span>
                            <span className="font-inter text-sm font-medium text-parchment">{route.to}</span>
                          </div>
                          <div className="flex items-center gap-3 mt-1 text-xs">
                            <span className="text-antique-gold/60 font-ibm-mono">{route.via}</span>
                            <span className="text-antique-gold/40">•</span>
                            <span className="text-antique-gold/50 font-ibm-mono">{route.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className="absolute top-0 right-0 w-20 text-right text-xs text-antique-gold/40 font-ibm-mono">{route.era}</div>
                      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-antique-gold/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    </div>
                  ))}
                </div>

                {/* Transition to Independence */}
                <div className="mt-8 pt-6 border-t border-antique-gold/20">
                  <p className="archival-label text-antique-gold/70 mb-3">Next: A Nation's Identity</p>
                  <h3 className="font-cormorant text-2xl font-light text-parchment mb-3">
                    Independent India's First Stamps
              </h3>
                  <p className="font-inter text-parchment/70 leading-relaxed mb-4">
                    August 1947 — the Ashoka Lion capital announces a sovereign postal identity. The first stamps of free India carry the emblem of a civilisation reborn.
                  </p>
                  <a href="#independence" className="inline-flex items-center gap-2 font-inter text-sm font-medium text-antique-gold hover:text-antique-gold/70 transition-colors">
                    Explore Independence Era
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}