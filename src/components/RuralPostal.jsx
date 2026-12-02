import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Mail, Users, Home, Heart, ArrowRight, Package, Truck } from 'lucide-react'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

export default function RuralPostal() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.rural-heading .reveal-line', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.rural-heading',
          start: 'top 80%',
        },
      })

      gsap.from('.rural-image-wrapper', {
        x: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.rural-visual',
          start: 'top 80%',
        },
      })

      gsap.to('.rural-main-image', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      gsap.from('.service-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 85%',
        },
      })

      gsap.from('.stat-item-rural', {
        scale: 0,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.rural-stats',
          start: 'top 85%',
        },
      })

      gsap.from('.postman-story', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.postman-story',
          start: 'top 85%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const services = [
    { title: 'Letters & Postcards', icon: Mail, detail: 'Personal correspondence — the emotional lifeline connecting families separated by migration, marriage, and work.' },
    { title: 'Money Orders', icon: Package, detail: 'Financial remittances — migrant workers sending earnings home. The backbone of rural household economies for generations.' },
    { title: 'Pension Disbursement', icon: Users, detail: 'Monthly pensions delivered to elderly villagers — often the only formal income reaching remote households.' },
    { title: 'Savings Accounts', icon: Home, detail: 'Post Office Savings Bank — the trusted village bank. Small deposits, government guarantee, accessible to all.' },
    { title: 'Insurance (RPLI)', icon: Heart, detail: 'Rural Postal Life Insurance — affordable life cover for rural populations, introduced 1995.' },
    { title: 'Government Schemes', icon: Truck, detail: 'MGNREGA wages, DBT transfers, scholarship payments — the post office as last-mile delivery agent for welfare.' },
  ]

  const stats = [
    { value: '1,30,000+', label: 'Rural Post Offices' },
    { value: '90%', label: 'Villages Covered' },
    { value: '2.5L+', label: 'Gramin Dak Sewaks' },
    { value: '6L+', label: 'Villages Served' },
  ]

  return (
    <section ref={sectionRef} id="rural" className="relative py-24 md:py-32 lg:py-40 paper-texture">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 border-2 border-antique-gold/20 rounded-full" />
        <div className="absolute bottom-20 left-10 w-48 h-48 border border-postal-burgundy/30 rotate-12" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="rural-heading text-center mb-16 lg:mb-20">
          <span className="archival-label inline-block mb-6 reveal-line">Last Mile Connectivity · 1950–Present</span>
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-light text-ink-charcoal leading-tight">
            <span className="reveal-line block">CONNECTING</span>
            <span className="reveal-line block text-postal-burgundy">RURAL INDIA</span>
          </h2>
          <div className="mt-8 flex justify-center">
            <div className="decorative-line"></div>
          </div>
          <p className="mt-8 max-w-2xl mx-auto font-inter text-lg text-ink-charcoal/60 reveal-line">
            The postman walks where roads don't reach. In every village, the post office is more than a building — it's trust, inclusion, and the promise that no citizen is forgotten.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7 rural-visual relative">
            <div className="rural-image-wrapper relative aspect-[4/3] overflow-hidden">
              <img
                src="/postman.jpg"
                alt="Rural postman delivering mail in an Indian village"
                className="w-full h-full object-cover rural-main-image"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-charcoal/50 via-transparent to-transparent" />
              <div className="absolute top-6 left-6 w-24 h-24 border-t-2 border-l-2 border-antique-gold/40" />
              <div className="absolute bottom-6 right-6 w-24 h-24 border-b-2 border-r-2 border-antique-gold/40" />
            </div>

            <div className="mt-6 flex items-start gap-4">
              <div className="w-12 h-12 flex-shrink-0 bg-postal-burgundy/10 border border-postal-burgundy/20 rounded-lg flex items-center justify-center">
                <MapPin className="w-6 h-6 text-postal-burgundy" />
              </div>
              <div>
                <p className="archival-label mb-1">Figure: The Rural Postman</p>
                <p className="font-inter text-sm text-ink-charcoal/60 leading-relaxed">
                  A Gramin Dak Sewak on his daily round — covering 10–15 km on foot or bicycle, serving 3–5 villages. He carries letters, money orders, pension slips, and the trust of an entire community. The khaki uniform, the leather bag, the familiar knock — symbols of connection.
                </p>
              </div>
            </div>

            <div className="rural-stats mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="stat-item-rural relative text-center p-4 bg-parchment border border-antique-gold/20 group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-antique-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <p className="font-cormorant text-3xl md:text-4xl font-semibold text-postal-burgundy relative z-10">{stat.value}</p>
                  <p className="font-inter text-sm text-ink-charcoal/60 relative z-10">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="postman-story mt-10 p-6 bg-ink-charcoal/95 border border-antique-gold/30 relative overflow-hidden">
              <div className="absolute top-4 right-4 w-16 h-16 border border-antique-gold/20 rounded-full opacity-50" />
              <div className="relative z-10">
                <p className="archival-label text-antique-gold/70 mb-3">Oral History</p>
                <h3 className="font-cormorant text-2xl font-light text-parchment mb-4">
                  "The Postman Knows Every Family"
                </h3>
                <p className="font-inter text-parchment/70 leading-relaxed mb-4 italic">
                  "For 35 years I've walked these paths. I know which house has a son in Mumbai, which daughter married in Delhi, which elder awaits a pension. The bag is heavy but the responsibility is heavier. When I knock, they don't just see mail — they see hope."
                </p>
                <p className="font-ibm-mono text-xs text-antique-gold/60">— Ram Prasad, Gramin Dak Sewak, Uttar Pradesh (retired 2019)</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 sticky top-32 space-y-8">
            <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-6 flex items-center gap-2">
              <Mail className="w-6 h-6 text-postal-burgundy" />
              Services Delivered to Every Village
            </h3>
            <div className="services-grid space-y-4">
              {services.map((service, index) => (
                <div key={service.title} className="service-card p-4 bg-parchment border border-antique-gold/20 relative overflow-hidden group">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 flex-shrink-0 bg-postal-burgundy/10 border border-postal-burgundy/20 rounded-lg flex items-center justify-center group-hover:bg-postal-burgundy/20 transition-colors">
                      <service.icon className="w-5 h-5 text-postal-burgundy" />
                    </div>
                    <div>
                      <h4 className="font-inter text-sm font-medium text-ink-charcoal mb-1">{service.title}</h4>
                      <p className="font-inter text-xs text-ink-charcoal/60">{service.detail}</p>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-postal-burgundy/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-antique-gold/20">
              <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-6 flex items-center gap-2">
                <Users className="w-6 h-6 text-antique-gold" />
                Network Expansion Timeline
              </h3>
              <div className="space-y-4">
                {[
                  { year: '1950', event: '~25,000 post offices at Independence', detail: 'Mostly urban and semi-urban' },
                  { year: '1970', event: 'Rapid rural expansion begins', detail: 'One post office per 10,000 population target' },
                  { year: '1990', event: '~1.3 lakh post offices', detail: 'World\'s largest postal network achieved' },
                  { year: '2000', event: 'Gramin Dak Sewak formalisation', detail: 'Rural postal workers given structured service conditions' },
                  { year: '2015', event: 'India Post Payments Bank', detail: 'Financial inclusion through postal network' },
                  { year: '2024', event: '1.6 lakh+ post offices', detail: '90% in rural areas — unmatched reach' },
                ].map((item, index) => (
                  <div key={item.year} className="p-4 bg-ink-charcoal/5 border border-ink-charcoal/10 relative overflow-hidden group">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 flex-shrink-0 bg-postal-burgundy/10 border border-postal-burgundy/20 rounded-lg flex items-center justify-center">
                        <span className="font-cormorant text-lg font-semibold text-postal-burgundy">{item.year}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-inter text-sm font-medium text-ink-charcoal mb-1">{item.event}</h4>
                        <p className="font-inter text-xs text-ink-charcoal/60">{item.detail}</p>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-postal-burgundy/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 p-6 bg-postal-burgundy/10 border border-postal-burgundy/30 relative overflow-hidden">
              <div className="absolute top-4 right-4 w-12 h-12 border-2 border-postal-burgundy/30 rounded-full flex items-center justify-center opacity-50">
                <MapPin className="w-6 h-6 text-postal-burgundy/50" />
              </div>
              <div className="relative z-10">
                <p className="archival-label text-postal-burgundy mb-3">Next: The Code That Organised a Nation</p>
                <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-3">
                  Six Digits, One Billion Addresses
                </h3>
                <p className="font-inter text-ink-charcoal/70 leading-relaxed mb-4">
                  15 August 1972 — Shriram Bhikaji Velankar introduces the Postal Index Number. A simple six-digit code transforms chaotic addressing into precision sorting.
                </p>
                <a href="#pin-code" className="inline-flex items-center gap-2 font-inter text-sm font-medium text-postal-burgundy hover:text-postal-burgundy/70 transition-colors">
                  Explore PIN Code Revolution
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
