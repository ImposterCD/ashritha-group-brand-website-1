import { useState, useEffect } from 'react'
import {
  Leaf,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  MapPin,
  Clock,
  Phone,
  Mail,
  X,
  Maximize2,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react'
import data from '../data/supermarket.json'
import { Reveal } from './Reveal'
import { Tilt3D } from './Tilt3D'
import type { SupermarketPageId } from './Header'

const COMMITMENT_ICONS = [Leaf, Sparkles, ShieldCheck, HeartHandshake]

const RIBBON_ITEMS = [
  'Hand-Checked Every Dawn',
  'Sunlit, Airy Aisles',
  'Crafted for Families',
  'Warm Floor Hospitality',
  'Immaculate Daily Hygiene',
  'Your Neighborhood Flagship',
]

interface SupermarketViewProps {
  page: SupermarketPageId
  onNavigate: (page: SupermarketPageId) => void
}

function MarketPageBanner({
  eyebrow,
  title,
  subtitle,
  onHome,
}: {
  eyebrow: string
  title: string
  subtitle?: string
  onHome: () => void
}) {
  return (
    <section className="bg-[#0D2E20] text-[#F4F7F2] pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <button
          type="button"
          onClick={onHome}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#E39A6C] hover:text-white transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </button>
        <span className="block text-[11px] uppercase tracking-[0.24em] text-[#E39A6C] font-bold">
          {eyebrow}
        </span>
        <h1 className="animate-hero-rise font-market text-4xl sm:text-5xl lg:text-6xl font-semibold mt-3 leading-[1.06] max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="animate-hero-rise-delay text-base sm:text-lg text-[#F4F7F2]/75 mt-4 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}

export function SupermarketView({ page, onNavigate }: SupermarketViewProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null)
    }
    if (lightboxIdx !== null) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIdx])

  const activePhoto =
    lightboxIdx !== null ? data.gallery.photos[lightboxIdx] : null

  return (
    <div className="bg-[#F4F7F2] text-[#172820] animate-business-enter min-h-[85vh]">
      {/* ── PAGE: HOME ── */}
      {page === 'home' && (
        <>
          <section className="relative pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0D2E20]/8 text-[#0D2E20] text-[11px] uppercase tracking-[0.22em] font-semibold">
                    <span className="w-2 h-2 rounded-full bg-[#D4783B]" />
                    {data.eyebrow}
                  </div>

                  <h1 className="animate-hero-rise font-market text-5xl sm:text-6xl lg:text-[72px] font-semibold text-[#0D2E20] leading-[1.03] mt-7">
                    {data.hero.headline}
                    <span className="block italic text-[#D4783B] mt-1">
                      {data.hero.headlineAccent}
                    </span>
                  </h1>

                  <p className="animate-hero-rise-delay text-base sm:text-lg text-[#485950] max-w-xl mt-6 leading-relaxed">
                    {data.hero.description}
                  </p>

                  <div className="animate-hero-rise-delay-2 mt-9 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('about')}
                      className="inline-flex items-center gap-2 bg-[#0D2E20] text-[#F4F7F2] text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-[#174632] active:scale-95 transition-all shadow-lg shadow-[#0D2E20]/15 cursor-pointer"
                    >
                      Discover the Market
                      <ArrowDownRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('gallery')}
                      className="text-sm font-semibold text-[#0D2E20] underline underline-offset-8 decoration-[#D4783B] decoration-2 hover:text-[#D4783B] transition-colors cursor-pointer"
                    >
                      View Photo Gallery
                    </button>
                  </div>

                  <div className="mt-12 pt-8 border-t border-[#DCE4D7] grid grid-cols-3 gap-5">
                    {data.hero.highlights.map((h) => (
                      <div key={h.label}>
                        <p className="font-market text-2xl sm:text-3xl font-semibold text-[#0D2E20]">
                          {h.value}
                        </p>
                        <p className="text-xs text-[#596B62] mt-1 leading-snug">
                          {h.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6 flex justify-center lg:justify-end">
                  <Tilt3D maxTilt={8} scale={1.03} className="w-full max-w-[500px] rounded-t-[999px] rounded-b-3xl">
                    <div className="relative w-full">
                      <div className="absolute -inset-3 rounded-t-[999px] rounded-b-3xl border border-[#D4783B]/45 pointer-events-none" />
                      <div className="relative rounded-t-[999px] rounded-b-3xl overflow-hidden shadow-[0_30px_70px_rgba(13,46,32,0.2)] aspect-[4/5] bg-[#DCE4D7]">
                        <img
                          src={data.hero.image}
                          alt={data.hero.imageAlt}
                          className="w-full h-full object-cover animate-zoom-breathe"
                        />
                      </div>
                      <div className="animate-float-soft absolute -bottom-5 -left-5 sm:-left-8 bg-white rounded-2xl p-4 sm:p-5 shadow-xl border border-[#DCE4D7] max-w-[220px]">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4783B] font-bold">
                          Dawn Ritual
                        </p>
                        <p className="font-market text-lg font-semibold text-[#0D2E20] mt-1 leading-snug">
                          Bright aisles, fresh baskets, ready before sunrise.
                        </p>
                      </div>
                    </div>
                  </Tilt3D>
                </div>
              </div>
            </div>
          </section>

          <div
            className="bg-[#0D2E20] text-[#F4F7F2] py-4 overflow-hidden mt-4"
            aria-hidden="true"
          >
            <div className="ribbon-track">
              {[...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS].map(
                (text, idx) => (
                  <span
                    key={`${text}-${idx}`}
                    className="inline-flex items-center gap-7 px-7 text-xs uppercase tracking-[0.24em] font-semibold whitespace-nowrap"
                  >
                    <span>{text}</span>
                    <span className="w-2 h-2 rotate-45 bg-[#D4783B]" />
                  </span>
                ),
              )}
            </div>
          </div>

          {/* 3D Rotating Culinary & Freshness Turntable Band */}
          <section className="py-20 lg:py-28 bg-[#0D2E20] text-[#F4F7F2] overflow-hidden">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid lg:grid-cols-12 gap-12 items-center">
                <Reveal className="lg:col-span-5">
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#E39A6C] font-bold">
                    3D Sensory Atmosphere
                  </span>
                  <h2 className="font-market text-4xl sm:text-5xl font-semibold mt-3 leading-[1.08]">
                    Color, aroma &amp; craft in constant motion.
                  </h2>
                  <p className="text-base text-[#F4F7F2]/75 mt-5 leading-relaxed">
                    Hover over any rotating showcase plate or tilt a frame to feel
                    the texture, warmth, and morning freshness behind Ashritha
                    Supermarket.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('gallery')}
                    className="mt-8 inline-flex items-center gap-2 bg-[#D4783B] text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-[#E38B4F] active:scale-95 transition-all cursor-pointer"
                  >
                    Open Full Gallery
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Reveal>

                <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 items-center justify-items-center">
                  {[
                    {
                      src: './images/market-fruits.jpg',
                      label: 'Harvest Court',
                      spin: 'animate-turntable',
                    },
                    {
                      src: './images/supermarket-pantry.jpg',
                      label: 'Spice Atelier',
                      spin: 'animate-turntable-slow',
                    },
                    {
                      src: './images/market-bakery-2.jpg',
                      label: 'Artisan Bakery',
                      spin: 'animate-turntable',
                    },
                  ].map((dish) => (
                    <Tilt3D
                      key={dish.label}
                      maxTilt={14}
                      scale={1.08}
                      className="flex flex-col items-center gap-3 rounded-full"
                    >
                      <div className="relative p-2 rounded-full border-2 border-dashed border-[#E39A6C]/50 shadow-[0_24px_55px_rgba(0,0,0,0.4)]">
                        <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden ring-4 ring-white/15">
                          <img
                            src={dish.src}
                            alt={dish.label}
                            className={`w-full h-full object-cover ${dish.spin}`}
                          />
                        </div>
                      </div>
                      <span className="font-market text-lg text-[#F4F7F2] font-medium">
                        {dish.label}
                      </span>
                    </Tilt3D>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Dedicated Page Portal Cards */}
          <section className="py-20 lg:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="mb-10">
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#D4783B] font-bold">
                  Explore Ashritha Supermarket
                </span>
                <h2 className="font-market text-3xl sm:text-4xl font-semibold text-[#0D2E20] mt-2">
                  Choose a dedicated page to browse.
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {(
                  [
                    { id: 'about', label: 'About & Feeling', desc: 'Our story & hospitality' },
                    { id: 'story', label: 'Mission & Vision', desc: 'Values & commitments' },
                    { id: 'spaces', label: 'Spaces & Design', desc: 'Store infrastructure' },
                    { id: 'gallery', label: 'Photo Gallery', desc: 'Visual floor tour' },
                    { id: 'stores', label: 'Store Locations', desc: 'Addresses & hours' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="group p-6 rounded-2xl bg-[#F4F7F2] border border-[#DCE4D7] hover:border-[#D4783B] hover:bg-white hover:-translate-y-1 active:scale-[0.98] transition-all text-left cursor-pointer flex flex-col justify-between min-h-[140px]"
                  >
                    <div>
                      <p className="font-market text-xl font-semibold text-[#0D2E20]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#596B62] mt-1">{item.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4783B] mt-4">
                      Open page
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── PAGE: ABOUT & EXPERIENCE ── */}
      {page === 'about' && (
        <>
          <MarketPageBanner
            eyebrow={data.about.eyebrow}
            title={data.about.title}
            subtitle={data.about.lead}
            onHome={() => onNavigate('home')}
          />

          <section className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <Reveal className="lg:col-span-6 grid grid-cols-2 gap-4 items-end">
                  <div className="rounded-3xl overflow-hidden shadow-lg aspect-[3/4] bg-[#DCE4D7]">
                    <img
                      src={data.about.image}
                      alt={data.about.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/5] mb-8 bg-[#DCE4D7]">
                    <img
                      src="./images/market-fruits.jpg"
                      alt="Colorful seasonal fruits and harvest table"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Reveal>
                <Reveal delay={100} className="lg:col-span-6">
                  <p className="text-lg text-[#0D2E20]/85 font-medium leading-relaxed">
                    {data.about.lead}
                  </p>
                  <p className="text-base text-[#485950] mt-5 leading-relaxed">
                    {data.about.body}
                  </p>
                </Reveal>
              </div>
            </div>
          </section>

          <section className="py-20 lg:py-24 bg-[#F4F7F2] border-t border-[#DCE4D7]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#D4783B] font-bold">
                {data.experience.eyebrow}
              </span>
              <h2 className="font-market text-4xl font-semibold text-[#0D2E20] mt-2 mb-12">
                {data.experience.title}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {data.experience.pillars.map((pillar, i) => (
                  <Reveal key={pillar.step} delay={i * 75}>
                    <div className="h-full p-7 rounded-2xl bg-white border border-[#DCE4D7]">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#D4783B] text-white font-market text-sm font-bold">
                        {pillar.step}
                      </span>
                      <h3 className="font-market text-2xl font-semibold text-[#0D2E20] mt-4">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#485950] mt-2 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── PAGE: MISSION, VISION & COMMITMENTS ── */}
      {page === 'story' && (
        <>
          <MarketPageBanner
            eyebrow={data.storyMissionVision.eyebrow}
            title={data.storyMissionVision.title}
            subtitle={data.commitments.title}
            onHome={() => onNavigate('home')}
          />

          <section className="py-20 lg:py-28 bg-[#F4F7F2]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid md:grid-cols-3 gap-7 mb-20">
                {data.storyMissionVision.cards.map((card, i) => (
                  <Reveal key={card.label} delay={i * 90}>
                    <Tilt3D maxTilt={7} scale={1.02} className="h-full rounded-3xl">
                      <article className="group relative h-full rounded-3xl bg-white border border-[#DCE4D7] hover:border-[#D4783B]/60 shadow-sm transition-all duration-300 overflow-hidden flex flex-col">
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#DCE4D7]">
                          <img
                            src={card.image}
                            alt={card.imageAlt}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0D2E20]/55 via-transparent to-transparent" />
                          <span className="absolute bottom-3 left-4 inline-block text-[10px] uppercase tracking-[0.22em] font-bold px-3 py-1 rounded-full bg-[#F4F7F2]/92 text-[#0D2E20]">
                            {card.label}
                          </span>
                          <span className="font-market text-4xl font-bold text-white/80 absolute top-2.5 right-4 select-none drop-shadow">
                            0{i + 1}
                          </span>
                        </div>
                        <div className="p-7 flex flex-col flex-1">
                          <h2 className="font-market text-3xl font-semibold text-[#0D2E20]">
                            {card.title}
                          </h2>
                          <p className="text-sm text-[#485950] mt-3.5 leading-relaxed">
                            {card.body}
                          </p>
                        </div>
                      </article>
                    </Tilt3D>
                  </Reveal>
                ))}
              </div>

              <div className="pt-14 border-t border-[#DCE4D7]">
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#D4783B] font-bold">
                  {data.commitments.eyebrow}
                </span>
                <h2 className="font-market text-3xl sm:text-4xl font-semibold text-[#0D2E20] mt-2 mb-10">
                  {data.commitments.title}
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {data.commitments.items.map((item, i) => {
                    const Icon = COMMITMENT_ICONS[i % COMMITMENT_ICONS.length]
                    return (
                      <Reveal key={item.title} delay={i * 70}>
                        <div className="h-full p-6 rounded-2xl bg-white border border-[#DCE4D7]">
                          <Icon className="w-6 h-6 text-[#D4783B]" />
                          <h3 className="font-market text-xl font-semibold text-[#0D2E20] mt-4">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#485950] mt-2 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </Reveal>
                    )
                  })}
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── PAGE: SPACES & INFRASTRUCTURE ── */}
      {page === 'spaces' && (
        <>
          <MarketPageBanner
            eyebrow={data.infrastructure.eyebrow}
            title={data.infrastructure.title}
            subtitle={data.infrastructure.description}
            onHome={() => onNavigate('home')}
          />

          <section className="py-20 lg:py-24 bg-[#F4F7F2]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="rounded-3xl overflow-hidden border border-[#DCE4D7] shadow-[0_24px_65px_rgba(13,46,32,0.12)] mb-12">
                <img
                  src={data.infrastructure.image}
                  alt={data.infrastructure.imageAlt}
                  className="w-full max-h-[540px] object-cover"
                />
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {data.infrastructure.features.map((feat, i) => (
                  <Reveal key={feat.number} delay={i * 75}>
                    <div className="h-full p-7 rounded-2xl bg-white border border-[#DCE4D7] hover:border-[#D4783B]/70 transition-colors">
                      <span className="font-market text-3xl italic text-[#D4783B]">
                        {feat.number}
                      </span>
                      <h2 className="font-market text-2xl font-semibold text-[#0D2E20] mt-2">
                        {feat.title}
                      </h2>
                      <p className="text-sm text-[#485950] mt-2.5 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── PAGE: GALLERY ── */}
      {page === 'gallery' && (
        <>
          <MarketPageBanner
            eyebrow={data.gallery.eyebrow}
            title={data.gallery.title}
            subtitle={data.gallery.subtitle}
            onHome={() => onNavigate('home')}
          />

          <section className="py-20 lg:py-24 bg-[#F4F7F2]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {data.gallery.photos.map((photo, idx) => (
                  <Tilt3D
                    key={photo.caption}
                    maxTilt={7}
                    scale={1.02}
                    className={`rounded-3xl ${idx === 0 ? 'md:col-span-2' : ''}`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className={`group relative block w-full overflow-hidden rounded-3xl border border-[#DCE4D7] shadow-sm text-left cursor-pointer ${
                        idx === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D2E20]/82 via-transparent to-transparent" />
                      <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/25 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-4 h-4" />
                      </div>
                      <div className="absolute bottom-5 left-5 right-5 text-white">
                        <p className="font-market text-2xl font-semibold">
                          {photo.caption}
                        </p>
                        <p className="text-xs text-white/80 mt-1">{photo.detail}</p>
                      </div>
                    </button>
                  </Tilt3D>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── PAGE: STORES ── */}
      {page === 'stores' && (
        <>
          <MarketPageBanner
            eyebrow={data.locations.eyebrow}
            title={data.locations.title}
            subtitle={data.locations.note}
            onHome={() => onNavigate('home')}
          />

          <section className="py-20 lg:py-24 bg-[#F4F7F2]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid md:grid-cols-2 gap-8">
                {data.locations.stores.map((store, i) => (
                  <Reveal key={store.name} delay={i * 80}>
                    <Tilt3D maxTilt={6} scale={1.02} className="h-full rounded-3xl">
                      <article className="group h-full overflow-hidden rounded-3xl bg-white border border-[#DCE4D7] hover:border-[#D4783B]/60 shadow-sm transition-colors flex flex-col">
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#DCE4D7]">
                          <img
                            src={store.image}
                            alt={store.imageAlt}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0D2E20]/50 via-transparent to-transparent" />
                          <span className="absolute top-4 right-4 text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full bg-[#0D2E20]/90 text-[#F4F7F2] backdrop-blur-sm">
                            Placeholder · {store.city}
                          </span>
                        </div>
                        <div className="p-8 flex-1">
                          <h2 className="font-market text-3xl font-semibold text-[#0D2E20]">
                            {store.name}
                          </h2>
                          <div className="mt-5 space-y-3 text-sm text-[#485950]">
                            <p className="flex items-start gap-2.5">
                              <MapPin className="w-4 h-4 text-[#D4783B] shrink-0 mt-0.5" />
                              <span>{store.address}</span>
                            </p>
                            <p className="flex items-center gap-2.5">
                              <Clock className="w-4 h-4 text-[#D4783B] shrink-0" />
                              <span>{store.hours}</span>
                            </p>
                            <p className="flex items-center gap-2.5">
                              <Phone className="w-4 h-4 text-[#D4783B] shrink-0" />
                              <span>{store.phone}</span>
                            </p>
                            <p className="flex items-center gap-2.5">
                              <Mail className="w-4 h-4 text-[#D4783B] shrink-0" />
                              <span>{store.email}</span>
                            </p>
                          </div>
                        </div>
                      </article>
                    </Tilt3D>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Visual Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-[70] bg-[#0D2E20]/94 backdrop-blur-md flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close photograph"
            className="absolute top-6 right-6 p-2.5 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-5xl w-full animate-lightbox-in" onClick={(e) => e.stopPropagation()}>
            <img
              src={activePhoto.src}
              alt={activePhoto.caption}
              className="w-full max-h-[76vh] object-contain rounded-2xl shadow-2xl"
            />
            <div className="mt-4 text-center text-white">
              <p className="font-market text-2xl font-semibold">
                {activePhoto.caption}
              </p>
              <p className="text-sm text-white/75 mt-1">{activePhoto.detail}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
