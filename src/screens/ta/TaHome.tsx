// TaHome — shell + trang chủ app TRỢ GIẢNG. REDESIGN 30/08 (khuôn OpsHome) → KHOÁC ÁO BK 07/09 (CEO: "sửa các
// màn còn lại của app TA theo đúng style Của tôi"): nền trời gradient, thanh trên trắng mờ bo tròn, card pastel
// bo 18–20 với icon PNG sẵn có (pr_*), nav đáy icon PNG + pill xanh, khe 4px, tiêu đề font bong bóng.
// · Trang chủ = hero chào (mascot) + box Công việc tháng + box Bổ trợ + MỖI NGHIỆP VỤ 1 BOX (Bài trên lớp /
//   Chấm ET / Chấm BTVN), góc icon có BUBBLE ĐỎ số việc đang nợ. Bấm box → tab list việc. Bấm card → ChamBuoi.
// · Bottom-tab: Hôm nay + 3 nghiệp vụ + Bổ trợ + Của tôi (mỗi tab có bubble nợ).
// Việc = getMyTasks() (CÙNG derive với "Việc của tôi" ERP — 1 nguồn). Badge 📱 = số HS nộp BTVN app.
import { useEffect, useRef, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { uploadAvatar, updateMyProfile, type MyProfile } from '../../lib/nhansu'
import type { MyQuyen } from '../../lib/quyen'
import { getMyTasks, XONG_NGAY_MAC_DINH, type MyTask } from '../../lib/gami'
import { demNopTheoBuois, chamTuDongBat } from '../../lib/btvnnop'
import { taDashboard, type TaDash } from '../../lib/tadash'
import { homNayVN, ddmmVN, thuCuaNgay, mucDeadline, nhanConLai } from '../../lib/tuan'
import { kiemTraHoTro, trangThaiNhacViec } from '../../lib/push'
import { setAppBadgeCount } from '../../lib/appBadge'
import { NhacViecNutHeader } from '../../components/NhacViecCaiDat'
import { BK_TROI, BKTabHeader, BKRowCard, MaHS } from '../../components/bk/BKUI'
import ChamBuoi from './ChamBuoi'
import DashTa from './DashTa'
import GopY from './GopY'
import CaBoTroTA, { demNoBoTro } from './CaBoTroTA'
import SauGioNhapTA from './SauGioNhapTA'
import GuiKetQuaTuanTA from './GuiKetQuaTuanTA' // 16/12: gửi PH ảnh kết quả tuần qua Zalo
import { congNgay as congNgayMtt, dauTuanNay, ngayNgan } from '../../lib/mucTieuTuan'
import CaOnThiTA from './CaOnThiTA' // 23/10: bổ trợ ôn thi — TA điểm danh + báo động, không mở ca/app HS
import CaHinhTA from './CaHinhTA' // 17/10: thay hộp 'Hình yếu theo mô hình' (HinhYeuTA.tsx giữ nguyên, chỉ không render)
import { viecBoTroCuaToi, caBuCuaToi, caDuoiCuaToi, btvnBuCuaToi, xuLyCaHetHan, type ViecCaBoTro, type ViecRetest, type CaBu, type BtvnBu } from '../../lib/botro_yeu_ca'
import { BuoiBuDetail } from '../botro/BoTroScreen'
import DuoiCaTA from './DuoiCaTA'
import ChamBtvnBu from './ChamBtvnBu'
import ChamBtvnTuDong from './ChamBtvnTuDong'
import TripCountdownBanner, { type CountdownRect } from '../../components/TripCountdownBanner'
import CongTA from './CongTA'
import { congCuaToi, goiYViec, gioVN, type DongCong, type GoiY } from '../../lib/tacong'

// Banner đếm ngược đi chơi Ba Vì (CEO 07/09, đã lắp cho OPS — "làm cái này cho ta app luôn") — ảnh + rect
// giống hệt OpsHome.tsx (đo tay theo pixel ảnh gốc goout_2.png 1672×941, xem OpsHome.tsx để biết chi tiết đo).
const NGAY_DI_CHOI = '2026-11-30'   // chuyến kế tiếp: 30/11 (đổi từ 30/09)
const RECT_DEM_NGUOC: CountdownRect = { left: 554 / 1672, top: 396 / 941, width: 272 / 1672, height: 178 / 941 }

// CEO 06/09: "app TA cũng cần push để không miss việc, giống app pt". Khuôn Y HỆT pt (tin
// chung, không cá nhân hoá theo bài chấm) — chỉ khác GIỜ GỬI (23:30 tối, sau giờ dạy) và app id.
const TA_MO_TA_NHAC = 'nhớ kiểm tra & chấm hết ET/BTVN/bài trên lớp hôm nay nha các tình yêu 💜'

type NvKey = 'ingame' | 'et' | 'btvn'
// 'botro' = ca bổ trợ yếu (PLAN-botro-yeu-ca.md) — nghiệp vụ thứ 4, dữ liệu riêng (fn_btyeu_viec_cua_toi), không qua getMyTasks.
type TabKey = 'home' | NvKey | 'dash' | 'botro' | 'cong' | 'saugio' | 'guikq'   // 'guikq' = gửi PH kết quả tuần (Thùy 16/12)   // 'saugio' = nhập Đ/C/S bổ trợ sau giờ (Thùy 11/11)   // 'cong' = Chấm công (CongTA, Thùy 14/10)
type ViecBoTro = { ca: ViecCaBoTro[]; retest: ViecRetest[] }
const A = (n: string) => `/bk-ui/${n}.png`
// icon PNG + màu pastel/accent theo nghiệp vụ (bộ icon CEO 07/09; màu hex inline — không ghép class Tailwind động)
export const NGHIEP_VU: { key: NvKey; icon: string; label: string; bg: string; accent: string }[] = [
  { key: 'et', icon: A('pr_et'), label: 'Chấm ET', bg: '#E6DDFF', accent: '#8B6BEF' },
  { key: 'btvn', icon: A('pr_btvn'), label: 'Chấm BTVN', bg: '#DDF6E4', accent: '#4DC47A' },
]
const nvOf = (k: NvKey) => NGHIEP_VU.find((n) => n.key === k)!

// Buổi bù CÙNG owner là TA (nguoi_day_tg) và nghiệp vụ đo lường xoay quanh ET/dạng — gom vào BOX "Chấm
// ET" (buổi bù có cả 'et' + 'danhgia' → 2 dòng cùng box, phân biệt bằng NHÃN t.label). Bấm task → mở
// BuoiBuDetail (không dùng ChamBuoi vốn chỉ hiểu buổi thường: lop_id null, ET seed từ buổi mẹ — hết
// trong BuoiBuDetail). Buổi ĐUỔI (Thùy 21/09: "hiện giống Bổ trợ yếu, ở Home thôi") có BOX RIÊNG
// (BoxDuoi) — không còn núp trong "Chấm ET" (tên đó gây hiểu nhầm vì đuổi không có ET nào cả).
export const belongsToBu = (t: MyTask): boolean => t.loai === 'bu'
export const belongsToDuoi = (t: MyTask): boolean => t.loai === 'bo_tro_duoi'
export const belongsToBoTro = (t: MyTask): boolean => belongsToBu(t) || belongsToDuoi(t) // dùng để GIỮ task trong `tasks` state — xem reload()
// Thùy 29/09: "Bổ trợ bù phải đứng riêng như bổ trợ yếu và đuổi" — buổi bù có BOX RIÊNG (BoxBu), KHÔNG còn núp trong "Chấm ET"
// (Cường có mặt, mở app mà không tìm ra buổi bù vì nó nằm cuối danh sách chấm ET).
export const belongsToNv = (t: MyTask, k: NvKey): boolean => t.tab === k && !belongsToBu(t)

export type BuoiView = { buoiId: string; tab: NvKey; lop: string; ngay: string; loai?: 'bu' | 'bo_tro_duoi' }

// Bubble đỏ số việc nợ (kiểu noti) — dùng ở góc icon box + góc icon bottom-tab.
function NoBadge({ n, small }: { n: number; small?: boolean }) {
  if (n <= 0) return null
  return (
    <span className={`absolute flex items-center justify-center rounded-full bg-[#FF5D78] font-bold text-white ring-2 ring-white ${small ? '-right-1.5 -top-1 h-4 min-w-4 px-0.5 text-[9.5px]' : '-right-1.5 -top-1.5 h-5 min-w-5 px-1 text-[11px]'}`}>{n > 99 ? '99+' : n}</span>
  )
}

export default function TaHome({ profile, quyen, onAvatarChanged }: { profile: MyProfile; quyen: MyQuyen; onAvatarChanged?: (url: string) => void }) {
  const homNay = homNayVN()
  const [tab, setTab] = useState<TabKey>('home')
  const [view, setView] = useState<BuoiView | null>(null)
  const [loading, setLoading] = useState(true)
  const [tasks, setTasks] = useState<MyTask[]>([])
  const [nopCount, setNopCount] = useState<Record<string, number>>({})
  const [now, setNow] = useState(() => Date.now())
  // tóm tắt dashboard tháng cho BOX ở trang chủ (CEO 31/08: dashboard = 1 box riêng cạnh các nghiệp vụ)
  const [dashTom, setDashTom] = useState<TaDash | null>(null)
  const [boTro, setBoTro] = useState<ViecBoTro>({ ca: [], retest: [] })
  const [caBu, setCaBu] = useState<CaBu[]>([])
  const [caDuoi, setCaDuoi] = useState<CaBu[]>([]) // Thùy 30/09: ô Đuổi đọc CA từ DB (fn_duoi_ca_cua_toi), như ô Bù
  const [loiTai, setLoiTai] = useState<string | null>(null) // lỗi tải danh sách việc — HIỆN ra, không nuốt im (ca bù/đuổi từng "biến mất" không dấu vết)
  // BTVN BÙ (Thùy 29/09): em học bù xong làm BTVN buổi đã nghỉ — TA LỚP chấm, nằm trong "Chấm BTVN" (mục riêng đầu danh sách).
  const [btvnBu, setBtvnBu] = useState<BtvnBu[]>([])
  const [moBtvnBu, setMoBtvnBu] = useState<BtvnBu | null>(null)
  const [moTuDong, setMoTuDong] = useState(false) // 🤖 Chấm BTVN tự động (CEO 07/11): lớp → buổi → HS → ảnh → máy chấm → TA xác nhận
  const [tuDongBat, setTuDongBat] = useState(false) // công tắc DB 'btvn_cham_tu_dong' — tắt thì ẩn nút, không cần deploy
  useEffect(() => { chamTuDongBat().then(setTuDongBat) }, [])
  // Chấm công hôm nay cho ô ở màn chính (best-effort, lỗi thì ô vẫn hiện nút Checkin)
  const [congHn, setCongHn] = useState<{ dong: DongCong[]; goiY: GoiY[] } | null>(null)
  const taiCong = () => { Promise.all([congCuaToi(homNay, homNay), goiYViec()]).then(([dong, goiY]) => setCongHn({ dong, goiY })).catch(() => setCongHn({ dong: [], goiY: [] })) }
  const taiBoTro = () => { viecBoTroCuaToi().then(setBoTro).catch(() => {}); caBuCuaToi().then(setCaBu).catch((e) => setLoiTai(`Ca bù: ${e?.message ?? e}`)); caDuoiCuaToi().then(setCaDuoi).catch((e) => setLoiTai(`Ca đuổi: ${e?.message ?? e}`)); btvnBuCuaToi().then(setBtvnBu).catch(() => {}) }
  const coQuyen = quyen.laAdmin || quyen.chucNang.includes('buoihoc') // cùng leaf với tab chấm bên ERP

  // Việc đã xong mặc định chỉ tải 2 tuần (Thùy 13/11); bấm "Xem cũ hơn" ở nhóm Đã xong ⇒ tải đủ lịch sử. Dùng ref để reload nền (visibilitychange) giữ đúng lựa chọn.
  const xongHetRef = useRef(false)
  const [xongHet, setXongHet] = useState(false)
  const xemCuHon = () => { xongHetRef.current = true; setXongHet(true); reload(true) }
  async function reload(silent = false) {
    if (!silent) setLoading(true)
    try {
      setLoiTai(null)
      const all = await getMyTasks({ xongNgay: xongHetRef.current ? null : XONG_NGAY_MAC_DINH }).catch((e) => { setLoiTai(`Danh sách việc: ${e?.message ?? e}`); return [] as MyTask[] })
      // Giữ 3 nghiệp vụ chấm chính + task ĐÁNH GIÁ của buổi bù/đuổi (gom vào "Chấm ET" — xem
      // belongsToNv). Trước đây filter cứng tab ∈ {ingame,et,btvn} khiến task 'danhgia' buổi
      // bù/đuổi mất tiêu → buổi đuổi vô hình hoàn toàn trên app TA (không có 'et'), buổi bù thì
      // ET còn hiện nhưng đánh giá không có đường vào (bug Tạ Tùng báo 17-09).
      // Thùy 15/10: "Chấm bài trên lớp" không còn là việc của TA (DB fn_viec_buoi_thuong không giao từ 01/10) — bỏ khỏi app TA.
      const t = all.filter((x) => x.tab === 'et' || x.tab === 'btvn' || (x.tab === 'danhgia' && belongsToBoTro(x)))
      setTasks(t)
      const btvnBuois = [...new Set(t.filter((x) => x.tab === 'btvn').map((x) => x.buoiId))]
      setNopCount(btvnBuois.length ? await demNopTheoBuois(btvnBuois).catch(() => ({})) : {})
    } finally { setLoading(false) }
    taDashboard(homNay.slice(0, 7)).then(setDashTom).catch(() => setDashTom(null)) // best-effort, không chặn trang chủ
    xuLyCaHetHan().then((n) => { if (n > 0) taiBoTro() }).catch(() => {}) // 26/10: ca bổ trợ yếu quá 14 ngày tự đóng (lười)
    taiBoTro()
    taiCong()
  }
  useEffect(() => { reload() }, []) // eslint-disable-line
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 60000); return () => clearInterval(id) }, [])
  useEffect(() => {
    const h = () => { if (document.visibilityState === 'visible' && !view) reload(true) }
    document.addEventListener('visibilitychange', h)
    return () => document.removeEventListener('visibilitychange', h)
  }, [view]) // eslint-disable-line

  const canLam = tasks.filter((t) => !t.done)
  const noBtvnBu = btvnBu.filter((x) => !x.xong).length
  const noCua = (k: NvKey) => canLam.filter((t) => belongsToNv(t, k)).length + (k === 'btvn' ? noBtvnBu : 0)
  // Icon MH chính — số = 3 nghiệp vụ (bubble nav dưới) + bổ trợ (cùng số hiện ở tab Bổ trợ).
  // ⚠ PHẢI gọi TRƯỚC `if (view) return` ngay dưới — hook đứng sau 1 early-return bị bỏ qua đúng
  // lúc chuyển view (bấm vào 1 buổi), lệch số hook giữa 2 lần render ⇒ React crash trắng màn hình
  // TOÀN BỘ app (không có error boundary hứng). Bài học đau 11/09: tưởng lỗi cache/thiết bị, hỏi
  // qua lại rồi mới lộ ra là Rules of Hooks — lần sau thấy "trắng hoàn toàn không còn gì" thì nghi
  // hook-order trước, không nghi cache trước.
  useEffect(() => { setAppBadgeCount(canLam.length + demNoBoTro(boTro) + noBtvnBu) }, [canLam.length, boTro, noBtvnBu])

  // Buổi bù mở màn detail RIÊNG (điểm danh + ET seed từ buổi mẹ + đánh giá per-HS + 2 nút đóng — nằm
  // trong BuoiBuDetail, dùng `h-full` → phải BỌC trong 100dvh, không thì #root không cấp chiều cao và
  // detail collapse xuống 0px, đường lỗi câm — không lỗi, chỉ trắng). ChamBuoi (EtPanel) chỉ hiểu buổi
  // thường (bám đề theo lop×ngày), sẽ trắng dữ liệu với buổi bù (lop_id null, ET không có ở lop×ngày).
  // Buổi đuổi (Thùy 22/09: "UI m phải làm cho dt"): DuoiCaTA — trang cuộn bình thường như ChamBuoi/
  // DuoiGiayTA, KHÔNG bọc 100dvh (khác buổi bù, không phải flex h-full).
  if (moTuDong) return <ChamBtvnTuDong onBack={() => { setMoTuDong(false); reload(true) }} />
  if (moBtvnBu) return <ChamBtvnBu v={moBtvnBu} onBack={() => { setMoBtvnBu(null); taiBoTro() }} />
  if (view) {
    const onBack = () => { setView(null); reload(true) }
    if (view.loai === 'bu') return <div className="h-[100dvh]"><BuoiBuDetail buoiId={view.buoiId} onClose={onBack} /></div>
    if (view.loai === 'bo_tro_duoi') return <DuoiCaTA buoiId={view.buoiId} onClose={onBack} />
    return <ChamBuoi view={view} onBack={onBack} />
  }

  return (
    <div className="flex h-[100dvh] flex-col" style={{ fontFamily: "'Be Vietnam Pro', 'Segoe UI', system-ui, sans-serif", background: BK_TROI }}>
      <div className="min-h-0 flex-1 overflow-auto">
        {loiTai && <p className="mx-2 mt-2 rounded-xl bg-rose-50 px-3 py-2 text-[12px] font-semibold text-rose-700 ring-1 ring-rose-200">⚠ Lỗi tải: {loiTai} — chụp màn hình gửi quản lý</p>}
        {tab === 'home' && <TrangChu profile={profile} homNay={homNay} loading={loading} coQuyen={coQuyen} tasks={tasks} canLam={canLam} noCua={noCua} now={now} onGo={setTab} onOpenBuoi={setView} dashTom={dashTom} boTro={boTro} caBu={caBu} caDuoi={caDuoi} btvnBu={btvnBu} onAvatarChanged={onAvatarChanged} congHn={congHn} />}
        {tab === 'dash' && <DashTa profile={profile} />}
        {tab === 'botro' && <><CaBoTroTA viec={boTro} onDoi={taiBoTro} /><CaHinhTA /><CaOnThiTA /></>}
        {tab === 'cong' && <CongTA nsId={profile.nhanSu.id} onBack={() => setTab('home')} onDoi={taiCong} />}
        {tab === 'saugio' && <SauGioNhapTA onBack={() => setTab('home')} onDoi={taiBoTro} />}
        {tab === 'guikq' && <GuiKetQuaTuanTA onBack={() => setTab('home')} />}
        {tab !== 'home' && tab !== 'dash' && tab !== 'botro' && tab !== 'cong' && tab !== 'saugio' && tab !== 'guikq' && <ViecTab key={tab} nv={nvOf(tab)} tasks={tasks.filter((t) => belongsToNv(t, tab))} nopCount={nopCount} xongHet={xongHet} onXemCuHon={xemCuHon} now={now} homNay={homNay} onOpen={setView}
          dauDs={tab === 'btvn' ? <>{tuDongBat && <NutChamTuDong onClick={() => setMoTuDong(true)} />}<DsBtvnBu ds={btvnBu} homNay={homNay} onMo={setMoBtvnBu} /></> : null} soThem={tab === 'btvn' ? noBtvnBu : 0} />}
      </div>

      {/* bottom tab — icon PNG bộ BK, active = pill xanh; mỗi nghiệp vụ có bubble nợ, chừa safe-area */}
      <div className="bg-white/95 shadow-[0_-4px_16px_rgba(22,34,77,.08)]" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="mx-auto flex max-w-[1000px]">
          <TabBtn active={tab === 'home'} icon={A('pr_calendar')} label="Hôm nay" no={0} onClick={() => setTab('home')} />
          {NGHIEP_VU.map((n) => (
            <TabBtn key={n.key} active={tab === n.key} icon={n.icon} label={n.label} no={noCua(n.key)} onClick={() => setTab(n.key)} />
          ))}
          <TabBtn active={tab === 'botro'} icon={A('pr_tai_nghe')} label="Bổ trợ" no={demNoBoTro(boTro)} onClick={() => setTab('botro')} />
          <TabBtn active={tab === 'dash'} icon={A('coin_star')} label="Của tôi" no={0} onClick={() => setTab('dash')} />
        </div>
      </div>
    </div>
  )
}

function TabBtn({ active, icon, label, no, onClick }: { active: boolean; icon: string; label: string; no: number; onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5">
      <span className={`relative flex h-7 w-11 items-center justify-center rounded-full transition ${active ? 'bg-[#2F73F6]/12' : ''}`}>
        <img src={icon} alt="" className={`h-6 w-6 object-contain transition ${active ? '' : 'opacity-70 grayscale-[.3]'}`} draggable={false} /><NoBadge n={no} small />
      </span>
      <span className={`text-[10px] font-bold ${active ? 'text-[#2F73F6]' : 'text-[#63709A]'}`}>{label}</span>
    </button>
  )
}

// ── TRANG CHỦ: 1 thẻ hồ sơ (avatar · Chào X · ngày · nợ · chuông/góp ý/thoát) + box tháng + box bổ trợ + 3 box
//    nghiệp vụ (bubble nợ ở góc icon). CEO 07/09: gộp thanh trên + hero, bỏ dòng tên/"BK Trợ giảng" lặp. ──
function TrangChu({ profile, homNay, loading, coQuyen, tasks, canLam, noCua, now, onGo, onOpenBuoi, dashTom, boTro, caBu, caDuoi, btvnBu, onAvatarChanged, congHn }: {
  caBu: CaBu[]; caDuoi: CaBu[]; btvnBu: BtvnBu[]; congHn: { dong: DongCong[]; goiY: GoiY[] } | null
  profile: MyProfile; homNay: string; loading: boolean; coQuyen: boolean
  tasks: MyTask[]; canLam: MyTask[]; noCua: (k: NvKey) => number; now: number; onGo: (t: TabKey) => void; onOpenBuoi: (v: BuoiView) => void
  dashTom: TaDash | null; boTro: ViecBoTro; onAvatarChanged?: (url: string) => void
}) {
  const tenGoi = (profile.nhanSu.ho_ten ?? '').trim().split(/\s+/).pop() || 'bạn'
  const quaHan = canLam.filter((t) => mucDeadline(t.deadline, now) === 'qua_han').length
  // Banner gợi ý bật nhắc việc (CEO 06/09) — chỉ khi môi trường hỗ trợ push VÀ máy này chưa bật.
  const [goiYBatNhac, setGoiYBatNhac] = useState(false)
  useEffect(() => {
    if (kiemTraHoTro() !== 'ok') return
    trangThaiNhacViec('ta').then((t) => setGoiYBatNhac(t === 'tat')).catch(() => {})
  }, [])

  // Đổi avatar ngay tại đây (CEO 07/09) — dùng LẠI uploadAvatar/updateMyProfile của HoSoModal (ERP),
  // KHÔNG đẻ bucket/RPC mới. Lưu ngay khi chọn ảnh (không có nút "Lưu" riêng — mobile-first, ~2s feedback).
  const avatarInputRef = useRef<HTMLInputElement>(null)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const [avatarUploading, setAvatarUploading] = useState(false)
  const [avatarErr, setAvatarErr] = useState<string | null>(null)
  async function onChonAvatar(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; e.target.value = ''
    if (!f) return
    setAvatarErr(null)
    setAvatarPreview(URL.createObjectURL(f))   // xem ngay trong lúc chờ upload — cùng byte ảnh, không cần swap lại
    setAvatarUploading(true)
    try {
      const url = await uploadAvatar(f)
      await updateMyProfile(profile.nhanSu.id, { anh_url: url })
      onAvatarChanged?.(url)
    } catch (err: any) {
      setAvatarErr(err?.message ?? String(err))
      setAvatarPreview(null)
    } finally {
      setAvatarUploading(false)
    }
  }
  const anhHienThi = avatarPreview ?? profile.nhanSu.anh_url
  return (
    <div>
      <div className="mx-auto flex max-w-[1000px] flex-col gap-2 px-2 pb-4" style={{ paddingTop: 'max(0.5rem, env(safe-area-inset-top))' }}>
        {/* thẻ hồ sơ = avatar viền pastel · Chào X · ngày chữ tay · nợ hôm nay · nút chuông/góp ý/thoát */}
        <div className="relative flex items-center gap-4 overflow-hidden rounded-[28px] bg-white/90 px-4 py-4">
          <button onClick={() => !avatarUploading && avatarInputRef.current?.click()} className="relative shrink-0 active:scale-95" aria-label="Đổi ảnh đại diện">
            {anhHienThi
              ? <img src={anhHienThi} alt="" className={`block h-24 w-24 rounded-full object-cover ring-[4px] ring-[#DCE6FF] ${avatarUploading ? 'opacity-50' : ''}`} />
              : <span className={`font-bubble flex h-24 w-24 items-center justify-center rounded-full bg-[#DDF4FF] text-[36px] font-extrabold text-[#2F73F6] ring-[4px] ring-[#DCE6FF] ${avatarUploading ? 'opacity-50' : ''}`}>{tenGoi.charAt(0).toUpperCase()}</span>}
            {avatarUploading
              ? <span className="absolute inset-0 flex items-center justify-center text-[13px] font-bold text-[#2F73F6]">…</span>
              : <span className="absolute -right-0.5 -bottom-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#2F73F6] text-[14px] shadow-sm ring-2 ring-white">📷</span>}
            <span className="absolute -left-1.5 top-0 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[15px] shadow-sm">💗</span>
            <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={onChonAvatar} />
          </button>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="font-bubble truncate text-[32px] font-extrabold text-[#16224D]">Chào {tenGoi}! 👋</p>
            <p className="font-hand text-[20px] italic text-[#3B62C4]">{thuCuaNgay(homNay)} · {ddmmVN(homNay)}</p>
            {/* CEO 07/09: sạch nợ thì KHÔNG ghi gì; chỉ hiện khi đang nợ / chưa có quyền */}
            {!loading && !coQuyen && <p className="mt-1 text-[15px] font-semibold text-[#C27A00]">Tài khoản chưa được cấp quyền màn Buổi học</p>}
            {!loading && coQuyen && canLam.length > 0 && <p className="mt-1 text-[15px] font-semibold text-[#C0355A]">Đang nợ {canLam.length} việc chấm{quaHan ? ` · ${quaHan} quá hạn` : ''}</p>}
            {avatarErr && <p className="mt-1 text-[13px] font-semibold text-[#C0355A]">⚠ Đổi ảnh lỗi: {avatarErr}</p>}
          </div>
          {/* Nút chuông = nhắc việc 23:30 (CEO 06/09) — app ta không có tab Cài đặt riêng, gộp vào đây cạnh Góp ý. */}
          <div className="flex shrink-0 items-center gap-1">
            <NhacViecNutHeader app="ta" gioNhac="23:30" moTa={TA_MO_TA_NHAC} />
            <GopY route="home" />
            <button onClick={() => supabase.auth.signOut()} className="rounded-full px-2 py-1.5 text-[13px] font-semibold text-[#63709A] active:bg-[#EEF3FF]">Thoát</button>
          </div>
        </div>

        <TripCountdownBanner bgImage="/bk-ui/bg_ops_goout2.jpg" aspect={1672 / 941} targetDate={NGAY_DI_CHOI} rect={RECT_DEM_NGUOC} className="rounded-[22px] shadow-sm" />

        {goiYBatNhac && (
          <div className="flex items-center gap-2 rounded-[18px] bg-[#FFF3D6] px-3 py-2">
            <span className="text-[20px]">🔔</span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="text-[12.5px] font-bold text-[#B87800]">Bật nhắc việc 23:30 mỗi tối</p>
              <p className="text-[11px] text-[#B87800]/80">Máy này chưa nhận thông báo — bấm chuông ở thanh trên để bật.</p>
            </div>
          </div>
        )}

        {/* BOX CHẤM CÔNG (Thùy 14/10) — đứng đầu, chỉ báo trạng thái; bấm vào mới checkin (màn CongTA) */}
        <BoxChamCong cong={congHn} onGo={() => onGo('cong')} />

        {/* BOX DASHBOARD THÁNG — 1 cái riêng đứng cùng các nghiệp vụ (CEO 31/08) */}
        {!loading && coQuyen && <BoxDashThang d={dashTom} onGo={() => onGo('dash')} />}
        {!loading && coQuyen && <BoxGuiKq onGo={() => onGo('guikq')} />}
        {!loading && coQuyen && <BoxSauGio v={boTro} homNay={homNay} onGo={() => onGo('saugio')} />}
        {!loading && coQuyen && <BoxBoTro v={boTro} homNay={homNay} onGo={() => onGo('botro')} />}
        {!loading && coQuyen && <BoxBu ca={caBu} homNay={homNay} onOpen={onOpenBuoi} />}
        {!loading && coQuyen && <BoxBu ca={caDuoi} homNay={homNay} onOpen={onOpenBuoi} loai="bo_tro_duoi" />}

        {!loading && coQuyen && NGHIEP_VU.map((n) => {
          const cua = canLam.filter((t) => belongsToNv(t, n.key))
          const xong = tasks.filter((t) => belongsToNv(t, n.key) && t.done).length
          const buCho = n.key === 'btvn' ? btvnBu.filter((x) => !x.xong) : []
          const preview = cua.slice(0, 3)
          return (
            <button key={n.key} onClick={() => onGo(n.key)} className="rounded-[22px] p-3 text-left active:scale-[.99]" style={{ background: n.bg }}>
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/80"><img src={n.icon} alt="" className="h-10 w-10 object-contain" draggable={false} /><NoBadge n={noCua(n.key)} /></span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="font-bubble text-[17px] font-extrabold text-[#16224D]">{n.label}</p>
                  <p className="text-[12.5px] text-[#63709A]">
                    {cua.length === 0 ? (xong > 0 ? `✓ Đã xong ${xong} buổi` : buCho.length ? '' : 'Không có việc') : `${cua.length} buổi chờ chấm${xong ? ` · ${xong} đã xong` : ''}`}
                    {buCho.length > 0 && <b className="text-[#C27A00]">{cua.length || xong ? ' · ' : ''}{buCho.length} BTVN bù</b>}
                  </p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[15px] font-bold text-white" style={{ background: n.accent }}>›</span>
              </div>
              {(preview.length > 0 || buCho.length > 0) && (
                <div className="mt-2 flex flex-col gap-1">
                  {buCho.slice(0, 3).map((x) => (
                    <span key={x.bhh_id} className="flex items-center gap-2 rounded-xl bg-white/80 px-3 py-1.5">
                      <span className="rounded-full bg-[#FFE9C7] px-1.5 py-px text-[10.5px] font-bold text-[#C27A00]">bù</span>
                      <span className="min-w-0 flex-1 truncate text-[12.5px] font-bold text-[#16224D]">{x.ho_ten} · {x.ten_lop}</span><MaHS ma={x.ma_hs} />
                      <span className="shrink-0 text-[10.5px] text-[#63709A]">bài {ddmmVN(x.ngay_me)}</span>
                    </span>
                  ))}
                  {preview.map((t) => <RowMini key={t.buoiId + t.tab} t={t} now={now} homNay={homNay} />)}
                  {cua.length > 3 && <p className="px-1 text-[10.5px] font-semibold text-[#63709A]">+ {cua.length - 3} buổi nữa…</p>}
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// Box "Chấm công" — CHỈ báo trạng thái (Thùy 14/10: không checkin từ màn chính; bấm vào màn Chấm công rồi mới
// checkin, để làm luôn các việc khác: ghi công việc theo lịch, thêm việc, khai bù).
function BoxChamCong({ cong, onGo }: { cong: { dong: DongCong[]; goiY: GoiY[] } | null; onGo: () => void }) {
  const cas = (cong?.dong ?? []).filter((r) => r.loai_dong === 'ca' && r.duyet !== 'tu_choi')
  const caMo = cas.find((c) => !c.ra_at)
  const caCuoi = cas[cas.length - 1]
  const chuaGhi = (cong?.goiY ?? []).filter((g) => !g.da_khai).length
  const daGhi = (cong?.dong ?? []).filter((r) => r.loai_dong === 'viec' && r.duyet !== 'tu_choi').length
  const trangThai = cong === null ? 'Đang tải…' : caMo ? `Đang trong ca từ ${gioVN(caMo.vao_at)}` : caCuoi ? `Đã checkout lúc ${gioVN(caCuoi.ra_at)}` : 'Chưa checkin hôm nay'
  return (
    <button onClick={onGo} className="rounded-[22px] bg-[#DDF6E4] p-3 text-left active:scale-[.99]">
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/80"><img src={A('pr_calendar')} alt="" className="h-10 w-10 object-contain" draggable={false} /><NoBadge n={chuaGhi} /></span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-bubble text-[17px] font-extrabold text-[#16224D]">Chấm công</p>
          <p className={`text-[12.5px] ${cong !== null && !caMo && !caCuoi ? 'font-bold text-[#C27A00]' : 'text-[#63709A]'}`}>{trangThai}{daGhi > 0 && ` · đã ghi ${daGhi} việc`}</p>
          {chuaGhi > 0 && <p className="text-[12px] font-bold text-[#C27A00]">{chuaGhi} việc theo lịch chưa ghi công</p>}
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1E9E5A] text-[15px] font-bold text-white">›</span>
      </div>
    </button>
  )
}

// Ô GỬI KẾT QUẢ TUẦN (Thùy 16/12): sáng thứ Hai máy chốt sổ tuần trước ⇒ TA copy ảnh từng em gửi Zalo phụ huynh.
function BoxGuiKq({ onGo }: { onGo: () => void }) {
  const t = congNgayMtt(dauTuanNay(), -7)
  return (
    <button onClick={onGo} className="rounded-[22px] p-3 text-left active:scale-[.99]" style={{ background: '#E3EEFF' }}>
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/80"><img src={A('pr_btvn')} alt="" className="h-10 w-10 object-contain" draggable={false} /></span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-bubble text-[17px] font-extrabold text-[#16224D]">Gửi kết quả tuần</p>
          <p className="text-[12.5px] text-[#63709A]">Tuần {ngayNgan(t)} – {ngayNgan(congNgayMtt(t, 6))} · copy ảnh gửi Zalo phụ huynh</p>
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2F73F6] text-[15px] font-bold text-white">›</span>
      </div>
    </button>
  )
}

// Box "Bổ trợ yếu" — ca hôm nay của tôi + retest đến hạn (PLAN-botro-yeu-ca.md). Bấm → tab botro.
// Ô BỔ TRỢ SAU GIỜ (Thùy 11/11): chỉ hiện khi TA có em sau giờ (hôm nay / nợ cũ). Bấm ⇒ tab nhập Đ/C/S, không mở ca.
function BoxSauGio({ v, homNay, onGo }: { v: ViecBoTro; homNay: string; onGo: () => void }) {
  const ds = v.ca.filter((c) => c.nhe && c.ngay <= homNay)
  if (!ds.length) return null
  const cho = ds.filter((c) => c.co_test && !c.test_da_nop).length
  const chuaIn = ds.filter((c) => !c.co_test).length
  return (
    <button onClick={onGo} className="rounded-[22px] p-3 text-left active:scale-[.99]" style={{ background: '#FFF1D6' }}>
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/80"><img src={A('pr_et')} alt="" className="h-10 w-10 object-contain" draggable={false} /><NoBadge n={cho} /></span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-bubble text-[17px] font-extrabold text-[#16224D]">Bổ trợ sau giờ</p>
          <p className="text-[12.5px] text-[#63709A]">{[cho ? `${cho} em chờ nhập Đ/C/S` : 'Đã nhập hết', chuaIn ? `${chuaIn} em GV chưa in bài` : ''].filter(Boolean).join(' · ')}</p>
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2A93B] text-[15px] font-bold text-white">›</span>
      </div>
    </button>
  )
}

function BoxBoTro({ v: v0, homNay, onGo }: { v: ViecBoTro; homNay: string; onGo: () => void }) {
  const v = { ...v0, ca: v0.ca.filter((c) => !c.nhe) }   // sau giờ có ô riêng
  const homNayCa = v.ca.filter((c) => c.ngay === homNay)
  const no = demNoBoTro(v)
  const noCu = v.ca.filter((c) => c.ngay < homNay && !c.danh_gia_xong_at).length
  return (
    <button onClick={onGo} className="rounded-[22px] p-3 text-left active:scale-[.99]" style={{ background: '#E6DDFF' }}>
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/80"><img src={A('pr_tai_nghe')} alt="" className="h-10 w-10 object-contain" draggable={false} /><NoBadge n={no} /></span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-bubble text-[17px] font-extrabold text-[#16224D]">Bổ trợ yếu</p>
          <p className="text-[12.5px] text-[#63709A]">
            {homNayCa.length === 0 && v.retest.length === 0 && noCu === 0 ? 'Không có ca hôm nay'
              : [homNayCa.length ? `${homNayCa.length} ca hôm nay` : '', noCu ? `${noCu} ca chưa hoàn tất` : '', v.retest.length ? `${v.retest.length} retest đến hạn` : ''].filter(Boolean).join(' · ')}
          </p>
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8B6BEF] text-[15px] font-bold text-white">›</span>
      </div>
      {homNayCa.length > 0 && (
        <div className="mt-2 flex flex-col gap-1">
          {homNayCa.map((c) => ( /* ca hôm nay KHÔNG cắt (luật 30/09) */
            <div key={c.buoi_id} className="flex items-center gap-2 rounded-xl bg-white/80 px-3 py-2">
              <span className="text-[13.5px] font-bold text-[#16224D]">{c.ho_ten}</span><MaHS ma={c.ma_hs} />
              <span className="min-w-0 truncate text-[11.5px] text-[#63709A]">{c.mon}{c.gio_bat_dau ? ` · ${String(c.gio_bat_dau).slice(0, 5)}` : ''}{c.phong ? ` · ${c.phong}` : ''}</span>
              <span className={`ml-auto shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${c.danh_gia_xong_at ? 'bg-[#E4F8EC] text-[#1E8A52]' : c.diem_danh === 'co_mat' ? 'bg-[#EEF3FF] text-[#2F73F6]' : 'bg-[#F1F3F9] text-[#63709A]'}`}>
                {c.danh_gia_xong_at ? 'xong' : c.co_test ? (c.test_da_nop ? 'chờ nhận xét' : 'chờ test') : c.diem_danh === 'co_mat' ? 'đang luyện' : 'chờ em'}
              </span>
            </div>
          ))}
        </div>
      )}
    </button>
  )
}

// Ô "Bổ trợ bù" + "Bổ trợ đuổi" dùng CHUNG BoxBu (đuổi từ 30/09) — <div> ngoài, mỗi dòng là nút thật (tránh nested button).
// Box "Bổ trợ bù" — CA bù (Thùy 29/09): đọc từ DB (fn_bu_ca_cua_toi) — TA thấy ca mình đứng, admin thấy mọi ca, kể cả ca ngoài
// lịch trực. 1 dòng / ca: giờ · phòng · tên em. Hôm nay viền cam. Bấm → BuoiBuDetail (điểm danh · ET · đánh giá).
// Dùng chung cho ô "Bổ trợ đuổi" (loai='bo_tro_duoi', Thùy 30/09 — ca Khánh Chi 10B1 không hiện) — cùng khuôn, khác tên/màu/màn mở.
function BoxBu({ ca, homNay, onOpen, loai = 'bu' }: { ca: CaBu[]; homNay: string; onOpen: (v: BuoiView) => void; loai?: 'bu' | 'bo_tro_duoi' }) {
  const duoi = loai === 'bo_tro_duoi'
  const hn = ca.filter((c) => c.ngay === homNay)
  const no = ca.filter((c) => c.ngay < homNay).length
  const hhmm = (g: string | null) => (g ? g.slice(0, 5) : '?')
  // ⭐ LUẬT CHỐNG "TA KHÔNG THẤY CA" (Thùy 30/09 — ca đuổi Khánh Chi bị ô cũ cắt còn 5 dòng đầu, không sắp, "+N buổi nữa" không bấm được):
  // (1) sắp HÔM NAY trước (theo giờ) → nợ cũ → sắp tới · (2) ca hôm nay KHÔNG BAO GIỜ bị cắt · (3) phần bị ẩn luôn có nút bấm xem hết.
  const [moHet, setMoHet] = useState(false)
  const hang = (c: CaBu) => (c.ngay === homNay ? 0 : c.ngay < homNay ? 1 : 2)
  const ds = [...ca].sort((a, b) => hang(a) - hang(b) || a.ngay.localeCompare(b.ngay) || (a.gio_bat_dau ?? '').localeCompare(b.gio_bat_dau ?? ''))
  const hien = moHet ? ds : ds.slice(0, Math.max(hn.length, 6))
  return (
    <div className="rounded-[22px] p-3" style={{ background: duoi ? '#FFE3D1' : '#FFE9C7' }}>
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/80"><img src={A('pr_tai_nghe')} alt="" className="h-10 w-10 object-contain" draggable={false} /><NoBadge n={hn.filter((c) => !c.danh_gia_xong_at).length + no} /></span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-bubble text-[17px] font-extrabold text-[#16224D]">{duoi ? 'Bổ trợ đuổi' : 'Bổ trợ bù'}</p>
          <p className="text-[12.5px] text-[#63709A]">{ca.length === 0 ? (duoi ? 'Không có ca đuổi' : 'Không có ca bù') : [hn.length ? `${hn.length} ca hôm nay` : '', no ? `${no} ca chưa đóng` : '', ca.length - hn.length - no ? `${ca.length - hn.length - no} ca sắp tới` : ''].filter(Boolean).join(' · ')}</p>
        </div>
      </div>
      {ca.length > 0 && (
        <div className="mt-2 flex flex-col gap-1">
          {hien.map((c) => (
            <button key={c.buoi_id} onClick={() => onOpen({ buoiId: c.buoi_id, tab: 'et', lop: duoi ? 'Buổi đuổi' : 'Buổi bù', ngay: c.ngay, loai })}
              className={`flex w-full flex-col gap-0.5 rounded-xl px-3 py-2 text-left active:scale-[.99] ${c.ngay === homNay && !c.danh_gia_xong_at ? 'bg-white ring-2 ring-[#F59E0B]' : 'bg-white/80'}`}>
              <span className="flex w-full items-center gap-2">
                <span className="text-[13.5px] font-bold text-[#16224D]">{c.ngay === homNay ? 'Hôm nay' : `${thuCuaNgay(c.ngay)} ${ddmmVN(c.ngay)}`} · {hhmm(c.gio_bat_dau)}–{hhmm(c.gio_ket_thuc)}{c.phong ? ` · ${c.phong}` : ''}</span>
                <span className={`ml-auto shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${c.danh_gia_xong_at ? 'bg-[#E4F8EC] text-[#1E8A52]' : 'bg-[#FFF1D6] text-[#C27A00]'}`}>{c.danh_gia_xong_at ? 'xong' : 'mở ca'}</span>
              </span>
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-[#63709A]">{(c.hs ?? []).length === 0 ? 'chưa có em' : (c.hs ?? []).map((h, i) => <span key={i} className="inline-flex items-center gap-1"><span>{h.ho_ten}{h.lop ? ` (${h.lop})` : ''}</span><MaHS ma={h.ma_hs} /></span>)}{c.cua_toi ? '' : <span>{` · TA: ${c.nguoi_day_ten ?? '?'}`}</span>}</span>
            </button>
          ))}
          {ds.length > hien.length && <button onClick={() => setMoHet(true)} className="rounded-xl bg-white/60 px-3 py-1.5 text-left text-[12px] font-bold text-[#2F73F6]">+ {ds.length - hien.length} ca nữa — bấm xem hết</button>}
          {moHet && ds.length > Math.max(hn.length, 6) && <button onClick={() => setMoHet(false)} className="px-1 text-left text-[11px] font-semibold text-[#63709A]">Thu gọn</button>}
        </div>
      )}
    </div>
  )
}

// Mục "BTVN bù" đầu tab Chấm BTVN (Thùy 29/09) — chưa xong lên trước (hạn gần trước), đã xong 14 ngày gần nhất mờ đi.
function DsBtvnBu({ ds, homNay, onMo }: { ds: BtvnBu[]; homNay: string; onMo: (x: BtvnBu) => void }) {
  if (!ds.length) return null
  return (
    <div className="mb-1 flex flex-col gap-1">
      <p className="px-1 pt-1 text-[11px] font-bold uppercase tracking-wide text-[#C27A00]">BTVN bù — em học bù xong, chấm bài buổi đã nghỉ</p>
      {ds.map((x) => (
        <button key={x.bhh_id} onClick={() => onMo(x)}
          className={`flex w-full items-center gap-2 rounded-2xl px-3 py-2 text-left active:scale-[.99] ${x.xong ? 'bg-white/60' : 'bg-white ring-1 ring-[#F5C77A]'}`}>
          <span className="rounded-full bg-[#FFE9C7] px-1.5 py-px text-[10.5px] font-bold text-[#C27A00]">bù</span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-[13.5px] font-bold text-[#16224D]">{x.ho_ten} · {x.ten_lop} <MaHS ma={x.ma_hs} className="ml-1" /></span>
            <span className="block truncate text-[11px] text-[#63709A]">bài {ddmmVN(x.ngay_me)} · học bù {ddmmVN(x.ngay_bu)}{x.nguoi_day_bu ? ` (${x.nguoi_day_bu})` : ''} · {x.so_cau} câu{x.da_cham ? ` · đã chấm ${x.da_cham}` : ''}</span>
          </span>
          <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${x.xong ? 'bg-[#E4F8EC] text-[#1E8A52]' : x.han < homNay ? 'bg-[#FFE4EA] text-[#C0355A]' : 'bg-[#FFF1D6] text-[#C27A00]'}`}>{x.xong ? 'xong' : x.han < homNay ? '⚠ quá hạn' : `hạn ${ddmmVN(x.han)}`}</span>
        </button>
      ))}
    </div>
  )
}


// Box "Công việc tháng này" trên trang chủ: bar + % đạt chuẩn + hạng + mốc thưởng, bấm → tab Của tôi.
function BoxDashThang({ d, onGo }: { d: TaDash | null; onGo: () => void }) {
  const me = d?.me ?? {}
  const pct = me.pct ?? null
  const moc = !!me.dat_moc_thuong
  const coViec = (me.tong ?? 0) > 0
  const mau = pct === 100 ? '#F8B83E' : (pct ?? 0) >= 80 ? '#31C875' : (pct ?? 0) >= 50 ? '#FFB33D' : '#FF5D78'
  return (
    <button onClick={onGo} className="rounded-[22px] p-3 text-left active:scale-[.99]" style={{ background: moc ? 'linear-gradient(135deg, #FFF1C9, #FFE59A)' : '#FFF1C9' }}>
      <div className="flex items-center gap-2.5">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/80"><img src={A('pr_chart')} alt="" className="h-10 w-10 object-contain" draggable={false} /></span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-bubble flex flex-wrap items-center gap-1.5 text-[17px] font-extrabold text-[#16224D]">Công việc tháng này
            {d?.rank ? <span className="rounded-full bg-[#2F73F6] px-2 py-0.5 font-sans text-[12px] font-bold text-white">#{d.rank}/{d.tongXepHang}</span> : null}
            {moc && <span className="rounded-full bg-[#F8B83E] px-2 py-0.5 font-sans text-[12px] font-bold text-white">🎁 mốc thưởng</span>}
          </p>
          <p className="text-[12.5px] text-[#63709A]">
            {!d ? 'Hiệu suất · xếp hạng · mốc thưởng 100%'
              : !coViec ? 'Tháng này chưa có việc chấm được giao'
              : `Đạt chuẩn ${me.dat ?? 0}/${me.den_han ?? 0} việc đến hạn${(me.khong_dat ?? 0) > 0 ? ` · lỡ ${me.khong_dat}` : ''}`}
          </p>
        </div>
        {coViec && pct != null && <span className="font-bubble text-[24px] font-extrabold" style={{ color: mau }}>{pct}%</span>}
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F8B83E] text-[15px] font-bold text-white">›</span>
      </div>
      {coViec && (
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/70">
          <div className="h-full rounded-full" style={{ width: `${pct ?? 0}%`, background: mau }} />
        </div>
      )}
    </button>
  )
}

// Nhãn loại buổi ngoài giờ chính (buổi thường không dán chip vì đã hiểu ngầm là buổi thường).
const NHAN_LOAI: Record<NonNullable<MyTask['loai']>, string> = { bu: 'buổi bù', bo_tro_duoi: 'buổi đuổi', bo_tro_yeu: 'buổi bổ trợ yếu' }

function RowMini({ t, now, homNay }: { t: MyTask; now: number; homNay: string }) {
  const muc = mucDeadline(t.deadline, now)
  // Buổi bù/đuổi: t.lop là hằng "Buổi bù"/"Buổi đuổi" (không gắn lớp); dùng label để phân biệt 2 task cùng
  // buổi bù (ET vs Đánh giá). Buổi thường: title = tên lớp như cũ.
  const tieu = t.loai ? t.label : t.lop
  return (
    <div className="flex items-center gap-2 rounded-xl bg-white/80 px-2.5 py-1.5">
      <span className="text-[12.5px] font-bold text-[#16224D]">{tieu}</span>
      <span className="min-w-0 truncate text-[10.5px] text-[#63709A]">{t.ngay === homNay ? 'hôm nay' : `${thuCuaNgay(t.ngay)} ${ddmmVN(t.ngay)}`}{t.loai ? ` · ${NHAN_LOAI[t.loai]}` : ''}</span>
      {t.deadline != null && (
        <span className={`ml-auto shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${muc === 'qua_han' ? 'bg-[#FFE3EA] text-[#C0355A]' : muc === 'sat' ? 'bg-[#FFF1D6] text-[#C27A00]' : 'bg-[#F1F3F9] text-[#63709A]'}`}>
          {muc === 'qua_han' ? '⚠ quá hạn' : nhanConLai(t.deadline, now)}
        </span>
      )}
    </div>
  )
}

// ── TAB 1 NGHIỆP VỤ: thanh đầu BK + list card việc (nhóm theo ngày) + Đã xong collapse ──
function ViecTab({ nv, tasks, nopCount, now, homNay, onOpen, dauDs, soThem = 0, xongHet, onXemCuHon }: {
  nv: (typeof NGHIEP_VU)[number]; tasks: MyTask[]; nopCount: Record<string, number>; xongHet: boolean; onXemCuHon: () => void
  now: number; homNay: string; onOpen: (v: BuoiView) => void
  dauDs?: React.ReactNode; soThem?: number // mục riêng đầu danh sách (BTVN bù) + số việc của mục đó
}) {
  const [xemXong, setXemXong] = useState(false)
  const canLam = tasks.filter((t) => !t.done).sort((a, b) => a.ngay.localeCompare(b.ngay) || a.lop.localeCompare(b.lop))
  // Sắp theo NGÀY BUỔI (TA tìm theo ngày, không theo lúc đóng — backfill đóng hàng loạt làm buổi cũ nhảy lên đầu), 60 dòng.
  const daXong = tasks.filter((t) => t.done).sort((a, b) => b.ngay.localeCompare(a.ngay) || a.lop.localeCompare(b.lop)).slice(0, 60)
  const ngays = [...new Set(canLam.map((t) => t.ngay))]
  return (
    <div>
      <BKTabHeader icon={nv.icon} title={nv.label} sub={canLam.length + soThem ? [canLam.length ? `${canLam.length} buổi chờ chấm` : '', soThem ? `${soThem} BTVN bù` : ''].filter(Boolean).join(' · ') : 'Sạch nợ ✓ tuyệt vời!'} />
      <div className="mx-auto flex max-w-[1000px] flex-col gap-1 px-2 pb-4">
        {dauDs}
        {canLam.length === 0 && soThem === 0 && (
          <div className="flex items-center gap-2 rounded-[20px] bg-white/80 px-3 py-2">
            <img src={A('mascot_cheer')} alt="" className="h-12 w-12 object-contain" draggable={false} />
            <p className="text-[12.5px] text-[#63709A]">Không có buổi nào chờ chấm 🎉</p>
          </div>
        )}
        {ngays.map((ngay) => (
          <div key={ngay} className="flex flex-col gap-1">
            <p className={`px-1 pt-1 text-[11px] font-bold uppercase tracking-wide ${ngay < homNay ? 'text-[#C0355A]' : 'text-[#63709A]'}`}>
              {ngay < homNay ? '⚠ Còn nợ · ' : ''}{ngay === homNay ? 'Hôm nay · ' : ''}{thuCuaNgay(ngay)} · {ddmmVN(ngay)}
            </p>
            {canLam.filter((t) => t.ngay === ngay).map((t) => {
              const muc = mucDeadline(t.deadline, now)
              const nop = t.tab === 'btvn' ? nopCount[t.buoiId] ?? 0 : 0
              // Buổi bù có 2 task cùng buoiId ('et' + 'danhgia') → key phải kèm tab, nếu không React
              // cảnh báo duplicate key và dòng sau đè dòng trước. Buổi thường 1 vai 1 tab (đủ với vai).
              const key = t.buoiId + t.vai + t.tab
              // title đổi sang label khi buổi bù/đuổi (t.lop = hằng "Buổi bù"/"Buổi đuổi" — không phân biệt được ET vs Đánh giá).
              const title = t.loai ? t.label : t.lop
              return (
                <BKRowCard key={key} icon={nv.icon} bg={nv.bg} accent={nv.accent} title={title}
                  onClick={() => onOpen({ buoiId: t.buoiId, tab: nv.key, lop: t.lop, ngay: t.ngay, loai: t.loai === 'bu' || t.loai === 'bo_tro_duoi' ? t.loai : undefined })}
                  sub={<>
                    {t.loai && <span className="rounded-full bg-white/80 px-1.5 py-px font-semibold">{NHAN_LOAI[t.loai]}</span>}
                    {nop > 0 && <span className="rounded-full bg-white/80 px-1.5 py-px font-bold text-[#1E8A52]">📱 {nop} nộp app</span>}
                    {t.deadline != null && (
                      <span className={muc === 'qua_han' ? 'font-bold text-[#C0355A]' : muc === 'sat' ? 'font-bold text-[#C27A00]' : ''}>
                        {muc === 'qua_han' ? '⚠ quá hạn' : `hạn ${nhanConLai(t.deadline, now)}`}
                      </span>
                    )}
                  </>} />
              )
            })}
          </div>
        ))}

        {!xongHet && daXong.length === 0 && (
          <button onClick={onXemCuHon} className="mt-1 px-1 text-left text-[12px] font-bold text-[#63709A]">▸ Xem việc đã xong cũ hơn 2 tuần</button>
        )}
        {daXong.length > 0 && (
          <div className="mt-1">
            <button onClick={() => setXemXong(!xemXong)} className="px-1 text-[12px] font-bold text-[#63709A]">
              {xemXong ? '▾' : '▸'} Đã xong ({daXong.length}) <span className="font-medium text-[#9AA5C4]">· bấm vào buổi để xem, cần sửa thì ↩ Mở lại</span>
            </button>
            {xemXong && (
              <div className="mt-1 flex flex-col gap-1">
                {daXong.map((t) => (
                  <button key={t.buoiId + t.tab + 'd'} onClick={() => onOpen({ buoiId: t.buoiId, tab: nv.key, lop: t.lop, ngay: t.ngay, loai: t.loai === 'bu' || t.loai === 'bo_tro_duoi' ? t.loai : undefined })}
                    className="flex items-center gap-2 rounded-2xl bg-white/70 px-3 py-1.5 text-left">
                    <img src={A('pr_star')} alt="" className="h-4 w-4 object-contain" draggable={false} />
                    <span className="text-[12.5px] font-semibold text-[#63709A]">{t.loai ? t.label : t.lop}</span>
                    <span className="ml-auto text-[10.5px] text-[#9AA5C4]">{ddmmVN(t.ngay)}</span>
                  </button>
                ))}
              </div>
            )}
            {xemXong && !xongHet && (
              <button onClick={onXemCuHon} className="mt-1 px-1 text-left text-[12px] font-bold text-[#63709A]">▸ Xem việc đã xong cũ hơn 2 tuần</button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// Nút vào màn Chấm BTVN tự động — đầu tab Chấm BTVN (CEO 07/11: vào app → Chấm BTVN → Chấm tự động).
function NutChamTuDong({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="mb-2 flex w-full items-center gap-2.5 rounded-[18px] bg-[#EFE9FF] px-3 py-2.5 text-left active:scale-[.99]">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/80 text-[22px]">🤖</span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block text-[15px] font-extrabold text-[#16224D]">Chấm tự động</span>
        <span className="block text-[12px] text-[#63709A]">Chọn lớp · buổi · học sinh, đẩy ảnh bài lên — máy chấm, bạn xác nhận</span>
      </span>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8B6BEF] text-[15px] font-bold text-white">›</span>
    </button>
  )
}
