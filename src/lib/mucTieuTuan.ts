// MỤC TIÊU TUẦN của học sinh (spec-muc-tieu-tuan.md, Thùy chốt 12–13/11) — một bộ hàm DB, ba người xem:
// app HS (fn_mtt_cua_toi) · ERP tab trung tâm (fn_mtt_trung_tam, fn_mtt_hs, fn_mtt_chot_lop) · app phụ huynh (repo bkdemy-ph-app, FDW).
// MỌI con số tính ở Postgres (mig 202611131000: _mtt_tinh) — file này chỉ gọi hàm + định dạng hiển thị (CLAUDE §2.0).
import { supabase } from './supabase'

export type MucDanhGia = 'tot' | 'tam_on' | 'chua_tot'
export type LoaiViec = 'et' | 'btvn' | 'mt' | 'sau_gio' | 'bo_tro'   // mt: buổi có MT thay ET (17/11 tối)
export type TrangThaiViec = 'xong' | 'cho_cham' | 'sap_toi' | 'chua_nop' | 'vang' | 'xin_phep'

// 1 nhóm bài trên tờ. p / p_dau / mt = % (0–100) · mt = mục tiêu TUẦN (null = tuần này không có lần đo nào) · dich = đích dài hạn 80
export type MttNhom = {
  ma: string; ten: string; phan: 1 | 2
  p: number | null; n: number | null; p_dau: number | null; d: number | null; mt: number | null; dich: number
  k: number; tong_dang: number; ngay_hoc: string[]; tien: number | null; tien_dau: number | null
  muc?: MucNhom | null   // mức hiện tại của nhóm (mig 202611171800)
  dat_mt?: boolean       // ĐẠT MỤC TIÊU TUẦN — DB tính sẵn, cùng điều kiện với tiến độ (mig 202611180010); tờ cũ chưa có cờ
  dang?: { ma: string; ten: string; p?: number | null }[]   // dạng của nhóm trong tuần (mig 202611161844) — bấm ⇒ màn dạng Học từ đầu
}
export type MttViec = {
  loai: LoaiViec; buoi_id: string; ngay: string; han: string | null; tt: TrangThaiViec
  pct: number | null; so_cau: number | null; muc: MucDanhGia | null
  thai_do: string | null; nop: string | null; dd: string | null; ghi_chu: string | null
  nhom: string[] | null; gio: string | null; phong: string | null
  them_sau?: boolean   // việc không có trong kế hoạch đã khoá lúc chốt (vd ca bổ trợ xếp thêm giữa tuần)
}
// Buổi KIỂM TRA THÁNG (MT) của tuần — đặt ở Giáo trình tuần (mig 202611231505); gắn vào tờ lúc đọc nên có cả khi tờ chưa công bố
export type MttKiemTra = { ngay: string; lop: string }
export type MttTo = {
  kiem_tra?: MttKiemTra[]
  tuan: string; den_ngay: string; mon: string; chot: boolean
  ke_hoach_at?: string | null   // lúc khoá mục tiêu (bấm chốt lớp) — null = chưa khoá
  them_sau_chot?: { ma: string; ten: string; phan: 1 | 2 }[]   // nhóm xuất hiện SAU khi chốt (không vào mục tiêu tuần này)
  hs: { id: string; ten: string; khoi: string | null; lop_id: string | null; lop: string | null }
  tien_do: number | null; tien_do_dau: number | null; tien_do_d: number | null
  nhom: MttNhom[]; xep_hang_cho: { ma: string; ten: string; p: number }[]
  sap_hoc: { ngay: string; nhom: string[] } | null
  viec: MttViec[]; viec_tong: number; viec_xong: number; viec_den_han: number
  tu_luyen: { so_cau: number; so_luot: number; pct: number | null; nhom: string[] }
  tinh_at: string; hang?: number | null; hang_truoc?: number | null; hang_doi?: number | null; so_hs?: number | null; so_tinh_at?: string | null; da_chot_so?: boolean
  tong_ket?: boolean          // tờ tính tại mốc đóng tuần = TỔNG KẾT tuần (theo thực tế, không theo bản khoá kế hoạch) — mig 202612081628
  nhom_dat?: number; nhom_tong?: number   // số nhóm đạt mục tiêu tuần / mọi nhóm trên tờ — DB đếm sẵn
  tk_truoc?: MttTkTom | null  // tóm tắt tổng kết TUẦN TRƯỚC (chỉ khi đọc tuần đang chạy)
}
// Tổng kết tuần tự động (Thùy 08/12, spec-van-hanh-tuan §4.0): 00:00 thứ Hai máy chốt sổ cho mọi em, không cần lớp công bố.
export type MttTkTom = {
  tuan: string; den_ngay: string; tien_do: number | null; tien_do_d: number | null; viec_xong: number; viec_tong: number
  hang: number | null; so_hs: number | null; nhom_dat: number; nhom_tong: number; chot_at: string
}
// lớp chưa công bố tuần mới: kèm tóm tắt (tk_truoc) + TỜ tổng kết tuần trước (tk_to) nếu tuần trước đã có sổ
export type MttChuaChot = { chua_chot: true; tuan: string; mon: string; kiem_tra?: MttKiemTra[]; tk_truoc?: MttTkTom | null; tk_to?: MttTo | null }
export type MttKetQua = MttTo | MttChuaChot | null
export const laChuaChot = (x: MttKetQua): x is MttChuaChot => !!x && 'chua_chot' in x

export type MttTuanCu = { tuan: string; tien_do: number | null; viec_xong: number; viec_tong: number; hang: number | null; so_hs: number | null; nhom: { ma: string; ten: string; p: number | null }[] }
export type MttTop = { tuan: string; tinh_at: string | null; ds: { hang: number; ten: string; lop: string | null; tien_do: number }[] }

export type MttLopTT = {
  lop_id: string; ten_lop: string; si_so: number; chot_at: string | null; cong_bo_lai_at?: string | null
  so_buoi: number; so_buoi_co_tl: number; bo_tro_cho: number
  tien_do_tb: number | null; tien_do_dau_tb: number | null; viec_xong: number; viec_den_han: number
  btvn_tot: number; btvn_tam_on: number; btvn_chua_tot: number; chua_lam: number
  tien_do_d: number | null; viec_pct: number | null
}
export type MttTrungTam = {
  tuan: string; dang_chay: boolean; tinh_at: string | null
  tong: {
    so_em: number; tien_do_tb: number | null; tien_do_dau_tb: number | null; tien_do_d: number | null; viec_xong: number; viec_den_han: number; viec_pct: number | null
    btvn_tot: number; btvn_tam_on: number; btvn_chua_tot: number; chua_lam: number
    thai_do: { nghiem_tuc: number; chua_het_suc: number; chua_nghiem_tuc: number; chong_doi: number }
  }
  lop: MttLopTT[]
  em: { id: string; ten: string; lop: string | null; tien_do: number | null; viec_xong: number; viec_den_han: number; ly_do: string[] }[]
}

// ── gọi hàm DB ───────────────────────────────────────────────────────────────
export async function mttCuaToi(mon: string, tuan?: string | null): Promise<MttKetQua> {
  const { data, error } = await supabase.rpc('fn_mtt_cua_toi', { p_mon: mon, p_tuan: tuan ?? null })
  if (error) throw error
  return (data ?? null) as MttKetQua
}
export async function mttCuaHs(hsId: string, mon: string, tuan?: string | null): Promise<MttKetQua> {
  const { data, error } = await supabase.rpc('fn_mtt_hs', { p_hs: hsId, p_mon: mon, p_tuan: tuan ?? null })
  if (error) throw error
  return (data ?? null) as MttKetQua
}
export async function mttCacTuan(mon: string, hsId?: string | null, so = 8): Promise<MttTuanCu[]> {
  const { data, error } = await supabase.rpc('fn_mtt_cac_tuan', { p_mon: mon, p_hs: hsId ?? null, p_so: so })
  if (error) throw error
  return (data ?? []) as MttTuanCu[]
}
export async function mttTop(mon: string, tuan?: string | null): Promise<MttTop | null> {
  const { data, error } = await supabase.rpc('fn_mtt_top', { p_mon: mon, p_tuan: tuan ?? null })
  if (error) throw error
  return (data ?? null) as MttTop | null
}
export async function mttTrungTam(mon: string, khoi: string, tuan?: string | null): Promise<MttTrungTam> {
  const { data, error } = await supabase.rpc('fn_mtt_trung_tam', { p_mon: mon, p_khoi: khoi, p_tuan: tuan ?? null })
  if (error) throw error
  return data as MttTrungTam
}
export type MttEmLop = {
  id: string; ten: string; co_to: boolean; tien_do: number | null; tien_do_d: number | null
  viec_xong: number | null; viec_tong: number | null; viec_den_han: number | null; hang: number | null; so_hs: number | null
  so_nhom: number | null; so_no: number | null
}
// danh sách CẢ LỚP (fn_mtt_ds_lop, mig 202611161713) — chỉ đọc bảng đệm / sổ chốt của 1 lớp
export async function mttDsLop(lopId: string, tuan?: string | null): Promise<MttEmLop[]> {
  const { data, error } = await supabase.rpc('fn_mtt_ds_lop', { p_lop: lopId, p_tuan: tuan ?? null })
  if (error) throw error
  return (data ?? []) as MttEmLop[]
}
// Tình trạng (%) từng DẠNG của một em — gọi khi bấm "Chi tiết" của một nhóm (mig 202611171118). Dạng không có dòng ⇒ không hiện nhãn.
export type MttDangTT = { ma: string; p: number | null; n: number; muc: 'dat' | 'can_luyen' | 'yeu' | null }
export async function mttDangTinhTrang(hsId: string, mon: string, ma: string[]): Promise<MttDangTT[]> {
  const { data, error } = await supabase.rpc('fn_mtt_dang_tinh_trang', { p_hs: hsId, p_mon: mon, p_ma: ma })
  if (error) throw error
  return (data ?? []) as MttDangTT[]
}
// kết quả TỪNG DẠNG của một việc ET · MT · BTVN (fn_mtt_viec_dang, mig 202611172310) — gọi khi bấm "Chi tiết"
export type MttViecDang = { ma: string | null; ten: string; so_cau: number; pct: number }
export async function mttViecDang(hsId: string, mon: string, buoiId: string, loai: string): Promise<MttViecDang[]> {
  const { data, error } = await supabase.rpc('fn_mtt_viec_dang', { p_hs: hsId, p_mon: mon, p_buoi: buoiId, p_loai: loai })
  if (error) throw error
  return (data ?? []) as MttViecDang[]
}
// CÔNG BỐ lớp (mig 202611161844; DB giữ tên fn_mtt_chot_lop): CHỈ ghi dòng công bố; tờ + bản khoá do bộ điều phối tính ở lượt kế (≤ 5 phút) ⇒ da_tinh luôn 0
// Công bố lại (Thùy 18/11): lớp đã công bố mà giáo trình sửa sau đó ⇒ khoá lại Phần 1 theo giáo trình hiện tại; bắt buộc lý do, bản khoá cũ giữ làm vết.
export async function mttCongBoLai(lopId: string, tuan: string, lyDo: string): Promise<{ tuan: string; lop_id: string; at: string; tong: number }> {
  const { data, error } = await supabase.rpc('fn_mtt_cong_bo_lai', { p_lop: lopId, p_tuan: tuan, p_ly_do: lyDo })
  if (error) throw error
  return data
}

export async function mttChotLop(lopId: string, tuan?: string | null): Promise<{ tuan: string; lop_id: string; chot_at: string; da_tinh: number; tong: number }> {
  const { data, error } = await supabase.rpc('fn_mtt_chot_lop', { p_lop: lopId, p_tuan: tuan ?? null })
  if (error) throw error
  return data
}

// ── định dạng hiển thị (không tính nghiệp vụ) ────────────────────────────────
export const NHAN_MUC: Record<MucDanhGia, string> = { tot: 'Tốt', tam_on: 'Tạm ổn', chua_tot: 'Chưa tốt' }
export const TEN_VIEC: Record<LoaiViec, string> = { et: 'ET', btvn: 'BTVN', mt: 'MT', sau_gio: 'Bổ trợ sau giờ', bo_tro: 'Bổ trợ yếu' }   // Thùy 17/11 tối: tên việc đúng như trung tâm gọi
// mức của nhóm (từ mastery, ngưỡng 80/50 ở DB) — Thùy 17/11 tối: hiện cạnh %
export type MucNhom = 'dat' | 'can_luyen' | 'yeu'
export const NHAN_MUC_NHOM: Record<MucNhom, string> = { dat: 'Đạt', can_luyen: 'Chưa đạt', yeu: 'Yếu' }
export const NHAN_TT: Record<TrangThaiViec, string> = {
  xong: 'Đã xong', cho_cham: 'Đã nộp · chờ chấm', sap_toi: 'Sắp tới', chua_nop: 'Chưa nộp', vang: 'Vắng', xin_phep: 'Xin phép',
}
export const NHAN_THAI_DO: Record<string, string> = {
  nghiem_tuc: 'Nghiêm túc', chua_het_suc: 'Chưa hết sức', chua_nghiem_tuc: 'Chưa nghiêm túc', chong_doi: 'Chống đối',
}

// 'YYYY-MM-DD' → 'dd/mm' (không qua Date: CLAUDE §2 cấm new Date('YYYY-MM-DD') cho ngày local)
export const ngayNgan = (d: string | null | undefined) => (d ? d.slice(8, 10) + '/' + d.slice(5, 7) : '')
const THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']
export function thuNgan(d: string): string {
  const [y, m, n] = d.split('-').map(Number)
  return THU[new Date(Date.UTC(y, m - 1, n)).getUTCDay()]
}
export const thuNgay = (d: string | null | undefined) => (d ? `${thuNgan(d)} ${ngayNgan(d)}` : '')
// nhãn ngày học của nhóm (17/11 tối: Phần 1 = bài trên lớp của các buổi thuộc tuần — buổi kế rơi vào tuần; ghi ngày cho khỏi hiểu nhầm "bài chưa học")
export const nhanHoc = (ngay: string[] | null | undefined) => (ngay && ngay.length ? 'học ' + [...ngay].sort().map(thuNgay).join(', ') : '')
export const tenTuan = (tuan: string, den: string) => `${ngayNgan(tuan)} – ${ngayNgan(den)}`
// cộng ngày trên chuỗi 'YYYY-MM-DD' (Date.UTC, không lệch múi giờ)
export function congNgay(d: string, so: number): string {
  const [y, m, n] = d.split('-').map(Number)
  const t = new Date(Date.UTC(y, m - 1, n + so))
  return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, '0')}-${String(t.getUTCDate()).padStart(2, '0')}`
}
// thứ Hai của tuần hiện tại theo giờ VN
export function dauTuanNay(): string {
  const vn = new Date(Date.now() + 7 * 3600 * 1000)
  const d = `${vn.getUTCFullYear()}-${String(vn.getUTCMonth() + 1).padStart(2, '0')}-${String(vn.getUTCDate()).padStart(2, '0')}`
  const thu = vn.getUTCDay()
  return congNgay(d, -((thu + 6) % 7))
}
export const gioPhut = (t: string | null | undefined) =>
  t ? new Date(t).toLocaleTimeString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit' }) : ''

// dòng phụ của 1 việc (chữ formal — dùng chung HS / ERP; app HS có thể đè bằng giọng style)
export function moTaViec(v: MttViec): string {
  const nhom = (v.nhom ?? []).filter(Boolean).join(' · ')
  if (v.loai === 'btvn') {
    if (v.tt === 'sap_toi') return [nhom, v.han ? `hạn trước buổi ${thuNgay(v.han)}` : ''].filter(Boolean).join(' · ')
    if (v.tt === 'chua_nop') return [nhom, 'chưa nộp'].filter(Boolean).join(' · ')
    if (v.tt === 'cho_cham') return [nhom, 'đã nộp, đang chấm'].filter(Boolean).join(' · ')
    return [nhom, v.nop === 'nop_muon' ? 'nộp muộn' : v.nop === 'nop_dung_han' ? 'nộp đúng hạn' : ''].filter(Boolean).join(' · ')
  }
  if (v.loai === 'sau_gio' || v.loai === 'bo_tro') return [nhom, v.gio ? `${v.gio}` : '', v.phong ? `phòng ${v.phong}` : ''].filter(Boolean).join(' · ')
  return nhom
}
// chênh so với đầu tuần (d do DB tính) — nhãn hiển thị
export function nhanChenh(p: number | null, d: number | null): { chu: string; huong: 'len' | 'xuong' | 'ngang' | 'moi' } | null {
  if (p == null) return null
  if (d == null) return null   // Thùy 17/11 tối: bỏ chữ "mới đo"
  return d > 0 ? { chu: `▲ ${d}`, huong: 'len' } : d < 0 ? { chu: `▼ ${-d}`, huong: 'xuong' } : { chu: '= 0', huong: 'ngang' }
}

// ── GỬI KẾT QUẢ TUẦN CHO PHỤ HUYNH (app TA, Thùy 16/12; mig 202612161644) ─────
// TA xuất tờ tổng kết tuần đã chốt của từng em thành 1 ảnh → copy / chia sẻ Zalo. DB chỉ giữ DẤU đã gửi (mtt_gui_ph).
export type MttGuiEm = {
  id: string; ten: string; co_to: boolean; tien_do: number | null; viec_xong: number | null; viec_tong: number | null
  hang: number | null; so_hs: number | null; gui_at: string | null; gui_boi: string | null
}
export type MttGuiLop = { tuan: string; den_ngay: string; mon: string; ten_lop: string; chot: boolean; em: MttGuiEm[] }
export async function mttGuiPhDs(lopId: string, tuan: string): Promise<MttGuiLop> {
  const { data, error } = await supabase.rpc('fn_mtt_gui_ph_ds', { p_lop: lopId, p_tuan: tuan })
  if (error) throw error
  return data as MttGuiLop
}
// đánh dấu (gui=true) / bỏ dấu (gui=false) — trả dấu hiện tại để vá tại chỗ (null = chưa gửi)
export async function mttGuiPhDanhDau(hsId: string, mon: string, tuan: string, gui: boolean): Promise<{ gui_at: string; gui_boi: string } | null> {
  const { data, error } = await supabase.rpc('fn_mtt_gui_ph_danh_dau', { p_hs: hsId, p_mon: mon, p_tuan: tuan, p_gui: gui })
  if (error) throw error
  return (data ?? null) as { gui_at: string; gui_boi: string } | null
}
