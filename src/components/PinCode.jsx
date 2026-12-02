import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Hash, MapPin, Search, Target, ArrowRight, Layers, Zap } from 'lucide-react'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

export default function PinCode() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pin-heading .reveal-line', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pin-heading',
          start: 'top 80%',
        },
      })

      gsap.from('.pin-visual-card', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pin-visuals',
          start: 'top 80%',
        },
      })

      gsap.from('.pin-breakdown .digit', {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.pin-breakdown',
          start: 'top 85%',
        },
      })

      gsap.from('.impact-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.impact-grid',
          start: 'top 85%',
        },
      })

      gsap.from('.zone-card', {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.zones-grid',
          start: 'top 85%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const pinDigits = [
    { position: 1, name: 'Region', detail: 'One of 9 postal zones (1–8 geographical + 1 Army Postal Service)' },
    { position: 2, name: 'Sub-region', detail: 'Postal circle within the zone (e.g., Delhi, Mumbai, Chennai circles)' },
    { position: 3, name: 'Sorting District', detail: 'Revenue district headquarters where mail is sorted for distribution' },
    { position: 4, name: 'Service Route', detail: 'Specific delivery route served by a head post office' },
    { position: 5, name: 'Delivery Office', detail: 'Individual post office (delivery or branch) — final destination' },
    { position: 6, name: 'Delivery Office', detail: 'Specific delivery post office within the route' },
  ]

  const impacts = [
    { title: 'Sorting Automation', icon: Zap, detail: 'Enabled mechanised sorting — machines read PIN codes optically, processing millions of letters per hour.' },
    { title: 'Error Reduction', icon: Target, detail: 'Eliminated ambiguity in similar-sounding place names — no more "Krishnanagar" vs "Krishnagiri" confusion.' },
    { title: 'Speed Gains', icon: Search, detail: 'Transit time reduced by 30–50% — mail reaches destination in days instead of weeks.' },
    { title: 'E-commerce Foundation', icon: Layers, detail: 'PIN codes became the backbone of logistics — enabling modern delivery networks and digital commerce.' },
    { title: 'Administrative Tool', icon: MapPin, detail: 'Government schemes, census, electoral rolls — PIN codes standardised geographic referencing.' },
    { title: 'Global Integration', icon: Hash, detail: 'Aligned India with international postal standards — seamless cross-border mail processing.' },
  ]

  const zoneColors = {
    'postal-burgundy': '#762D2B',
    'ink-charcoal': '#29251F',
    'antique-gold': '#B68B52',
  }

  const zones = [
    { code: '1', name: 'North', states: 'Delhi, Haryana, Punjab, HP, J&K, Ladakh, Chandigarh', color: '#762D2B' },
    { code: '2', name: 'North Central', states: 'UP, Uttarakhand', color: '#29251F' },
    { code: '3', name: 'West', states: 'Rajasthan, Gujarat, Daman & Diu, Dadra & Nagar Haveli', color: '#B68B52' },
    { code: '4', name: 'Central', states: 'MP, Chhattisgarh', color: '#762D2B' },
    { code: '5', name: 'South', states: 'AP, Telangana, Karnataka, Tamil Nadu, Kerala, Puducherry, Lakshadweep', color: '#29251F' },
    { code: '6', name: 'East', states: 'Bihar, Jharkhand, Odisha, West Bengal, A&N Islands', color: '#B68B52' },
    { code: '7', name: 'North East', states: 'Assam, NE states, Sikkim', color: '#762D2B' },
    { code: '8', name: 'East Central', states: 'Maharashtra, Goa', color: '#29251F' },
    { code: '9', name: 'Army Postal Service', states: 'Defence forces worldwide', color: '#B68B52' },
  ]

  return (
    <section ref={sectionRef} id="pin-code" className="relative py-24 md:py-32 lg:py-40 paper-texture">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 border-2 border-antique-gold/20 rounded-full" />
        <div className="absolute bottom-20 right-10 w-48 h-48 border border-postal-burgundy/30 rotate-12" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="pin-heading text-center mb-16 lg:mb-20">
          <span className="archival-label inline-block mb-6 reveal-line">Systematic Addressing · 1972</span>
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-light text-ink-charcoal leading-tight">
            <span className="reveal-line block">THE PIN CODE</span>
            <span className="reveal-line block text-postal-burgundy">REVOLUTION</span>
          </h2>
          <div className="mt-8 flex justify-center">
            <div className="decorative-line"></div>
          </div>
          <p className="mt-8 max-w-2xl mx-auto font-inter text-lg text-ink-charcoal/60 reveal-line">
            15 August 1972 — Shriram Bhikaji Velankar gifts India a six-digit code. Chaos becomes order. Every village, every lane, every door finds its precise place in the postal universe.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="pin-visuals grid md:grid-cols-2 gap-6 mb-10">
              <div className="pin-visual-card relative bg-parchment border border-antique-gold/20 overflow-hidden group">
                <div className="aspect-square relative flex items-center justify-center bg-ink-charcoal/10">
                  <div className="text-center">
                    <p className="font-cormorant text-6xl md:text-8xl font-bold text-postal-burgundy tracking-widest font-ibm-mono">1 1 0 0 0 1</p>
                    <p className="font-inter text-sm text-ink-charcoal/50 mt-2">Connaught Place, New Delhi</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink-charcoal/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="p-4">
                  <p className="archival-label text-postal-burgundy">Live Example</p>
                </div>
              </div>

              <div className="pin-visual-card relative bg-parchment border border-antique-gold/20 overflow-hidden group">
                <div className="aspect-square relative flex items-center justify-center bg-ink-charcoal/10">
                  <div className="text-center">
                    <p className="font-cormorant text-6xl md:text-8xl font-bold text-ink-charcoal tracking-widest font-ibm-mono">4 0 0 0 0 1</p>
                    <p className="font-inter text-sm text-ink-charcoal/50 mt-2">Mumbai GPO, Maharashtra</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink-charcoal/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="p-4">
                  <p className="archival-label text-ink-charcoal">Live Example</p>
                </div>
              </div>
            </div>

            <div className="pin-breakdown bg-ink-charcoal/95 border border-antique-gold/30 p-6 lg:p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4 w-16 h-16 border border-antique-gold/20 rounded-full opacity-50" />
              <div className="relative z-10 mb-6">
                <p className="archival-label text-antique-gold/70 mb-2">Anatomy of a PIN</p>
                <h3 className="font-cormorant text-2xl font-light text-parchment">Six Digits, Six Layers of Precision</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {pinDigits.map((digit) => (
                  <div key={digit.position} className="digit relative text-center p-4 bg-parchment/10 border border-antique-gold/20 group">
                    <div className="w-14 h-14 mx-auto mb-3 bg-postal-burgundy/20 border border-postal-burgundy/30 rounded-full flex items-center justify-center group-hover:bg-postal-burgundy/30 transition-colors">
                      <span className="font-cormorant text-2xl font-bold text-postal-burgundy font-ibm-mono">{digit.position}</span>
                    </div>
                    <h4 className="font-inter text-sm font-medium text-parchment mb-1">{digit.name}</h4>
                    <p className="font-inter text-xs text-antique-gold/60">{digit.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 sticky top-32 space-y-8">
            <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-6 flex items-center gap-2">
              <Zap className="w-6 h-6 text-antique-gold" />
              Transformative Impact
            </h3>
            <div className="impact-grid space-y-4">
              {impacts.map((impact, index) => (
                <div key={impact.title} className="impact-card p-4 bg-parchment border border-antique-gold/20 relative overflow-hidden group">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 flex-shrink-0 bg-antique-gold/10 border border-antique-gold/30 rounded-lg flex items-center justify-center group-hover:bg-antique-gold/20 transition-colors">
                      <impact.icon className="w-5 h-5 text-antique-gold" />
                    </div>
                    <div>
                      <h4 className="font-inter text-sm font-medium text-ink-charcoal mb-1">{impact.title}</h4>
                      <p className="font-inter text-xs text-ink-charcoal/60">{impact.detail}</p>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-antique-gold/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-antique-gold/20">
              <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-6 flex items-center gap-2">
                <Layers className="w-6 h-6 text-postal-burgundy" />
                India's 9 Postal Zones
              </h3>
              <div className="zones-grid space-y-3">
                {zones.map((zone) => (
                  <div key={zone.code} className="zone-card p-4 bg-parchment border border-antique-gold/20 relative overflow-hidden group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 flex-shrink-0 rounded-lg flex items-center justify-center group-hover:bg-[color-mix(in_srgb,var(--zone-color)_20%,transparent)] transition-colors" style={{ backgroundColor: `${zone.color}1A`, borderColor: `${zone.color}4D` }}>
                        <span className="font-cormorant text-xl font-bold font-ibm-mono" style={{ color: zone.color }}>{zone.code}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-inter text-sm font-medium text-ink-charcoal mb-1">{zone.name}</h4>
                        <p className="font-inter text-xs text-ink-charcoal/60 truncate">{zone.states}</p>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[1px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" style={{ background: `linear-gradient(to right, transparent, ${zone.color}4D, transparent)` }} />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 p-6 bg-ink-charcoal/95 border border-antique-gold/30 relative overflow-hidden">
              <div className="absolute top-4 right-4 w-16 h-16 border border-antique-gold/20 rounded-full opacity-50" />
              <div className="relative z-10">
                <p className="archival-label text-antique-gold/70 mb-3">Next: The Modern Era</p>
                <h3 className="font-cormorant text-2xl font-light text-parchment mb-3">
                  Speed Post, Digital, Payments Bank
                </h3>
                <p className="font-inter text-parchment/70 leading-relaxed mb-4">
                  From 1986 Speed Post to 2018 India Post Payments Bank — the network reinvents itself for a digital India while keeping its universal service promise.
                </p>
                <a href="#modern" className="inline-flex items-center gap-2 font-inter text-sm font-medium text-antique-gold hover:text-antique-gold/70 transition-colors">
                  Explore Modern India Post
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
