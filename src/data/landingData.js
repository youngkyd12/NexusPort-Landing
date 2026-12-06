import {
  ShieldCheck,
  Activity,
  Truck,
  Clock,
  Anchor,
  Radio,
  Camera,
  Ship,
  Cpu,
  QrCode,
  Workflow,
  Thermometer,
  FileCheck2,
} from 'lucide-react'

// URL hệ thống ứng dụng chính (NexusPort UI)
export const APP_PORTAL_URL = (
  import.meta.env.VITE_NEXUSPORT_APP_URL || 'https://nexusport.io.vn'
).replace(/\/$/, '')

export const portalUrl = (path = '/login') => `${APP_PORTAL_URL}${path}`

export const CONTACT_INFO = {
  phone: '0868702312',
  phoneHref: 'tel:0868702312',
  address: '10 Tổ dân phố Cầu Hà, Khu đô thị 1B, Điện Bàn Đông, Đà Nẵng',
  mapHref:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('10 Tổ dân phố Cầu Hà, Khu đô thị 1B, Điện Bàn Đông, Đà Nẵng'),
}

export const NAV_LINKS = [
  { id: 'features', label: 'Tính năng cốt lõi' },
  { id: 'voyages', label: 'Chuyến tàu', badge: 'Live' },
  { id: 'fees', label: 'Biểu phí', badge: 'Live' },
  { id: 'actors', label: '7 Tác nhân', badge: 'Chuẩn hóa' },
  { id: 'workflow', label: 'Quy trình thông xe' },
  { id: 'register', label: 'Đăng ký' },
  { id: 'contact', label: 'Về chúng tôi' },
]

export const HERO_STATS = [
  {
    id: 'gate-time',
    prefix: '< ',
    value: 3,
    decimals: 0,
    suffix: ' Phút',
    label: 'Thông xe / Làn',
    icon: Clock,
    accent: 'orange',
  },
  {
    id: 'ocr-accuracy',
    prefix: '',
    value: 99.4,
    decimals: 1,
    suffix: '%',
    label: 'Chính xác OCR & e-EIR',
    icon: ShieldCheck,
    accent: 'emerald',
  },
  {
    id: 'rtg-saving',
    prefix: '-',
    value: 45,
    decimals: 0,
    suffix: '%',
    label: 'Lãng phí đảo RTG',
    icon: null,
    accent: 'orange',
  },
  {
    id: 'actors-count',
    prefix: '',
    value: 7,
    decimals: 0,
    suffix: ' Tác Nhân',
    label: 'Phối hợp đồng bộ',
    icon: Truck,
    accent: 'sky',
  },
]

export const CORE_FEATURES = [
  {
    id: 'gate-ocr',
    title: 'Cổng Tự Động Smart Gate & OCR 4.0',
    category: 'Vận hành cổng',
    desc: 'Camera AI nhận diện biển số đầu kéo, rơ-moóc và mã số container ISO 6346. Tự động đối soát lệnh e-EIR và điều khiển barie thông xe dưới 3 phút.',
    icon: Cpu,
    stats: '< 3 phút/xe',
    statsLabel: 'Thời gian thông xe',
    actionText: 'Trải nghiệm Cổng',
    actionLink: '/gate',
    highlight: true,
  },
  {
    id: 'rtg-dispatch',
    title: 'Thuật Toán Điều Phối Cẩu RTG & Smart Route',
    category: 'Tối ưu hoá bãi',
    desc: 'Mô phỏng mặt bãi 3D thời gian thực. Tự động tính toán vị trí bốc dỡ tối ưu (Block - Bay - Row - Tier), cắt giảm 45% thời gian đảo chuyển cẩu bãi.',
    icon: Workflow,
    stats: '-45%',
    statsLabel: 'Lãng phí đảo chuyển',
    actionText: 'Bàn Điều Phối',
    actionLink: '/dashboard',
    highlight: false,
  },
  {
    id: 'e-eir-booking',
    title: 'Cổng Đặt Lịch Xe & Khai Báo e-EIR Điện Tử',
    category: 'Doanh nghiệp vận tải',
    desc: 'Doanh nghiệp vận tải đăng ký khung giờ hẹn trước, tải lệnh giao nhận điện tử e-EIR và tự động tính toán biểu phí lưu bãi cảng minh bạch.',
    icon: FileCheck2,
    stats: '100% Online',
    statsLabel: 'Không dùng giấy tờ',
    actionText: 'Đặt Lịch Booking',
    actionLink: '/booking',
    highlight: false,
  },
  {
    id: 'driver-app',
    title: 'Dẫn Đường Số & Check-in QR Cho Tài Xế',
    category: 'Ứng dụng di động',
    desc: 'Tài xế nhận mã QR check-in không cần rời cabin. Bản đồ số hướng dẫn xe chạy thẳng đến đúng chân cẩu bãi đang chờ, loại bỏ ùn tắc cục bộ.',
    icon: QrCode,
    stats: '99.4%',
    statsLabel: 'Đúng vị trí Block/Bay',
    actionText: 'Driver Portal',
    actionLink: '/driver-portal',
    highlight: false,
  },
  {
    id: 'shipping-manifest',
    title: 'Phân Hệ Hãng Tàu (Shipping Line & Manifest)',
    category: 'Hàng hải quốc tế',
    desc: 'Quản lý hải trình tàu cập/rời bến, nạp Manifest điện tử tự động, quản lý vận đơn B/L và phát hành lệnh giao hàng D/O thông suốt với hải quan.',
    icon: Ship,
    stats: 'EDI / Excel',
    statsLabel: 'Đồng bộ tự động',
    actionText: 'Cổng Hãng Tàu',
    actionLink: '/shipping-line/dashboard',
    highlight: false,
  },
  {
    id: 'reefer-telemetry',
    title: 'Giám Sát Container Lạnh (Reefer 24/7)',
    category: 'Giám sát chuyên dụng',
    desc: 'Theo dõi nhiệt độ, độ ẩm và sự cố nguồn điện container lạnh theo thời gian thực qua SignalR. Cảnh báo tức thì cho kỹ thuật viên bảo dưỡng.',
    icon: Thermometer,
    stats: 'Real-time',
    statsLabel: 'Cảnh báo nhiệt độ',
    actionText: 'Giám Sát Bãi',
    actionLink: '/yard',
    highlight: false,
  },
]

export const ACTORS_7 = [
  {
    role: 'ADMINISTRATOR',
    title: 'Administrator',
    subtitle: 'Quản trị hệ thống',
    desc: 'Cấu hình hệ thống, phân quyền RBAC, biểu phí lưu bãi, phụ phí, xuất hóa đơn đối tác và giám sát nhật ký vận hành toàn cảng.',
    badge: 'Admin Portal',
    icon: ShieldCheck,
    tag: 'Core System',
    path: '/dashboard/admin',
    featured: true,
  },
  {
    role: 'DISPATCHER',
    title: 'Dispatcher',
    subtitle: 'Điều phối viên',
    desc: 'Giám sát bãi, luồng xe, kế hoạch đảo chuyển và cẩu RTG.',
    badge: 'Dispatch Hub',
    icon: Activity,
    tag: 'Yard Monitoring',
    path: '/dispatch',
    featured: false,
  },
  {
    role: 'TRANSPORT COMPANY',
    title: 'Transport Company',
    subtitle: 'Doanh nghiệp vận tải',
    desc: 'Quản lý booking, xe, tài xế và nhận hàng/trả container.',
    badge: 'Carrier Portal',
    icon: Truck,
    tag: 'Fleet & e-EIR',
    path: '/carrier-portal',
    featured: false,
  },
  {
    role: 'TRUCK DRIVER',
    title: 'Truck Driver',
    subtitle: 'Tài xế container',
    desc: 'Nhận chỉ dẫn số đến đúng Block và Bay qua ứng dụng di động.',
    badge: 'Driver App',
    icon: Radio,
    tag: 'Mobile Navigation',
    path: '/driver-portal',
    featured: false,
  },
  {
    role: 'GATE OFFICER',
    title: 'Gate Officer',
    subtitle: 'Nhân viên cổng',
    desc: 'Xử lý cảnh báo và ngoại lệ tại cổng, kiểm soát làn xe ra/vào.',
    badge: 'Smart Gate',
    icon: Camera,
    tag: 'OCR Exception',
    path: '/gate',
    featured: false,
  },
  {
    role: 'YARD CRANE OPERATOR',
    title: 'Yard Crane Operator',
    subtitle: 'Tài xế cẩu RTG',
    desc: 'Nhận, thực hiện và xác nhận lệnh nâng hạ container trên cabin.',
    badge: 'Yard Crane Ops',
    icon: Anchor,
    tag: 'RTG Terminal',
    path: '/yard-staff/dashboard',
    featured: false,
  },
  {
    role: 'SHIPPING LINE',
    title: 'Shipping Line',
    subtitle: 'Hãng tàu đối tác',
    desc: 'Quản lý lịch tàu/chuyến, khai báo Manifest điện tử và đồng bộ danh sách container.',
    badge: 'Shipping Portal',
    icon: Ship,
    tag: 'Manifest & B/L',
    path: '/shipping-line/dashboard',
    featured: false,
  },
]

export const WORKFLOW_STEPS = [
  { step: '01', title: 'Đặt hẹn e-EIR', desc: 'Hãng vận tải đặt khung giờ hẹn và khai báo e-EIR trên hệ thống.' },
  { step: '02', title: 'Quét OCR tại Cổng', desc: 'Camera AI chụp biển số, số container và tự động đối soát lệnh.' },
  { step: '03', title: 'Cấp lộ trình Smart Route', desc: 'Tài xế nhận ngay chỉ dẫn số đến chính xác vị trí cẩu RTG qua App.' },
  { step: '04', title: 'Cẩu RTG Nâng Hạ', desc: 'Tài xế cẩu xác nhận lệnh bốc dỡ hoàn tất tức thì trên cabin.' },
  { step: '05', title: 'Thông xe Cổng Ra', desc: 'Barie cổng ra tự động mở khi xe hoàn tất toàn bộ thủ tục bãi.' },
]

export const FOOTER_ABOUT_LINKS = [
  { id: 'top', label: 'Giới thiệu NexusPort' },
  { id: 'features', label: 'Tính năng cốt lõi' },
  { id: 'voyages', label: 'Lịch chuyến tàu Live' },
  { id: 'fees', label: 'Biểu phí dịch vụ Live' },
  { id: 'actors', label: '7 Tác nhân phối hợp' },
  { id: 'workflow', label: 'Quy trình thông xe 5 bước' },
  { id: 'register', label: 'Đăng ký tài khoản' },
]

export const FOOTER_RESOURCE_LINKS = [
  { path: '/gate', label: 'Cổng tự động Smart Gate & OCR' },
  { path: '/yard', label: 'Kho bãi & Điều phối cẩu RTG' },
  { path: '/shipping-line/dashboard', label: 'Hãng tàu & Manifest điện tử' },
  { path: '/driver-portal', label: 'Ứng dụng di động Tài xế' },
]

export const FOOTER_SERVICE_LINKS = [
  { path: '/booking', label: 'Đặt lịch Booking & e-EIR' },
  { path: '/services', label: 'Biểu cước & Dịch vụ cảng' },
]
