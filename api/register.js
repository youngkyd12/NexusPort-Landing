const ROLE_LABELS = {
  TRANSPORT_COMPANY: 'Doanh nghiệp vận tải (Transport Company)',
  SHIPPING_LINE: 'Hãng tàu đối tác (Shipping Line)',
  TRUCK_DRIVER: 'Tài xế container (Truck Driver)',
  PORT_PARTNER: 'Đối tác khai thác / Khác',
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim())
}

async function sendResendEmail(apiKey, payload) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const errMsg = data?.message || data?.error?.message || `Resend HTTP ${res.status}`
    throw new Error(errMsg)
  }
  return data
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  res.setHeader('Cache-Control', 'no-store')

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' })
  }

  try {
    const body =
      typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}

    // Honeypot anti-spam check
    if (body.website && String(body.website).trim() !== '') {
      return res.status(200).json({
        success: true,
        message: 'Đã tiếp nhận thông tin đăng ký.',
      })
    }

    const fullName = String(body.fullName || '').trim()
    const email = String(body.email || '').trim()
    const phone = String(body.phone || '').trim()
    const companyName = String(body.companyName || '').trim()
    const taxCode = String(body.taxCode || '').trim()
    const roleKey = String(body.role || 'TRANSPORT_COMPANY').trim().toUpperCase()
    const roleLabel = ROLE_LABELS[roleKey] || ROLE_LABELS.PORT_PARTNER
    const note = String(body.note || '').trim()

    if (!fullName || fullName.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập họ và tên hợp lệ.',
      })
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập địa chỉ email hợp lệ.',
      })
    }

    if (!phone || phone.replace(/\D/g, '').length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập số điện thoại hợp lệ.',
      })
    }

    if (!companyName || companyName.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập tên doanh nghiệp hoặc đơn vị công tác.',
      })
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.error('[register] Missing RESEND_API_KEY')
      return res.status(503).json({
        success: false,
        message: 'Dịch vụ gửi email chưa được cấu hình. Vui lòng thử lại sau.',
      })
    }

    const fromAddress =
      process.env.RESEND_FROM || 'NexusPort - Cổng Dịch Vụ ePort <no-reply@nexusport.io.vn>'
    const notifyRaw = process.env.REGISTER_NOTIFY_EMAIL || 'smartlogai2026@gmail.com'
    const notifyRecipients = notifyRaw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const submittedAt = new Intl.DateTimeFormat('vi-VN', {
      dateStyle: 'full',
      timeStyle: 'medium',
      timeZone: 'Asia/Ho_Chi_Minh',
    }).format(new Date())

    const adminHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#0B0F17; color:#E2E8F0; padding:32px 20px;">
        <div style="max-width:620px; margin:0 auto; background:#111827; border:1px solid #1F2937; border-radius:16px; overflow:hidden;">
          <div style="background:linear-gradient(90deg,#FF5A1F,#E54A12); padding:20px 24px;">
            <p style="margin:0; font-size:11px; letter-spacing:2px; text-transform:uppercase; color:#FFE4D6; font-weight:700;">NEXUSPORT LANDING · ĐĂNG KÝ MỚI</p>
            <h1 style="margin:6px 0 0; font-size:22px; color:#FFFFFF;">Yêu cầu đăng ký tài khoản người dùng</h1>
          </div>
          <div style="padding:24px;">
            <p style="margin:0 0 18px; color:#CBD5E1; font-size:14px;">Hệ thống vừa tiếp nhận một yêu cầu đăng ký mới từ trang giới thiệu <strong>NexusPort Landing</strong>:</p>
            <table style="width:100%; border-collapse:collapse; font-size:14px;">
              <tr>
                <td style="padding:10px 12px; border-bottom:1px solid #1F2937; color:#94A3B8; width:38%;">Họ và tên</td>
                <td style="padding:10px 12px; border-bottom:1px solid #1F2937; color:#FFFFFF; font-weight:600;">${escapeHtml(fullName)}</td>
              </tr>
              <tr>
                <td style="padding:10px 12px; border-bottom:1px solid #1F2937; color:#94A3B8;">Email liên hệ</td>
                <td style="padding:10px 12px; border-bottom:1px solid #1F2937; color:#38BDF8; font-weight:600;">${escapeHtml(email)}</td>
              </tr>
              <tr>
                <td style="padding:10px 12px; border-bottom:1px solid #1F2937; color:#94A3B8;">Số điện thoại</td>
                <td style="padding:10px 12px; border-bottom:1px solid #1F2937; color:#FFFFFF; font-weight:600;">${escapeHtml(phone)}</td>
              </tr>
              <tr>
                <td style="padding:10px 12px; border-bottom:1px solid #1F2937; color:#94A3B8;">Doanh nghiệp / Đơn vị</td>
                <td style="padding:10px 12px; border-bottom:1px solid #1F2937; color:#FFFFFF; font-weight:600;">${escapeHtml(companyName)}</td>
              </tr>
              <tr>
                <td style="padding:10px 12px; border-bottom:1px solid #1F2937; color:#94A3B8;">Mã số thuế</td>
                <td style="padding:10px 12px; border-bottom:1px solid #1F2937; color:#E2E8F0;">${escapeHtml(taxCode || 'Không cung cấp')}</td>
              </tr>
              <tr>
                <td style="padding:10px 12px; border-bottom:1px solid #1F2937; color:#94A3B8;">Vai trò đăng ký</td>
                <td style="padding:10px 12px; border-bottom:1px solid #1F2937; color:#FF8A50; font-weight:700;">${escapeHtml(roleLabel)}</td>
              </tr>
              <tr>
                <td style="padding:10px 12px; border-bottom:1px solid #1F2937; color:#94A3B8;">Ghi chú / Nhu cầu</td>
                <td style="padding:10px 12px; border-bottom:1px solid #1F2937; color:#E2E8F0; white-space:pre-line;">${escapeHtml(note || 'Không có ghi chú thêm')}</td>
              </tr>
              <tr>
                <td style="padding:10px 12px; color:#94A3B8;">Thời gian gửi</td>
                <td style="padding:10px 12px; color:#94A3B8;">${escapeHtml(submittedAt)}</td>
              </tr>
            </table>
            <p style="margin:20px 0 0; font-size:12px; color:#64748B;">Bạn có thể nhấn <strong>Reply</strong> trực tiếp email này để phản hồi tới người đăng ký (${escapeHtml(email)}).</p>
          </div>
        </div>
      </div>
    `

    const adminText = [
      'NEXUSPORT - YEU CAU DANG KY TAI KHOAN MOI',
      `Ho va ten: ${fullName}`,
      `Email: ${email}`,
      `So dien thoai: ${phone}`,
      `Doanh nghiep: ${companyName}`,
      `Ma so thue: ${taxCode || 'Khong cung cap'}`,
      `Vai tro: ${roleLabel}`,
      `Ghi chu: ${note || 'Khong co'}`,
      `Thoi gian: ${submittedAt}`,
    ].join('\n')

    const sent = await sendResendEmail(apiKey, {
      from: fromAddress,
      to: notifyRecipients,
      reply_to: email,
      subject: `[NexusPort] Đăng ký người dùng mới — ${fullName} (${companyName})`,
      html: adminHtml,
      text: adminText,
    })

    // Best-effort confirmation email to the registrant
    try {
      await sendResendEmail(apiKey, {
        from: fromAddress,
        to: [email],
        reply_to: notifyRecipients[0],
        subject: 'NexusPort đã tiếp nhận yêu cầu đăng ký tài khoản của bạn',
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#0B0F17; color:#E2E8F0; padding:32px 20px;">
            <div style="max-width:580px; margin:0 auto; background:#111827; border:1px solid #1F2937; border-radius:16px; overflow:hidden;">
              <div style="background:linear-gradient(90deg,#FF5A1F,#E54A12); padding:20px 24px;">
                <p style="margin:0; font-size:11px; letter-spacing:2px; text-transform:uppercase; color:#FFE4D6; font-weight:700;">NEXUSPORT · CẢNG TIÊN SA OS</p>
                <h1 style="margin:6px 0 0; font-size:20px; color:#FFFFFF;">Cảm ơn bạn đã đăng ký NexusPort</h1>
              </div>
              <div style="padding:24px; font-size:14px; line-height:1.6; color:#CBD5E1;">
                <p style="margin-top:0;">Xin chào <strong style="color:#FFFFFF;">${escapeHtml(fullName)}</strong>,</p>
                <p>Đội ngũ vận hành <strong>NexusPort</strong> đã tiếp nhận thông tin đăng ký tài khoản cho đơn vị <strong style="color:#FFFFFF;">${escapeHtml(companyName)}</strong> (${escapeHtml(roleLabel)}).</p>
                <p>Chúng tôi sẽ xác minh thông tin và liên hệ cấp tài khoản qua email hoặc số điện thoại <strong>${escapeHtml(phone)}</strong> trong thời gian sớm nhất.</p>
                <p style="margin-bottom:0; color:#94A3B8; font-size:13px;">Hotline hỗ trợ 24/7: <strong style="color:#FF8A50;">0868702312</strong> · Cổng hệ thống: <a href="https://nexusport.io.vn" style="color:#38BDF8;">nexusport.io.vn</a></p>
              </div>
            </div>
          </div>
        `,
        text: `Xin chao ${fullName}, NexusPort da tiep nhan yeu cau dang ky tai khoan cua ${companyName} (${roleLabel}). Chung toi se lien he qua email hoac so dien thoai ${phone} trong thoi gian som nhat. Hotline: 0868702312.`,
      })
    } catch (confirmErr) {
      console.warn('[register] Confirmation email skipped:', confirmErr?.message)
    }

    return res.status(200).json({
      success: true,
      id: sent?.id || null,
      message:
        'Đăng ký thành công! Thông tin của bạn đã được gửi tới đội ngũ NexusPort.',
    })
  } catch (err) {
    console.error('[register] Failed to send registration email:', err?.message || err)
    return res.status(500).json({
      success: false,
      message: 'Không thể gửi thông tin đăng ký lúc này. Vui lòng thử lại hoặc gọi hotline 0868702312.',
    })
  }
}
