import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { CORE_FEATURES, portalUrl } from '../data/landingData'
import { fadeUpVariant, staggerContainerVariant, VIEWPORT_CONFIG } from '../motion/variants'
import SectionHeading from './SectionHeading'
import SpotlightTiltCard from './SpotlightTiltCard'
import FeatureVisual from './FeatureVisuals'

const BENTO_SPAN_MAP = {
  'gate-ocr': 'md:col-span-2 lg:col-span-7 lg:row-span-2',
  'rtg-dispatch': 'lg:col-span-5',
  'e-eir-booking': 'lg:col-span-5',
  'driver-app': 'lg:col-span-4',
  'shipping-manifest': 'lg:col-span-4',
  'reefer-telemetry': 'lg:col-span-4',
}

export default function CoreFeaturesSection() {
  const reduced = useReducedMotion()

  return (
    <section
      id="features"
      className="relative z-10 scroll-mt-24 bg-navy bg-yard-grid"
    >
      {/* Dashed yellow-orange yard lane divider */}
      <div aria-hidden="true" className="h-[2px] w-full divider-yard-dashed" />

      <div className="terminal-container py-20 lg:py-24">
        <SectionHeading
          eyebrow="§01 · NỀN TẢNG ĐIỀU HÀNH TOÀN DIỆN"
          titleLine1="TÍNH NĂNG CỐT LÕI"
          titleLine2="VẬN HÀNH CẢNG."
          description="Kết nối liền mạch toàn bộ các phân hệ từ cổng cảng, bãi xe, cẩu RTG đến hãng tàu và doanh nghiệp vận tải."
        />

        {/* 12-column Bento Grid — zero empty slots across mobile / tablet / desktop */}
        <motion.div
          variants={staggerContainerVariant(0.08, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5"
        >
          {CORE_FEATURES.map((feat, idx) => {
            const serial = `F-0${idx + 1}`
            const spanClass = BENTO_SPAN_MAP[feat.id] || 'lg:col-span-4'
            const isHeroFeature = feat.id === 'gate-ocr'

            return (
              <motion.div
                key={feat.id}
                variants={fadeUpVariant(reduced)}
                className={`${spanClass} h-full`}
              >
                <a
                  href={portalUrl(feat.actionLink)}
                  aria-label={`${feat.title} — ${feat.actionText}`}
                  className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
                >
                  <SpotlightTiltCard
                    highlight={feat.highlight}
                    className="h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
                  >
                    {/* Faint stencil serial watermark */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute top-3 right-14 font-display text-5xl sm:text-6xl font-black tracking-tight text-white/[0.045] leading-none"
                    >
                      {serial}
                    </span>

                    <div className="relative z-10">
                      {/* Top meta row: serial + category + corner arrow */}
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                          <span className="text-signal font-bold">{serial}</span>
                          <span className="text-white/25" aria-hidden="true">
                            /
                          </span>
                          <span className="text-slate-300">{feat.category}</span>
                        </div>
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 border border-white/10 group-hover:bg-signal group-hover:border-signal text-slate-300 group-hover:text-white transition-all">
                          <ArrowUpRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>

                      {/* Bespoke SVG/CSS Visual */}
                      <div className="mb-5">
                        <FeatureVisual id={feat.id} />
                      </div>

                      {/* Title & Description */}
                      <h3
                        className={`font-display font-extrabold uppercase tracking-[0.01em] leading-tight text-white group-hover:text-signal transition-colors mb-2.5 text-balance ${
                          isHeroFeature ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                        }`}
                      >
                        {feat.title}
                      </h3>
                      <p className="text-pretty text-sm text-slate-300 leading-relaxed mb-6">
                        {feat.desc}
                      </p>
                    </div>

                    {/* Bottom Display Stat + Mono Label */}
                    <div className="relative z-10 pt-4 border-t border-white/10 flex items-end justify-between gap-4">
                      <div>
                        <span className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-signal leading-none block">
                          {feat.stats}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mt-1 block">
                          {feat.statsLabel}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-300 group-hover:text-white transition-colors">
                        {feat.actionText}
                      </span>
                    </div>
                  </SpotlightTiltCard>
                </a>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
