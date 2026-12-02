import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Train, Mail, MapPin, Clock, ArrowRight, RotateCcw, Package } from 'lucide-react'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

export default function RailwayMail() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.railway-heading .reveal-line', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.railway-heading',
          start: 'top 80%',
        },
      })

      gsap.from('.railway-image-wrapper', {
        x: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.railway-visual',
          start: 'top 80%',
        },
      })

      gsap.to('.railway-main-image', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      gsap.from('.tpo-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.tpo-grid',
          start: 'top 85%',
        },
      })

      gsap.from('.route-item', {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.routes-list',
          start: 'top 85%',
        },
      })

      gsap.from('.stat-circle', {
        scale: 0,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.railway-stats',
          start: 'top 85%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const tpoFeatures = [
    {
      title: 'Sorting in Motion',
      detail: 'Clerks sorted mail while the train moved — "Travelling Post Offices" (TPOs) turned transit time into productive sorting time.',
      icon: RotateCcw,
    },
    {
      title: 'Letter Boxes on Trains',
      detail: 'Passengers could post letters directly into train letter boxes, collected and sorted before the next station.',
      icon: Mail,
    },
    {
      title: 'Parcel & Newspaper Vans',
      detail: 'Dedicated vans for parcels and newspapers — the logistical backbone of information and goods distribution.',
      icon: Package,
    },
    {
      title: 'Night Mail Priority',
      detail: 'Overnight trains carried the most urgent mail — the "Night Mail" became legendary for speed and reliability.',
      icon: Clock,
    },
    {
      title: 'RMS Cancellations',
      detail: 'Distinctive "RMS" (Railway Mail Service) postmarks and sorting marks — prized by philatelists today.',
      icon: MapPin,
    },
    {
      title: 'National Network',
      detail: 'By 1930, over 40,000 route miles connected every major city — the world\'s largest railway mail network.',
      icon: Train,
    },
  ]

  const majorRoutes = [
    { from: 'Calcutta', to: 'Delhi', via: 'via Mughalsarai', distance: '900 miles', time: '24 hrs', period: '1864–Present' },
    { from: 'Bombay', to: 'Calcutta', via: 'via Nagpur', distance: '1,200 miles', time: '36 hrs', period: '1870–Present' },
    { from: 'Madras', to: 'Delhi', via: 'via Bombay', distance: '1,400 miles', time: '42 hrs', period: '1871–Present' },
    { from: 'Lahore', to: 'Calcutta', via: 'via Delhi', distance: '1,100 miles', time: '30 hrs', period: '1880–1947' },
    { from: 'Karachi', to: 'Peshawar', via: 'via Lahore', distance: '950 miles', time: '26 hrs', period: '1886–1947' },
  ]

  const stats = [
    { value: '40,000+', label: 'Route Miles (1930)' },
    { value: '2,000+', label: 'TPO Carriages' },
    { value: '1M+', label: 'Letters Sorted Daily' },
    { value: '100+', label: 'Years of Service' },
  ]

  return (
    <section ref={sectionRef} id="railway" className="relative py-24 md:py-32 lg:py-40 paper-texture">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 border-2 border-ink-charcoal/20 rounded-full" />
        <div className="absolute bottom-20 right-10 w-48 h-48 border border-postal-burgundy/30 rotate-12" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="railway-heading text-center mb-16 lg:mb-20">
          <span className="archival-label inline-block mb-6 reveal-line">Transportation Revolution · 1860–1970</span>
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-light text-ink-charcoal leading-tight">
            <span className="reveal-line block">RAILWAY MAIL</span>
            <span className="reveal-line block text-postal-burgundy">SERVICE</span>
          </h2>
          <div className="mt-8 flex justify-center">
            <div className="decorative-line" />
          </div>
          <p className="mt-8 max-w-2xl mx-auto font-inter text-lg text-ink-charcoal/60 reveal-line">
            The iron road transformed mail from weeks to days. Travelling Post Offices turned trains into mobile sorting centres — the greatest acceleration in Indian postal history.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Visual Column */}
          <div className="lg:col-span-7 railway-visual relative">
            <div className="railway-image-wrapper relative aspect-[4/3] overflow-hidden">
              <img
                src="/railwam%20mail.jpg"
                alt="Railway Mail Service - Travelling Post Office sorting carriage"
                className="w-full h-full object-cover railway-main-image"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-charcoal/50 via-transparent to-transparent" />

              <div className="absolute top-6 left-6 w-24 h-24 border-t-2 border-l-2 border-antique-gold/40" />
              <div className="absolute bottom-6 right-6 w-24 h-24 border-b-2 border-r-2 border-antique-gold/40" />
            </div>

            {/* Caption */}
            <div className="mt-6 flex items-start gap-4">
              <div className="w-12 h-12 flex-shrink-0 bg-ink-charcoal/10 border border-ink-charcoal/20 rounded-lg flex items-center justify-center">
                <Train className="w-6 h-6 text-ink-charcoal" />
              </div>
              <div>
                <p className="archival-label mb-1">Figure: Railway Mail Service Sorting Van</p>
                <p className="font-inter text-sm text-ink-charcoal/60 leading-relaxed">
                  Interior of a Travelling Post Office (TPO) sorting van. Clerks worked in cramped conditions, sorting thousands of letters per journey. The distinctive RMS cancellations applied here are among the most collected Indian postmarks.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="railway-stats mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="stat-circle relative text-center p-4 bg-parchment border border-antique-gold/20 group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-antique-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <p className="font-cormorant text-3xl md:text-4xl font-semibold text-postal-burgundy relative z-10">{stat.value}</p>
                  <p className="font-inter text-sm text-ink-charcoal/60 relative z-10">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-5 space-y-8">
            {/* TPO Features */}
            <div className="sticky top-32 space-y-6">
              <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-6 flex items-center gap-2">
                <Train className="w-6 h-6 text-postal-burgundy" />
                Travelling Post Office Features
              </h3>
              <div className="tpo-grid space-y-4">
                {tpoFeatures.map((feature, index) => (
                  <div key={feature.title} className="tpo-card p-4 bg-parchment border border-antique-gold/20 relative overflow-hidden group">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 flex-shrink-0 bg-postal-burgundy/10 border border-postal-burgundy/20 rounded-lg flex items-center justify-center group-hover:bg-postal-burgundy/20 transition-colors">
                        <feature.icon className="w-5 h-5 text-postal-burgundy" />
                      </div>
                      <div>
                        <h4 className="font-inter text-sm font-medium text-ink-charcoal mb-1">{feature.title}</h4>
                        <p className="font-inter text-xs text-ink-charcoal/60">{feature.detail}</p>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-postal-burgundy/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </div>
                ))}
              </div>

              {/* Major Routes */}
              <div className="pt-6 border-t border-antique-gold/20">
                <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-6 flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-antique-gold" />
                  Major RMS Routes
                </h3>
                <div className="routes-list space-y-4">
                  {majorRoutes.map((route, index) => (
                    <div key={index} className="route-item p-4 bg-ink-charcoal/5 border border-ink-charcoal/10 relative overflow-hidden group">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-postal-burgundy/10 border border-postal-burgundy/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <Train className="w-4 h-4 text-postal-burgundy" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-inter text-sm font-medium text-parchment">{route.from}</span>
                            <span className="text-antique-gold/60">→</span>
                            <span className="font-inter text-sm font-medium text-parchment">{route.to}</span>
                            <span className="text-antique-gold/40 text-xs">({route.via})</span>
                          </div>
                          <div className="flex items-center gap-4 mt-1 text-xs text-antique-gold/60 font-ibm-mono">
                            <span>{route.distance}</span>
                            <span>•</span>
                            <span>{route.time}</span>
                            <span>•</span>
                            <span>{route.period}</span>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-postal-burgundy/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Transition */}
              <div className="mt-8 p-6 bg-postal-burgundy/10 border border-postal-burgundy/30 relative overflow-hidden">
                <div className="absolute top-4 right-4 w-12 h-12 border-2 border-postal-burgundy/30 rounded-full flex items-center justify-center opacity-50">
                  <Mail className="w-6 h-6 text-postal-burgundy/50" />
                </div>
                <div className="relative z-10">
                  <p className="archival-label text-postal-burgundy mb-3">Next: Wings Over India</p>
                  <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-3">
                    The World's First Official Airmail
              </h3>
                  <p className="font-inter text-ink-charcoal/70 leading-relaxed mb-4">
                    18 February 1911 — Henri Pequet flies 6,500 letters from Allahabad to Naini. Aviation meets post, shrinking the subcontinent further.
                  </p>
                  <a href="#airmail" className="inline-flex items-center gap-2 font-inter text-sm font-medium text-postal-burgundy hover:text-postal-burgundy/70 transition-colors">
                    Explore Airmail History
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