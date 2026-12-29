import { useEffect, useRef, useState } from 'react'
import {
  Header,
  type ChitFundsPageId,
  type PageId,
  type SupermarketPageId,
} from './components/Header'
import { BusinessDock } from './components/BusinessDock'
import { Footer } from './components/Footer'
import { SupermarketView } from './components/SupermarketView'
import { ChitFundsView } from './components/ChitFundsView'
import { BrandMark, type BusinessId } from './components/BrandMark'

const MARKET_PAGES: SupermarketPageId[] = ['home', 'about', 'story', 'spaces', 'gallery', 'stores']
const CHIT_PAGES: ChitFundsPageId[] = ['home', 'about', 'purpose', 'services', 'process', 'offices', 'branches']

function parseHash(): { business: BusinessId; page: PageId } {
  const raw = window.location.hash.replace(/^#/, '').trim()
  const [b, p] = raw.split('/')
  if (b === 'chitfunds') {
    const page = CHIT_PAGES.includes(p as ChitFundsPageId) ? (p as ChitFundsPageId) : 'home'
    return { business: 'chitfunds', page }
  }
  const page = MARKET_PAGES.includes(p as SupermarketPageId) ? (p as SupermarketPageId) : 'home'
  return { business: 'supermarket', page }
}

export function App() {
  const initial = parseHash()
  const [activeBusiness, setActiveBusiness] = useState<BusinessId>(initial.business)
  const [activePage, setActivePage] = useState<PageId>(initial.page)
  const [transitionTarget, setTransitionTarget] = useState<BusinessId | null>(null)
  const swapTimerRef = useRef<number | null>(null)
  const doneTimerRef = useRef<number | null>(null)

  const syncHash = (business: BusinessId, page: PageId) => {
    const nextHash = `#${business}/${page}`
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash)
    }
  }

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash()
      setActiveBusiness(parsed.business)
      setActivePage(parsed.page)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHashChange)
    window.addEventListener('popstate', onHashChange)
    return () => {
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('popstate', onHashChange)
    }
  }, [])

  const handleSwitchBusiness = (next: BusinessId) => {
    if (next === activeBusiness) {
      setActivePage('home')
      syncHash(next, 'home')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    if (transitionTarget) return

    setTransitionTarget(next)
    swapTimerRef.current = window.setTimeout(() => {
      setActiveBusiness(next)
      setActivePage('home')
      syncHash(next, 'home')
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }, 340)

    doneTimerRef.current = window.setTimeout(() => {
      setTransitionTarget(null)
    }, 740)
  }

  const handleNavigate = (page: PageId) => {
    setActivePage(page)
    syncHash(activeBusiness, page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current)
      if (doneTimerRef.current) window.clearTimeout(doneTimerRef.current)
    }
  }, [])

  useEffect(() => {
    const pageTitle = activePage.charAt(0).toUpperCase() + activePage.slice(1)
    document.title =
      activeBusiness === 'supermarket'
        ? `${pageTitle} · Ashritha Supermarket — Ashritha Group`
        : `${pageTitle} · Ashritha Chit Funds — Ashritha Group`

    const themeMeta = document.querySelector('meta[name="theme-color"]')
    if (themeMeta) {
      themeMeta.setAttribute(
        'content',
        activeBusiness === 'supermarket' ? '#0D2E20' : '#0B192C',
      )
    }
  }, [activeBusiness, activePage])

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeBusiness={activeBusiness}
        activePage={activePage}
        onNavigate={handleNavigate}
      />
      <main className="flex-1">
        {activeBusiness === 'supermarket' ? (
          <SupermarketView
            key={`supermarket-${activePage}`}
            page={activePage as SupermarketPageId}
            onNavigate={handleNavigate}
          />
        ) : (
          <ChitFundsView
            key={`chitfunds-${activePage}`}
            page={activePage as ChitFundsPageId}
            onNavigate={handleNavigate}
          />
        )}
      </main>
      <Footer active={activeBusiness} onSwitch={handleSwitchBusiness} />
      <BusinessDock active={activeBusiness} onSwitch={handleSwitchBusiness} />

      {/* Branded Curtain Wipe Transition */}
      {transitionTarget && (
        <div
          className="fixed inset-0 z-[90] pointer-events-none flex items-center justify-center"
          aria-hidden="true"
        >
          <div
            className={`absolute inset-0 animate-curtain ${
              transitionTarget === 'supermarket' ? 'bg-[#0D2E20]' : 'bg-[#0B192C]'
            }`}
          />
          <div className="relative z-10 flex flex-col items-center gap-4 text-center animate-curtain-label">
            <BrandMark variant={transitionTarget} className="w-24 h-24 rounded-2xl p-1.5 shadow-2xl" />
            <div>
              <p
                className={`text-[11px] uppercase tracking-[0.28em] font-semibold ${
                  transitionTarget === 'supermarket'
                    ? 'text-[#E39A6C]'
                    : 'text-[#D9B482]'
                }`}
              >
                Ashritha Group
              </p>
              <p
                className={`text-3xl sm:text-4xl font-semibold text-white mt-1 ${
                  transitionTarget === 'supermarket' ? 'font-market' : 'font-chit'
                }`}
              >
                {transitionTarget === 'supermarket'
                  ? 'Ashritha Supermarket'
                  : 'Ashritha Chit Funds'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
