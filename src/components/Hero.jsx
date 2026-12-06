import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown, Stamp, Feather, MapPin } from 'lucide-react'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('.hero-image', {
        scale: 1.15,
        opacity: 0,
        duration: 2,
        ease: 'power2.out',
      })
        .from(
          '.hero-badge',
          {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
          },
          '-=1.5'
        )
        .from(
          '.hero-title .reveal-line',
          {
            y: 100,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: 'power3.out',
          },
          '-=1'
        )
        .from(
          '.hero-subtitle .reveal-line',
          {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.8'
        )
        .from(
          '.hero-description',
          {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
          },
          '-=0.5'
        )
        .from(
          '.hero-meta',
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.3'
        )
        .from(
          '.scroll-indicator',
          {
            y: 20,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
          },
          '-=0.2'
        )

      gsap.to('.hero-image', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      gsap.to('.hero-content', {
        yPercent: -20,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      gsap.fromTo(
        '.hero-stamp-decoration',
        { rotation: 0, scale: 1 },
        {
          rotation: 360,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden paper-texture">
      <div className="absolute inset-0 bg-gradient-to-b from-parchment via-parchment to-antique-gold/10" />

      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 border-2 border-postal-burgundy/20 rounded-full" />
        <div className="absolute bottom-20 right-10 w-72 h-72 border border-antique-gold/30 rotate-12" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border-4 border-postal-burgundy/10 rounded-full" />
      </div>

      {/* Hero Image */}
      <div className="absolute inset-0 z-10 hero-image">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/IndianPostOffice.jpg.webp"
            alt="Historic Indian Post Office building - architectural heritage"
            className="w-full h-full object-cover parallax-image"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-charcoal/60 via-ink-charcoal/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-charcoal/40 via-transparent to-transparent" />
        </div>

        {/* Vignette overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(41,37,31,0.8)_100%)]" style={{ pointerEvents: 'none' }} />
      </div>

      {/* Hero Content */}
      <div className="absolute inset-0 z-20 flex items-center justify-center px-6 hero-content">
        <div className="w-full max-w-7xl mx-auto text-center">
          {/* Badge */}
          <div className="hero-badge inline-flex items-center gap-3 px-6 py-3 mb-8 bg-parchment/75 backdrop-blur-sm border border-postal-burgundy/40 rounded-full">
            <div className="w-2 h-2 bg-postal-burgundy rounded-full animate-pulse" />
            <span className="archival-label font-cormorant text-sm tracking-wider text-postal-burgundy">
              Digital Archive · Historical Exhibition
            </span>
            <div className="w-2 h-2 bg-postal-burgundy rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>

          {/* Title */}
          <h1 className="hero-title font-cormorant text-5xl md:text-7xl lg:text-8xl font-light text-[#762D2B] leading-tight mb-6">
            <span className="reveal-line block">INDIA POST</span>
            <span className="reveal-line block">HISTORY</span>
          </h1>

          {/* Student credit */}
          <p className="hero-credit mb-8 font-ibm-mono text-sm md:text-base tracking-[0.25em] uppercase text-postal-burgundy text-center">
            Pratham Pai <span className="text-postal-burgundy">IX A</span>
          </p>

          {/* Subtitle */}
          <p className="hero-subtitle font-inter text-lg md:text-xl lg:text-2xl text-postal-burgundy font-light leading-relaxed mb-8 max-w-3xl mx-auto">
            <span className="reveal-line block">                      A JOURNEY THROUGH TIME.</span>
          </p>

          {/* Description */}
          <div className="hero-description max-w-2xl mx-auto md:translate-x-[-1.5rem] mb-12 px-4 text-left">
            <p className="font-inter text-base md:text-lg text-postal-burgundy leading-relaxed">
              From ancient messengers to modern networks, discover the remarkable story of how India connected its people through the power of post.
            </p>
          </div>

          {/* Meta information */}
          <div className="hero-meta flex flex-wrap items-center justify-center gap-6 md:gap-10 text-sm">
            <div className="flex items-center gap-2 text-postal-burgundy/80">
              <Feather className="w-4 h-4" aria-hidden="true" />
              <span className="font-ibm-mono">Est. 1766</span>
            </div>
            <div className="w-px h-6 bg-postal-burgundy/30" />
            <div className="flex items-center gap-2 text-postal-burgundy/80">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span className="font-ibm-mono">1.5L+ Post Offices</span>
            </div>
            <div className="w-px h-6 bg-postal-burgundy/30" />
            <div className="flex items-center gap-2 text-postal-burgundy/80">
              <Stamp className="w-4 h-4" aria-hidden="true" />
              <span className="font-ibm-mono">World's Largest Network</span>
            </div>
          </div>

          {/* Decorative stamp */}
          <div className="hero-stamp-decoration mt-12 relative inline-block">
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 border-2 border-postal-burgundy/50 rounded-full" />
              <div className="absolute inset-4 border border-postal-burgundy/30 rounded-full" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <span className="font-cormorant text-2xl font-semibold text-postal-burgundy/80">1854</span>
                <span className="font-ibm-mono text-xs text-postal-burgundy/70 tracking-widest">FIRST STAMP</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-bounce-slow">
        <div className="flex flex-col items-center gap-2 text-antique-gold/60">
          <span className="font-ibm-mono text-xs tracking-widest">SCROLL TO BEGIN</span>
          <ChevronDown className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="w-[1px] h-16 bg-gradient-to-b from-antique-gold/50 to-transparent" />
      </div>

      {/* Corner decorations */}
      <div className="absolute top-6 left-6 w-24 h-24 border-t-2 border-l-2 border-antique-gold/30 pointer-events-none" />
      <div className="absolute top-6 right-6 w-24 h-24 border-t-2 border-r-2 border-antique-gold/30 pointer-events-none" />
      <div className="absolute bottom-6 left-6 w-24 h-24 border-b-2 border-l-2 border-antique-gold/30 pointer-events-none" />
      <div className="absolute bottom-6 right-6 w-24 h-24 border-b-2 border-r-2 border-antique-gold/30 pointer-events-none" />
    </section>
  )
}