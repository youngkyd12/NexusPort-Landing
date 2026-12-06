import React, { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion'
import { Truck } from 'lucide-react'
import { WORKFLOW_STEPS } from '../data/landingData'
import { fadeUpVariant, staggerContainerVariant, VIEWPORT_CONFIG } from '../motion/variants'
import SectionHeading from './SectionHeading'

const STEP_MONO_TAGS = ['E-EIR', 'OCR', 'SMART ROUTE', 'RTG', 'BARRIE']

export default function ProcessTimeline() {
  const sectionRef = useRef(null)
  const reduced = useReducedMotion()
  const [activeStep, setActiveStep] = useState(reduced ? 4 : 0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 78%', 'end 62%'],
  })

  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1])
  const truckLeft = useTransform(scrollYProgress, [0, 1], ['4%', '92%'])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (reduced) return
    const idx = Math.min(4, Math.max(0, Math.floor(latest * 5)))
    setActiveStep(idx)
  })

  return (
    <section
      id="workflow"
      ref={sectionRef}
      className="relative z-10 scroll-mt-24 bg-navy bg-yard-grid"
    >
      {/* Dashed yellow-orange yard lane divider */}
      <div aria-hidden="true" className="h-[2px] w-full divider-yard-dashed" />

      <div className="terminal-container py-20 lg:py-28">
        <SectionHeading
          eyebrow="§03 · LUỒNG VẬN HÀNH TỐI ƯU"
          titleLine1="QUY TRÌNH THÔNG XE"
          titleLine2="KHÉP KÍN."
          description="Từ khi xe bắt đầu đặt lịch đến lúc hoàn tất nâng hạ và xuất cổng, mọi thao tác đều được số hóa hoàn toàn."
        />

        {/* ==================== DESKTOP HORIZONTAL YARD ROAD (lg+) ==================== */}
        <div className="hidden lg:block relative mt-10">
          {/* Top Alternating Steps: 01 (col 1), 03 (col 3), 05 (col 5) */}
          <div className="grid grid-cols-5 gap-5 mb-6 items-end">
            {WORKFLOW_STEPS.map((wf, idx) => {
              const isTop = idx % 2 === 0
              if (!isTop) return <div key={`top-empty-${wf.step}`} aria-hidden="true" />
              const isReached = reduced || idx <= activeStep
              const isCurrent = !reduced && idx === activeStep
              return (
                <div
                  key={wf.step}
                  className={`relative pb-6 transition-all duration-300 ${
                    isReached ? 'opacity-100' : 'opacity-45'
                  }`}
                >
                  <div
                    className={`rounded-xl p-5 border transition-colors ${
                      isCurrent
                        ? 'bg-white/[0.06] border-signal shadow-[0_12px_34px_rgba(255,90,31,0.18)]'
                        : isReached
                          ? 'bg-white/[0.035] border-white/15'
                          : 'bg-white/[0.02] border-white/10'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span
                        className={`font-display text-6xl xl:text-[76px] font-black leading-[0.82] tracking-tight transition-colors ${
                          isReached ? 'text-signal' : 'text-white/25'
                        }`}
                      >
                        {wf.step}
                      </span>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded bg-white/5 border border-white/10 text-slate-200">
                        {STEP_MONO_TAGS[idx]}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-[0.01em] text-white leading-tight mb-1.5">
                      {wf.title}
                    </h3>
                    <p className="text-pretty text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {wf.desc}
                    </p>
                  </div>
                  {/* Vertical stem down to road */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 -translate-x-1/2 bottom-0 w-[2px] h-6 transition-colors ${
                      isReached ? 'bg-signal' : 'bg-white/15'
                    }`}
                  />
                </div>
              )
            })}
          </div>

          {/* Central Terminal Road Strip */}
          <div className="relative h-16 rounded-lg bg-[#06080E] border border-white/15 flex items-center overflow-hidden shadow-inner">
            {/* Asphalt subtle edge lines */}
            <div aria-hidden="true" className="absolute inset-x-0 top-1.5 h-px bg-white/10" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-1.5 h-px bg-white/10" />

            {/* Yellow-orange dashed road centerline */}
            <div
              aria-hidden="true"
              className="absolute inset-x-6 top-1/2 -translate-y-1/2 h-[3px] divider-yard-dashed opacity-75"
            />

            {/* Scroll-driven active orange trail */}
            <motion.div
              aria-hidden="true"
              style={{ scaleX: reduced ? 1 : lineProgress }}
              className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[3px] origin-left bg-gradient-to-r from-signal via-[#ff8a50] to-yard-amber shadow-[0_0_16px_rgba(255,90,31,0.85)]"
            />

            {/* 5 Road Milestone Nodes */}
            <div className="relative z-10 w-full grid grid-cols-5 items-center">
              {WORKFLOW_STEPS.map((wf, idx) => {
                const isReached = reduced || idx <= activeStep
                return (
                  <div key={`node-${wf.step}`} className="flex justify-center">
                    <div
                      className={`w-8 h-8 rounded-full border-2 font-mono text-[11px] font-bold flex items-center justify-center transition-all duration-300 ${
                        isReached
                          ? 'bg-navy border-signal text-signal shadow-[0_0_18px_rgba(255,90,31,0.7)] scale-110'
                          : 'bg-[#06080E] border-white/25 text-slate-500'
                      }`}
                    >
                      {wf.step}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Moving Container Truck Icon along the road */}
            {!reduced && (
              <motion.div
                aria-hidden="true"
                style={{ left: truckLeft }}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-signal text-white shadow-[0_0_22px_rgba(255,90,31,0.85)] border border-white/30"
              >
                <Truck className="w-4 h-4" />
              </motion.div>
            )}
          </div>

          {/* Bottom Alternating Steps: 02 (col 2), 04 (col 4) */}
          <div className="grid grid-cols-5 gap-5 mt-6 items-start">
            {WORKFLOW_STEPS.map((wf, idx) => {
              const isBottom = idx % 2 === 1
              if (!isBottom) return <div key={`bot-empty-${wf.step}`} aria-hidden="true" />
              const isReached = reduced || idx <= activeStep
              const isCurrent = !reduced && idx === activeStep
              return (
                <div
                  key={wf.step}
                  className={`relative pt-6 transition-all duration-300 ${
                    isReached ? 'opacity-100' : 'opacity-45'
                  }`}
                >
                  {/* Vertical stem up to road */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 -translate-x-1/2 top-0 w-[2px] h-6 transition-colors ${
                      isReached ? 'bg-signal' : 'bg-white/15'
                    }`}
                  />
                  <div
                    className={`rounded-xl p-5 border transition-colors ${
                      isCurrent
                        ? 'bg-white/[0.06] border-signal shadow-[0_12px_34px_rgba(255,90,31,0.18)]'
                        : isReached
                          ? 'bg-white/[0.035] border-white/15'
                          : 'bg-white/[0.02] border-white/10'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span
                        className={`font-display text-6xl xl:text-[76px] font-black leading-[0.82] tracking-tight transition-colors ${
                          isReached ? 'text-signal' : 'text-white/25'
                        }`}
                      >
                        {wf.step}
                      </span>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded bg-white/5 border border-white/10 text-slate-200">
                        {STEP_MONO_TAGS[idx]}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-[0.01em] text-white leading-tight mb-1.5">
                      {wf.title}
                    </h3>
                    <p className="text-pretty text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {wf.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ==================== MOBILE VERTICAL TIMELINE (<lg) ==================== */}
        <div className="lg:hidden relative mt-8">
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 w-[3px] rounded-full bg-white/10 overflow-hidden"
          >
            <motion.div
              style={{ scaleY: reduced ? 1 : lineProgress }}
              className="w-full h-full origin-top bg-gradient-to-b from-signal via-[#ff8a50] to-yard-amber shadow-[0_0_12px_rgba(255,90,31,0.85)]"
            />
          </div>

          <motion.ol
            variants={staggerContainerVariant(0.08, 0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="space-y-5"
          >
            {WORKFLOW_STEPS.map((wf, idx) => (
              <motion.li
                key={wf.step}
                variants={fadeUpVariant(reduced)}
                className="relative flex items-start gap-4"
              >
                <div className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-navy border-2 border-signal text-signal font-mono font-black text-xs flex items-center justify-center shadow-[0_0_16px_rgba(255,90,31,0.45)] ring-4 ring-navy">
                  {wf.step}
                </div>
                <div className="flex-1 rounded-xl p-5 bg-white/[0.03] border border-white/10">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-display text-4xl font-black text-signal leading-none">
                      {wf.step}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-200">
                      {STEP_MONO_TAGS[idx]}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold uppercase text-white mb-1">
                    {wf.title}
                  </h3>
                  <p className="text-pretty text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {wf.desc}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}
