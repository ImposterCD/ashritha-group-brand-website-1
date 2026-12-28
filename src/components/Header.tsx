import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { BrandMark, type BusinessId } from './BrandMark'

export type SupermarketPageId =
  | 'home'
  | 'about'
  | 'story'
  | 'spaces'
  | 'gallery'
  | 'stores'

export type ChitFundsPageId =
  | 'home'
  | 'about'
  | 'purpose'
  | 'services'
  | 'process'
  | 'offices'
  | 'branches'

export type PageId = SupermarketPageId | ChitFundsPageId

interface NavItem {
  id: PageId
  label: string
}

interface HeaderProps {
  activeBusiness: BusinessId
  activePage: PageId
  onNavigate: (page: PageId) => void
}

const SUPERMARKET_NAV: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'story', label: 'Mission' },
  { id: 'spaces', label: 'Spaces' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'stores', label: 'Stores' },
]

const CHITFUNDS_NAV: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'purpose', label: 'Purpose' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'offices', label: 'Offices' },
  { id: 'branches', label: 'Branches' },
]

export function Header({ activeBusiness, activePage, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [scrollPct, setScrollPct] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  const isMarket = activeBusiness === 'supermarket'
  const navItems = isMarket ? SUPERMARKET_NAV : CHITFUNDS_NAV

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      const docH = document.documentElement.scrollHeight - window.innerHeight
      setScrollPct(docH > 0 ? Math.min(100, (y / docH) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [activeBusiness, activePage])

  useEffect(() => {
    setMenuOpen(false)
  }, [activeBusiness, activePage])

  const handleClick = (id: PageId) => {
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
        isMarket
          ? scrolled
            ? 'bg-[#F4F7F2]/96 backdrop-blur-md border-[#DCE4D7] shadow-sm py-3'
            : 'bg-[#F4F7F2]/90 backdrop-blur-sm border-[#DCE4D7]/70 py-3.5'
          : scrolled
            ? 'bg-[#0B192C]/96 backdrop-blur-md border-[#B98D5A]/30 shadow-lg py-3'
            : 'bg-[#0B192C]/92 backdrop-blur-sm border-[#B98D5A]/20 py-3.5'
      }`}
    >
      <div
        className={`absolute top-0 left-0 h-[2.5px] transition-all duration-150 ${
          isMarket ? 'bg-[#D4783B]' : 'bg-[#B98D5A]'
        }`}
        style={{ width: `${scrollPct}%` }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleClick('home')}
          className="flex items-center gap-3 group cursor-pointer text-left"
        >
          <BrandMark
            variant={activeBusiness}
            className="w-9 h-9 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-none">
            <span
              className={`block text-xl font-semibold tracking-tight ${
                isMarket
                  ? 'font-market text-[#0D2E20]'
                  : 'font-chit text-[#F3F5F9] text-2xl'
              }`}
            >
              {isMarket ? 'Ashritha Supermarket' : 'Ashritha Chit Funds'}
            </span>
            <span
              className={`block text-[10px] uppercase tracking-[0.22em] font-semibold mt-0.5 ${
                isMarket ? 'text-[#D4783B]' : 'text-[#D9B482]'
              }`}
            >
              Ashritha Group
            </span>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-1.5" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = activePage === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isMarket
                    ? isActive
                      ? 'bg-[#0D2E20] text-[#F4F7F2] shadow-sm'
                      : 'text-[#0D2E20]/75 hover:text-[#0D2E20] hover:bg-[#0D2E20]/8'
                    : isActive
                      ? 'bg-[#B98D5A] text-[#0B192C] font-semibold shadow-sm'
                      : 'text-[#F3F5F9]/75 hover:text-[#F3F5F9] hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className={`lg:hidden p-2 rounded-lg cursor-pointer ${
            isMarket
              ? 'bg-[#0D2E20] text-[#F4F7F2]'
              : 'border border-[#B98D5A]/50 text-[#D9B482]'
          }`}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div
          className={`lg:hidden border-b shadow-xl ${
            isMarket
              ? 'bg-[#F4F7F2] border-[#DCE4D7]'
              : 'bg-[#0B192C] border-[#B98D5A]/25'
          }`}
        >
          <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = activePage === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleClick(item.id)}
                  className={`text-left text-base font-medium px-4 py-2.5 rounded-xl transition-colors cursor-pointer ${
                    isMarket
                      ? isActive
                        ? 'bg-[#0D2E20] text-white'
                        : 'text-[#0D2E20] hover:bg-[#0D2E20]/8'
                      : isActive
                        ? 'bg-[#B98D5A] text-[#0B192C] font-semibold'
                        : 'text-[#F3F5F9] hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
