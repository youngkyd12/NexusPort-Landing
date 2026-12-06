import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { fadeUpVariant, VIEWPORT_CONFIG } from '../motion/variants'

export default function SectionHeading({
  eyebrow,
  titleLine1,
  titleLine2,
  title,
  highlight,
  description,
  layout = 'split',
}) {
  const reduced = useReducedMotion()
  const line1 = titleLine1 || title
  const line2 = titleLine2 || highlight

  if (layout === 'stack') {
    return (
      <motion.div
        variants={fadeUpVariant(reduced)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        className="text-left"
      >
        {eyebrow && (
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-signal mb-3">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display font-black uppercase text-balance text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-[0.01em] text-white">
          <span className="block">{line1}</span>
          {line2 && <span className="block text-signal">{line2}</span>}
        </h2>
        {description && (
          <p className="mt-4 text-pretty text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
            {description}
          </p>
        )}
      </motion.div>
    )
  }

  return (
    <motion.div
      variants={fadeUpVariant(reduced)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 lg:mb-14"
    >
      <div className="lg:col-span-7 text-left">
        {eyebrow && (
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-signal mb-3">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display font-black uppercase text-balance text-4xl sm:text-5xl lg:text-[60px] leading-[0.96] tracking-[0.01em] text-white">
          <span className="block">{line1}</span>
          {line2 && <span className="block text-signal">{line2}</span>}
        </h2>
      </div>
      {description && (
        <div className="lg:col-span-5 lg:pb-1">
          <p className="text-pretty text-sm sm:text-base text-slate-300 leading-relaxed">
            {description}
          </p>
        </div>
      )}
    </motion.div>
  )
}
