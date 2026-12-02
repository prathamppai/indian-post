import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Building2, Stamp, Scroll, Map, Clock, ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function ColonialPostal() {
  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.colonial-heading .reveal-line', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.colonial-heading',
          start: 'top 80%',
        },
      })

      gsap.from('.timeline-item', {
        x: -60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.colonial-timeline',
          start: 'top 80%',
        },
      })

      gsap.from('.colonial-image-wrapper', {
        x: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.colonial-visual',
          start: 'top 80%',
        },
      })

      gsap.to('.colonial-main-image', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: '#colonial',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      gsap.from('.reform-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.reforms-grid',
          start: 'top 85%',
        },
      })
    }, document.querySelector('#colonial'))

    return () => ctx.revert()
  }, [])

  const timelineEvents = [
    { year: '1766', title: 'First Company Post Office', description: 'Robert Clive establishes the first East India Company post office in Calcutta (Fort William), restricted to official correspondence.' },
    { year: '1774', title: 'Posts Opened to Public', description: 'Warren Hastings opens postal services to the general public, creating the first publicly accessible postal system in India.' },
    { year: '1793', title: 'Post Office Act (Cornwallis)', description: 'Lord Cornwallis passes the first comprehensive Post Office Act, standardising rates and establishing a regular postal administration.' },
    { year: '1837', title: 'Post Office Act (Auckland)', description: 'Lord Auckland\'s Act further reorganises the postal system, introducing uniform rates based on weight rather than distance.' },
    { year: '1852', title: 'Scinde Dawk Issued', description: 'Sir Bartle Frere introduces Asia\'s first adhesive postage stamp in Sindh — the famous circular Scinde Dawk.' },
    { year: '1854', title: 'All-India Stamps & Uniform Rate', description: 'First all-India postage stamps issued (½ anna, 1 anna, 2 annas, 4 annas). Uniform postage rate of ½ anna per ½ tola introduced.' },
    { year: '1866', title: 'Imperial Post Office Formed', description: 'Post Office Act XIV creates the Imperial Post Office under direct Crown control, unifying presidency posts into a single administration.' },
  ]

  const reforms = [
    { title: 'Uniform Penny Postage', icon: Stamp, detail: '1854: Single rate regardless of distance — revolutionary for a subcontinent-sized territory.' },
    { title: 'Weight-Based Rates', icon: Scroll, detail: 'Postage calculated by weight (tola) not distance — fairer for merchants and citizens.' },
    { title: 'Registration System', icon: Building2, detail: 'Secure registered letters with tracking — essential for legal and commercial documents.' },
    { title: 'Postal Savings Bank', icon: Map, detail: '1882: Post Office Savings Bank brings banking to ordinary Indians through trusted post offices.' },
    { title: 'Money Order Service', icon: Clock, detail: 'Domestic and international money orders — lifeline for migrant workers and families.' },
    { title: 'Telegraph Integration', icon: Building2, detail: 'Post and telegraph departments merged — instant communication alongside physical mail.' },
  ]

  return (
    <section id="colonial" className="relative py-24 md:py-32 lg:py-40 paper-texture">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 border-2 border-ink-charcoal/20 rounded-full" />
        <div className="absolute bottom-20 left-10 w-48 h-48 border border-postal-burgundy/30 rotate-12" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="colonial-heading text-center mb-16 lg:mb-20">
          <span className="archival-label inline-block mb-6 reveal-line">Colonial Era · 1766–1947</span>
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-light text-ink-charcoal leading-tight">
            <span className="reveal-line block">THE COLONIAL</span>
            <span className="reveal-line block text-postal-burgundy">POSTAL ERA</span>
          </h2>
          <div className="mt-8 flex justify-center">
            <div className="decorative-line" />
          </div>
          <p className="mt-8 max-w-2xl mx-auto font-inter text-lg text-ink-charcoal/60 reveal-line">
            From Company monopoly to Imperial institution — the transformation of India's posts into a vast, organised network serving empire and people alike.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Timeline Column */}
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <div className="colonial-timeline space-y-8">
                {timelineEvents.map((event, index) => (
                  <article key={event.year} className="timeline-item relative group">
                    <div className="absolute left-0 top-4 w-20 text-right pr-4">
                      <span className="font-cormorant text-2xl font-semibold text-postal-burgundy">{event.year}</span>
                    </div>
                    <div className="ml-24 pl-6 pb-8 relative">
                      <div className="absolute left-0 top-4 w-[1px] h-full bg-gradient-to-b from-postal-burgundy/50 to-transparent" />
                      <div className="absolute left-0 top-4 w-3 h-3 bg-postal-burgundy rounded-full border-4 border-parchment group-hover:scale-125 transition-transform" />
                      <h3 className="font-cormorant text-lg font-medium text-ink-charcoal mb-1 group-hover:text-postal-burgundy transition-colors">{event.title}</h3>
                      <p className="font-inter text-sm text-ink-charcoal/60 leading-relaxed">{event.description}</p>
                    </div>
                  </article>
                ))}
              </div>

              {/* Reforms */}
              <div className="mt-12">
                <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-6 flex items-center gap-2">
                  <Building2 className="w-6 h-6 text-postal-burgundy" />
                  Key Postal Reforms
                </h3>
                <div className="reforms-grid grid grid-cols-2 gap-4">
                  {reforms.map((reform, index) => (
                    <div key={reform.title} className="reform-card p-4 bg-parchment border border-antique-gold/20 group relative overflow-hidden">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 flex-shrink-0 bg-postal-burgundy/10 border border-postal-burgundy/20 rounded-lg flex items-center justify-center group-hover:bg-postal-burgundy/20 transition-colors">
                          <reform.icon className="w-5 h-5 text-postal-burgundy" />
                        </div>
                        <div>
                          <h4 className="font-inter text-sm font-medium text-ink-charcoal mb-1">{reform.title}</h4>
                          <p className="font-inter text-xs text-ink-charcoal/60">{reform.detail}</p>
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-postal-burgundy/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Visual Column */}
          <div className="lg:col-span-7 colonial-visual relative">
            <div className="colonial-image-wrapper relative aspect-[4/3] overflow-hidden">
              <img
                src="/images.jpg"
                alt="Colonial-era post office architecture in India"
                className="w-full h-full object-cover colonial-main-image"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-charcoal/50 via-transparent to-transparent" />

              {/* Decorative elements */}
              <div className="absolute top-6 left-6 w-20 h-20 border-2 border-antique-gold/40 rounded-full flex items-center justify-center">
                <span className="font-ibm-mono text-xs text-antique-gold/60">IMPERIAL POST</span>
              </div>
              <div className="absolute bottom-6 right-6 w-16 h-16 border border-postal-burgundy/30 rotate-12" />
            </div>

            {/* Caption */}
            <div className="mt-6 flex items-start gap-4">
              <div className="w-12 h-12 flex-shrink-0 bg-ink-charcoal/10 border border-ink-charcoal/20 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-ink-charcoal" />
              </div>
              <div>
                <p className="archival-label mb-1">Figure: Colonial Postal Architecture</p>
                <p className="font-inter text-sm text-ink-charcoal/60 leading-relaxed">
                  The General Post Office buildings in Calcutta, Bombay, and Madras became symbols of imperial presence. Indo-Saracenic and Gothic Revival styles conveyed permanence and authority — architecture as infrastructure of empire.
                </p>
              </div>
            </div>

            {/* 1866 Bombay-London Mail */}
            <div className="mt-8 p-6 bg-parchment border border-antique-gold/20 relative overflow-hidden">
              <div className="absolute top-4 right-4 w-12 h-12 border-2 border-postal-burgundy/30 rounded-full flex items-center justify-center opacity-50">
                <Stamp className="w-6 h-6 text-postal-burgundy/50" />
              </div>
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 flex-shrink-0 relative overflow-hidden rounded-lg">
                  <img
                    src="/1866_Bombay_to_London_28_days.jpg"
                    alt="1866 Bombay to London mail cover - 28 days transit"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex-1">
                  <p className="archival-label text-postal-burgundy mb-2">International Mail · 1866</p>
                  <h4 className="font-cormorant text-xl font-medium text-ink-charcoal mb-2">Bombay to London in 28 Days</h4>
                  <p className="font-inter text-sm text-ink-charcoal/70 leading-relaxed mb-3">
                    This historic cover documents the overland route via Suez — a remarkable achievement in global connectivity. The 28-day transit time revolutionised imperial communication.
                  </p>
                  <a href="#international" className="inline-flex items-center gap-1 font-inter text-sm font-medium text-postal-burgundy hover:text-postal-burgundy/70 transition-colors">
                    View International Mail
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