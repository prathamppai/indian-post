import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Feather, Stamp, MapPin, Clock } from 'lucide-react'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

export default function Introduction() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.intro-heading .reveal-word', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.intro-heading',
          start: 'top 80%',
        },
      })

      gsap.from('.intro-text p', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.intro-text',
          start: 'top 80%',
        },
      })

      gsap.from('.intro-image-wrapper', {
        x: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.intro-image-wrapper',
          start: 'top 85%',
        },
      })

      gsap.from('.intro-caption', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.intro-caption',
          start: 'top 90%',
        },
      })

      gsap.to('.intro-image', {
        yPercent: 15,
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
    <section ref={sectionRef} id="origins" className="relative py-24 md:py-32 lg:py-40 paper-texture">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Text Column */}
          <div className="lg:col-span-5 lg:col-start-1">
            <div className="sticky top-32">
              <div className="intro-heading mb-8">
                <span className="archival-label inline-block mb-4 reveal-word">Historical Context</span>
                <h2 className="font-cormorant text-3xl md:text-4xl lg:text-5xl font-light text-ink-charcoal leading-tight">
                  <span className="reveal-word block">EVERY LETTER</span>
                  <span className="reveal-word block">HAS A HISTORY.</span>
                </h2>
                <div className="mt-6 decorative-line" />
              </div>

              <div className="intro-text space-y-6 text-ink-charcoal/80">
                <p className="font-inter text-lg leading-relaxed">
                  Long before instant messages and digital communication, letters carried the voices, stories and emotions of millions.
                </p>
                <p className="font-inter text-lg leading-relaxed">
                  Across India's vast landscape, postal networks connected distant kingdoms, growing cities and remote villages.
                </p>
                <p className="font-inter text-lg leading-relaxed">
                  What began with messengers and traditional communication systems gradually evolved into one of the world's most extensive postal networks.
                </p>
                <p className="font-inter text-lg leading-relaxed font-medium text-postal-burgundy">
                  This is the story of that transformation.
                </p>
              </div>

              {/* Archival metadata */}
              <div className="intro-caption mt-12 pt-8 border-t border-antique-gold/30 space-y-3">
                <div className="flex items-center gap-3 text-antique-gold/60">
                  <Feather className="w-5 h-5" aria-hidden="true" />
                  <div>
                    <span className="archival-label block">Primary Source</span>
                    <span className="font-inter text-sm">National Archives of India · Postal Records</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-antique-gold/60">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                  <div>
                    <span className="archival-label block">Period Covered</span>
                    <span className="font-inter text-sm">1766 – Present Day</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-antique-gold/60">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                  <div>
                    <span className="archival-label block">Geographic Scope</span>
                    <span className="font-inter text-sm">Entire Indian Subcontinent</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-antique-gold/60">
                  <Stamp className="w-5 h-5" aria-hidden="true" />
                  <div>
                    <span className="archival-label block">Collection Type</span>
                    <span className="font-inter text-sm">Photographs · Stamps · Documents · Maps</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="lg:col-span-7 lg:col-start-6 intro-image-wrapper relative">
            <div className="relative aspect-[4/3] md:aspect-[3/2] overflow-hidden">
              <img
                src="/images.jpg"
                alt="Colonial-era postal architecture in India - historic post office building"
                className="w-full h-full object-cover intro-image"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-charcoal/40 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-700" />

              {/* Corner stamp decorations */}
              <div className="absolute -top-4 -left-4 w-20 h-20 border-2 border-postal-burgundy/30 rounded-full flex items-center justify-center opacity-50">
                <span className="font-ibm-mono text-xs text-postal-burgundy/50">ARCHIVE</span>
              </div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 border border-antique-gold/30 rotate-12" />
            </div>

            {/* Image caption */}
            <div className="mt-6 flex items-start gap-4">
              <div className="w-12 h-12 flex-shrink-0 bg-postal-burgundy/10 border border-postal-burgundy/20 rounded-lg flex items-center justify-center">
                <Stamp className="w-6 h-6 text-postal-burgundy" aria-hidden="true" />
              </div>
              <div>
                <p className="archival-label mb-1">Figure 1. Colonial Postal Architecture</p>
                <p className="font-inter text-sm text-ink-charcoal/60 leading-relaxed">
                  Historic post office building showcasing the Indo-Saracenic architectural style adopted for major postal establishments across British India. These structures symbolised the reach and permanence of the imperial postal network.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section divider */}
      <div className="relative mt-20">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-antique-gold/30 to-transparent" />
        <div className="relative flex justify-center">
          <div className="w-20 h-20 bg-parchment border-2 border-antique-gold/30 rounded-full flex items-center justify-center -translate-y-1/2">
            <Stamp className="w-8 h-8 text-antique-gold/60" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}