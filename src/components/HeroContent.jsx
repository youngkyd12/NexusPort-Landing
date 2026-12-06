import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, Radio } from 'lucide-react'
import { HERO_STATS, portalUrl } from '../data/landingData'
import { fadeUpVariant, heroWordVariant, staggerContainerVariant } from '../motion/variants'
import StatCard from './StatCard'

const HEADLINE_LINE_1 = ['TỰ', 'ĐỘNG', 'HÓA', 'LUỒNG', 'XE,']
const HEADLINE_LINE_2 = ['TỐI', 'ƯU', 'VẬN', 'HÀNH', 'CẢNG.']

const TELEMETRY_ROWS = [
  {
    code: 'GATE LANE 03',
    subject: 'TCNU 482901-7',
    status: 'OCR OK · <3 PHÚT',
    tone: 'text-ops-emerald',
  },
  {
    code: 'BLOCK A · BAY 12',
    subject: 'RTG-02 · ROW 04',
    status: 'SMART ROUTE',
    tone: 'text-signal',
  },
  {
    code: 'E-EIR #NXP-2048',
    subject: '43C-189.42',
    status: 'ĐỐI SOÁT XONG',
    tone: 'text-ops-steel',
  },
  {
    code: 'REEFER R-02',
    subject: 'MSKU 901234-5',
    status: '-18.4°C · ỔN ĐỊNH',
    tone: 'text-ops-emerald',
  },
]

const RULER_TICKS_Y = ['00', '10', '20', '30', '40', '50']
const RULER_TICKS_X = ['B-01', 'B-02', 'B-03', 'B-04', 'B-05', 'B-06', 'B-07', 'B-08']

export default function HeroContent({ onScrollTo }) {
  const reduced = useReducedMotion()

  return (
    <>
      {/* Contrast Scrim & Vignette Overlay (strictly above video z-0, pointer-events-none) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5]">
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/50 to-navy/25" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 72% 38%, transparent 22%, rgba(7, 10, 16, 0.78) 100%)',
          }}
        />
      </div>

      {/* Left-edge subtle industrial ruler ticks (opacity 12%, desktop only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:flex flex-col justify-between items-start absolute left-3 top-28 bottom-32 z-[6] opacity-15 font-mono text-[9px] text-white select-none"
      >
        {RULER_TICKS_Y.map((tick) => (
          <div key={tick} className="flex items-center gap-1.5">
            <span className="block w-3 h-px bg-white" />
            <span>{tick}</span>
          </div>
        ))}
      </div>

      {/* Main 12-Column Hero Overlay (z-10) */}
      <div className="relative z-10 mt-auto w-full terminal-container pt-28 sm:pt-32 pb-8 lg:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left Column (7/12): Eyebrow, Display Headline, Copy, 2 Buttons */}
          <motion.div
            variants={staggerContainerVariant(0.08, 0.05)}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Technical Left-Aligned Eyebrow */}
            <motion.div
              variants={fadeUpVariant(reduced)}
              className="flex flex-wrap items-center gap-3 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-slate-200 mb-4"
            >
              <span className="inline-flex items-center gap-2 text-signal font-bold">
                <span className="w-2 h-2 bg-signal animate-pulse" aria-hidden="true" />
                <span>§00 · TIÊN SA TERMINAL</span>
              </span>
              <span className="text-white/30" aria-hidden="true">
                /
              </span>
              <span className="text-slate-300">16.1°N 108.2°E</span>
            </motion.div>

            {/* Display Condensed Headline (Left-aligned, text-balance) */}
            <motion.h1
              variants={staggerContainerVariant(0.045, 0.08)}
              className="font-display font-black uppercase text-balance text-5xl sm:text-6xl md:text-7xl xl:text-[82px] tracking-[0.01em] leading-[0.96] mb-5 text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)]"
            >
              <span className="block">
                {HEADLINE_LINE_1.map((word, idx) => (
                  <motion.span
                    key={`l1-${idx}`}
                    variants={heroWordVariant(reduced)}
                    className="inline-block mr-2.5 sm:mr-3"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              <span className="block text-signal">
                {HEADLINE_LINE_2.map((word, idx) => (
                  <motion.span
                    key={`l2-${idx}`}
                    variants={heroWordVariant(reduced)}
                    className="inline-block mr-2.5 sm:mr-3"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </motion.h1>

            {/* Subtitle (text-pretty, AA contrast) */}
            <motion.p
              variants={fadeUpVariant(reduced)}
              className="text-pretty text-sm sm:text-base text-slate-100 leading-relaxed mb-7 max-w-xl font-normal drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)]"
            >
              Rút ngắn thời gian thông xe qua cổng từ{' '}
              <span className="text-white font-semibold">10–15 phút xuống dưới 3 phút</span>. AI
              nhận diện biển số &amp; e-EIR tự động, giải quyết triệt để nút thắt cổ chai và giảm{' '}
              <span className="text-signal font-semibold">45%</span> thời gian đảo chuyển cẩu bãi
              RTG.
            </motion.p>

            {/* 2 Action Buttons */}
            <motion.div
              variants={fadeUpVariant(reduced)}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href={portalUrl('/login')}
                className="group px-6 py-3.5 rounded-lg bg-signal hover:bg-signal-hover text-white font-bold text-sm uppercase tracking-wider inline-flex items-center gap-2.5 shadow-[0_0_26px_rgba(255,90,31,0.5)] hover:shadow-[0_0_36px_rgba(255,90,31,0.75)] transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Vào bàn làm việc</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={() => onScrollTo('features')}
                className="group px-5 py-3.5 rounded-lg bg-black/50 hover:bg-white/10 backdrop-blur-md border border-white/25 hover:border-signal/65 text-white font-semibold text-sm inline-flex items-center gap-2 transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
              >
                <span>Khám phá tính năng</span>
                <ChevronDown
                  className="w-4 h-4 text-slate-200 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column (5/12, lg+): Frosted Terminal Operations Telemetry Board */}
          <motion.aside
            variants={fadeUpVariant(reduced)}
            initial="hidden"
            animate="visible"
            aria-label="Bảng trạng thái điều hành minh họa"
            className="hidden lg:block lg:col-span-5"
          >
            <div className="relative rounded-xl bg-navy/75 backdrop-blur-xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden">
              {/* Top Console Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/40">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-200">
                  <Radio className="w-3.5 h-3.5 text-signal" aria-hidden="true" />
                  <span>BẢNG ĐIỀU HÀNH · TIÊN SA</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-white/10 border border-white/15 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                  Minh họa
                </span>
              </div>

              {/* 4 Terminal Status Lines */}
              <div className="divide-y divide-white/10 px-4 py-1.5 font-mono text-xs">
                {TELEMETRY_ROWS.map((row) => (
                  <div
                    key={row.code}
                    className="py-2.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <span className="block text-[10px] text-slate-400 tracking-wider">
                        {row.code}
                      </span>
                      <span className="block text-white font-semibold tracking-tight truncate">
                        {row.subject}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 text-[11px] font-bold tracking-wide whitespace-nowrap ${row.tone}`}
                    >
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Console Footer */}
              <div className="px-4 py-2.5 border-t border-white/10 bg-black/30 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-slate-400">
                <span>BLOCK / BAY / ROW</span>
                <span>NXP-OS · 16.1°N 108.2°E</span>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>

      {/* Full-Width Bottom Stat Strip (1 unified bar with hairline vertical dividers) */}
      <div className="relative z-10 w-full border-t border-white/15 bg-navy/80 backdrop-blur-xl">
        {/* Bottom-edge subtle coordinate ticks (opacity 12%) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:flex items-center justify-between terminal-container pt-1.5 pb-0.5 opacity-15 font-mono text-[9px] tracking-widest text-white select-none"
        >
          {RULER_TICKS_X.map((bay) => (
            <span key={bay} className="inline-flex items-center gap-1">
              <span className="inline-block w-px h-2 bg-white" />
              {bay}
            </span>
          ))}
        </div>

        <div className="terminal-container flex flex-col lg:flex-row lg:items-stretch justify-between">
          <motion.div
            variants={staggerContainerVariant(0.08, 0.2)}
            initial="hidden"
            animate="visible"
            className="flex-1 grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-white/10"
          >
            {HERO_STATS.map((stat, idx) => (
              <StatCard key={stat.id} stat={stat} index={idx} />
            ))}
          </motion.div>

          {/* Scroll Down Trigger integrated cleanly on right end of bottom bar */}
          <div className="hidden lg:flex items-center pl-6 border-l border-white/10">
            <button
              type="button"
              onClick={() => onScrollTo('features')}
              aria-label="Cuộn xuống xem chi tiết tính năng"
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.04] hover:bg-signal/15 border border-white/15 hover:border-signal/60 font-mono text-[11px] uppercase tracking-wider text-slate-200 hover:text-white transition-all active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal whitespace-nowrap"
            >
              <span>Khám phá chi tiết</span>
              <ChevronDown
                className={`w-4 h-4 text-signal ${reduced ? '' : 'animate-bounce'}`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
