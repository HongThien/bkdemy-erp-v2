// CHUYÊN ĐỀ HÌNH (Thùy 21/10) — tài liệu loai='chuyen_de', nhanh='hinh', ban_do='moi': Phần → mô hình (Hình–Luyện) → bài kho (trọn ý).
// Ghi qua RPC (mig 202610211633): fn_tl_hl_dat_mo_hinh · fn_tl_hl_dat_bai; đọc 1 lần fn_tl_hl_noi_dung (builder + in).
// Bộ chọn mô hình đọc danh sách thô (chủ đề / nhóm mô hình / mô hình) — không tính gì ở client.
import { supabase } from './supabase'
import type { MapRow } from './kho/api'

export type CdhY = { nhan: string | null; noi_dung: string; dap_an: string | null; loi_giai: string | null; anh_de: string | null; anh_loi_giai: string | null; gia_thiet_them: string | null }
export type CdhBai = { ma_bai: string; id: string | null; de_bai: string | null; gia_thiet_chung: string | null; anh_de: string | null; con_trong_kho: boolean; loai_cau?: string | null; y: CdhY[] }
/** Nội dung bài Hình–Luyện theo danh sách mã (khuôn CdhBai) — sổ tay bài tập: màn soạn + bản in, một lượt gọi (mig 202612071624). */
export async function hlBaiTheoMa(ma: string[]): Promise<CdhBai[]> {
  if (!ma.length) return []
  const { data, error } = await supabase.rpc('fn_hl_bai_theo_ma', { p_ma: ma })
  if (error) throw error
  return (data ?? []) as CdhBai[]
}
export type CdhMoHinh = { phan_id: string; id: string | null; ma: string | null; ten: string | null; gia_thiet: string | null; anh: string | null; con_tren_ban_do: boolean; bai: CdhBai[] }
// khac = khối "Bài chưa có mô hình" (bài chưa gán mô hình / không tự luận) — mig 202610211748
// hoc = phần HỌC của giáo trình Hình (bài học → câu luyện + BTVN) — chuyên đề Hình luôn rỗng
// btvn_luyen = BTVN (về nhà) của từng mô hình phần LUYỆN — giáo trình Hình (Thùy 08/11, mig 202611081611); chuyên đề luôn rỗng
export type CdhBtvnLuyen = { phan_id: string; mo_hinh_id: string; ma: string | null; ten: string | null; bai: CdhBai[] }
export type CdhPhan = { id: string; tieu_de: string | null; thu_tu: number; hoc?: HhBai[]; mo_hinh: CdhMoHinh[]; khac: { phan_id: string; bai: CdhBai[] } | null; btvn_luyen?: CdhBtvnLuyen[] }
export type CdhNoiDung = {
  tai_lieu: { id: string; ten: string; khoi: string; mon: string; nhanh: string | null; loai: string; ban_do: string; cau_hinh: Record<string, unknown>; updated_at: string } | null
  buoi: CdhPhan[]
}

export async function cdhNoiDung(taiLieuId: string, phanId?: string | null): Promise<CdhNoiDung> {
  const { data, error } = await supabase.rpc('fn_tl_hl_noi_dung', { p_tai_lieu: taiLieuId, p_buoi: phanId ?? null })
  if (error) throw error
  return data as CdhNoiDung
}
/** Đặt tập mô hình của 1 phần (thứ tự = mảng). Trả lại phần đó để vá tại chỗ. */
export async function cdhDatMoHinh(taiLieuId: string, phanId: string, moHinhIds: string[]): Promise<CdhPhan> {
  const { data, error } = await supabase.rpc('fn_tl_hl_dat_mo_hinh', { p_tai_lieu: taiLieuId, p_buoi: phanId, p_mo_hinh: moHinhIds })
  if (error) throw error
  return (data as CdhNoiDung).buoi[0]
}
/** BTVN của 1 mô hình trong buổi (giáo trình Hình): thay tập bài về nhà; rỗng ⇒ gỡ. DB chặn bài trùng bài trên lớp cùng buổi. */
export async function cdhDatBtvn(taiLieuId: string, buoiId: string, moHinhId: string, maBai: string[]): Promise<void> {
  const { error } = await supabase.rpc('fn_tl_hl_dat_btvn', { p_tai_lieu: taiLieuId, p_buoi: buoiId, p_mo_hinh: moHinhId, p_ma_bai: maBai })
  if (error) throw error
}
export async function cdhDatBai(phanMoHinhId: string, maBai: string[]): Promise<void> {
  const { error } = await supabase.rpc('fn_tl_hl_dat_bai', { p_phan: phanMoHinhId, p_ma_bai: maBai })
  if (error) throw error
}

// ── Bộ chọn: chủ đề Hình–Luyện của khối → mô hình (tầng nhóm mô hình đã bỏ hẳn 17/11 — spec-ban-do-toan §10.7) ──
export type CdhChonMoHinh = { id: string; ma: string; ten: string; chu_de_id: string | null; thu_tu: number | null }
export type CdhChonChuDe = { id: string; ten: string }
export async function cdhCayChon(khoi: string): Promise<{ chuDe: CdhChonChuDe[]; moHinh: CdhChonMoHinh[] }> {
  const [cd, mh] = await Promise.all([
    supabase.from('dai_bdm_chu_de').select('id, ten').eq('khoi', khoi).eq('nhanh', 'hinh')   /* 27/10: Hình học + luyện gộp 1 chủ đề vùng 'hinh' */.order('thu_tu').limit(100),
    supabase.from('hinh_mo_hinh').select('id, ma, ten, chu_de_id, thu_tu').eq('phan', 'luyen').eq('khoi', khoi).is('neo_baitoan_id', null).eq('la_mo_hinh', true).order('ma')   /* nhánh giả thiết (22/10) cũng neo NULL ⇒ lọc la_mo_hinh */.limit(1000),
  ])
  if (cd.error) throw cd.error
  if (mh.error) throw mh.error
  return { chuDe: (cd.data ?? []) as CdhChonChuDe[], moHinh: (mh.data ?? []) as CdhChonMoHinh[] }
}
/** Mô hình Hình–Luyện của khối dưới dạng HÀNG BẢN ĐỒ (bộ chọn mục tiêu học-trên-giấy — đuổi, Thùy 01/12 "thêm cả mô hình"):
 *  lá = mã GỐC mô hình `MH.nnn` (DB: nhánh 'hinh_mo_hinh', một mô hình = một "dạng" — spec-bo-tro §7.5a), tầng 1 = chủ đề Hình của khối.
 *  Cùng tập với bộ chọn giáo trình (`cdhCayChon`: phần 'luyen', mô hình gốc) — mô hình cũ chưa xếp phần không có bài kho nên không hiện. */
export async function listMoHinhLuyenMap(khoi: string): Promise<MapRow[]> {
  const { chuDe, moHinh } = await cdhCayChon(khoi)
  const viTri = new Map(chuDe.map((c, i) => [c.id, i]))
  const tenCd = new Map(chuDe.map((c) => [c.id, c.ten]))
  const CHUA = '_chua_xep'
  return [...moHinh]
    .sort((a, b) => (viTri.get(a.chu_de_id ?? '') ?? 9999) - (viTri.get(b.chu_de_id ?? '') ?? 9999) || (a.thu_tu ?? 9999) - (b.thu_tu ?? 9999) || a.ma.localeCompare(b.ma))
    .map((m) => {
      const coCd = m.chu_de_id != null && tenCd.has(m.chu_de_id)
      return {
        leafMa: m.ma, khoi,
        t1Ma: coCd ? m.chu_de_id! : CHUA, t1Ten: coCd ? tenCd.get(m.chu_de_id!)! : 'Chưa xếp chủ đề',
        t2Ma: m.ma, t2Ten: m.ten.trim(),
        leafTen: m.ten.trim(), bac: '', mucDo: null,   // độ khó nằm ở BÀI của mô hình, không ở mô hình
      }
    })
}

// ══ GIÁO TRÌNH HÌNH (Thùy 27/10 — mig 202610271757): mỗi buổi thêm phần HỌC = bài học (hinh_hoc_bai) → câu luyện + BTVN ══
// Lưu khuôn 'dang'/'btvn' như giáo trình Hình·Học cũ (bên đọc tài liệu lớp chạy như cũ). Mọi chọn/gợi ý ở DB.
export type HhCau = { ma_cau: string; noi_dung: string | null; anh_de: string | null; loai_cau: string | null; con_trong_kho: boolean }
/** Trường bài nhiều ý (mig 202611091550: bai_y · nhan_y · cau_hoi_y · da_biet) của câu Hình–Học — để khối câu (KhoiCau) gom ý cùng bài liền nhau thành 1 khối.
 *  Chỉ đọc thô theo mã; HhCau từ fn_tl_hl_noi_dung không mang mấy cột này. */
export type HhYMeta = { ma_cau: string; bai_y: string | null; nhan_y: string | null; cau_hoi_y: string | null; da_biet: string | null }
export async function hhYMeta(maCaus: string[]): Promise<Map<string, HhYMeta>> {
  const u = [...new Set(maCaus)].filter(Boolean)
  if (!u.length) return new Map()
  const { data, error } = await supabase.from('hinh_hoc_cau_hoi').select('ma_cau, bai_y, nhan_y, cau_hoi_y, da_biet').in('ma_cau', u).limit(1000)
  if (error) throw error
  return new Map(((data ?? []) as HhYMeta[]).map((r) => [r.ma_cau, r]))
}
export type HhBai = { phan_id: string; ma_bai: string; ten: string | null; hien_lt: boolean; con_trong_kho: boolean; co_ly_thuyet: boolean; caus: HhCau[]; btvn: { phan_id: string; caus: HhCau[] } | null }
export type HhChonBai = { ma_bai: string; ten: string; thu_tu: number; chu_de_id: string | null; chu_de: string | null; so_cau: number; co_ly_thuyet: boolean }
export type HhCauKho = { ma_cau: string; noi_dung: string; anh_de: string | null; loai_cau: string; la_goc: boolean; so_lan_dung: number
  // bài nhiều ý (mig 202611091930): câu = 1 ý của bài HHB… — giao diện chọn gom các ý cùng bài thành 1 thẻ
  bai_y?: string | null; nhan_y?: string | null; cau_hoi_y?: string | null; da_biet?: string | null; loi_dan?: string | null
  // nhãn lọc (Thùy 23/11, mig 202611232047): ma_nhan = mã gốc của BÀI (HHB… / HHC… gốc) · nhan_loc = id các nhãn của bài — chỉ kho luyện trả
  ma_nhan?: string | null; nhan_loc?: string[] }
export async function hhCayChon(khoi: string): Promise<HhChonBai[]> {
  const { data, error } = await supabase.rpc('fn_tl_hh_cay_chon', { p_khoi: khoi })
  if (error) throw error
  return (data ?? []) as HhChonBai[]
}
export async function hhCau(maBai: string): Promise<HhCauKho[]> {
  const { data, error } = await supabase.rpc('fn_tl_hh_cau', { p_bai: maBai })
  if (error) throw error
  return (data ?? []) as HhCauKho[]
}
/** Câu KHO TRÊN LỚP của 1 bài học (mig 202611051603/1610) — bài giảng rồi luyện trên lớp, đúng chuỗi thứ tự của kho. */
export type HhCauLop = Omit<HhCauKho, 'la_goc'> & { vai: 'giang' | 'luyen' }
export async function hhCauLop(maBai: string): Promise<HhCauLop[]> {
  const { data, error } = await supabase.rpc('fn_hh_lop_cua_bai', { p_ma_bai: maBai })
  if (error) throw error
  return (data ?? []) as HhCauLop[]
}
/** Đặt tập bài học của 1 buổi (thứ tự = mảng; bài mới tự gợi ý câu luyện + BTVN). Trả lại buổi để vá tại chỗ. */
export async function hhDatBai(taiLieuId: string, buoiId: string, maBai: string[]): Promise<CdhPhan> {
  const { data, error } = await supabase.rpc('fn_tl_hh_dat_bai', { p_tai_lieu: taiLieuId, p_buoi: buoiId, p_bai: maBai })
  if (error) throw error
  return (data as CdhNoiDung).buoi[0]
}
export async function hhDatCau(phanId: string, maCaus: string[]): Promise<void> {
  const { error } = await supabase.rpc('fn_tl_hh_dat_cau', { p_phan: phanId, p_ma_caus: maCaus })
  if (error) throw error
}
export async function hhGoiY(phanId: string, n: number): Promise<string[]> {
  const { data, error } = await supabase.rpc('fn_tl_hh_goi_y', { p_phan: phanId, p_n: n })
  if (error) throw error
  return (data ?? []) as string[]
}
/** N câu cho BÀI TEST (ET · MT) của 1 bài học Hình (né `tru`) — Kho Test trước, rồi ít dùng nhất (spec-kho-cau-hoi §16); `lop` như goiYDangBai. */
export async function hhGoiYBai(maBai: string, n: number, tru: string[], lop?: string | null): Promise<string[]> {
  const { data, error } = await supabase.rpc('fn_tl_hh_goi_y_bai_uu', { p_bai: maBai, p_n: n, p_tru: tru, p_test: true, p_lop: lop ?? null })
  if (error) throw error
  return (data ?? []) as string[]
}
