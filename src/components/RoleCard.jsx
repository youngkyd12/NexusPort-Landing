import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { portalUrl } from '../data/landingData'
import { fadeUpVariant } from '../motion/variants'
import SpotlightTiltCard from './SpotlightTiltCard'

const GROUP_ACCENT = {
  ADMINISTRATOR: {
    bar: 'bg-signal',
    tag: 'text-signal border-signal/35 bg-signal/10',
    icon: 'text-signal border-signal/40 bg-signal/15',
    badge: 'text-signal',
  },
  DISPATCHER: {
    bar: 'bg-signal',
    tag: 'text-signal border-signal/35 bg-signal/10',
    icon: 'text-signal border-signal/35 bg-signal/10',
    badge: 'text-signal',
  },
  'TRANSPORT COMPANY': {
    bar: 'bg-ops-steel',
    tag: 'text-ops-steel border-ops-steel/30 bg-ops-steel/10',
    icon: 'text-ops-steel border-ops-steel/30 bg-ops-steel/10',
    badge: 'text-ops-steel',
  },
  'TRUCK DRIVER': {
    bar: 'bg-ops-steel',
    tag: 'text-ops-steel border-ops-steel/30 bg-ops-steel/10',
    icon: 'text-ops-steel border-ops-steel/30 bg-ops-steel/10',
    badge: 'text-ops-steel',
  },
  'SHIPPING LINE': {
    bar: 'bg-ops-steel',
    tag: 'text-ops-steel border-ops-steel/30 bg-ops-steel/10',
    icon: 'text-ops-steel border-ops-steel/30 bg-ops-steel/10',
    badge: 'text-ops-steel',
  },
  'GATE OFFICER': {
    bar: 'bg-ops-emerald',
    tag: 'text-ops-emerald border-ops-emerald/30 bg-ops-emerald/10',
    icon: 'text-ops-emerald border-ops-emerald/30 bg-ops-emerald/10',
    badge: 'text-ops-emerald',
  },
  'YARD CRANE OPERATOR': {
    bar: 'bg-ops-emerald',
    tag: 'text-ops-emerald border-ops-emerald/30 bg-ops-emerald/10',
    icon: 'text-ops-emerald border-ops-emerald/30 bg-ops-emerald/10',
    badge: 'text-ops-emerald',
  },
}

export default function RoleCard({ actor, index, onHoverRole }) {
  const reduced = useReducedMotion()
  const IconComp = actor.icon
  const isFeatured = Boolean(actor.featured)
  const serial = `NXP-0${index + 1}`
  const accent = GROUP_ACCENT[actor.role] || GROUP_ACCENT.ADMINISTRATOR

  return (
    <motion.div
      data-actor-index={index}
      variants={fadeUpVariant(reduced)}
      className={isFeatured ? 'md:col-span-2 h-full' : 'h-full'}
      onMouseEnter={() => onHoverRole?.(actor.role)}
      onMouseLeave={() => onHoverRole?.(null)}
    >
      <a
        href={portalUrl(actor.path)}
        aria-label={`Truy cập ${actor.badge} dành cho ${actor.title} (${actor.subtitle})`}
        className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
      >
        <SpotlightTiltCard
          highlight={isFeatured}
          className={`h-full clip-corner-tr rounded-lg p-6 sm:p-7 flex flex-col justify-between ${
            isFeatured
              ? 'min-h-[240px]'
              : index % 2 === 1
                ? 'min-h-[230px]'
                : 'min-h-[212px]'
          }`}
        >
          {/* Corrugated steel wall texture along right edge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-corrugated opacity-80"
          />

          {/* Left vertical accent rail */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 top-5 bottom-5 w-[3px] ${accent.bar} opacity-75 group-hover:opacity-100 transition-opacity`}
          />

          {/* Large faint outline icon watermark */}
          <IconComp
            aria-hidden="true"
            strokeWidth={1.1}
            className="pointer-events-none select-none absolute -bottom-5 -right-4 w-32 h-32 text-white/[0.035] group-hover:text-signal/[0.08] transition-colors duration-300"
          />

          {/* Corner twist-lock casting mark */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-2.5 w-2 h-2 border border-white/25 rounded-[1px]"
          />

          <div className="relative z-10">
            {/* Top stencil serial + mono tag */}
            <div className="flex items-center justify-between gap-3 mb-5 pl-2">
              <span className="font-display text-2xl sm:text-3xl font-black tracking-wider text-white/25 group-hover:text-white/55 transition-colors leading-none">
                {serial}
              </span>
              <span
                className={`font-mono text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded border ${accent.tag}`}
              >
                {actor.tag}
              </span>
            </div>

            {/* Small crisp icon beside role title */}
            <div className="flex items-start gap-3 mb-3 pl-2">
              <div
                className={`mt-0.5 w-9 h-9 shrink-0 rounded-lg border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${accent.icon}`}
              >
                <IconComp className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl sm:text-[26px] font-black uppercase tracking-[0.01em] leading-none text-white group-hover:text-signal transition-colors">
                  {actor.title}
                </h3>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mt-1">
                  {actor.subtitle}
                </p>
              </div>
            </div>

            <p className="text-pretty text-sm text-slate-300 leading-relaxed mb-6 pl-2 max-w-2xl">
              {actor.desc}
            </p>
          </div>

          {/* Footer strip: portal badge + sliding arrow */}
          <div className="relative z-10 pt-3.5 pl-2 border-t border-white/10 flex items-center justify-between">
            <span
              className={`font-mono text-[11px] font-bold uppercase tracking-widest ${accent.badge} group-hover:text-white transition-colors`}
            >
              {actor.badge}
            </span>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 border border-white/10 group-hover:bg-signal group-hover:border-signal text-slate-300 group-hover:text-white transition-all">
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </div>
        </SpotlightTiltCard>
      </a>
    </motion.div>
  )
}
