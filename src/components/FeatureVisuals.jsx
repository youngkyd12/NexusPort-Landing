import React from 'react'

function GateOcrVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-44 sm:h-52 rounded-lg bg-navy-deep/90 border border-white/10 p-4 flex flex-col justify-between overflow-hidden font-mono"
    >
      {/* Top camera telemetry bar */}
      <div className="flex items-center justify-between text-[10px] text-slate-400">
        <span>CAM-G03 · ISO 6346</span>
        <span className="text-ops-emerald font-semibold">MATCH 99.4%</span>
      </div>

      {/* Bounding box with animated horizontal laser */}
      <div className="relative my-2 mx-auto w-full max-w-[340px] py-4 px-5 bg-black/60 border border-signal/35 rounded">
        {/* Corner brackets */}
        <span className="absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-signal" />
        <span className="absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-signal" />
        <span className="absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-signal" />
        <span className="absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-signal" />

        {/* Horizontal laser scan line */}
        <div className="absolute inset-x-1 top-1 bottom-1 pointer-events-none overflow-hidden">
          <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-signal to-transparent shadow-[0_0_12px_#FF5A1F] animate-ocr-scan motion-reduce:animate-none" />
        </div>

        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="block text-[9px] text-slate-400 tracking-widest">BIỂN SỐ ĐẦU KÉO</span>
            <span className="block text-lg sm:text-xl font-bold text-white tracking-wider">
              43C-189.42
            </span>
          </div>
          <div className="text-right">
            <span className="block text-[9px] text-slate-400 tracking-widest">CONTAINER</span>
            <span className="block text-sm sm:text-base font-bold text-signal tracking-wider">
              TCNU 482901-7
            </span>
          </div>
        </div>
      </div>

      {/* Bottom gate status */}
      <div className="flex items-center justify-between text-[10px] text-slate-400">
        <span>E-EIR VERIFIED</span>
        <span className="text-white">BARRIE: MỞ LÀN 03</span>
      </div>
    </div>
  )
}

function RtgGridVisual() {
  const cells = Array.from({ length: 15 }, (_, i) => i)
  const routeCells = new Set([1, 2, 7, 12])
  const targetCell = 12
  const occupiedCells = new Set([0, 4, 5, 9, 10, 14])

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-32 rounded-lg bg-navy-deep/90 border border-white/10 p-3 flex flex-col justify-between font-mono"
    >
      <div className="flex items-center justify-between text-[10px] text-slate-400">
        <span>BLOCK A · BAY 12</span>
        <span className="text-signal font-semibold">SLOT A12-R03-T2</span>
      </div>

      <div className="grid grid-cols-5 gap-1.5 my-1">
        {cells.map((idx) => {
          const isTarget = idx === targetCell
          const isRoute = routeCells.has(idx)
          const isOccupied = occupiedCells.has(idx)
          return (
            <div
              key={idx}
              className={`h-4 rounded-[3px] border transition-colors ${
                isTarget
                  ? 'bg-signal border-signal shadow-[0_0_10px_rgba(255,90,31,0.75)]'
                  : isRoute
                    ? 'bg-signal/25 border-signal/50 border-dashed'
                    : isOccupied
                      ? 'bg-white/12 border-white/15'
                      : 'bg-white/[0.02] border-white/10'
              }`}
            />
          )
        })}
      </div>

      <div className="flex items-center justify-between text-[9px] text-slate-400">
        <span>RTG-02 DISPATCH</span>
        <span className="text-ops-emerald">OPTIMAL PATH</span>
      </div>
    </div>
  )
}

function EeIRScheduleVisual() {
  const slots = [
    { time: '08:00', state: 'full' },
    { time: '10:00', state: 'selected' },
    { time: '12:00', state: 'open' },
    { time: '14:00', state: 'open' },
  ]

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-32 rounded-lg bg-navy-deep/90 border border-white/10 p-3 flex flex-col justify-between font-mono"
    >
      <div className="flex items-center justify-between text-[10px] text-slate-400">
        <span>KHUNG GIỜ GATE-IN</span>
        <span className="text-signal font-semibold">E-EIR #2048</span>
      </div>

      <div className="grid grid-cols-4 gap-1.5 my-1">
        {slots.map((slot) => (
          <div
            key={slot.time}
            className={`rounded px-2 py-2 border text-center ${
              slot.state === 'selected'
                ? 'bg-signal/20 border-signal text-white shadow-[0_0_10px_rgba(255,90,31,0.35)]'
                : slot.state === 'full'
                  ? 'bg-white/[0.02] border-white/10 text-slate-500 line-through'
                  : 'bg-white/[0.04] border-white/10 text-slate-300'
            }`}
          >
            <span className="block text-[10px] font-bold">{slot.time}</span>
            <span className="block text-[8px] mt-0.5 uppercase">
              {slot.state === 'selected' ? 'CHỌN' : slot.state === 'full' ? 'ĐẦY' : 'TRỐNG'}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[9px] text-slate-400">
        <span>100% KHÔNG GIẤY</span>
        <span className="text-ops-emerald">ĐÃ XÁC NHẬN</span>
      </div>
    </div>
  )
}

function DriverQrVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-28 rounded-lg bg-navy-deep/90 border border-white/10 p-3 flex items-center justify-between gap-3 font-mono"
    >
      {/* Crisp geometric SVG QR */}
      <svg viewBox="0 0 44 44" className="w-16 h-16 shrink-0 text-white" fill="currentColor">
        <rect x="2" y="2" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <rect x="6" y="6" width="4" height="4" fill="#FF5A1F" />
        <rect x="30" y="2" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <rect x="34" y="6" width="4" height="4" />
        <rect x="2" y="30" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <rect x="6" y="34" width="4" height="4" />
        <rect x="18" y="4" width="4" height="4" />
        <rect x="24" y="10" width="4" height="4" />
        <rect x="18" y="18" width="8" height="8" fill="#FF5A1F" />
        <rect x="6" y="18" width="6" height="4" />
        <rect x="30" y="18" width="4" height="8" />
        <rect x="36" y="24" width="6" height="4" />
        <rect x="18" y="30" width="4" height="6" />
        <rect x="26" y="34" width="8" height="4" />
        <rect x="36" y="34" width="6" height="6" />
      </svg>

      {/* Route instruction */}
      <div className="flex-1 min-w-0 space-y-1.5">
        <span className="block text-[9px] text-slate-400 uppercase tracking-wider">
          SMART ROUTE · APP
        </span>
        <div className="flex items-center gap-1.5 text-xs font-bold text-white">
          <span>GATE 01</span>
          <span className="text-signal">→</span>
          <span className="text-signal">BLK A-04</span>
        </div>
        <div className="h-1 w-full bg-white/10 rounded overflow-hidden">
          <div className="h-full w-3/4 bg-signal" />
        </div>
      </div>
    </div>
  )
}

function ManifestEdiVisual() {
  const rows = [
    { bl: 'BL-9041', cnt: 'TCNU 482901', delay: '0s' },
    { bl: 'BL-9042', cnt: 'MSKU 901234', delay: '0.4s' },
    { bl: 'BL-9043', cnt: 'OOLU 771052', delay: '0.8s' },
  ]

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-28 rounded-lg bg-navy-deep/90 border border-white/10 p-3 flex flex-col justify-between font-mono text-[10px]"
    >
      <div className="flex items-center justify-between text-slate-400 border-b border-white/10 pb-1">
        <span>EDI / MANIFEST SYNC</span>
        <span className="text-ops-steel">3 ROWS</span>
      </div>
      <div className="space-y-1.5 mt-1">
        {rows.map((r) => (
          <div
            key={r.bl}
            style={{ animationDelay: r.delay }}
            className="flex items-center justify-between text-[10px] animate-edi-pulse motion-reduce:animate-none"
          >
            <span className="text-slate-400">{r.bl}</span>
            <span className="text-white font-semibold">{r.cnt}</span>
            <span className="text-ops-emerald">OK</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ReeferSparklineVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-28 rounded-lg bg-navy-deep/90 border border-white/10 p-3 flex flex-col justify-between font-mono"
    >
      <div className="flex items-center justify-between text-[10px]">
        <span className="text-slate-400">REEFER TELEMETRY</span>
        <span className="text-signal font-bold">-14.2°C WARN</span>
      </div>

      <svg viewBox="0 0 220 52" className="w-full h-14 overflow-visible">
        {/* Reference dashed threshold line */}
        <line
          x1="0"
          y1="26"
          x2="220"
          y2="26"
          stroke="rgba(255,255,255,0.14)"
          strokeDasharray="4 4"
          strokeWidth="1"
        />
        {/* Temperature polyline */}
        <polyline
          fill="none"
          stroke="#38BDF8"
          strokeWidth="2"
          points="4,36 32,35 60,37 90,34 118,35 148,29 174,14 212,20"
        />
        {/* Alert point */}
        <circle cx="174" cy="14" r="6" fill="rgba(255,90,31,0.28)" />
        <circle cx="174" cy="14" r="3" fill="#FF5A1F" />
      </svg>

      <div className="flex items-center justify-between text-[9px] text-slate-400">
        <span>SET: -18.0°C</span>
        <span className="text-ops-steel">SIGNALR 24/7</span>
      </div>
    </div>
  )
}

export default function FeatureVisual({ id }) {
  switch (id) {
    case 'gate-ocr':
      return <GateOcrVisual />
    case 'rtg-dispatch':
      return <RtgGridVisual />
    case 'e-eir-booking':
      return <EeIRScheduleVisual />
    case 'driver-app':
      return <DriverQrVisual />
    case 'shipping-manifest':
      return <ManifestEdiVisual />
    case 'reefer-telemetry':
      return <ReeferSparklineVisual />
    default:
      return null
  }
}
