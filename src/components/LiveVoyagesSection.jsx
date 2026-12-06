import React, { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Radio,
  RefreshCw,
  Search,
  Ship,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import SpotlightTiltCard from './SpotlightTiltCard'
import { portalUrl } from '../data/landingData'
import { fadeUpVariant, VIEWPORT_CONFIG } from '../motion/variants'
import { formatDateTime, formatSyncTime } from '../hooks/useLivePortData'

const STATUS_META = {
  scheduled: {
    label: 'Đang mở nhận',
    cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  },
  open: {
    label: 'Đang mở nhận',
    cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  },
  berthing: {
    label: 'Đang cập bến',
    cls: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
  },
  berthed: {
    label: 'Tại cầu bến',
    cls: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
  },
  loading: {
    label: 'Đang xếp dỡ',
    cls: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  },
  departed: {
    label: 'Đã rời cảng',
    cls: 'bg-slate-500/15 text-slate-300 border-slate-500/35',
  },
  cancelled: {
    label: 'Đã hủy',
    cls: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
  },
}

export default function LiveVoyagesSection({
  data,
  loading,
  refreshing,
  error,
  onRefresh,
  onRetry,
}) {
  const reduced = useReducedMotion()
  const [voyageSearch, setVoyageSearch] = useState('')
  const [selectedLine, setSelectedLine] = useState('ALL')

  const voyages = useMemo(() => {
    const now = Date.now()
    return (data?.voyages || []).filter((v) => {
      const status = String(v.status || '').toLowerCase()
      if (v.departedAt || ['departed', 'cancelled', 'canceled', 'completed', 'closed'].includes(status)) {
        return false
      }
      if (v.etd && new Date(v.etd).getTime() < now) return false
      if (v.cyCutoff && new Date(v.cyCutoff).getTime() < now) return false
      return true
    })
  }, [data])
  const summary = data?.summary || {
    totalVoyages: 0,
    scheduledVoyages: 0,
    activeShippingLines: 0,
  }

  const shippingLines = useMemo(() => {
    const set = new Set(voyages.map((v) => v.shippingLine).filter(Boolean))
    return ['ALL', ...Array.from(set)]
  }, [voyages])

  const filteredVoyages = useMemo(() => {
    const q = voyageSearch.trim().toLowerCase()
    return voyages.filter((v) => {
      if (selectedLine !== 'ALL' && v.shippingLine !== selectedLine) return false
      if (!q) return true
      return [
        v.vesselName,
        v.voyageNumber,
        v.shippingLine,
        v.shippingLineFullName,
        v.portOfLoading,
        v.portOfDischarge,
        v.status,
      ]
        .filter(Boolean)
        .some((field) => String(field).toLowerCase().includes(q))
    })
  }, [voyages, voyageSearch, selectedLine])

  return (
    <section
      id="voyages"
      className="relative z-10 scroll-mt-24 bg-navy-deep bg-yard-grid border-t border-white/10"
    >
      <div aria-hidden="true" className="h-[2px] w-full divider-yard-dashed" />

      <div className="terminal-container py-20 lg:py-24">
        <SectionHeading
          eyebrow="§02 · LỊCH TÀU TRỰC TUYẾN TỪ RAILWAY BACKEND"
          titleLine1="LỊCH CHUYẾN TÀU"
          titleLine2="REALTIME."
          description="Cập nhật liên tục danh sách tàu xuất nhập tại Cảng Tiên Sa, thời gian dự kiến khởi hành (ETD), hạn cắt máng CY Cut-off và VGM theo thời gian thực."
        />

        {/* Telemetry & Action Bar */}
        <motion.div
          variants={fadeUpVariant(reduced)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mb-6 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/35 text-xs font-mono uppercase tracking-wider text-emerald-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Railway Live · 15s</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-300 font-mono">
              <Radio className="w-3.5 h-3.5 text-signal" aria-hidden="true" />
              <span>Cập nhật: {formatSyncTime(data?.fetchedAt)}</span>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                <strong className="text-white">{summary.totalVoyages}</strong> chuyến tàu
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                <strong className="text-signal">{summary.activeShippingLines}</strong> hãng tàu
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={portalUrl('/shipping-line/voyages')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-signal/15 hover:bg-signal border border-signal/40 text-xs font-bold text-white transition-all"
            >
              <span>Cổng Lịch Tàu</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onRefresh}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono uppercase tracking-wider text-slate-200 hover:text-white transition-all active:scale-[0.97] disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-signal ${refreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Làm mới</span>
            </button>
          </div>
        </motion.div>

        {error && (
          <div className="mb-6 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 flex items-center justify-between gap-4 text-sm text-rose-200">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" aria-hidden="true" />
              <span>Không thể tải lịch chuyến tàu: {error}</span>
            </div>
            <button
              type="button"
              onClick={onRetry}
              className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-xs font-bold text-white"
            >
              Thử lại
            </button>
          </div>
        )}

        {/* Search & Shipping Line Filter */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={voyageSearch}
              onChange={(e) => setVoyageSearch(e.target.value)}
              placeholder="Tìm tên tàu, mã chuyến, cảng đích..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/50 border border-white/15 focus:border-signal focus:outline-none text-sm text-white placeholder:text-slate-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {shippingLines.map((line) => {
              const active = selectedLine === line
              return (
                <button
                  key={line}
                  type="button"
                  onClick={() => setSelectedLine(line)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                    active
                      ? 'bg-signal/20 border-signal text-white font-bold'
                      : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {line === 'ALL' ? 'Tất cả hãng tàu' : line}
                </button>
              )
            })}
          </div>
        </div>

        {/* Content */}
        {loading && !data ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-56 rounded-2xl border border-white/10 bg-white/[0.03] animate-pulse p-6"
              >
                <div className="h-4 w-28 bg-white/10 rounded mb-4" />
                <div className="h-6 w-3/4 bg-white/10 rounded mb-3" />
                <div className="h-3 w-full bg-white/10 rounded mb-2" />
                <div className="h-3 w-2/3 bg-white/10 rounded" />
              </div>
            ))}
          </div>
        ) : filteredVoyages.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center text-slate-400 text-sm">
            Không tìm thấy chuyến tàu nào phù hợp bộ lọc hiện tại.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredVoyages.map((voyage) => {
              const statusKey = String(voyage.status || 'scheduled').toLowerCase()
              const statusInfo = STATUS_META[statusKey] || {
                label: voyage.status || 'Đang hoạt động',
                cls: 'bg-white/10 text-slate-200 border-white/20',
              }

              return (
                <SpotlightTiltCard
                  key={voyage.id}
                  className="rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-signal font-bold">
                          <Ship className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{voyage.voyageNumber}</span>
                        </div>
                        <h3 className="mt-1 font-display text-2xl font-black uppercase tracking-wide text-white leading-tight">
                          {voyage.vesselName}
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {voyage.shippingLineFullName || voyage.shippingLine}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 px-2.5 py-1 rounded-full border text-[11px] font-semibold ${statusInfo.cls}`}
                      >
                        {statusInfo.label}
                      </span>
                    </div>

                    {/* Route */}
                    <div className="rounded-xl bg-black/40 border border-white/10 p-3.5 mb-4 space-y-2 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-slate-400 font-mono uppercase text-[10px]">
                          Cảng xếp
                        </span>
                        <span className="text-slate-200 font-medium text-right">
                          {voyage.portOfLoading || 'Cảng Tiên Sa (VNDAD)'}
                        </span>
                      </div>
                      <div className="flex items-center justify-center text-signal/80">
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-slate-400 font-mono uppercase text-[10px]">
                          Cảng đích
                        </span>
                        <span className="text-white font-semibold text-right">
                          {voyage.portOfDischarge || '—'}
                        </span>
                      </div>
                    </div>

                    {/* Timestamps */}
                    <div className="grid grid-cols-2 gap-2.5 text-xs mb-5">
                      <div className="rounded-lg bg-white/[0.03] border border-white/10 p-2.5">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1">
                          ETD (Dự kiến chạy)
                        </span>
                        <span className="font-mono text-white font-semibold">
                          {formatDateTime(voyage.etd)}
                        </span>
                      </div>
                      <div className="rounded-lg bg-white/[0.03] border border-white/10 p-2.5">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-amber-300/90 mb-1">
                          CY Cut-off
                        </span>
                        <span className="font-mono text-amber-200 font-semibold">
                          {formatDateTime(voyage.cyCutoff)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3.5 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="font-mono text-[11px] text-slate-400">
                      VGM: {formatDateTime(voyage.vgmCutoff)}
                    </span>
                    <a
                      href={portalUrl('/booking')}
                      className="inline-flex items-center gap-1 font-bold text-signal hover:text-white transition-colors"
                    >
                      <span>Đặt lịch</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </SpotlightTiltCard>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
