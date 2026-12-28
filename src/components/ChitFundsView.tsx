import {
  ShieldCheck,
  Scale,
  Eye,
  Clock,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react'
import data from '../data/chitFunds.json'
import { Reveal } from './Reveal'
import { Tilt3D } from './Tilt3D'
import type { ChitFundsPageId } from './Header'

const VALUE_ICONS = [ShieldCheck, Scale, Eye, Clock]

interface ChitFundsViewProps {
  page: ChitFundsPageId
  onNavigate: (page: ChitFundsPageId) => void
}

function ChitPageBanner({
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
    <section className="bg-[#0B192C] text-[#F3F5F9] pt-28 pb-16 sm:pt-32 sm:pb-20 arch-grid">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <button
          type="button"
          onClick={onHome}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D9B482] hover:text-white transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </button>
        <span className="block text-[11px] uppercase tracking-[0.26em] text-[#D9B482] font-semibold">
          {eyebrow}
        </span>
        <h1 className="animate-hero-rise font-chit text-4xl sm:text-5xl lg:text-6xl font-semibold mt-3 leading-[1.06] max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="animate-hero-rise-delay text-base sm:text-lg text-[#F3F5F9]/75 mt-4 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}

export function ChitFundsView({ page, onNavigate }: ChitFundsViewProps) {
  return (
    <div className="bg-[#F3F5F9] text-[#142235] animate-business-enter min-h-[85vh]">
      {/* ── PAGE: HOME ── */}
      {page === 'home' && (
        <>
          <section className="relative bg-[#0B192C] text-[#F3F5F9] overflow-hidden arch-grid pt-20">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                <div className="lg:col-span-6">
                  <span className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.26em] text-[#D9B482] font-semibold">
                    <span className="w-8 h-px bg-[#B98D5A]" />
                    {data.eyebrow}
                  </span>

                  <h1 className="animate-hero-rise font-chit text-5xl sm:text-6xl lg:text-[74px] font-semibold text-[#F3F5F9] leading-[1.03] mt-7">
                    {data.hero.headline}
                    <span className="block italic text-[#D9B482] mt-1">
                      {data.hero.headlineAccent}
                    </span>
                  </h1>

                  <p className="animate-hero-rise-delay text-base sm:text-lg text-[#F3F5F9]/76 max-w-xl mt-6 leading-relaxed">
                    {data.hero.description}
                  </p>

                  <div className="animate-hero-rise-delay-2 mt-9 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('process')}
                      className="inline-flex items-center gap-2 bronze-gradient text-[#0B192C] text-sm font-bold px-7 py-3.5 rounded-sm hover:opacity-95 active:scale-95 transition-all shadow-lg shadow-black/25 cursor-pointer"
                    >
                      Explore Process
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('about')}
                      className="border border-[#B98D5A]/55 text-[#F3F5F9] text-sm font-semibold px-7 py-3.5 rounded-sm hover:bg-[#B98D5A]/12 transition-colors cursor-pointer"
                    >
                      Corporate Profile
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 flex justify-center lg:justify-end">
                  <Tilt3D maxTilt={7} scale={1.03} className="w-full max-w-[520px] rounded-sm">
                    <div className="relative w-full">
                      <div className="absolute -top-4 -right-4 w-28 h-28 border-t-2 border-r-2 border-[#B98D5A]/80 pointer-events-none" />
                      <div className="absolute -bottom-4 -left-4 w-28 h-28 border-b-2 border-l-2 border-[#B98D5A]/80 pointer-events-none" />
                      <div className="relative overflow-hidden rounded-sm shadow-[0_32px_80px_rgba(0,0,0,0.45)] aspect-[4/3] bg-[#132944]">
                        <img
                          src={data.hero.image}
                          alt={data.hero.imageAlt}
                          className="w-full h-full object-cover animate-ken-burns"
                        />
                      </div>
                    </div>
                  </Tilt3D>
                </div>
              </div>
            </div>

            <div className="border-t border-[#B98D5A]/25 bg-[#07111F]/90">
              <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {data.hero.highlights.map((h) => (
                  <div key={h.label} className="sm:border-l sm:border-[#B98D5A]/25 sm:pl-6 first:border-l-0 first:pl-0">
                    <p className="font-chit text-3xl sm:text-4xl font-semibold text-[#D9B482]">
                      {h.value}
                    </p>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#F3F5F9]/68 mt-1">
                      {h.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Dedicated Page Portal Cards */}
          <section className="py-20 lg:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="mb-10">
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#9B7142] font-bold">
                  Explore Ashritha Chit Funds
                </span>
                <h2 className="font-chit text-4xl font-semibold text-[#0B192C] mt-2">
                  Navigate to a dedicated page.
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {(
                  [
                    { id: 'about', label: 'About the Company', desc: 'Institutional profile & stewardship' },
                    { id: 'purpose', label: 'Purpose & Values', desc: 'Story, mission, vision & principles' },
                    { id: 'services', label: 'Services Overview', desc: 'Structured community savings areas' },
                    { id: 'process', label: 'How It Works', desc: 'Four clear monthly stages' },
                    { id: 'offices', label: 'Offices & Infrastructure', desc: 'Calm private advisory spaces' },
                    { id: 'branches', label: 'Branch Locations', desc: 'Addresses, hours & contacts' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="group p-7 rounded-sm bg-[#F3F5F9] border border-[#D8DEE8] hover:border-[#B98D5A] hover:bg-white hover:-translate-y-1 active:scale-[0.98] transition-all text-left cursor-pointer flex flex-col justify-between min-h-[140px]"
                  >
                    <div>
                      <p className="font-chit text-3xl font-semibold text-[#0B192C]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#5E6D82] mt-1">{item.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-[#9B7142] mt-4">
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

      {/* ── PAGE: ABOUT ── */}
      {page === 'about' && (
        <>
          <ChitPageBanner
            eyebrow={data.about.eyebrow}
            title={data.about.title}
            subtitle={data.about.lead}
            onHome={() => onNavigate('home')}
          />
          <section className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <Reveal className="lg:col-span-6">
                  <div className="rounded-sm overflow-hidden border border-[#D8DEE8] shadow-[0_24px_60px_rgba(11,25,44,0.12)]">
                    <img
                      src={data.about.image}
                      alt={data.about.imageAlt}
                      className="w-full aspect-[4/3] object-cover"
                    />
                  </div>
                </Reveal>
                <Reveal delay={100} className="lg:col-span-6">
                  <p className="text-lg text-[#0B192C]/85 font-medium leading-relaxed">
                    {data.about.lead}
                  </p>
                  <p className="text-base text-[#4B5B70] mt-5 leading-relaxed">
                    {data.about.body}
                  </p>
                </Reveal>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── PAGE: PURPOSE & VALUES ── */}
      {page === 'purpose' && (
        <>
          <ChitPageBanner
            eyebrow={data.storyMissionVision.eyebrow}
            title={data.storyMissionVision.title}
            subtitle={data.values.title}
            onHome={() => onNavigate('home')}
          />
          <section className="py-20 lg:py-24 bg-[#F3F5F9]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid md:grid-cols-3 gap-7 mb-20">
                {data.storyMissionVision.cards.map((card, i) => (
                  <Reveal key={card.label} delay={i * 90}>
                    <Tilt3D maxTilt={6} scale={1.02} className="h-full rounded-sm">
                      <article className="group h-full overflow-hidden rounded-sm bg-white border border-[#D8DEE8] border-t-4 border-t-[#B98D5A] shadow-sm flex flex-col">
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#0B192C]">
                          <img
                            src={card.image}
                            alt={card.imageAlt}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/60 via-transparent to-transparent" />
                          <span className="absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.22em] font-bold px-2.5 py-1 rounded-sm bg-[#0B192C]/85 text-[#D9B482]">
                            {card.label}
                          </span>
                        </div>
                        <div className="p-7 flex-1">
                          <h2 className="font-chit text-3xl font-semibold text-[#0B192C]">
                            {card.title}
                          </h2>
                          <p className="text-sm text-[#4B5B70] mt-3.5 leading-relaxed">
                            {card.body}
                          </p>
                        </div>
                      </article>
                    </Tilt3D>
                  </Reveal>
                ))}
              </div>

              <div className="pt-14 border-t border-[#D8DEE8]">
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#9B7142] font-bold">
                  {data.values.eyebrow}
                </span>
                <h2 className="font-chit text-4xl font-semibold text-[#0B192C] mt-2 mb-10">
                  {data.values.title}
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {data.values.items.map((val, i) => {
                    const Icon = VALUE_ICONS[i % VALUE_ICONS.length]
                    return (
                      <Reveal key={val.title} delay={i * 75}>
                        <div className="h-full p-7 rounded-sm bg-white border border-[#D8DEE8] flex items-start gap-5">
                          <div className="w-12 h-12 rounded-sm bg-[#0B192C] text-[#D9B482] flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-chit text-3xl font-semibold text-[#0B192C] leading-tight">
                              {val.title}
                            </h3>
                            <p className="text-sm text-[#4B5B70] mt-2 leading-relaxed">
                              {val.description}
                            </p>
                          </div>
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

      {/* ── PAGE: SERVICES ── */}
      {page === 'services' && (
        <>
          <ChitPageBanner
            eyebrow={data.services.eyebrow}
            title={data.services.title}
            subtitle={data.services.subtitle}
            onHome={() => onNavigate('home')}
          />
          <section className="py-20 lg:py-24 bg-[#F3F5F9]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid md:grid-cols-2 gap-6">
                {data.services.items.map((item, i) => (
                  <Reveal key={item.number} delay={i * 80}>
                    <article className="h-full p-8 rounded-sm bg-[#0B192C] text-[#F3F5F9] border border-[#B98D5A]/35 hover:border-[#D9B482] transition-colors flex gap-6 shadow-md">
                      <span className="font-chit text-4xl font-semibold text-[#D9B482] shrink-0 leading-none">
                        {item.number}
                      </span>
                      <div>
                        <h2 className="font-chit text-3xl font-semibold leading-tight">
                          {item.title}
                        </h2>
                        <p className="text-sm text-[#F3F5F9]/75 mt-3 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── PAGE: PROCESS ── */}
      {page === 'process' && (
        <>
          <ChitPageBanner
            eyebrow={data.howItWorks.eyebrow}
            title={data.howItWorks.title}
            subtitle={data.howItWorks.subtitle}
            onHome={() => onNavigate('home')}
          />
          <section className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                <div className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-[#B98D5A]/45" />
                {data.howItWorks.steps.map((s, i) => (
                  <Reveal key={s.step} delay={i * 85} className="relative">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-[#0B192C] text-[#D9B482] border border-[#B98D5A] font-chit text-2xl font-semibold relative z-10 shadow-md">
                      {s.step}
                    </div>
                    <h2 className="font-chit text-3xl font-semibold text-[#0B192C] mt-5">
                      {s.title}
                    </h2>
                    <p className="text-sm text-[#4B5B70] mt-2.5 leading-relaxed">
                      {s.description}
                    </p>
                  </Reveal>
                ))}
              </div>

              <div className="mt-16 grid md:grid-cols-2 gap-6">
                <Reveal>
                  <Tilt3D maxTilt={6} scale={1.02} className="rounded-sm">
                    <div className="overflow-hidden rounded-sm border border-[#D8DEE8] shadow-md aspect-[16/10] bg-[#0B192C]">
                      <img
                        src="./images/chit-meeting-a.jpg"
                        alt="Orderly private room used for transparent monthly discussions"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </Tilt3D>
                </Reveal>
                <Reveal delay={100}>
                  <Tilt3D maxTilt={6} scale={1.02} className="rounded-sm">
                    <div className="overflow-hidden rounded-sm border border-[#D8DEE8] shadow-md aspect-[16/10] bg-[#0B192C]">
                      <img
                        src="./images/chit-meeting-b.jpg"
                        alt="Modern executive consultation suite supporting member clarity"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </Tilt3D>
                </Reveal>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── PAGE: OFFICES ── */}
      {page === 'offices' && (
        <>
          <ChitPageBanner
            eyebrow={data.infrastructure.eyebrow}
            title={data.infrastructure.title}
            subtitle={data.infrastructure.description}
            onHome={() => onNavigate('home')}
          />
          <section className="py-20 lg:py-24 bg-[#F3F5F9]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="rounded-sm overflow-hidden border border-[#D8DEE8] shadow-[0_24px_60px_rgba(11,25,44,0.12)] mb-12">
                <img
                  src={data.infrastructure.image}
                  alt={data.infrastructure.imageAlt}
                  className="w-full max-h-[540px] object-cover"
                />
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {data.infrastructure.features.map((feat, i) => (
                  <Reveal key={feat.number} delay={i * 80}>
                    <div className="h-full p-7 rounded-sm bg-white border border-[#D8DEE8] hover:border-[#B98D5A] transition-colors">
                      <span className="font-chit text-3xl font-semibold text-[#B98D5A]">
                        {feat.number}
                      </span>
                      <h2 className="font-chit text-3xl font-semibold text-[#0B192C] mt-1.5">
                        {feat.title}
                      </h2>
                      <p className="text-sm text-[#4B5B70] mt-2.5 leading-relaxed">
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

      {/* ── PAGE: BRANCHES ── */}
      {page === 'branches' && (
        <>
          <ChitPageBanner
            eyebrow={data.locations.eyebrow}
            title={data.locations.title}
            subtitle={data.locations.note}
            onHome={() => onNavigate('home')}
          />
          <section className="py-20 lg:py-24 bg-[#F3F5F9]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid md:grid-cols-2 gap-8">
                {data.locations.branches.map((branch, i) => (
                  <Reveal key={branch.name} delay={i * 80}>
                    <Tilt3D maxTilt={6} scale={1.02} className="h-full rounded-sm">
                      <article className="group h-full overflow-hidden rounded-sm bg-white border border-[#D8DEE8] hover:border-[#B98D5A] shadow-sm transition-colors flex flex-col">
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#0B192C]">
                          <img
                            src={branch.image}
                            alt={branch.imageAlt}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/55 via-transparent to-transparent" />
                          <span className="absolute top-4 right-4 text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-sm bg-[#0B192C]/90 text-[#D9B482]">
                            Placeholder · {branch.city}
                          </span>
                        </div>
                        <div className="p-8 flex-1">
                          <h2 className="font-chit text-3xl font-semibold text-[#0B192C]">
                            {branch.name}
                          </h2>
                          <div className="mt-5 space-y-3 text-sm text-[#4B5B70]">
                            <p className="flex items-start gap-2.5">
                              <MapPin className="w-4 h-4 text-[#B98D5A] shrink-0 mt-0.5" />
                              <span>{branch.address}</span>
                            </p>
                            <p className="flex items-center gap-2.5">
                              <Clock className="w-4 h-4 text-[#B98D5A] shrink-0" />
                              <span>{branch.hours}</span>
                            </p>
                            <p className="flex items-center gap-2.5">
                              <Phone className="w-4 h-4 text-[#B98D5A] shrink-0" />
                              <span>{branch.phone}</span>
                            </p>
                            <p className="flex items-center gap-2.5">
                              <Mail className="w-4 h-4 text-[#B98D5A] shrink-0" />
                              <span>{branch.email}</span>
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
    </div>
  )
}
