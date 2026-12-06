import React from 'react'
import { ArrowUp, MapPin, Phone } from 'lucide-react'
import {
  CONTACT_INFO,
  FOOTER_ABOUT_LINKS,
  FOOTER_RESOURCE_LINKS,
  FOOTER_SERVICE_LINKS,
  portalUrl,
} from '../data/landingData'
import CtaBanner from './CtaBanner'

const UNDERLINE_LINK_CLASS =
  'relative inline-block text-slate-300 hover:text-white transition-colors py-0.5 after:content-[""] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded'

export default function SiteFooter({ onScrollTo }) {
  return (
    <footer
      id="contact"
      className="relative z-10 scroll-mt-24 bg-navy-deep overflow-hidden"
    >
      {/* Full-bleed CTA band with container doors & hazard stripes */}
      <CtaBanner onScrollTo={onScrollTo} />

      <div className="relative z-10 terminal-container pt-16 pb-10">
        {/* 4-Column Responsive Footer (4 -> 2 -> 1) */}
        <div
          id="contact-info"
          className="scroll-mt-28 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14"
        >
          {/* Cột 1: Liên hệ với chúng tôi (Large Display Hotline) */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-signal pb-2.5 border-b border-signal/45 mb-5">
              Liên hệ với chúng tôi
            </h3>
            <ul className="space-y-5 text-sm text-slate-300">
              <li>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-1">
                  Hotline hỗ trợ
                </span>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded"
                >
                  <Phone className="w-5 h-5 text-signal shrink-0" aria-hidden="true" />
                  <span className="font-display text-3xl sm:text-4xl font-black tracking-wide text-white group-hover:text-signal transition-colors leading-none">
                    {CONTACT_INFO.phone}
                  </span>
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-signal shrink-0 mt-1" aria-hidden="true" />
                <a
                  href={CONTACT_INFO.mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors leading-relaxed text-pretty focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded"
                >
                  {CONTACT_INFO.address}
                </a>
              </li>
            </ul>
          </div>

          {/* Cột 2: Về chúng tôi */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-signal pb-2.5 border-b border-signal/45 mb-5">
              Về chúng tôi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_ABOUT_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      onScrollTo(item.id)
                    }}
                    className={UNDERLINE_LINK_CLASS}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Cột 3: Nguồn lực khai thác */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-signal pb-2.5 border-b border-signal/45 mb-5">
              Nguồn lực khai thác
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_RESOURCE_LINKS.map((item) => (
                <li key={item.path}>
                  <a href={portalUrl(item.path)} className={UNDERLINE_LINK_CLASS}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Cột 4: Dịch vụ & Truy cập */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-signal pb-2.5 border-b border-signal/45 mb-5">
              Dịch vụ &amp; Truy cập
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={portalUrl('/login')} className={UNDERLINE_LINK_CLASS}>
                  Đăng nhập hệ thống
                </a>
              </li>
              {FOOTER_SERVICE_LINKS.map((item) => (
                <li key={item.path}>
                  <a href={portalUrl(item.path)} className={UNDERLINE_LINK_CLASS}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={CONTACT_INFO.phoneHref} className={UNDERLINE_LINK_CLASS}>
                  Hỗ trợ kỹ thuật 24/7
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Metadata & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 pt-6 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <span className="font-display font-black text-white text-base tracking-wide uppercase">
              NEXUSPORT<span className="text-signal">.</span>
            </span>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
              CẢNG TIÊN SA · 16.1°N 108.2°E
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span>© 2026 NexusPort. All rights reserved.</span>
            <button
              type="button"
              onClick={() => onScrollTo('top')}
              aria-label="Lên đầu trang"
              className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-signal/20 border border-white/10 hover:border-signal/55 font-mono text-[11px] uppercase tracking-wider text-slate-200 hover:text-white transition-all active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
            >
              <span>Lên đầu trang</span>
              <ArrowUp
                className="w-3.5 h-3.5 text-signal transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Massive Faint Outlined "NEXUSPORT" Wordmark Cropped Halfway at Footer Bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none w-full overflow-hidden flex justify-center -mt-4 sm:-mt-8"
      >
        <span
          className="font-display font-black uppercase text-[20vw] sm:text-[18vw] lg:text-[15.5vw] leading-[0.75] tracking-[0.06em] translate-y-[28%]"
          style={{
            color: 'transparent',
            WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.08)',
          }}
        >
          NEXUSPORT
        </span>
      </div>
    </footer>
  )
}
