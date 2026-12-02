import { useState, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Stamp, Search, X, ChevronLeft, ChevronRight, Eye, Expand, Info, Download } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const stamps = [
  {
    id: 'scinde-dawk-red',
    title: 'Scinde Dawk — Red (1852)',
    period: '1852',
    region: 'Sindh',
    denomination: '½ Anna',
    color: 'Red on white',
    description: "Asia's first adhesive postage stamp. Circular embossed design with East India Company merchant mark. Issued by Sir Bartle Frere in Sindh.",
    image: '/Half_anna_red_Scinde_Dawk_wax_seal_-_NY2016_Rarities_Auction.jpg',
    rarity: 'Extremely Rare',
    category: 'Pre-All-India',
  },
  {
    id: 'scinde-dawk-blue',
    title: 'Scinde Dawk — Blue (1852)',
    period: '1852',
    region: 'Sindh',
    denomination: '½ Anna',
    color: 'Blue on white',
    description: 'Blue variant for official correspondence. Same circular embossed design. Even rarer than the red version.',
    image: '/Half_anna_red_Scinde_Dawk_wax_seal_-_NY2016_Rarities_Auction.jpg',
    rarity: 'Extremely Rare',
    category: 'Pre-All-India',
  },
  {
    id: 'ashoka-lions-1947',
    title: 'Ashoka Lions — 1½ Anna (1947)',
    period: '1947',
    region: 'Dominion of India',
    denomination: '1½ Anna',
    color: 'Violet',
    description: 'First commemorative stamp of independent India. Features the Lion Capital of Ashoka — adopted as the national emblem. Symbol of sovereign identity.',
    image: '/India_1947_Ashoka_Lions_1_and_half_annas.jpg',
    rarity: 'Common',
    category: 'Independence',
  },
  {
    id: 'allahabad-airmail-1911',
    title: 'First Airmail Cover (1911)',
    period: '1911',
    region: 'Allahabad → Naini',
    denomination: 'Special Flight',
    color: 'Various',
    description: "World's first official airmail flight. Carried 6,500 letters from Allahabad to Naini (10 km) on 18 February 1911. Piloted by Henri Pequet.",
    image: '/Allahabad_airmail1911.jpg',
    rarity: 'Rare',
    category: 'Airmail',
  },
  {
    id: 'baran-kotah-1885',
    title: 'Baran-Kotah Postcard (1885)',
    period: '1885',
    region: 'Rajputana',
    denomination: '¼ Anna',
    color: 'Brown on buff',
    description: 'Princely state postcard from the Kotah state. Native states issued their own stamps and stationery — a parallel postal universe.',
    image: '/Baran_Kotah_1885.jpg',
    rarity: 'Scarce',
    category: 'Princely States',
  },
  {
    id: 'bombay-london-1866',
    title: 'Bombay–London Cover (1866)',
    period: '1866',
    region: 'Bombay → London',
    denomination: 'Multiple rates',
    color: 'Mixed franking',
    description: 'Historic cover showing 28-day transit via Suez overland route. Multiple stamp frankings document the complex international rates.',
    image: '/1866_Bombay_to_London_28_days.jpg',
    rarity: 'Rare',
    category: 'International',
  },
  {
    id: 'modern-stamp-1',
    title: 'Modern India Post (2000s)',
    period: '2000s',
    region: 'Republic of India',
    denomination: 'Various',
    color: 'Multi-colour',
    description: 'Contemporary commemorative stamps celebrating Indian culture, science, personalities — continuing the philatelic tradition.',
    image: '/71IahASwbEL.jpg',
    rarity: 'Common',
    category: 'Modern',
  },
  {
    id: 'railway-mail',
    title: 'Railway Mail Service',
    period: '1870s–1970s',
    region: 'All India',
    denomination: 'Sorting marks',
    color: 'Black cancellations',
    description: 'Travelling Post Office (TPO) cancellations and sorting marks — the backbone of long-distance mail transport for a century.',
    image: '/railwam%20mail.jpg',
    rarity: 'Collectible',
    category: 'Railway',
  },
]

const categories = ['All', 'Pre-All-India', 'Independence', 'Airmail', 'Princely States', 'International', 'Modern', 'Railway']

export default function StampGallery() {
  const sectionRef = useRef(null)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedStamp, setSelectedStamp] = useState(null)
  const [viewMode, setViewMode] = useState('grid')

  const filteredStamps = selectedCategory === 'All'
    ? stamps
    : stamps.filter(s => s.category === selectedCategory)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-heading .reveal-line', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gallery-heading',
          start: 'top 80%',
        },
      })

      gsap.from('.category-filter button', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.category-filter',
          start: 'top 85%',
        },
      })

      gsap.from('.stamp-card', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stamps-grid',
          start: 'top 85%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [selectedCategory])

  const openModal = (stamp) => {
    setSelectedStamp(stamp)
    document.body.style.overflow = 'hidden'
  }

  const closeModal = () => {
    setSelectedStamp(null)
    document.body.style.overflow = ''
  }

  if (selectedStamp) {
    return (
      <div className="fixed inset-0 z-50 bg-ink-charcoal/95 backdrop-blur-sm flex items-center justify-center p-4" onClick={closeModal} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="relative max-w-5xl w-full max-h-[90vh] overflow-hidden bg-parchment border border-antique-gold/30" onClick={(e) => e.stopPropagation()}>
          <button
            className="absolute top-4 right-4 z-10 w-12 h-12 bg-ink-charcoal/80 border border-antique-gold/30 rounded-full flex items-center justify-center text-parchment hover:text-antique-gold transition-colors"
            onClick={closeModal}
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="grid lg:grid-cols-2">
            <div className="relative aspect-[3/4] overflow-hidden p-4 lg:p-8 bg-white">
              <img
                src={selectedStamp.image}
                alt={selectedStamp.title}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-6 lg:p-8 overflow-y-auto max-h-[90vh] bg-parchment">
              <span className="archival-label text-postal-burgundy mb-2 block">{selectedStamp.category}</span>
              <h2 id="modal-title" className="font-cormorant text-3xl md:text-4xl font-light text-ink-charcoal mb-4">{selectedStamp.title}</h2>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { label: 'Year', value: selectedStamp.period, icon: Stamp },
                  { label: 'Region', value: selectedStamp.region, icon: Info },
                  { label: 'Denomination', value: selectedStamp.denomination, icon: Expand },
                  { label: 'Colour', value: selectedStamp.color, icon: Eye },
                  { label: 'Rarity', value: selectedStamp.rarity, icon: Stamp },
                ].map((field) => (
                  <div key={field.label} className="bg-ink-charcoal/10 border border-ink-charcoal/20 p-4 rounded-lg">
                    <div className="flex items-center gap-1 archival-label text-postal-burgundy mb-2">
                      <field.icon className="w-4 h-4" />
                      {field.label}
                    </div>
                    <p className="font-inter text-sm font-medium text-ink-charcoal/90">{field.value}</p>
                  </div>
                ))}
              </div>

              <p className="font-inter text-base text-ink-charcoal/85 leading-relaxed mb-6">{selectedStamp.description}</p>

              <div className="flex items-center gap-4 pt-6 border-t border-antique-gold/20">
                <button className="flex items-center gap-2 px-4 py-2 bg-postal-burgundy text-parchment rounded-full font-inter text-sm hover:bg-postal-burgundy/90 transition-colors">
                  <Download className="w-4 h-4" />
                  Download Image
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-antique-gold/30 text-ink-charcoal rounded-full font-inter text-sm hover:bg-antique-gold/10 transition-colors">
                  <Info className="w-4 h-4" />
                  Full Catalogue Entry
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section ref={sectionRef} id="stamps" className="relative py-24 md:py-32 lg:py-40 paper-texture">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 border-2 border-antique-gold/20 rounded-full" />
        <div className="absolute bottom-20 left-10 w-48 h-48 border border-postal-burgundy/30 rotate-12" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="gallery-heading text-center mb-12 lg:mb-16">
          <span className="archival-label inline-block mb-6 reveal-line">Philatelic Collection · 1852–Present</span>
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-light text-ink-charcoal leading-tight">
            <span className="reveal-line block">POSTAGE STAMP</span>
            <span className="reveal-line block text-postal-burgundy">GALLERY</span>
          </h2>
          <div className="mt-8 flex justify-center">
            <div className="decorative-line" />
          </div>
          <p className="mt-8 max-w-2xl mx-auto font-inter text-lg text-ink-charcoal/60 reveal-line">
            From the circular Scinde Dawk to modern commemoratives — explore the philatelic heritage of a subcontinent through curated historical specimens.
          </p>
        </div>

        {/* Category Filter */}
        <div className="category-filter mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full font-inter text-sm font-medium transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-postal-burgundy text-parchment shadow-lg'
                    : 'bg-parchment border border-antique-gold/30 text-ink-charcoal/70 hover:border-postal-burgundy/50 hover:text-postal-burgundy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center gap-3 mb-10">
          {['grid', 'list'].map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === mode
                  ? 'bg-postal-burgundy text-parchment'
                  : 'bg-parchment border border-antique-gold/30 text-ink-charcoal/70 hover:border-postal-burgundy/50'
              }`}
              aria-label={`${mode} view`}
            >
              {mode === 'grid' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          ))}
        </div>

        {/* Stamps Grid - Centered container */}
        <div className="max-w-6xl mx-auto">
          <div className={`grid stamps-grid gap-6 justify-center ${viewMode === 'list' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'}`} style={{ maxWidth: '100%' }}>
            {filteredStamps.map((stamp) => (
              <article
                key={stamp.id}
                className="stamp-card group relative bg-parchment border border-antique-gold/20 overflow-hidden cursor-pointer"
                onClick={() => openModal(stamp)}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={stamp.image}
                    alt={stamp.title}
                    className="w-full h-full object-contain bg-white transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Category badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="archival-label px-2 py-1 bg-ink-charcoal/90 backdrop-blur-sm border border-postal-burgundy/30 text-postal-burgundy">{stamp.category}</span>
                  </div>

                  {/* Rarity badge */}
                  <div className="absolute top-3 right-3 z-10">
                    <span className="archival-label px-2 py-1 bg-antique-gold/90 backdrop-blur-sm border border-antique-gold/30 text-ink-charcoal">{stamp.rarity}</span>
                  </div>

                  {/* View icon */}
                  <div className="absolute bottom-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                    <button className="w-10 h-10 bg-parchment/90 backdrop-blur-sm border border-antique-gold/30 rounded-full flex items-center justify-center text-ink-charcoal hover:text-postal-burgundy" onClick={(e) => { e.stopPropagation(); openModal(stamp); }}>
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-ibm-mono text-xs text-postal-burgundy">{stamp.period}</p>
                    <p className="font-inter text-sm font-medium text-ink-charcoal">{stamp.denomination}</p>
                  </div>
                  <h3 className="font-cormorant text-lg font-medium text-ink-charcoal mb-1 group-hover:text-postal-burgundy transition-colors">{stamp.title}</h3>
                  <p className="font-inter text-xs text-ink-charcoal/50">{stamp.region}</p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-postal-burgundy to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </article>
            ))}

            {filteredStamps.length === 0 && (
              <div className="col-span-full text-center py-12">
                <Stamp className="w-12 h-12 text-antique-gold/50 mx-auto mb-4" />
                <p className="font-inter text-ink-charcoal/60">No stamps found in this category</p>
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: stamps.length, label: 'Total Specimens' },
              { value: '1852', label: 'Earliest Issue' },
              { value: '8', label: 'Categories' },
              { value: '3', label: 'Rarity Tiers' },
            ].map((stat, i) => (
              <div key={i} className="text-center p-6 bg-parchment border border-antique-gold/20 relative overflow-hidden group">
                <p className="font-cormorant text-4xl md:text-5xl font-semibold text-postal-burgundy mb-1">{stat.value}</p>
                <p className="font-inter text-sm text-ink-charcoal/60">{stat.label}</p>
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-antique-gold/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}