import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import { portalUrl } from '../data/landingData'
import { EASE_OUT_EXPO, VIEWPORT_CONFIG } from '../motion/variants'

export default function CtaBanner({ onScrollTo }) {
  const reduced = useReducedMotion()

  return (
    <div className="relative w-full bg-[#090D16] bg-yard-grid overflow-hidden">
      {/* Top thin cam-đen hazard stripe */}
      <div aria-hidden="true" className="h-[6px] w-full bg-hazard-stripe" />

      {/* Left & Right Corrugated Container Doors that slide open on scroll into view */}
      {!reduced && (
        <>
          <motion.div
            aria-hidden="true"
            initial={{ x: '0%' }}
            whileInView={{ x: '-92%' }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            className="pointer-events-none hidden md:flex absolute inset-y-[6px] left-0 w-1/2 z-20 bg-navy bg-corrugated border-r-2 border-white/15 items-center justify-end pr-4 shadow-[12px_0_40px_rgba(0,0,0,0.75)]"
          >
            {/* Vertical steel container locking bar */}
            <div className="h-[72%] w-1.5 rounded-full bg-white/15 border border-white/20" />
          </motion.div>

          <motion.div
            aria-hidden="true"
            initial={{ x: '0%' }}
            whileInView={{ x: '92%' }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            className="pointer-events-none hidden md:flex absolute inset-y-[6px] right-0 w-1/2 z-20 bg-navy bg-corrugated border-l-2 border-white/15 items-center justify-start pl-4 shadow-[-12px_0_40px_rgba(0,0,0,0.75)]"
          >
            {/* Vertical steel container locking bar */}
            <div className="h-[72%] w-1.5 rounded-full bg-white/15 border border-white/20" />
          </motion.div>
        </>
      )}

      {/* Full-bleed Inner Content */}
      <div className="relative z-10 terminal-container py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8 text-left">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-signal mb-3">
              §04 · SẴN SÀNG VẬN HÀNH
            </p>
            <h2 className="font-display font-black uppercase text-balance text-4xl sm:text-5xl lg:text-6xl leading-[0.96] tracking-[0.01em] text-white mb-4">
              TRẢI NGHIỆM HỆ THỐNG ĐIỀU PHỐI CẢNG BIỂN{' '}
              <span className="text-signal">NEXUSPORT.</span>
            </h2>
            <p className="text-pretty text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Đăng nhập ngay để truy cập trung tâm điều phối thông minh, bãi container 3D và hệ
              thống giám sát cổng tự động.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-3.5">
            <a
              href={portalUrl('/login')}
              className="group px-7 py-4 rounded-lg bg-signal hover:bg-signal-hover text-white font-bold text-sm uppercase tracking-wider shadow-[0_0_28px_rgba(255,90,31,0.45)] hover:shadow-[0_0_38px_rgba(255,90,31,0.75)] transition-all active:scale-[0.97] whitespace-nowrap inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Vào Bàn Làm Việc</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => onScrollTo('contact-info')}
              className="px-6 py-4 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/20 hover:border-signal/65 text-white font-semibold text-sm uppercase tracking-wider transition-all active:scale-[0.97] whitespace-nowrap inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
            >
              <Phone className="w-4 h-4 text-signal" aria-hidden="true" />
              <span>Liên hệ</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom thin cam-đen hazard stripe */}
      <div aria-hidden="true" className="h-[6px] w-full bg-hazard-stripe" />
    </div>
  )
}
