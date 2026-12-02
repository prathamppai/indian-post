import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Stamp, Eye, Search, RotateCcw, ArrowRight, Award, Sparkles } from 'lucide-react'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

export default function ScindeDawk() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.scinde-heading .reveal-line', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.scinde-heading',
          start: 'top 80%',
        },
      })

      gsap.from('.scinde-main-image', {
        scale: 1.1,
        opacity: 0,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.scinde-showcase',
          start: 'top 80%',
        },
      })

      gsap.from('.scinde-detail-card', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.scinde-details',
          start: 'top 80%',
        },
      })

      gsap.from('.philatelic-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.philatelic-grid',
          start: 'top 85%',
        },
      })

      // Stamp impression animation on scroll
      gsap.to('.scinde-stamp-large', {
        rotation: 360,
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const stampDetails = [
    {
      label: 'Issue Date',
      value: '1 July 1852',
      icon: Stamp,
    },
    {
      label: 'Region',
      value: 'Sindh (Scinde)',
      icon: Award,
    },
    {
      label: 'Denomination',
      value: '½ Anna',
      icon: Sparkles,
    },
    {
      label: 'Design',
      value: 'Circular, embossed',
      icon: RotateCcw,
    },
    {
      label: 'Colour',
      value: 'Red on white / Blue on white',
      icon: Eye,
    },
    {
      label: 'Printing',
      value: 'Embossed on paper, no gum',
      icon: Search,
    },
  ]

  const philatelicFacts = [
    {
      title: 'Asia\'s First Stamp',
      detail: 'Precedes the first all-India issues by two years. Only the Scinde Dawk and the 1851 Austrian Lombardy-Venetia issues compete for earliest in Asia.',
      icon: Award,
    },
    {
      title: 'Unique Embossing',
      detail: 'Each stamp was individually embossed by hand press — no two are exactly alike. The circular design with "SCINDE DISTRICT DAWK" and the merchant\'s mark is distinctive.',
      icon: RotateCcw,
    },
    {
      title: 'No Gum, No Perforation',
      detail: 'Issued without adhesive gum — users applied their own paste. Imperforate, cut to shape. The red and blue variants on white paper are the primary collectible types.',
      icon: Search,
    },
    {
      title: 'Extreme Rarity',
      detail: 'Genuine used examples on cover are exceptionally rare. The 1852 red on white is among the most sought-after Indian philatelic items. Forgeries abound — expertisation essential.',
      icon: Eye,
    },
  ]

  return (
    <section ref={sectionRef} id="scinde-dawk" className="relative py-24 md:py-32 lg:py-40 paper-texture">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 border-2 border-postal-burgundy/20 rounded-full" />
        <div className="absolute bottom-20 right-10 w-48 h-48 border border-antique-gold/30 rotate-12" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="scinde-heading text-center mb-16 lg:mb-20">
          <span className="archival-label inline-block mb-6 reveal-line">Philatelic Milestone · 1852</span>
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-light text-ink-charcoal leading-tight">
            <span className="reveal-line block">THE SCINDE</span>
            <span className="reveal-line block text-postal-burgundy">DAWK</span>
          </h2>
          <div className="mt-8 flex justify-center">
            <div className="decorative-line" />
          </div>
          <p className="mt-8 max-w-2xl mx-auto font-inter text-lg text-ink-charcoal/60 reveal-line">
            Asia's first adhesive postage stamp — a circular red emblem issued in Sindh that changed postal history forever. The dawn of modern philately in the subcontinent.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Main Stamp Showcase */}
          <div className="lg:col-span-7 scinde-showcase relative">
            <div className="relative aspect-[4/3] overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center bg-ink-charcoal/20 p-4 md:p-8">
                <div className="scinde-stamp-large relative max-w-[380px] max-h-[380px] w-full h-full stamp-impression">
                  <img
                    src="/Half_anna_red_Scinde_Dawk_wax_seal_-_NY2016_Rarities_Auction.jpg"
                    alt="Half anna red Scinde Dawk with wax seal - 1852 Asia's first postage stamp"
                    className="scinde-main-image w-full h-full object-contain bg-white rounded-lg shadow-2xl"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Corner decorations */}
              <div className="absolute top-6 left-6 w-24 h-24 border-t-2 border-l-2 border-antique-gold/40" />
              <div className="absolute bottom-6 right-6 w-24 h-24 border-b-2 border-r-2 border-antique-gold/40" />
            </div>

            {/* Caption */}
            <div className="mt-6 flex items-start gap-4">
              <div className="w-12 h-12 flex-shrink-0 bg-postal-burgundy/10 border border-postal-burgundy/20 rounded-lg flex items-center justify-center">
                <Stamp className="w-6 h-6 text-postal-burgundy" />
              </div>
              <div>
                <p className="archival-label mb-1">Figure: Half Anna Red Scinde Dawk (1852) with Wax Seal</p>
                <p className="font-inter text-sm text-ink-charcoal/60 leading-relaxed">
                  The iconic circular embossed stamp — red on white paper, accompanied by a red wax seal impression. This specimen from the NY2016 Rarities Auction represents one of the finest known examples. The merchant's mark (merchant's chop) at centre identifies the issuing authority.
                </p>
              </div>
            </div>
          </div>

          {/* Details Column */}
          <div className="scinde-details lg:col-span-5 space-y-8">
            {/* Technical Specifications */}
            <div className="sticky top-32 lg:top-40 space-y-6 max-h-[calc(100vh-10rem)] overflow-y-auto">
              <div className="bg-parchment border border-antique-gold/20 p-6">
                <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-6 flex items-center gap-2">
                  <Stamp className="w-6 h-6 text-postal-burgundy" />
                  Technical Specifications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {stampDetails.map((detail, index) => (
                    <div key={detail.label} className="scinde-detail-card p-4 bg-ink-charcoal/5 border border-ink-charcoal/10 relative overflow-hidden group">
                      <div className="flex items-center gap-3 mb-2">
                        <detail.icon className="w-5 h-5 text-postal-burgundy" />
                        <span className="archival-label text-postal-burgundy">{detail.label}</span>
                      </div>
                      <p className="font-inter text-sm font-medium text-ink-charcoal">{detail.value}</p>
                      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-postal-burgundy/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Historical Context */}
              <div className="bg-ink-charcoal/95 border border-antique-gold/30 p-6 relative overflow-hidden">
                <div className="absolute top-4 right-4 w-16 h-16 border border-antique-gold/20 rounded-full opacity-50" />
                <div className="relative z-10">
                  <p className="archival-label text-antique-gold/70 mb-3">Historical Significance</p>
                  <h3 className="font-cormorant text-2xl font-light text-parchment mb-4">
                    Sir Bartle Frere's Innovation
                  </h3>
                  <p className="font-inter text-parchment/70 leading-relaxed mb-4">
                    As Chief Commissioner of Sindh, Sir Bartle Frere introduced the Scinde Dawk inspired by the British Penny Black. The circular design bore the East India Company's merchant mark — a heart-shaped symbol with "EIC" — surrounded by "SCINDE DISTRICT DAWK".
                  </p>
                  <p className="font-inter text-parchment/70 leading-relaxed mb-4">
                    The stamps were printed by De La Rue in London using embossing presses. Two colours were produced: red (for ordinary letters) and blue (for official mail). They remained valid until the all-India issues of 1854 superseded them.
                  </p>
                  <a href="#stamps" className="inline-flex items-center gap-2 font-inter text-sm font-medium text-antique-gold hover:text-antique-gold/70 transition-colors">
                    View All-India Stamps of 1854
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Philatelic Facts */}
              <div>
                <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-6 flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-antique-gold" />
                  Philatelic Notes
                </h3>
                <div className="philatelic-grid grid gap-4">
                  {philatelicFacts.map((fact, index) => (
                    <div key={fact.title} className="philatelic-card p-4 bg-parchment border border-antique-gold/20 relative overflow-hidden group">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 flex-shrink-0 bg-antique-gold/10 border border-antique-gold/30 rounded-lg flex items-center justify-center group-hover:bg-antique-gold/20 transition-colors">
                          <fact.icon className="w-5 h-5 text-antique-gold" />
                        </div>
                        <div>
                          <h4 className="font-inter text-sm font-medium text-ink-charcoal mb-1">{fact.title}</h4>
                          <p className="font-inter text-xs text-ink-charcoal/60">{fact.detail}</p>
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-antique-gold/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}