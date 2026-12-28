import { Store, Landmark } from 'lucide-react'
import type { BusinessId } from './BrandMark'

interface BusinessDockProps {
  active: BusinessId
  onSwitch: (business: BusinessId) => void
}

export function BusinessDock({ active, onSwitch }: BusinessDockProps) {
  const isMarket = active === 'supermarket'

  return (
    <div
      className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-[440px] sm:w-auto"
      role="navigation"
      aria-label="Unified Business Switcher Dock"
    >
      <div
        className={`flex items-center gap-1.5 p-1.5 rounded-full backdrop-blur-xl shadow-[0_20px_55px_rgba(0,0,0,0.26)] border transition-all duration-500 ${
          isMarket
            ? 'bg-[#F4F7F2]/94 border-[#0D2E20]/15'
            : 'bg-[#0B192C]/92 border-[#B98D5A]/40'
        }`}
      >
        <button
          type="button"
          onClick={() => onSwitch('supermarket')}
          aria-pressed={isMarket}
          className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full transition-all duration-300 active:scale-95 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap ${
            isMarket
              ? 'bg-[#0D2E20] text-[#F4F7F2] shadow-md shadow-[#0D2E20]/25'
              : 'text-[#F3F5F9]/70 hover:text-white hover:bg-white/10'
          }`}
        >
          <Store className="w-4 h-4 shrink-0" />
          <span className="flex flex-col items-start leading-none">
            <span className="text-[9px] uppercase tracking-[0.2em] opacity-75">
              Ashritha
            </span>
            <span className="text-xs sm:text-sm font-semibold mt-0.5">
              Supermarket
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSwitch('chitfunds')}
          aria-pressed={!isMarket}
          className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full transition-all duration-300 active:scale-95 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap ${
            !isMarket
              ? 'bronze-gradient text-[#0B192C] shadow-md shadow-[#B98D5A]/30'
              : 'text-[#0D2E20]/70 hover:text-[#0D2E20] hover:bg-[#0D2E20]/8'
          }`}
        >
          <Landmark className="w-4 h-4 shrink-0" />
          <span className="flex flex-col items-start leading-none">
            <span className="text-[9px] uppercase tracking-[0.2em] opacity-75">
              Ashritha
            </span>
            <span className="text-xs sm:text-sm font-semibold mt-0.5">
              Chit Funds
            </span>
          </span>
        </button>
      </div>
    </div>
  )
}
