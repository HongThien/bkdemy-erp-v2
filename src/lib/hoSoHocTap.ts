// HỒ SƠ HỌC TẬP 1 em × 1 môn — MỘT màn (Thùy duyệt mockup 01/12, `mockups/ho-so-hoc-tap-1-man.html`).
// Mọi con số + luật cờ tính ở Postgres (fn_ho_so_hoc_tap, mig 202612011544 + 202612011549) — §2.0. File này chỉ gọi RPC + gõ kiểu.
import { supabase } from './supabase'
import type { CaLichSu } from './boTroTk'
import type { HoSoNgay } from './boTroNgay'

export type MucMastery = 'dat' | 'can_luyen' | 'yeu'
// Cờ "vấn đề cần để ý" — DB quyết có cờ hay không và mức nặng / vừa; màn chỉ ghép câu từ các số đi kèm.
export type CoHoSo =
  | { ma: 'et'; muc: 'nang' | 'vua'; gan: number; truoc: number | null; giam: number | null; lop: number | null; duoi_lop: number | null }
  | { ma: 'btvn'; muc: 'nang' | 'vua'; giao: number; nop: number; khong_lam: number; muon: number }
  | { ma: 'vang'; muc: 'nang' | 'vua'; chua_bu: number; ngay: string[] }
  | { ma: 'nhom_yeu'; muc: 'nang' | 'vua'; yeu: number; chua_bt: number }
  | { ma: 'mt'; muc: 'nang' | 'vua'; diem: number; diem_truoc: number; hang: number; hang_truoc: number; tong: number }

export type BuoiHoSo = {
  id: string; ngay: string; noi_dung: string | null; gan: boolean
  diem_danh: 'co_mat' | 'vang' | 'vang_phep' | null
  bu: 'da_bu' | 'da_xep' | 'khong_bu' | 'chua' | null   // chỉ có khi vắng
  et: number | null; et_lop: number | null; et_hang: number | null; et_n: number | null
  nop: 'nop_dung_han' | 'nop_muon' | 'xin_phep' | 'khong_lam' | null
  thai_do: 'nghiem_tuc' | 'chua_het_suc' | 'chua_nghiem_tuc' | 'chong_doi' | null
  bt_pct: number | null
}
export type LanDo = { ngay: string; kenh: string; p: number }
// bt.tt: nhap / cho_duyet / tra_lai = đề xuất đang sống có nhóm này · dang_bo_tro = đã duyệt, đang trong lượt · da_hoc = đã có ca dạy nhóm này
export type BoTroNhom = { tt: 'nhap' | 'cho_duyet' | 'tra_lai' | 'dang_bo_tro' | 'da_hoc'; muc: number | null; so_ca: number; lan_cuoi: string | null }
export type NhomHoSo = {
  ma: string; ten: string; cha: string | null; hinh: boolean
  p: number; n: number; muc: MucMastery; tin: 'cao' | 'tb' | 'thap'
  cs: number          // số lần gần nhất được tính (Đại 5 · Hình 3)
  lan: LanDo[]        // các lần ĐANG được tính, cũ → mới
  bt: BoTroNhom | null
}
export type MtHoSo = {
  ym: string; diem: number; hang: number; tong: number
  ym_truoc: string | null; diem_truoc: number | null; hang_truoc: number | null
  co_ban: number | null; khung_cb: number | null; nang_cao: number | null; khung_nc: number | null
}
export type BtHienTai = { id?: string | null; tt: 'nhap' | 'cho_duyet' | 'tra_lai' | 'dang_bo_tro' | 'xong'; muc: number | null; ca_ngay?: string | null; at?: string | null; gui_at?: string | null }
export type HoSoHocTap = {
  hs: { id: string; ho_ten: string; ma_hs: string | null; khoi: string | null; lop_id: string | null; lop: string | null; gv: string | null; ta: string | null }
  cua_so: { tu: string; den: string; giua: string; so_tuan: 2 | 4 }
  tinh_at: string | null
  co_do: boolean      // môn đã đo theo bản đồ mới chưa
  co: CoHoSo[]
  so: {
    chuyen_can: { so_buoi: number; co_mat: number; vang: number; khong_phep: number; chua_bu: number; ngay_chua_bu: string[] }
    et: { gan: number | null; gan_n: number; truoc: number | null; truoc_n: number; lop_gan: number | null; chenh: number | null }
    btvn: { giao: number; nop: number; khong_lam: number; muon: number; xin_phep: number; dung: number | null; gan_giao: number; gan_nop: number; gan_khong_lam: number; gan_muon: number }
    mastery: { dat: number; can_luyen: number; yeu: number; yeu_chua_bt: number; chua_do: number }
  }
  buoi: BuoiHoSo[]
  nhom: NhomHoSo[]
  chua_do: { ma: string; ten: string; cha: string | null }[]
  bt: { hien_tai: BtHienTai | null; ca: CaLichSu[] }
  mt: MtHoSo[]
  truong: { ten: string | null; dot: string | null; ngay: string | null; diem: number }[]
  // 03/12 — bổ trợ theo NGÀY (mig 202612031826): kết luận review · Mới nhất · Kế hoạch đang triển khai · Lịch sử bổ trợ · ghi chú hồ sơ
  ngay?: HoSoNgay
}

export async function hoSoHocTap(hsId: string, mon: string, soTuan: 2 | 4): Promise<HoSoHocTap> {
  const { data, error } = await supabase.rpc('fn_ho_so_hoc_tap', { p_hs: hsId, p_mon: mon, p_so_tuan: soTuan })
  if (error) throw error
  return data as HoSoHocTap
}
