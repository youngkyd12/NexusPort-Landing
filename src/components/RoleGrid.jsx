import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { ACTORS_7 } from '../data/landingData'
import { staggerContainerVariant, VIEWPORT_CONFIG } from '../motion/variants'
import RoleCard from './RoleCard'

const FLOW_CHAIN = [
  { role: 'SHIPPING LINE', short: 'Shipping Line' },
  { role: 'TRANSPORT COMPANY', short: 'Transport Co.' },
  { role: 'GATE OFFICER', short: 'Gate Officer' },
  { role: 'YARD CRANE OPERATOR', short: 'Yard Crane' },
]

export default function RoleGrid() {
  const listRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [hoveredRole, setHoveredRole] = useState(null)

  // Track which actor card is currently in view to update "01 / 07" counter
  useEffect(() => {
    const container = listRef.current
    if (!container) return undefined

    const cards = Array.from(container.querySelectorAll('[data-actor-index]'))
    if (cards.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          const idx = Number(visible[0].target.getAttribute('data-actor-index'))
          if (!Number.isNaN(idx)) setActiveIndex(idx)
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0.2, 0.5, 0.8],
      }
    )

    cards.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollToWorkflow = () => {
    const el = document.getElementById('workflow')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const formattedCurrent = `0${activeIndex + 1}`
  const hoveredChainIdx = FLOW_CHAIN.findIndex((n) => n.role === hoveredRole)

  return (
    <section
      id="actors"
      className="relative z-10 scroll-mt-24 bg-navy-deep bg-yard-grid"
    >
      {/* Dashed yellow-orange yard lane divider */}
      <div aria-hidden="true" className="h-[2px] w-full divider-yard-dashed" />

      <div className="terminal-container py-20 lg:py-28">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-12 items-start">
          {/* Left Sticky Column (4/12) */}
          <div className="xl:col-span-4 xl:sticky xl:top-28">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-signal mb-3">
              §02 · CƠ CHẾ PHỐI HỢP ĐA BÊN
            </p>

            {/* Intentional 3-line break — zero orphan word "phối / hợp" */}
            <h2 className="font-display font-black uppercase text-4xl sm:text-5xl lg:text-[60px] leading-[0.94] tracking-[0.01em] text-white mb-5">
              <span className="block">7 TÁC NHÂN</span>
              <span className="block">MỘT QUY TRÌNH</span>
              <span className="block text-signal">PHỐI HỢP.</span>
            </h2>

            <p className="text-pretty text-sm sm:text-base text-slate-300 leading-relaxed mb-7 max-w-md">
              Mỗi tác nhân đảm nhiệm một vai trò số hóa chuyên biệt, kết nối thời gian thực trên
              một trục dữ liệu duy nhất.
            </p>

            {/* Dynamic Counter 01 / 07 */}
            <div className="mb-7 pb-6 border-b border-white/10">
              <div className="flex items-baseline gap-2 font-display tabular-nums">
                <span className="text-5xl font-black text-signal leading-none">
                  {formattedCurrent}
                </span>
                <span className="text-2xl font-bold text-slate-500">/ 07</span>
                <span className="ml-auto font-mono text-[11px] uppercase tracking-wider text-slate-400 truncate">
                  {ACTORS_7[activeIndex]?.title}
                </span>
              </div>
              <div className="mt-3 h-[2px] w-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-signal transition-all duration-300"
                  style={{ width: `${((activeIndex + 1) / ACTORS_7.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Subtle SVG Flow Chain (highlights when hovering related actor card) */}
            <div
              aria-hidden="true"
              className="hidden sm:block mb-7 p-4 rounded-lg bg-navy/70 border border-white/10"
            >
              <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-3">
                LUỒNG CHỨNG TỪ &amp; HÀNG HÓA
              </span>
              <div className="flex items-center justify-between gap-1 font-mono text-[10px]">
                {FLOW_CHAIN.map((node, i) => {
                  const isActiveNode = hoveredRole === node.role
                  const isEdgeLit =
                    hoveredChainIdx !== -1 && (i === hoveredChainIdx || i === hoveredChainIdx - 1)
                  return (
                    <React.Fragment key={node.role}>
                      <span
                        className={`px-2 py-1 rounded border transition-colors whitespace-nowrap ${
                          isActiveNode
                            ? 'bg-signal/20 border-signal text-white font-bold'
                            : 'bg-white/[0.03] border-white/10 text-slate-300'
                        }`}
                      >
                        {node.short}
                      </span>
                      {i < FLOW_CHAIN.length - 1 && (
                        <span
                          className={`flex-1 h-px transition-colors ${
                            isEdgeLit ? 'bg-signal' : 'bg-white/20'
                          }`}
                        />
                      )}
                    </React.Fragment>
                  )
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToWorkflow}
              className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-white/[0.04] hover:bg-signal/15 border border-white/15 hover:border-signal/65 font-mono text-xs uppercase tracking-wider text-slate-200 hover:text-white transition-all active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
            >
              <span>Xem quy trình thông xe</span>
              <ArrowDown
                className="w-4 h-4 text-signal transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Right Container Cards Grid (8/12) — Administrator spans 2 cols + 6 others = zero empty slots */}
          <motion.div
            ref={listRef}
            variants={staggerContainerVariant(0.07, 0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="xl:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {ACTORS_7.map((actor, idx) => (
              <RoleCard
                key={actor.role}
                actor={actor}
                index={idx}
                onHoverRole={setHoveredRole}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
