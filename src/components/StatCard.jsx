import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { fadeUpVariant } from '../motion/variants'

const ACCENT_MAP = {
  orange: {
    valueText: 'text-signal',
    iconText: 'text-signal',
  },
  emerald: {
    valueText: 'text-white',
    iconText: 'text-ops-emerald',
  },
  sky: {
    valueText: 'text-white',
    iconText: 'text-ops-steel',
  },
}

export default function StatCard({ stat, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20px' })
  const reduced = useReducedMotion()
  const [displayValue, setDisplayValue] = useState(reduced ? stat.value : 0)

  useEffect(() => {
    if (!inView) return undefined
    if (reduced) {
      setDisplayValue(stat.value)
      return undefined
    }

    let rafId = 0
    const duration = 1100
    const start = performance.now()

    const tick = (now) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = stat.value * eased
      setDisplayValue(
        stat.decimals > 0 ? Number(current.toFixed(stat.decimals)) : Math.round(current)
      )
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setDisplayValue(stat.value)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [inView, reduced, stat.value, stat.decimals])

  const Icon = stat.icon
  const theme = ACCENT_MAP[stat.accent] || ACCENT_MAP.orange
  const formatted =
    stat.decimals > 0 ? Number(displayValue).toFixed(stat.decimals) : String(displayValue)

  return (
    <motion.div
      ref={ref}
      variants={fadeUpVariant(reduced)}
      className="group relative px-4 sm:px-6 py-4 sm:py-5 flex flex-col justify-between transition-colors hover:bg-white/[0.03]"
    >
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
          KPI·0{index + 1}
        </span>
        {Icon && (
          <Icon
            className={`w-3.5 h-3.5 shrink-0 ${theme.iconText} opacity-85`}
            aria-hidden="true"
          />
        )}
      </div>

      <div
        className={`font-display ${theme.valueText} text-3xl sm:text-4xl lg:text-[42px] font-black leading-none tracking-tight uppercase tabular-nums whitespace-nowrap`}
      >
        {stat.prefix}
        {formatted}
        {stat.suffix}
      </div>

      <p className="font-mono text-[10px] sm:text-[11px] tracking-wider uppercase text-slate-300 mt-1.5 whitespace-nowrap overflow-hidden text-ellipsis">
        {stat.label}
      </p>
    </motion.div>
  )
}
