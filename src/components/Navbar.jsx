import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowRight, Layers, Menu, X } from 'lucide-react'
import { NAV_LINKS, portalUrl } from '../data/landingData'

export default function Navbar({ activeSection, onScrollTo }) {
  const reduced = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const loginHref = portalUrl('/login')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const handleNavClick = (id) => {
    setMobileOpen(false)
    onScrollTo(id)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-6 lg:px-10 ${
          scrolled ? 'pt-3' : 'pt-5'
        }`}
      >
        <nav
          aria-label="Điều hướng chính"
          className={`max-w-[1400px] mx-auto flex items-center justify-between rounded-2xl border transition-all duration-300 ${
            scrolled
              ? 'px-4 py-2.5 bg-[#0B0F17]/80 backdrop-blur-2xl border-white/20 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
              : 'px-5 py-3.5 bg-black/45 backdrop-blur-xl border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)] hover:border-white/20'
          }`}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('top')
            }}
            aria-label="NexusPort - Về đầu trang"
            className="flex items-center gap-3 group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-signal to-[#d84d16] flex items-center justify-center shadow-[0_0_22px_rgba(255,104,44,0.45)] group-hover:scale-105 transition-transform overflow-hidden">
              <img
                src="/nexusport-logo.png"
                alt="Logo NexusPort"
                className="w-full h-full object-contain p-1"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              <Layers className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-2xl font-black uppercase tracking-wide text-white flex items-center leading-none">
                <span>NEXUSPORT</span>
                <span className="text-signal">.</span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-300 font-semibold mt-0.5">
                CẢNG TIÊN SA • OS
              </p>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-2 text-sm font-medium">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.id)
                  }}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {link.badge && (
                    <span className="relative z-10 px-1.5 py-0.5 rounded text-[10px] bg-signal/20 text-signal font-bold">
                      {link.badge}
                    </span>
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={
                        reduced
                          ? { duration: 0.1 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-x-3 -bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-signal via-[#ff8a50] to-[#ffa066] shadow-[0_0_10px_rgba(255,104,44,0.85)]"
                    />
                  )}
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 font-medium">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Tiên Sa Live</span>
            </div>

            <a
              href={loginHref}
              className="group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-signal hover:bg-signal-hover text-white text-xs md:text-sm font-bold tracking-wide shadow-[0_0_22px_rgba(255,104,44,0.45)] hover:shadow-[0_0_32px_rgba(255,104,44,0.7)] transition-all active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Đăng nhập</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-landing-drawer"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white transition-colors active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-landing-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu điều hướng di động"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.1 : 0.22 }}
            className="fixed inset-0 z-50 lg:hidden bg-navy/95 backdrop-blur-2xl flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-signal to-[#d84d16] flex items-center justify-center">
                  <img src="/nexusport-logo.png" alt="Logo NexusPort" className="w-full h-full object-contain p-1" />
                </div>
                <span className="text-xl font-extrabold text-white">
                  NexusPort<span className="text-signal">.</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Đóng menu"
                className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-white flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <motion.nav
              initial={reduced ? false : { y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduced ? undefined : { y: 12, opacity: 0 }}
              transition={{ duration: 0.25 }}
              aria-label="Menu di động"
              className="flex flex-col gap-3 my-8"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(link.id)
                    }}
                    className={`flex items-center justify-between px-4 py-4 rounded-2xl border text-lg font-bold transition-colors ${
                      isActive
                        ? 'bg-signal/15 border-signal/50 text-white'
                        : 'bg-white/[0.03] border-white/10 text-slate-200 hover:border-signal/40 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="px-2 py-0.5 rounded-md text-xs bg-signal/20 text-signal font-bold">
                        {link.badge}
                      </span>
                    )}
                  </a>
                )
              })}
            </motion.nav>

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Tiên Sa Live • Sẵn sàng vận hành</span>
              </div>
              <a
                href={loginHref}
                onClick={() => setMobileOpen(false)}
                className="w-full py-4 px-6 rounded-2xl bg-signal hover:bg-signal-hover text-white font-bold text-base flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(255,104,44,0.5)] active:scale-[0.97]"
              >
                <span>Đăng nhập</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
