import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  Send,
  ShieldCheck,
  Ship,
  Truck,
  User,
  UserPlus,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import { CONTACT_INFO, portalUrl } from '../data/landingData'
import { fadeUpVariant, VIEWPORT_CONFIG } from '../motion/variants'

const REGISTER_ROLES = [
  {
    id: 'TRANSPORT_COMPANY',
    label: 'Doanh nghiệp vận tải',
    desc: 'Đặt lịch e-EIR, quản lý đội xe & tài xế',
    icon: Truck,
  },
  {
    id: 'SHIPPING_LINE',
    label: 'Hãng tàu đối tác',
    desc: 'Quản lý lịch tàu, Manifest & lệnh D/O',
    icon: Ship,
  },
  {
    id: 'TRUCK_DRIVER',
    label: 'Tài xế container',
    desc: 'Nhận mã QR check-in & chỉ dẫn bãi',
    icon: User,
  },
  {
    id: 'PORT_PARTNER',
    label: 'Đối tác khai thác',
    desc: 'Cơ quan, đại lý hải quan & dịch vụ cảng',
    icon: Building2,
  },
]

const ONBOARDING_STEPS = [
  {
    num: '01',
    title: 'Gửi thông tin đăng ký',
    desc: 'Điền thông tin liên hệ, đơn vị và vai trò vận hành trên biểu mẫu.',
  },
  {
    num: '02',
    title: 'Tiếp nhận & xác minh hồ sơ',
    desc: 'Yêu cầu được chuyển trực tiếp về email quản trị NexusPort để đối chiếu.',
  },
  {
    num: '03',
    title: 'Kích hoạt tài khoản ePort',
    desc: 'Nhận thông tin đăng nhập và hướng dẫn sử dụng cổng Smart Gate / e-EIR.',
  },
]

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  companyName: '',
  taxCode: '',
  role: 'TRANSPORT_COMPANY',
  note: '',
  website: '',
}

export default function RegisterSection() {
  const reduced = useReducedMotion()
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [successMsg, setSuccessMsg] = useState(null)

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (error) setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const json = await res.json().catch(() => null)
      if (!res.ok || !json?.success) {
        throw new Error(json?.message || `Yêu cầu thất bại (HTTP ${res.status})`)
      }
      setSuccessMsg(
        json.message ||
          'Đăng ký thành công! Thông tin của bạn đã được gửi tới đội ngũ NexusPort.'
      )
      setForm(INITIAL_FORM)
    } catch (err) {
      setError(err?.message || 'Không thể gửi đăng ký. Vui lòng thử lại sau.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="register"
      className="relative z-10 scroll-mt-24 bg-navy-deep bg-yard-grid border-t border-white/10"
    >
      <div aria-hidden="true" className="h-[2px] w-full divider-yard-dashed" />

      <div className="terminal-container py-20 lg:py-24">
        <SectionHeading
          eyebrow="§06 · ĐĂNG KÝ TÀI KHOẢN HỆ THỐNG"
          titleLine1="ĐĂNG KÝ SỬ DỤNG"
          titleLine2="NEXUSPORT."
          description="Đăng ký tài khoản dành cho doanh nghiệp vận tải, hãng tàu và đối tác cảng. Thông tin sẽ được chuyển trực tiếp về hộp thư quản trị để kích hoạt nhanh chóng."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Onboarding guide + direct support */}
          <motion.div
            variants={fadeUpVariant(reduced)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-5 space-y-5"
          >
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-signal/15 border border-signal/35 text-signal font-mono text-[11px] font-bold uppercase tracking-wider mb-4">
                <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Quy trình cấp tài khoản</span>
              </div>

              <div className="space-y-4">
                {ONBOARDING_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="flex items-start gap-3.5 rounded-xl bg-black/35 border border-white/10 p-4"
                  >
                    <span className="font-mono text-sm font-black text-signal bg-signal/15 border border-signal/30 rounded-lg px-2.5 py-1 shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-extrabold uppercase tracking-wide text-white leading-tight">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>Đã có tài khoản NexusPort?</span>
                </div>
                <a
                  href={portalUrl('/login')}
                  className="inline-flex items-center gap-1.5 font-bold text-signal hover:text-white transition-colors"
                >
                  <span>Đăng nhập ngay</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/40 p-5 flex items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400 block">
                  Hỗ trợ đăng ký khẩn cấp 24/7
                </span>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-display text-2xl font-black text-white hover:text-signal transition-colors"
                >
                  {CONTACT_INFO.phone}
                </a>
              </div>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-signal border border-white/15 hover:border-signal text-xs font-bold text-white transition-all"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Gọi ngay</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Registration Form */}
          <motion.div
            variants={fadeUpVariant(reduced)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/15 bg-white/[0.035] backdrop-blur-md p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
              {successMsg ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-3xl font-black uppercase text-white">
                    Đã gửi đăng ký thành công!
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    {successMsg} Một email xác nhận cũng đã được gửi đến hộp thư của bạn.
                  </p>
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSuccessMsg(null)}
                      className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-all"
                    >
                      Gửi đăng ký khác
                    </button>
                    <a
                      href={portalUrl('/login')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-signal hover:bg-signal-hover text-xs font-bold text-white transition-all"
                    >
                      <span>Tới trang đăng nhập</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Honeypot anti-spam */}
                  <input
                    type="text"
                    name="website"
                    value={form.website}
                    onChange={handleChange('website')}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  {/* Role selection */}
                  <div>
                    <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2.5">
                      Vai trò đăng ký <span className="text-signal">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {REGISTER_ROLES.map((role) => {
                        const Icon = role.icon
                        const active = form.role === role.id
                        return (
                          <button
                            key={role.id}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, role: role.id }))
                            }
                            className={`text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                              active
                                ? 'bg-signal/15 border-signal text-white shadow-[0_0_20px_rgba(255,90,31,0.2)]'
                                : 'bg-black/35 border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            <Icon
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                active ? 'text-signal' : 'text-slate-400'
                              }`}
                              aria-hidden="true"
                            />
                            <div>
                              <span className="block text-xs font-bold text-white">
                                {role.label}
                              </span>
                              <span className="block text-[11px] text-slate-400 mt-0.5">
                                {role.desc}
                              </span>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Personal Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="reg-fullname"
                        className="block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Họ và tên <span className="text-signal">*</span>
                      </label>
                      <div className="relative">
                        <User
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="reg-fullname"
                          type="text"
                          required
                          value={form.fullName}
                          onChange={handleChange('fullName')}
                          placeholder="Nguyễn Văn A"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-signal focus:outline-none text-sm text-white placeholder:text-slate-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="reg-phone"
                        className="block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Số điện thoại <span className="text-signal">*</span>
                      </label>
                      <div className="relative">
                        <Phone
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="reg-phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={handleChange('phone')}
                          placeholder="0905 123 456"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-signal focus:outline-none text-sm text-white placeholder:text-slate-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-email"
                      className="block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5"
                    >
                      Email liên hệ <span className="text-signal">*</span>
                    </label>
                    <div className="relative">
                      <Mail
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="reg-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange('email')}
                        placeholder="ops@doanhnghiep.vn"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-signal focus:outline-none text-sm text-white placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  {/* Company Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="reg-company"
                        className="block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Tên doanh nghiệp / Đơn vị <span className="text-signal">*</span>
                      </label>
                      <div className="relative">
                        <Building2
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="reg-company"
                          type="text"
                          required
                          value={form.companyName}
                          onChange={handleChange('companyName')}
                          placeholder="Công ty TNHH Vận Tải Biển Miền Trung"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-signal focus:outline-none text-sm text-white placeholder:text-slate-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="reg-tax"
                        className="block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Mã số thuế
                      </label>
                      <input
                        id="reg-tax"
                        type="text"
                        value={form.taxCode}
                        onChange={handleChange('taxCode')}
                        placeholder="0401234567"
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-signal focus:outline-none text-sm text-white placeholder:text-slate-500 font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-note"
                      className="block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5"
                    >
                      Ghi chú / Nhu cầu triển khai
                    </label>
                    <textarea
                      id="reg-note"
                      rows={3}
                      value={form.note}
                      onChange={handleChange('note')}
                      placeholder="Số lượng đầu kéo, tuyến tàu khai thác hoặc nhu cầu tích hợp e-EIR..."
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-signal focus:outline-none text-sm text-white placeholder:text-slate-500 resize-none"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-rose-200">
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-6 rounded-xl bg-signal hover:bg-signal-hover text-white font-bold text-sm tracking-wide shadow-[0_0_26px_rgba(255,90,31,0.45)] hover:shadow-[0_0_36px_rgba(255,90,31,0.65)] transition-all active:scale-[0.99] disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Đang gửi thông tin đăng ký...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Gửi yêu cầu đăng ký tài khoản</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
