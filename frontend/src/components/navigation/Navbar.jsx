import React, { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { Menu, X, ChevronRight, LogOut, User, Cpu, Sparkles } from 'lucide-react'
import AurixLogo from '../common/AurixLogo'
import { useAuth } from '../../context/AuthContext'
import { useDimension } from '../../context/DimensionContext'

const NAV_LINKS = [
  { label: 'Home',          path: '/',              special: null },
  { label: 'About',         path: '/about',         special: null },
  { label: 'Technical',     path: '/technical',     special: 'tech' },
  { label: 'Non-Technical', path: '/non-technical', special: 'nt' },
  { label: 'Schedule',      path: '/schedule',      special: null },
  { label: 'Contact',       path: '/contact',       special: null },
]

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hideNav,    setHideNav]    = useState(false)

  const headerRef   = useRef(null)
  const menuTriggerRef = useRef(null)
  const mobilePanelRef = useRef(null)
  const prevY       = useRef(0)
  const hasRevealed = useRef(false)
  const pendingMobileNavigationRef = useRef(null)

  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated, user, logout } = useAuth()
  const { dimension, switchDimension } = useDimension()

  // ── Close mobile menu on route change ─────────────────────────────
  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  useEffect(() => {
    const desktopBreakpoint = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = (event) => {
      if (!event.matches) return
      pendingMobileNavigationRef.current = null
      setMobileOpen(false)
    }

    closeOnDesktop(desktopBreakpoint)
    desktopBreakpoint.addEventListener('change', closeOnDesktop)
    return () => desktopBreakpoint.removeEventListener('change', closeOnDesktop)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const previousOverflow = document.body.style.overflow
    const menuTrigger = menuTriggerRef.current
    document.body.style.overflow = 'hidden'

    const focusableElements = () => Array.from(
      mobilePanelRef.current?.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? []
    ).filter(element => element.getClientRects().length > 0)

    const focusFrame = window.requestAnimationFrame(() => {
      focusableElements()[0]?.focus()
    })

    const handleMenuKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        pendingMobileNavigationRef.current = null
        setMobileOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const focusable = focusableElements()
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) {
        event.preventDefault()
      } else if (event.shiftKey && (document.activeElement === first || !mobilePanelRef.current?.contains(document.activeElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (document.activeElement === last || !mobilePanelRef.current?.contains(document.activeElement))) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleMenuKeyDown)
    return () => {
      window.cancelAnimationFrame(focusFrame)
      window.removeEventListener('keydown', handleMenuKeyDown)
      document.body.style.overflow = previousOverflow
      if (!pendingMobileNavigationRef.current) {
        window.requestAnimationFrame(() => menuTrigger?.focus())
      }
    }
  }, [mobileOpen])

  // ── GSAP entrance reveal (fires once) ─────────────────────────────
  useEffect(() => {
    if (hasRevealed.current || !headerRef.current) return
    hasRevealed.current = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(headerRef.current, { y: 0, opacity: 1 })
      return
    }
    gsap.fromTo(headerRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out', delay: 0.15 }
    )
  }, [])

  // ── Scroll: backdrop + hide-on-scroll-down ─────────────────────────
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      if (y > 180) {
        setHideNav(y > prevY.current)
      } else {
        setHideNav(false)
      }
      prevY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // ── GSAP hide / show on scroll ─────────────────────────────────────
  useEffect(() => {
    if (!headerRef.current) return
    gsap.to(headerRef.current, {
      y:        hideNav ? -80 : 0,
      duration: 0.35,
      ease:     hideNav ? 'power2.in' : 'power3.out',
    })
  }, [hideNav])

  // ── Dimension-aware accent ─────────────────────────────────────────
  const accent =
    dimension === 'technical'     ? '#1677FF' :
    dimension === 'non-technical' ? '#E0399B' : '#542BCE'

  // ── Dimension switch via nav click ─────────────────────────────────
  const handleDimNav = (e, path, special) => {
    if (!special) return
    const target = special === 'tech' ? 'technical' : 'non-technical'
    if (dimension !== target) {
      e.preventDefault()
      switchDimension(target, () => navigate(path))
    }
  }

  const handleMobileNavClick = (e, path, special) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      pendingMobileNavigationRef.current = null
      setMobileOpen(false)
      return
    }

    const target = special === 'tech' ? 'technical' : 'non-technical'
    if (special && dimension !== target) {
      handleDimNav(e, path, special)
      pendingMobileNavigationRef.current = null
      setMobileOpen(false)
      return
    }

    e.preventDefault()
    pendingMobileNavigationRef.current = path
    setMobileOpen(false)
  }

  const completeMobileNavigation = () => {
    const path = pendingMobileNavigationRef.current
    if (!path) return
    pendingMobileNavigationRef.current = null
    navigate(path)
  }

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300
          ${scrolled
            ? 'backdrop-blur-xl bg-obsidian/85 border-b border-white/[0.06]'
            : 'bg-transparent'}`}
        style={{ opacity: 0 }} /* GSAP sets this */
      >
        {/* Dimension accent line at top */}
        <div
          className="absolute top-0 left-0 right-0 h-px transition-all duration-500"
          style={{
            background: scrolled
              ? `linear-gradient(90deg, transparent, ${accent}60, transparent)`
              : 'none',
          }}
        />

        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 group" aria-label="AURIX 2027 Home">
            <AurixLogo size="sm" variant="full" />
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-0.5" role="list">
            {NAV_LINKS.map(({ label, path, special }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end={path === '/'}
                  onClick={(e) => handleDimNav(e, path, special)}
                  className={({ isActive }) =>
                    `relative px-3.5 py-2 text-sm font-body font-medium
                     transition-colors duration-200 rounded-sm
                     ${isActive
                       ? 'text-white'
                       : 'text-ice/45 hover:text-ice/80 hover:bg-white/[0.04]'}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {/* Dimension icons */}
                      {special === 'tech' && (
                        <span className="inline-flex items-center gap-1.5">
                          <Cpu size={11} style={{ color: '#1677FF', opacity: isActive ? 1 : 0.5 }} />
                          {label}
                        </span>
                      )}
                      {special === 'nt' && (
                        <span className="inline-flex items-center gap-1.5">
                          <Sparkles size={11} style={{ color: '#E0399B', opacity: isActive ? 1 : 0.5 }} />
                          {label}
                        </span>
                      )}
                      {!special && label}

                      {/* Active indicator */}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute bottom-0 left-3 right-3 h-px"
                          style={{ background: accent }}
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Desktop auth */}
          <div className="hidden lg:flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <Link
                  to="/my-registrations"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-sm text-sm
                             font-body text-ice/60 hover:text-white
                             border border-white/[0.08] hover:border-white/20
                             transition-all duration-200"
                >
                  <User size={13} />
                  {user?.name?.split(' ')[0] ?? 'Profile'}
                </Link>
                <button
                  onClick={logout}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm
                             font-body text-ice/40 hover:text-red-400 transition-colors"
                  aria-label="Logout"
                >
                  <LogOut size={13} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login"
                  className="px-4 py-1.5 text-xs font-body font-medium rounded-sm
                             border border-white/[0.1] text-ice/60 hover:text-ice hover:border-white/20
                             transition-all duration-200">
                  Login
                </Link>
                <Link to="/register"
                  className="px-4 py-1.5 text-xs font-body font-semibold rounded-sm
                             tracking-wide uppercase transition-all duration-200"
                  style={{
                    background: `linear-gradient(135deg, ${accent}, ${accent}bb)`,
                    color: '#fff',
                    boxShadow: `0 0 16px ${accent}44`,
                  }}>
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            ref={menuTriggerRef}
            onClick={() => {
              pendingMobileNavigationRef.current = null
              setMobileOpen(v => !v)
            }}
            className="lg:hidden p-3 text-ice/60 hover:text-white transition-colors rounded-sm"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0,   opacity: 1 }}
                exit={{   rotate:  90,  opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="block"
              >
                {mobileOpen ? <X size={21} /> : <Menu size={21} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence onExitComplete={completeMobileNavigation}>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-obsidian/80 backdrop-blur-lg"
              onClick={() => {
                pendingMobileNavigationRef.current = null
                setMobileOpen(false)
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Panel */}
            <motion.nav
              ref={mobilePanelRef}
              className="absolute top-0 right-0 h-full w-72 flex flex-col pt-20 pb-8 px-5"
              style={{ background: '#0D1121', borderLeft: '1px solid rgba(255,255,255,0.06)' }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            >
              {/* Dimension accent strip */}
              <div
                className="absolute top-0 left-0 w-px h-full"
                style={{ background: `linear-gradient(180deg, transparent, ${accent}50, transparent)` }}
              />

              <ul className="flex flex-col gap-1 flex-1" role="list">
                {NAV_LINKS.map(({ label, path, special }) => (
                  <li key={path}>
                    <NavLink
                      to={path}
                      end={path === '/'}
                      onClick={(e) => handleMobileNavClick(e, path, special)}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3 py-3 rounded-sm
                         font-body font-medium text-sm transition-all duration-200
                         ${isActive
                           ? 'text-white bg-white/[0.06] border border-white/[0.08]'
                           : 'text-ice/50 hover:text-white hover:bg-white/[0.04]'}`
                      }
                    >
                      <span className="flex items-center gap-2">
                        {special === 'tech' && <Cpu size={12} style={{ color: '#1677FF' }} />}
                        {special === 'nt' && <Sparkles size={12} style={{ color: '#E0399B' }} />}
                        {label}
                      </span>
                      <ChevronRight size={13} className="opacity-30" />
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-2.5 pt-5"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                {isAuthenticated ? (
                  <>
                    <Link to="/my-registrations" onClick={(e) => handleMobileNavClick(e, '/my-registrations')}
                      className="text-center py-2.5 text-xs font-body rounded-sm
                                 border border-white/10 text-ice/60 hover:text-ice hover:border-white/20
                                 transition-all duration-200">
                      My Registrations
                    </Link>
                    <button onClick={() => { logout(); setMobileOpen(false) }}
                      className="py-2.5 text-xs font-body rounded-sm border border-red-500/20
                                 text-red-400/70 hover:text-red-400 transition-colors">
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={(e) => handleMobileNavClick(e, '/login')}
                      className="text-center py-2.5 text-xs font-body font-medium rounded-sm
                                 border border-white/10 text-ice/60 hover:text-ice hover:border-white/20
                                 transition-all duration-200">
                      Login
                    </Link>
                    <Link to="/register" onClick={(e) => handleMobileNavClick(e, '/register')}
                      className="text-center py-2.5 text-xs font-body font-semibold
                                 rounded-sm tracking-wide uppercase transition-all duration-200"
                      style={{
                        background: `linear-gradient(135deg, ${accent}, ${accent}bb)`,
                        color: '#fff',
                      }}>
                      Register Now
                    </Link>
                  </>
                )}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
