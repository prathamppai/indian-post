import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Award, Flag, Stamp, Sparkles, ArrowRight, Building2, Users } from 'lucide-react'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

export default function Independence() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.independence-heading .reveal-line', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.independence-heading',
          start: 'top 80%',
        },
      })

      gsap.from('.independence-image-wrapper', {
        x: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.independence-visual',
          start: 'top 80%',
        },
      })

      gsap.to('.independence-main-image', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      gsap.from('.stamp-evolution-card', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stamp-evolution',
          start: 'top 80%',
        },
      })

      gsap.from('.milestone-card', {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.milestones-grid',
          start: 'top 85%',
        },
      })

      // Stamp rotation animation
      gsap.to('.ashoka-stamp-large', {
        rotation: 360,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 3,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const stampEvolution = [
    {
      year: '1947',
      title: 'First Independence Stamps',
      detail: 'Three stamps (1½a, 3½a, 12a) featuring the Ashoka Lion Capital — symbol of sovereign India. Issued 21 Nov 1947.',
      image: '/India_1947_Ashoka_Lions_1_and_half_annas.jpg',
    },
    {
      year: '1948',
      title: 'Gandhi Memorial Issue',
      detail: 'Four stamps honouring Mahatma Gandhi (1½a, 3½a, 12a, 10r). The 10 Rupee value — India\'s most famous stamp — printed in limited numbers.',
      image: '/India_1947_Ashoka_Lions_1_and_half_annas.jpg',
    },
    {
      year: '1949',
      title: 'Republic Inauguration',
      detail: 'Commemorating the Constitution coming into force (26 Jan 1950). First stamps inscribed "INDIA" without "POSTAGE" — a republic\'s voice.',
      image: '/India_1947_Ashoka_Lions_1_and_half_annas.jpg',
    },
    {
      year: '1950s',
      title: 'Definitive Series',
      detail: 'The "Archaeological" and "Five Year Plan" definitives — showcasing India\'s heritage and development aspirations through everyday postage.',
      image: '/India_1947_Ashoka_Lions_1_and_half_annas.jpg',
    },
  ]

  const milestones = [
    { year: '1947', title: 'Partition & Postal Division', detail: 'Postal assets divided between India and Pakistan. Refugee mail services established. New borders, new routes.' },
    { year: '1948', title: 'Gandhi\'s Martyrdom', detail: 'Memorial stamps issued within months. 10 Rupee Gandhi becomes iconic — symbol of a nation\'s grief and reverence.' },
    { year: '1950', title: 'Republic of India', detail: 'Constitution adopted. Stamps drop "POSTAGE" inscription — simply "INDIA". Sovereign identity asserted.' },
    { year: '1954', title: 'First Philatelic Bureau', detail: 'Bombay GPO opens dedicated philatelic counter — nurturing stamp collecting as national hobby.' },
    { year: '1968', title: 'Postal Index Numbers', detail: 'PIN code system planned — addressing the challenge of a growing nation\'s addressing needs.' },
    { year: '1972', title: 'PIN Codes Launched', detail: 'Six-digit PIN codes introduced 15 August 1972 — revolutionising mail sorting and delivery accuracy.' },
  ]

  return (
    <section ref={sectionRef} id="independence" className="relative py-24 md:py-32 lg:py-40 paper-texture">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 border-2 border-postal-burgundy/20 rounded-full" />
        <div className="absolute bottom-20 right-10 w-48 h-48 border border-antique-gold/30 rotate-12" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="independence-heading text-center mb-16 lg:mb-20">
          <span className="archival-label inline-block mb-6 reveal-line">Sovereign Identity · 1947–1972</span>
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-light text-ink-charcoal leading-tight">
            <span className="reveal-line block">INDEPENDENT INDIA'S</span>
            <span className="reveal-line block text-postal-burgundy">POSTAL IDENTITY</span>
          </h2>
          <div className="mt-8 flex justify-center">
            <div className="decorative-line" />
          </div>
          <p className="mt-8 max-w-2xl mx-auto font-inter text-lg text-ink-charcoal/60 reveal-line">
            A new nation announces itself through stamps. The Ashoka Lion capital replaces the King's head — every letter carries the emblem of a free people.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Visual Column */}
          <div className="lg:col-span-7 independence-visual relative">
            <div className="independence-image-wrapper relative aspect-[4/3] overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center bg-ink-charcoal/20">
                <div className="ashoka-stamp-large relative w-80 h-80 md:w-96 md:h-96 stamp-impression">
                  <img
                    src="/India_1947_Ashoka_Lions_1_and_half_annas.jpg"
                    alt="1947 Ashoka Lions 1½ anna stamp - First independence stamp of India"
                    className="independence-main-image w-full h-full object-contain bg-white rounded-lg shadow-2xl"
                    loading="eager"
                  />
                </div>
              </div>

              <div className="absolute top-6 left-6 w-24 h-24 border-t-2 border-l-2 border-antique-gold/40" />
              <div className="absolute bottom-6 right-6 w-24 h-24 border-b-2 border-r-2 border-antique-gold/40" />
            </div>

            {/* Caption */}
            <div className="mt-6 flex items-start gap-4">
              <div className="w-12 h-12 flex-shrink-0 bg-postal-burgundy/10 border border-postal-burgundy/20 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-postal-burgundy" />
              </div>
              <div>
                <p className="archival-label mb-1">Figure: 1½ Anna Ashoka Lions (1947)</p>
                <p className="font-inter text-sm text-ink-charcoal/60 leading-relaxed">
                  The first stamp of independent India — violet 1½ anna featuring the Lion Capital of Ashoka from Sarnath. Adopted as the State Emblem of India on 26 January 1950. The motto "सत्यमेव जयते" (Truth Alone Triumphs) from the Mundaka Upanishad. Printed by Nasik Security Press.
                </p>
              </div>
            </div>

            {/* Stamp Evolution */}
            <div className="stamp-evolution mt-10">
              <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-6 flex items-center gap-2">
                <Stamp className="w-6 h-6 text-antique-gold" />
                Early Independence Stamps (1947–1950)
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stampEvolution.map((stamp, index) => (
                  <article key={stamp.year} className="stamp-evolution-card relative bg-parchment border border-antique-gold/20 overflow-hidden group">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img
                        src={stamp.image}
                        alt={stamp.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-ibm-mono text-xs text-postal-burgundy">{stamp.year}</span>
                        <span className="archival-label text-antique-gold">COMMEMORATIVE</span>
                      </div>
                      <h4 className="font-cormorant text-lg font-medium text-ink-charcoal mb-2 group-hover:text-postal-burgundy transition-colors">{stamp.title}</h4>
                      <p className="font-inter text-xs text-ink-charcoal/60 leading-relaxed">{stamp.detail}</p>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-postal-burgundy to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Milestones Column */}
          <div className="lg:col-span-5 sticky top-32">
            <div className="space-y-6">
              <h3 className="font-cormorant text-2xl font-light text-ink-charcoal mb-6 flex items-center gap-2">
                <Flag className="w-6 h-6 text-postal-burgundy" />
                Postal Milestones of Early Independence
              </h3>
              <div className="milestones-grid space-y-4">
                {milestones.map((milestone, index) => (
                  <div key={milestone.year} className="milestone-card p-4 bg-parchment border border-antique-gold/20 relative overflow-hidden group">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 flex-shrink-0 bg-postal-burgundy/10 border border-postal-burgundy/20 rounded-lg flex items-center justify-center">
                        <span className="font-cormorant text-xl font-semibold text-postal-burgundy">{milestone.year}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-inter text-sm font-medium text-ink-charcoal mb-1">{milestone.title}</h4>
                        <p className="font-inter text-xs text-ink-charcoal/60">{milestone.detail}</p>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-postal-burgundy/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </div>
                ))}
              </div>

              {/* Transition */}
              <div className="mt-8 p-6 bg-ink-charcoal/95 border border-antique-gold/30 relative overflow-hidden">
                <div className="absolute top-4 right-4 w-16 h-16 border border-antique-gold/20 rounded-full opacity-50" />
                <div className="relative z-10">
                  <p className="archival-label text-antique-gold/70 mb-3">Next: Reaching Every Village</p>
                  <h3 className="font-cormorant text-2xl font-light text-parchment mb-3">
                    The Postman Who Knocks on Every Door
              </h3>
                  <p className="font-inter text-parchment/70 leading-relaxed mb-4">
                    From Himalayan hamlets to coastal villages — the rural postman becomes the lifeline of a nation. Money orders, letters, pensions, hope delivered daily.
                  </p>
                  <a href="#rural" className="inline-flex items-center gap-2 font-inter text-sm font-medium text-antique-gold hover:text-antique-gold/70 transition-colors">
                    Explore Rural Connectivity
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