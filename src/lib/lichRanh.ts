// Lịch rảnh của học sinh + xếp bổ trợ theo lịch của em (spec-van-hanh-trung-tam.md §3.8, Thùy 07/12 — mig 202612071605 + 202612071609).
// Mọi nhãn (bận · chắc rảnh · hay đi · chưa biết) và điều kiện "ca vừa em" tính ở DB; file này chỉ gọi RPC + gõ kiểu (CLAUDE §2.0).
import { supabase } from './supabase'

export type NhanRanh = 'chac' | 'hay' | 'chua' | 'ban'
export type LoaiXep = 'yeu' | 'bu' | 'duoi'
export type LapLich = 'hang_tuan' | 'mot_ngay'
export type KieuLich = 'ranh' | 'ban'
export type NguonLich = 'phu_huynh' | 'hoc_sinh' | 'nhan_su' | 'ph_khi_xep'

// Thời khoá biểu của em trong popup xếp (spec §3.8.11, mig 202612082041). Mỗi THẺ có ba phần Em · Khối · Phòng — màu, đề xuất, thứ tự: DB tính.
//   loai 'ca'    = ca khối đúng môn + khối của em (ca_id = null ⇒ ca DỰ KIẾN chiếu từ Lịch khối — xếp thì DB sinh ca trước)
//   loai 'rieng' = khung em ghi RẢNH mà Lịch khối không có ca nào vừa em nằm trong ⇒ xếp lịch riêng (form gõ tay, điền sẵn)
export type PhongTrong = { phong: string; tu: string; den: string }
export type TheLich = {
  loai: 'ca' | 'rieng'; ca_id: string | null; lich_truc_id: string | null; ranh_id: string | null
  ngay: string; thu: number; gio_bat_dau: string; gio_ket_thuc: string; phut: number
  phong: string | null; nguoi: string | null; don_vi: number | null; con: number | null; can: number | null
  nhan: NhanRanh; ly_do: string | null; di_1_lan: boolean          // phần Em
  khoi_ok: boolean; khoi_ly_do: string | null                       // phần Khối
  phong_ok: boolean; phong_trong: PhongTrong[]                      // phần Phòng (phong_trong chỉ có ở thẻ 'rieng')
  de_xuat: boolean; nen_goi: boolean; hang: number
}
// Lịch cố định của em chiếu lên từng ngày: lớp đang học · buổi đã xếp · khung bận đã ghi.
export type DongCoDinh = { ngay: string; gio_tu: string; gio_den: string; loai: 'hoc' | 'da_xep' | 'ban'; chu: string }
export type NgayLich = { ngay: string; thu: number; qua: boolean; hom_nay: boolean }
export type LichCuaEm = {
  can: { don_vi: number; trong_so: number; khoi: string | null }
  tu: string; den: string; hom_nay: string
  ngay: NgayLich[]; the: TheLich[]; co_dinh: DongCoDinh[]
}
export type KetQuaXep = { buoi_hoc_id: string; bhh_id: string; don_vi: number; nguoi_day_tg: string | null; ca_id: string }

export type DongLich = { id: string; lap: LapLich; thu: number | null; ngay: string | null; gio_tu: string; gio_den: string; kieu: KieuLich; nguon: NguonLich; ghi_chu: string; nguoi: string | null; tao_at: string }
export type DongTkb = { thu: number; gio_tu: string; gio_den: string; lop: string; mon: string }
export type DongLichSu = { thu: number; gio_tu: string; gio_den: string; so_co_mat: number; so_vang: number; lan_cuoi: string | null; nhan: 'hay' | 'mot_lan' }
export type LichRanh = { so: DongLich[]; tkb: DongTkb[]; lich_su: DongLichSu[]; tinh_luc: string | null }

export const THU_NGAN: Record<number, string> = { 2: 'T2', 3: 'T3', 4: 'T4', 5: 'T5', 6: 'T6', 7: 'T7', 8: 'CN' }
export const NGUON_TEN: Record<NguonLich, string> = { phu_huynh: 'Phụ huynh báo', hoc_sinh: 'Học sinh báo', nhan_su: 'Nhân sự biết', ph_khi_xep: 'PH báo lúc xếp' }
export const NHAN_TEN: Record<NhanRanh, string> = { chac: '✅ Chắc rảnh', hay: '🟢 Hay đi', chua: '⚪ Chưa biết', ban: '⛔ Bận' }
export const NHAN_CLS: Record<NhanRanh, string> = {
  chac: 'border-emerald-300 bg-emerald-50 text-emerald-700',
  hay: 'border-lime-300 bg-lime-50 text-lime-700',
  chua: 'border-slate-200 bg-slate-50 text-slate-500',
  ban: 'border-rose-200 bg-rose-50 text-rose-700',
}

// Thứ theo quy ước TKB (2…7, Chủ nhật = 8) của 'YYYY-MM-DD' — tính trên thành phần ngày, không qua múi giờ (CLAUDE §2).
export function thuSoCuaNgay(ngay: string): number {
  const [y, m, d] = ngay.split('-').map(Number)
  const g = new Date(Date.UTC(y, m - 1, d)).getUTCDay()
  return g === 0 ? 8 : g + 1
}

export async function lichCuaEm(hsId: string, mon: string, loai: LoaiXep, refId: string): Promise<LichCuaEm> {
  const { data, error } = await supabase.rpc('fn_hs_lich_cua_em', { p_hs: hsId, p_mon: mon, p_loai: loai, p_ref: refId })
  if (error) throw error
  return data as LichCuaEm
}
// Xếp em vào một ca đề xuất — đi đúng đường ghi của Lịch phòng (fn_ca_bo_tro_xep); ca dự kiến thì DB sinh ca của ngày đó trước.
export async function xepTheoLich(hsId: string, loai: LoaiXep, refId: string, ca: Pick<TheLich, 'ca_id' | 'lich_truc_id' | 'ngay'>): Promise<KetQuaXep> {
  const { data, error } = await supabase.rpc('fn_hs_lich_xep', { p_hs: hsId, p_loai: loai, p_ref: refId, p_ca: ca.ca_id, p_lich_truc: ca.ca_id ? null : ca.lich_truc_id, p_ngay: ca.ca_id ? null : ca.ngay })
  if (error) throw error
  return data as KetQuaXep
}
export async function lichRanh(hsId: string): Promise<LichRanh> {
  const { data, error } = await supabase.rpc('fn_hs_lich_ranh', { p_hs: hsId })
  if (error) throw error
  return data as LichRanh
}
export async function ghiLichRanh(hsId: string, d: { lap: LapLich; thu?: number | null; ngay?: string | null; gio_tu: string; gio_den: string; kieu: KieuLich; nguon: NguonLich; ghi_chu?: string }): Promise<DongLich & { trung: boolean }> {
  const { data, error } = await supabase.rpc('fn_hs_lich_ranh_ghi', {
    p_hs: hsId, p_lap: d.lap, p_thu: d.lap === 'hang_tuan' ? d.thu ?? null : null, p_ngay: d.lap === 'mot_ngay' ? d.ngay ?? null : null,
    p_tu: d.gio_tu, p_den: d.gio_den, p_kieu: d.kieu, p_nguon: d.nguon, p_ghi_chu: d.ghi_chu ?? '',
  })
  if (error) throw error
  return data as DongLich & { trung: boolean }
}
// Nhãn lịch rảnh của MỘT em với các buổi có sẵn (tab "Chọn buổi có sẵn" của Bù · Đuổi). Buổi chưa đủ giờ ⇒ không có trong kết quả.
export type NhanBuoi = { nhan: NhanRanh; ly_do: string }
export async function nhanBuoiCoSan(hsId: string, buoiIds: string[]): Promise<Record<string, NhanBuoi>> {
  if (!buoiIds.length) return {}
  const { data, error } = await supabase.rpc('fn_hs_ranh_nhan_buoi', { p_hs: hsId, p_buoi: buoiIds.slice(0, 80) })
  if (error) throw error
  const out: Record<string, NhanBuoi> = {}
  for (const r of (data ?? []) as { buoi_id: string; nhan: NhanRanh; ly_do: string }[]) out[r.buoi_id] = { nhan: r.nhan, ly_do: r.ly_do }
  return out
}
// Số theo dõi sau khi bật (spec §3.8.9) — gọi khi người bấm xem.
export type TheoDoiLichRanh = {
  so_ngay: number; tu: string
  so: { dong: number; em: number; theo_nguon: { nguon: NguonLich; kieu: KieuLich; n: number }[] }
  lich_su: { em_co_khung: number; em_hay_di: number; tinh_luc: string | null }
  xep: { de_xuat: number; lich_phong: number; go_tay: number }
  theo_nhan: { nhan: NhanRanh; xep: number; da_diem_danh: number; vang: number }[]
}
export async function theoDoiLichRanh(soNgay = 30): Promise<TheoDoiLichRanh> {
  const { data, error } = await supabase.rpc('fn_hs_lich_ranh_theo_doi', { p_so_ngay: soNgay })
  if (error) throw error
  return data as TheoDoiLichRanh
}
export async function dongLichRanh(id: string): Promise<{ id: string; dong_at: string }> {
  const { data, error } = await supabase.rpc('fn_hs_lich_ranh_dong', { p_id: id })
  if (error) throw error
  return data as { id: string; dong_at: string }
}
