import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Layers,
  Radio,
  Receipt,
  RefreshCw,
  Scale,
  Search,
  Ship,
  Snowflake,
  Truck,
  AlertCircle,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import SpotlightTiltCard from './SpotlightTiltCard'
import { portalUrl } from '../data/landingData'
import { fadeUpVariant, VIEWPORT_CONFIG } from '../motion/variants'

const REFRESH_INTERVAL_MS = 15000

const DIRECTION_LABELS = {
  ALL: 'Tất cả',
  EXPORT: 'Hàng xuất',
  IMPORT: 'Hàng nhập',
  BOTH: 'Dịch vụ bãi',
}

const UNIT_LABELS = {
  CONTAINER: 'container',
  MOVE: 'lượt chuyển',
  HOUR: 'giờ',
  DAY: 'ngày',
  WEIGH: 'lượt cân',
}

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

const SERVICE_ICON_MAP = {
  container: Layers,
  truck: Truck,
  snowflake: Snowflake,
  thermometer: Snowflake,
  scale: Scale,
  anchor: Anchor,
}

function formatDateTime(iso) {
  if (!iso) return '—'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date)
}

function formatSyncTime(iso) {
  if (!iso) return '--:--:--'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '--:--:--'
  return new Intl.DateTimeFormat('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date)
}

function formatVnd(amount, currency = 'VND') {
  const num = Number(amount)
  if (!Number.isFinite(num)) return 'Liên hệ'
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: currency || 'VND',
    maximumFractionDigits: 0,
  }).format(num)
}

function getServiceIcon(iconKey, code) {
  if (iconKey && SERVICE_ICON_MAP[String(iconKey).toLowerCase()]) {
    return SERVICE_ICON_MAP[String(iconKey).toLowerCase()]
  }
  const c = String(code || '').toUpperCase()
  if (c.includes('REEFER')) return Snowflake
  if (c.includes('WEIGH')) return Scale
  if (c.includes('IMPORT')) return Truck
  if (c.includes('STORAGE')) return Clock
  return Receipt
}

export default function LivePortOpsSection() {
  const reduced = useReducedMotion()
  const [activeTab, setActiveTab] = useState('voyages')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState(null)

  const [voyageSearch, setVoyageSearch] = useState('')
  const [selectedLine, setSelectedLine] = useState('ALL')
  const [feeDirection, setFeeDirection] = useState('ALL')

  const apiEndpoint = import.meta.env.VITE_LIVE_PORT_API_URL || '/api/live-port-data'

  const fetchLiveData = useCallback(
    async ({ silent = false } = {}) => {
      if (silent) {
        setRefreshing(true)
      } else {
        setLoading(true)
      }

      try {
        const res = await fetch(apiEndpoint, {
          method: 'GET',
          cache: 'no-store',
          headers: { Accept: 'application/json' },
        })
        const json = await res.json().catch(() => null)
        if (!res.ok || !json?.success) {
          throw new Error(json?.message || `HTTP ${res.status}`)
        }
        setData(json)
        setError(null)
      } catch (err) {
        setError(err?.message || 'Không thể kết nối máy chủ Railway.')
      } finally {
        setLoading(false)
        setRefreshing(false)
      }
    },
    [apiEndpoint]
  )

  useEffect(() => {
    fetchLiveData({ silent: false })
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchLiveData({ silent: true })
      }
    }, REFRESH_INTERVAL_MS)

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchLiveData({ silent: true })
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [fetchLiveData])

  const shippingLines = useMemo(() => {
    const voyages = data?.voyages || []
    const set = new Set(voyages.map((v) => v.shippingLine).filter(Boolean))
    return ['ALL', ...Array.from(set)]
  }, [data])

  const filteredVoyages = useMemo(() => {
    const voyages = data?.voyages || []
    const q = voyageSearch.trim().toLowerCase()
    return voyages.filter((v) => {
      if (selectedLine !== 'ALL' && v.shippingLine !== selectedLine) return false
      if (!q) return true
      return [
        v.vesselName,
        v.voyageNumber,
        v.shippingLine,
        v.portOfLoading,
        v.portOfDischarge,
        v.status,
      ]
        .filter(Boolean)
        .some((field) => String(field).toLowerCase().includes(q))
    })
  }, [data, voyageSearch, selectedLine])

  const filteredFees = useMemo(() => {
    const services = data?.feeServices || []
    if (feeDirection === 'ALL') return services
    return services.filter(
      (s) => String(s.direction || '').toUpperCase() === feeDirection
    )
  }, [data, feeDirection])

  const summary = data?.summary || {
    totalVoyages: 0,
    scheduledVoyages: 0,
    activeShippingLines: 0,
    totalFeeServices: 0,
    activeFeeServices: 0,
  }

  return (
    <section
      id="live-ops"
      className="relative z-10 scroll-mt-24 bg-navy-deep bg-yard-grid border-t border-white/10"
    >
      <div aria-hidden="true" className="h-[2px] w-full divider-yard-dashed" />

      <div className="terminal-container py-20 lg:py-24">
        <SectionHeading
          eyebrow="§02 · DỮ LIỆU TRỰC TUYẾN TỪ RAILWAY BACKEND"
          titleLine1="CHUYẾN TÀU &"
          titleLine2="BIỂU PHÍ REALTIME."
          description="Đồng bộ trực tiếp theo thời gian thực với hệ thống NexusPort trên Railway — tra cứu lịch tàu xuất nhập, thời hạn CY Cut-off và danh mục loại phí dịch vụ cảng."
        />

        {/* Realtime Telemetry Strip */}
        <motion.div
          variants={fadeUpVariant(reduced)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mb-8 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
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

            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-300">
              <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                <strong className="text-white">{summary.totalVoyages}</strong> chuyến tàu
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                <strong className="text-signal">{summary.activeFeeServices}</strong>/{summary.totalFeeServices} loại phí hoạt động
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Chọn bảng dữ liệu trực tuyến"
              className="inline-flex p-1 rounded-xl bg-black/50 border border-white/10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'voyages'}
                onClick={() => setActiveTab('voyages')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'voyages'
                    ? 'bg-signal text-white shadow-[0_0_20px_rgba(255,90,31,0.45)]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Ship className="w-4 h-4" aria-hidden="true" />
                <span>Chuyến tàu ({summary.totalVoyages})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'fees'}
                onClick={() => setActiveTab('fees')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'fees'
                    ? 'bg-signal text-white shadow-[0_0_20px_rgba(255,90,31,0.45)]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Receipt className="w-4 h-4" aria-hidden="true" />
                <span>Loại phí ({summary.totalFeeServices})</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => fetchLiveData({ silent: true })}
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

        {/* Error banner */}
        {error && (
          <div className="mb-6 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 flex items-center justify-between gap-4 text-sm text-rose-200">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" aria-hidden="true" />
              <span>Không thể tải dữ liệu trực tuyến: {error}</span>
            </div>
            <button
              type="button"
              onClick={() => fetchLiveData({ silent: false })}
              className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-xs font-bold text-white"
            >
              Thử lại
            </button>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && !data ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-52 rounded-2xl border border-white/10 bg-white/[0.03] animate-pulse p-6"
              >
                <div className="h-4 w-28 bg-white/10 rounded mb-4" />
                <div className="h-6 w-3/4 bg-white/10 rounded mb-3" />
                <div className="h-3 w-full bg-white/10 rounded mb-2" />
                <div className="h-3 w-2/3 bg-white/10 rounded" />
              </div>
            ))}
          </div>
        ) : activeTab === 'voyages' ? (
          /* ================= TAB 1: VESSEL VOYAGES ================= */
          <div>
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

            {filteredVoyages.length === 0 ? (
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
        ) : (
          /* ================= TAB 2: PORT FEE TYPES & TARIFFS ================= */
          <div>
            {/* Direction filter */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {Object.entries(DIRECTION_LABELS).map(([key, label]) => {
                  const active = feeDirection === key
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setFeeDirection(key)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all border ${
                        active
                          ? 'bg-signal/20 border-signal text-white font-bold'
                          : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  )
                })}
              </div>

              <a
                href={portalUrl('/services')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-signal/15 hover:bg-signal border border-signal/40 text-xs font-bold text-white transition-all"
              >
                <span>Mở cổng Biểu phí & Dịch vụ</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredFees.map((service) => {
                const Icon = getServiceIcon(service.icon, service.code)
                const directionLabel =
                  DIRECTION_LABELS[String(service.direction || '').toUpperCase()] ||
                  service.direction
                const unitLabel =
                  UNIT_LABELS[String(service.unit || '').toUpperCase()] ||
                  service.unit ||
                  'lượt'
                const tariffs = Array.isArray(service.tariffs) ? service.tariffs : []
                const conditions = Array.isArray(service.conditions)
                  ? service.conditions
                  : []

                return (
                  <SpotlightTiltCard
                    key={service.id}
                    highlight={service.isActive && service.code === 'EXPORT_DROPOFF'}
                    className="rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-xl bg-signal/15 border border-signal/35 text-signal flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                              {service.code}
                            </span>
                            <h3 className="font-display text-xl font-extrabold uppercase tracking-wide text-white leading-tight">
                              {service.name}
                            </h3>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase font-bold border ${
                            service.isActive
                              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                              : 'bg-slate-500/15 text-slate-400 border-slate-500/35'
                          }`}
                        >
                          {service.isActive ? 'Đang áp dụng' : 'Tạm ngưng'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 mb-3 text-[11px] font-mono">
                        <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300">
                          {directionLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-signal">
                          Đơn vị: / {unitLabel}
                        </span>
                        {service.requiresApproval && (
                          <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300">
                            Cần điều độ duyệt
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                        {service.description}
                      </p>

                      {/* Live Tariffs from eport_tariffs */}
                      {tariffs.length > 0 ? (
                        <div className="rounded-xl bg-black/45 border border-signal/30 p-3 mb-4 space-y-1.5">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-signal font-bold block">
                            Biểu giá đang hiệu lực
                          </span>
                          {tariffs.slice(0, 4).map((t) => (
                            <div
                              key={t.id}
                              className="flex items-center justify-between text-xs gap-2"
                            >
                              <span className="text-slate-300 font-mono">
                                {t.size || 'ALL'} · {t.equipment || 'ALL'}
                              </span>
                              <span className="font-mono font-bold text-white">
                                {formatVnd(t.amount, t.currency)} / {UNIT_LABELS[t.unit] || t.unit || unitLabel}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="rounded-xl bg-black/35 border border-white/10 px-3 py-2.5 mb-4 flex items-center justify-between text-xs">
                          <span className="text-slate-400">Đơn giá áp dụng</span>
                          <span className="font-mono text-slate-200 font-semibold">
                            Tính tự động theo e-EIR
                          </span>
                        </div>
                      )}

                      {/* Conditions */}
                      {conditions.length > 0 && (
                        <ul className="space-y-1.5 mb-5">
                          {conditions.slice(0, 3).map((cond, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs text-slate-300"
                            >
                              <CheckCircle2
                                className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{cond}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="pt-3.5 border-t border-white/10 flex items-center justify-between text-xs">
                      <span className="font-mono text-[10px] text-slate-400">
                        Đồng bộ: {formatDateTime(service.updatedAt)}
                      </span>
                      <a
                        href={portalUrl('/services')}
                        className="inline-flex items-center gap-1 font-bold text-signal hover:text-white transition-colors"
                      >
                        <span>Đăng ký dịch vụ</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </SpotlightTiltCard>
                )
              })}
            </div>

            {/* Extra Surcharges / Service Prices if configured in Railway */}
            {((data?.servicePrices?.length || 0) > 0 ||
              (data?.surcharges?.length || 0) > 0) && (
              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h4 className="font-display text-xl font-black uppercase text-white mb-4">
                  Phụ phí & Đơn giá bổ sung đang áp dụng
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {(data?.servicePrices || []).map((sp) => (
                    <div
                      key={sp.id}
                      className="rounded-xl bg-black/40 border border-white/10 p-3.5 flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <span className="font-mono text-[10px] text-signal block">
                          {sp.code}
                        </span>
                        <span className="font-semibold text-white">{sp.name}</span>
                      </div>
                      <span className="font-mono font-bold text-emerald-300 whitespace-nowrap">
                        {formatVnd(sp.unitPrice)} / {sp.unit}
                      </span>
                    </div>
                  ))}
                  {(data?.surcharges || []).map((sc) => (
                    <div
                      key={sc.id}
                      className="rounded-xl bg-black/40 border border-white/10 p-3.5 flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <span className="font-mono text-[10px] text-amber-400 block">
                          {sc.code}
                        </span>
                        <span className="font-semibold text-white">{sc.name}</span>
                      </div>
                      <span className="font-mono font-bold text-amber-300 whitespace-nowrap">
                        {formatVnd(sc.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
