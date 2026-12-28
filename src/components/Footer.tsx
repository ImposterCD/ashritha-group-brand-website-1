import { BrandMark, type BusinessId } from './BrandMark'
import groupData from '../data/group.json'

interface FooterProps {
  active: BusinessId
  onSwitch: (business: BusinessId) => void
}

export function Footer({ active, onSwitch }: FooterProps) {
  const isMarket = active === 'supermarket'

  return (
    <footer
      className={`text-white pb-28 sm:pb-32 pt-16 border-t transition-colors duration-500 ${
        isMarket
          ? 'bg-[#0D2E20] border-[#D4783B]/30'
          : 'bg-[#07111F] border-[#B98D5A]/30'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark variant={active} className="w-10 h-10" />
              <div>
                <p
                  className={`text-2xl font-semibold leading-none ${
                    isMarket ? 'font-market' : 'font-chit text-[#F3F5F9]'
                  }`}
                >
                  {isMarket ? 'Ashritha Supermarket' : 'Ashritha Chit Funds'}
                </p>
                <p
                  className={`text-[10px] uppercase tracking-[0.22em] mt-1 font-semibold ${
                    isMarket ? 'text-[#E39A6C]' : 'text-[#D9B482]'
                  }`}
                >
                  {groupData.name} · {groupData.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/65 mt-5 leading-relaxed max-w-md">
              {isMarket
                ? 'A neighborhood destination built around morning-fresh produce, immaculate interiors, and welcoming hospitality.'
                : 'A modern financial house anchored in clarity, statutory accountability, and long-standing community discipline.'}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3
              className={`text-xs uppercase tracking-[0.2em] font-semibold mb-4 ${
                isMarket ? 'text-[#E39A6C]' : 'text-[#D9B482]'
              }`}
            >
              Switch Division
            </h3>
            <button
              type="button"
              onClick={() => onSwitch(isMarket ? 'chitfunds' : 'supermarket')}
              className="inline-flex items-center gap-2 text-base font-semibold text-white hover:opacity-80 transition-opacity cursor-pointer"
            >
              {isMarket
                ? 'Visit Ashritha Chit Funds →'
                : 'Visit Ashritha Supermarket →'}
            </button>
          </div>

          <div className="md:col-span-3">
            <h3
              className={`text-xs uppercase tracking-[0.2em] font-semibold mb-4 ${
                isMarket ? 'text-[#E39A6C]' : 'text-[#D9B482]'
              }`}
            >
              Showcase Notice
            </h3>
            <p className="text-xs text-white/55 leading-relaxed">
              {groupData.placeholderNotice}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Ashritha Group. All rights reserved.</p>
          <p>
            {isMarket
              ? 'Frontend Corporate Brand Showcase · Local JSON Data'
              : 'Illustrative showcase content · Subject to applicable Chit Funds Act norms'}
          </p>
        </div>
      </div>
    </footer>
  )
}
