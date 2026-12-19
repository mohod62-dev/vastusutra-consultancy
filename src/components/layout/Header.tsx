import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { NAV_ITEMS, SITE_CONFIG } from '../../config/site'
import { Button } from '../ui/Button'

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-ivory/95 backdrop-blur-md border-sandstone shadow-xs'
          : 'bg-ivory/90 backdrop-blur-sm border-sandstone/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-[88px] gap-4">
          {/* Left: Official VastuSutra Logo (unmodified proportions) */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 focus-visible:outline-gold"
            aria-label="VastuSutra Consultants Home"
          >
            <img
              src={SITE_CONFIG.logoPath}
              alt="VastuSutra Consultants Logo"
              className="h-14 sm:h-16 w-auto object-contain rounded-xs mix-blend-multiply"
            />
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="font-serif text-lg lg:text-xl font-semibold text-navy tracking-tight">
                VastuSutra
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-earth font-medium">
                Consultants
              </span>
            </div>
          </Link>

          {/* Right: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6"
          >
            <ul className="flex items-center gap-3.5 xl:gap-5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors py-1 border-b-2 ${
                        isActive
                          ? 'text-navy border-gold font-semibold'
                          : 'text-charcoal/85 border-transparent hover:text-navy hover:border-sandstone'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <Button
              to="/contact"
              variant="primary"
              className="px-4 py-2.5 text-[13px] whitespace-nowrap shrink-0"
            >
              Book a Consultation
            </Button>
          </nav>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <Button
              to="/contact"
              variant="primary"
              className="px-3 py-2 text-xs whitespace-nowrap"
            >
              Book Consultation
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2.5 rounded-sm border border-sandstone text-charcoal hover:bg-sandstone-light/60 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden bg-ivory border-t border-sandstone px-4 py-5 shadow-lg"
        >
          <ul className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `block px-3 py-3 rounded-sm text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-sandstone-light text-navy font-semibold border-l-2 border-gold'
                        : 'text-charcoal hover:bg-sandstone-light/50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-5 pt-4 border-t border-sandstone flex flex-col gap-3">
            <Button to="/contact" variant="primary" className="w-full justify-center">
              Book a Consultation
            </Button>
            <p className="text-xs text-center text-charcoal-muted">
              {SITE_CONFIG.coverageLine}
            </p>
          </div>
        </nav>
      )}
    </header>
  )
}
