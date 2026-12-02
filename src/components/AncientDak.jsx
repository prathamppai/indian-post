import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Feather, Scroll, MapPin, Users, Sun, Moon, ArrowRight } from 'lucide-react'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

export default function AncientDak() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ancient-heading .reveal-line', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ancient-heading',
          start: 'top 80%',
        },
      })

      gsap.from('.ancient-card', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ancient-grid',
          start: 'top 80%',
        },
      })

      gsap.from('.ancient-image-wrapper', {
        x: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ancient-visual',
          start: 'top 80%',
        },
      })

      gsap.to('.ancient-main-image', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      gsap.from('.runner-stats .stat-item', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.runner-stats',
          start: 'top 85%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const communicationSystems = [
    {
      title: 'The Dak Runners',
      period: 'Ancient – 18th Century',
      description: 'Relay runners known as "dak harkaras" carried messages across vast distances. They ran in relays, covering 10–15 miles per leg at remarkable speeds, with bells and torches for night travel.',
      icon: Users,
      color: '#762D2B',
    },
    {
      title: 'Royal Messengers',
      period: 'Mauryan – Mughal Era',
      description: 'Kings maintained elite courier systems — the "barid" under the Delhi Sultanate and "waqia-navis" under the Mughals. These carried state secrets, farmans, and revenue records with utmost secrecy.',
      icon: Scroll,
      color: '#29251F',
    },
    {
      title: 'Merchant Communication',
      period: 'Medieval Period',
      description: 'Trade guilds (shrenis) operated private messenger networks connecting commercial centres — Surat, Ahmedabad, Calicut, Masulipatnam. Hundis (bills of exchange) moved alongside letters.',
      icon: MapPin,
      color: '#B68B52',
    },
    {
      title: 'Village Communication',
      period: 'Traditional Systems',
      description: 'The "patel" (village headman) and "chowkidar" maintained local communication. Drums, conch shells, and smoke signals alerted villages to important news — a decentralized yet effective network.',
      icon: Sun,
      color: '#762D2B',
    },
  ]

  return (
    <section ref={sectionRef} id="ancient-dak" className="relative py-24 md:py-32 lg:py-40 paper-texture">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 border-2 border-postal-burgundy/20 rounded-full" />
        <div className="absolute bottom-20 right-10 w-48 h-48 border border-antique-gold/30 rotate-12" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="ancient-heading text-center mb-16 lg:mb-20">
          <span className="archival-label inline-block mb-6 reveal-line">Origins · Pre-1766</span>
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-light text-ink-charcoal leading-tight">
            <span className="reveal-line block">THE ANCIENT</span>
            <span className="reveal-line block text-postal-burgundy">DAK</span>
          </h2>
          <div className="mt-8 flex justify-center">
            <div className="decorative-line" />
          </div>
          <p className="mt-8 max-w-2xl mx-auto font-inter text-lg text-ink-charcoal/60 reveal-line">
            Long before formal post offices, India communicated through an intricate web of runners, royal messengers, and merchant networks — the foundations upon which the modern postal system was built.
          </p>
        </div>

        <div className="ancient-grid grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Visual Column */}
          <div className="lg:col-span-7 ancient-visual relative">
            <div className="ancient-image-wrapper relative aspect-[4/3] overflow-hidden">
              <img
                src="/dawk.jpg"
                alt="Historical illustration of dak runners - traditional Indian postal messengers"
                className="w-full h-full object-cover ancient-main-image"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-charcoal/50 via-transparent to-transparent" />

              {/* Decorative corner */}
              <div className="absolute top-6 left-6 w-24 h-24 border-t-2 border-l-2 border-antique-gold/40" />
              <div className="absolute bottom-6 right-6 w-24 h-24 border-b-2 border-r-2 border-antique-gold/40" />
            </div>

            {/* Image caption */}
            <div className="mt-6 flex items-start gap-4">
              <div className="w-12 h-12 flex-shrink-0 bg-postal-burgundy/10 border border-postal-burgundy/20 rounded-lg flex items-center justify-center">
                <Feather className="w-6 h-6 text-postal-burgundy" />
              </div>
              <div>
                <p className="archival-label mb-1">Figure: Traditional Dak Runner System</p>
                <p className="font-inter text-sm text-ink-charcoal/60 leading-relaxed">
                  Illustration depicting the relay runner system that formed the backbone of pre-colonial communication across the Indian subcontinent. Runners carried messages in split bamboo containers, covering vast distances with remarkable speed.
                </p>
              </div>
            </div>

            {/* Runner Stats */}
            <div className="runner-stats mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: '200+', label: 'Miles/Day', detail: 'Peak relay speed' },
                { value: '10–15', label: 'Miles/Leg', detail: 'Per runner segment' },
                { value: 'Day & Night', label: 'Operation', detail: 'Continuous relay' },
                { value: 'Bamboo', label: 'Container', detail: 'Split cane tubes' },
              ].map((stat, i) => (
                <div key={i} className="stat-item text-center p-4 bg-parchment border border-antique-gold/20 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-antique-gold/50 to-transparent" />
                  <p className="font-cormorant text-3xl md:text-4xl font-semibold text-postal-burgundy mb-1">{stat.value}</p>
                  <p className="font-ibm-mono text-xs text-antique-gold/70 tracking-wider mb-1">{stat.label}</p>
                  <p className="font-inter text-xs text-ink-charcoal/50">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-5">
            <div className="space-y-6">
              {communicationSystems.map((system, index) => (
                <article
                  key={system.title}
                  className="ancient-card relative p-6 bg-parchment border border-antique-gold/20 group"
                  style={{ '--system-color': `var(--color-${system.color})` }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 flex-shrink-0 bg-[var(--system-color)]/10 border border-[var(--system-color)]/30 rounded-lg flex items-center justify-center group-hover:bg-[var(--system-color)]/20 transition-colors`}>
                      <system.icon className="w-7 h-7 text-[var(--system-color)]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-cormorant text-xl font-medium text-ink-charcoal">{system.title}</h3>
                        <span className="archival-label text-[var(--system-color)]">{system.period}</span>
                      </div>
                      <p className="font-inter text-base text-ink-charcoal/70 leading-relaxed">{system.description}</p>
                    </div>
                  </div>

                  {/* Decorative line */}
                  <div className="absolute bottom-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[var(--system-color)]/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </article>
              ))}

              {/* Transition to Colonial */}
              <div className="mt-8 p-6 bg-ink-charcoal/95 border border-antique-gold/30 relative overflow-hidden">
                <div className="absolute top-4 right-4 w-16 h-16 border border-antique-gold/20 rounded-full opacity-50" />
                <div className="relative z-10">
                  <p className="archival-label text-antique-gold/70 mb-3">Transition to Organised Post</p>
                  <h3 className="font-cormorant text-2xl font-light text-parchment mb-3">
                    The East India Company Establishes Formal Posts
              </h3>
                  <p className="font-inter text-parchment/70 leading-relaxed mb-4">
                    In 1766, Robert Clive established the first Company post office in Calcutta. By 1774, Warren Hastings opened the posts to public use — marking the birth of India's organised postal system.
                  </p>
                  <a href="#colonial" className="inline-flex items-center gap-2 font-inter text-sm font-medium text-antique-gold hover:text-antique-gold/70 transition-colors">
                    Continue to Colonial Era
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