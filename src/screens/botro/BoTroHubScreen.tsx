// Lá "Bổ trợ" (Thùy 24/09): 1 lá duy nhất ở menu Vận hành → màn quản lý bổ trợ với THANH TOGGLE 5 nút phía trên
// (Đuổi · Bù · Yếu · Lịch phòng · Lịch trực) — "muốn chuyển chỉ cần 1 click". Không phải folder 5 lá con.
// Từng màn con giữ nguyên (BoTroDuoiScreen · BoTroScreen · LichPhongScreen · LichTrucScreen); hub chỉ đổi màn.
// 03/12 (bổ trợ theo NGÀY, spec-bo-tro §0b.5): tab SAU GIỜ + YẾU chuyển sang lá riêng "Danh sách bổ trợ" (DanhSachBoTroScreen) — lá này còn
// Dashboard tuần · Đuổi · Bù · Ôn thi · Lịch phòng · Lịch khối.
// Tab đang mở nhớ ở module-level (CLAUDE.md §2 "rời màn rồi quay lại = đúng chỗ cũ"); nơi khác nhảy tới đúng tab bằng `moBoTroTab`.
import { useState } from 'react'
import BoTroDuoiScreen from './BoTroDuoiScreen'
import BoTroScreen from './BoTroScreen'
import BoTroHinhScreen from './BoTroHinhScreen'
import BoTroOnThiScreen from './BoTroOnThiScreen'
import LichPhongScreen from './LichPhongScreen'
import LichTrucScreen from './LichTrucScreen'
import BoTroDashboardScreen from './BoTroDashboardScreen'

export type BoTroTab = 'dashboard' | 'duoi' | 'bu' | 'hinh' | 'onthi' | 'lichphong' | 'lichtruc'
const TABS: { k: BoTroTab; ten: string; mo_ta: string }[] = [
  { k: 'dashboard', ten: 'Dashboard', mo_ta: 'Tiến độ theo tuần: chốt bao nhiêu ca, thực tế chạy được bao nhiêu — 3 tuần gần nhất' }, // Thùy 13/10
  { k: 'duoi', ten: 'Đuổi', mo_ta: 'HS vào lớp giữa chừng — đợt đuổi, kế hoạch dạng' },
  { k: 'bu', ten: 'Bù', mo_ta: 'HS nghỉ buổi thường — lần nghỉ cần bù' },
  // 03/12: Sau giờ (L1) + Yếu (L2–L4) ⇒ lá "Danh sách bổ trợ"
  // Thùy 17/11: BỎ HẲN Bổ trợ Hình (0 case từ 17/10) — tab ẩn; màn / bảng / hàm còn nguyên, gỡ theo Luật xoá khi có lệnh (spec-bo-tro §7.5).
  { k: 'onthi', ten: 'Ôn thi', mo_ta: 'Bổ trợ ôn thi (23/10): mỗi kỳ thi mở ca cho TẤT CẢ học sinh — đợt · ca · đăng ký · TA điểm danh + báo động · thống kê theo khối' },
  { k: 'lichphong', ten: 'Lịch phòng', mo_ta: 'Đang diễn ra của cả 3 loại + xếp chung theo đơn vị ca trực' },
  { k: 'lichtruc', ten: 'Lịch khối', mo_ta: 'Xếp lịch bổ trợ khối hằng tuần (giờ · phòng · người trực) trên lịch phòng chung — báo trùng, tự hiện ở Tổng quan phòng' }, // Thùy 10/11
]
const NHO: { tab: BoTroTab } = { tab: 'lichphong' }
let capNhat: ((t: BoTroTab) => void) | null = null
// Nhảy tới đúng tab từ nơi khác (Việc của tôi, Trợ lý…): gọi TRƯỚC hoặc SAU setStaffLeaf('botro') đều được.
// (Sau giờ / Yếu: dùng moDsBoTro của DanhSachBoTroScreen + lá 'ds_bo_tro'.)
export function moBoTroTab(t: BoTroTab) { NHO.tab = t; capNhat?.(t) }

export default function BoTroHubScreen({ mo }: { mo?: { tab: BoTroTab } } = {}) {
  const [tab, setTabState] = useState<BoTroTab>(() => { if (mo) NHO.tab = mo.tab; if (NHO.tab === 'hinh') NHO.tab = 'dashboard'; return NHO.tab })
  capNhat = setTabState
  const setTab = (t: BoTroTab) => { NHO.tab = t; setTabState(t) }
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#f5f5f7]">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 bg-white px-8 py-2.5">
        <span className="mr-2 text-[15px] font-bold text-slate-800">Bổ trợ</span>
        {TABS.map((t) => (
          <button key={t.k} onClick={() => setTab(t.k)} title={t.mo_ta}
            className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${tab === t.k ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            {t.ten}
          </button>
        ))}
        <span className="ml-auto hidden text-[11.5px] text-slate-400 md:inline">{TABS.find((t) => t.k === tab)?.mo_ta}</span>
      </div>
      {tab === 'dashboard' ? <BoTroDashboardScreen /> : tab === 'duoi' ? <BoTroDuoiScreen /> : tab === 'bu' ? <BoTroScreen /> : tab === 'hinh' ? <BoTroHinhScreen /> : tab === 'onthi' ? <BoTroOnThiScreen /> : tab === 'lichtruc' ? <LichTrucScreen /> : <LichPhongScreen />}
    </div>
  )
}
