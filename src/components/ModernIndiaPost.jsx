import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Zap, Smartphone, Building2, Truck, CreditCard, Globe, ArrowRight, Award, Users } from 'lucide-react'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

export default function ModernIndiaPost() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.modern-heading .reveal-line', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.modern-heading',
          start: 'top 80%',
        },
      })

      gsap.from('.modern-image-wrapper', {
        x: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.modern-visual',
          start: 'top 80%',
        },
      })

      gsap.to('.modern-main-image', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      gsap.from('.service-pillar', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pillars-grid',
          start: 'top 80%',
        },
      })

      gsap.from('.milestone-item', {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.milestones-list',
          start: 'top 85%',
        },
      })

      gsap.from('.stat-box', {
        scale: 0,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.modern-stats',
          start: 'top 85%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const pillarColors = {
    'postal-burgundy': '#762D2B',
    'ink-charcoal': '#29251F',
    'antique-gold': '#B68B52',
  }

  const pillars = [
    {
      title: 'Speed Post (1986)',
      detail: 'Time-bound express delivery with tracking — India\'s answer to global couriers. Now reaches 19,000+ pin codes.',
      icon: Truck,
      color: '#762D2B',
    },
    {
      title: 'Business Post',
      detail: 'Bulk mailing solutions for enterprises — pre-sorting, franking machines, and customised logistics for corporate India.',
      icon: Building2,
      color: '#29251F',
    },
    {
      title: 'India Post Payments Bank (2018)',
      detail: 'Full-service bank leveraging 1.6L post offices — financial inclusion for the unbanked. 7+ crore accounts opened.',
      icon: CreditCard,
      color: '#B68B52',
    },
    {
      title: 'Digital Services',
      detail: 'e-Post, e-Money Order, track & trace, online stamp purchase, mobile app — modernising the citizen experience.',
      icon: Smartphone,
      color: '#762D2B',
    },
    {
      title: 'International Mail',
      detail: 'EMS, International Tracked, Registered — connecting India to 190+ countries. Customs clearance at 28 Foreign Post Offices.',
      icon: Globe,
      color: '#29251F',
    },
    {
      title: 'Philately & Heritage',
      detail: '68 Philatelic Bureaus, National Philatelic Museum, regular commemorative issues — preserving the hobby for new generations.',
      icon: Award,
      color: '#B68B52',
    },
  ]

  const milestones = [
    { year: '1986', title: 'Speed Post Launched', detail: 'Domestic express service begins — 24 major cities initially' },
    { year: '1990', title: 'Computerisation Begins', detail: 'Counter computerisation at major post offices' },
    { year: '2000', title: 'Project Arrow', detail: 'Modernisation of 1,000+ post offices — infrastructure, technology, citizen-centric services' },
    { year: '2006', title: 'e-Post Service', detail: 'Email-to-physical mail bridge — send emails, delivered as letters' },
    { year: '2011', title: 'Core Banking Solution', detail: 'CBS rolled out — any post office, any account' },
    { year: '2013', title: 'ATM Network', detail: 'Post office ATMs deployed — banking at the counter' },
    { year: '2016', title: 'DARPAN Project', detail: 'Digital Advancement of Rural Post Office for A New India — 1.3L branch offices digitised' },
    { year: '2018', title: 'IPPB Launched', detail: 'India Post Payments Bank — 650 branches, 3,250 access points, 1.6L postmen as banking correspondents' },
    { year: '2020', title: 'COVID-19 Response', detail: 'Essential service — delivered 100+ crore vaccine doses, pension at doorstep, DBT payments' },
    { year: '2022', title: 'Logistics Division', detail: 'Dedicated parcel logistics — e-commerce delivery, cold chain, last-mile for ONDC' },
    { year: '2024', title: 'Digital Transformation', detail: 'Unified mobile app, AI-based sorting, drone delivery trials, blockchain for track & trace' },
  ]

  const stats = [
    { value: '1,60,000+', label: 'Post Offices' },
    { value: '4,00,000+', label: 'Employees' },
    { value: '190+', label: 'Countries Connected' },
    { value: '7 Cr+', label: 'IPPB Accounts' },
  ]

  return (
    <section ref={sectionRef} id="modern" className="relative py-24 md:py-32 lg:py-40 paper-texture">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 border-2 border-postal-burgundy/20 rounded-full" />
        <div className="absolute bottom-20 left-10 w-48 h-48 border border-antique-gold/30 rotate-12" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="modern-heading text-center mb-16 lg:mb-20">
          <span className="archival-label inline-block mb-6 reveal-line">Digital Era · 1986–Present</span>
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-light text-ink-charcoal leading-tight">
            <span className="reveal-line block">MODERN INDIA</span>
            <span className="reveal-line block text-postal-burgundy">POST</span>
          </h2>
          <div className="mt-8 flex justify-center">
            <div className="decorative-line" />
          </div>
          <p className="mt-8 max-w-2xl mx-auto font-inter text-lg text-ink-charcoal/60 reveal-line">
            From Speed Post to Payments Bank — the world's largest postal network reinvents itself for a digital India. Universal service obligation meets fintech innovation.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Visual Column */}
          <div className="lg:col-span-7 modern-visual relative">
            <div className="modern-image-wrapper relative aspect-[4/3] overflow-hidden">
              <img
                src="/tLvk6tz1WaoICsy0GOdq.jpg"
                alt="Modern India Post - Speed Post branding and digital services"
                className="w-full h-full object-cover modern-main-image"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-charcoal/50 via-transparent to-transparent" />

              <div className="absolute top-6 left-6 w-24 h-24 border-t-2 border-l-2 border-antique-gold/40" />
              <div className="absolute bottom-6 right-6 w-24 h-24 border-b-2 border-r-2 border-antique-gold/40" />
            </div>

            {/* Caption */}
            <div className="mt-6 flex items-start gap-4">
              <div className="w-12 h-12 flex-shrink-0 bg-antique-gold/10 border border-antique-gold/30 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-antique-gold" />
              </div>
              <div>
                <p className="archival-label mb-1">Figure: Modern India Post Brand Identity</p>
                <p className="font-inter text-sm text-ink-charcoal/60 leading-relaxed">
                  The contemporary Speed Post logo — bold, dynamic, digital. Represents the transformation from colonial-era imperial post to a modern, technology-driven logistics and financial services network serving 1.4 billion citizens.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="modern-stats mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="stat-box relative text-center p-4 bg-parchment border border-antique-gold/20 group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-antique-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <p className="font-cormorant text-3xl md:text-4xl font-semibold text-postal-burgundy relative z-10">{stat.value}</p>
                  <p className="font-inter text-sm text-ink-charcoal/60 relative z-10">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-5 sticky top-32 space-y-8">
            <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-6 flex items-center gap-2">
              <Zap className="w-6 h-6 text-antique-gold" />
              Six Pillars of Modern India Post
            </h3>
            <div className="pillars-grid space-y-4">
              {pillars.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="service-pillar p-4 bg-parchment border border-antique-gold/20 relative overflow-hidden group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 flex-shrink-0 rounded-lg flex items-center justify-center group-hover:bg-[color-mix(in_srgb,var(--pillar-color)_20%,transparent)] transition-colors" style={{ backgroundColor: `${pillar.color}1A`, borderColor: `${pillar.color}4D` }}>
                      <pillar.icon className="w-5 h-5" style={{ color: pillar.color }} />
                    </div>
                    <div>
                      <h4 className="font-inter text-sm font-medium text-ink-charcoal mb-1">{pillar.title}</h4>
                      <p className="font-inter text-xs text-ink-charcoal/60">{pillar.detail}</p>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-[1px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" style={{ background: `linear-gradient(to right, transparent, ${pillar.color}4D, transparent)` }} />
                </div>
              ))}
            </div>

            {/* Milestones */}
            <div className="pt-6 border-t border-antique-gold/20">
              <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-6 flex items-center gap-2">
                <Building2 className="w-6 h-6 text-postal-burgundy" />
                Transformation Milestones
              </h3>
              <div className="milestones-list space-y-3 max-h-96 overflow-y-auto pr-2">
                {milestones.map((milestone, index) => (
                  <div key={milestone.year} className="milestone-item p-4 bg-ink-charcoal/5 border border-ink-charcoal/10 relative overflow-hidden group">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 flex-shrink-0 bg-postal-burgundy/10 border border-postal-burgundy/20 rounded-lg flex items-center justify-center">
                        <span className="font-cormorant text-lg font-semibold text-postal-burgundy">{milestone.year}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-inter text-sm font-medium text-ink-charcoal mb-1">{milestone.title}</h4>
                        <p className="font-inter text-xs text-ink-charcoal/60">{milestone.detail}</p>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-postal-burgundy/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}