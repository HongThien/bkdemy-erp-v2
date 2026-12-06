// TAG TRÊN CÂU KHO (Thùy 05/12, spec-kho-cau-hoi.md §17): ⭐ Standard (câu rất hay, chọn trước) · 🔁 Giải lại · 🖼 Vẽ lại hình.
// ⭐ = dấu ở bảng kho_cau_tag, gắn ở mã gốc HỌ (bản sao hưởng theo); có cả Kho trên lớp. 🔁 / 🖼 = một nhận xét "[Giải lại]" /
// "[Vẽ lại hình]" trong hàng ✎ Cần sửa (kho_nhan_xet) — tag bật = nhận xét chưa xử lý; Claude sửa xong là tag tự tắt, trưởng khối hậu kiểm.
// Gắn / gỡ: trưởng khối đúng khối trở lên (DB kiểm, từ chối riêng từng câu kèm lý do). Mọi đọc / ghi qua RPC (CLAUDE.md §2.0).
import { supabase } from '../supabase'

/** Kho thật của tag (để gọi hàm ghi). */
export type KhoTag = 'dai' | 'hgt' | 'hinh_hoc' | 'hinh_luyen' | 'dai_lop' | 'hinh_hoc_lop'
/** Kho của popup khi hỏi dấu: `toan` = câu Đại hoặc Hình giải tích · `lop` = Kho trên lớp (LOP… / HHL…) — DB tự tìm bảng. */
export type KhoHoiTag = 'toan' | 'hinh_hoc' | 'hinh_luyen' | 'lop'
export type LoaiLamLai = 'giai_lai' | 've_lai'

export type NhanXetCho = { id: number; ma: string; at: string; nguoi_ten: string | null; ghi_chu: string }
export type NhanXetXong = { id: number; ma: string; ket_qua: 'da_sua' | 'khong_sua'; xu_ly: string; boi: 'claude' | 'nguoi'; xu_ly_at: string }
/** cho = đang chờ Claude (tag đang bật) · xong = bản xử lý mới nhất chưa hậu kiểm (da_sua = đã sửa · khong_sua = Claude không sửa, kèm lý do). */
export type TrangThaiLamLai = { cho: NhanXetCho[]; xong: NhanXetXong[] }
export type DauTag = {
  kho: KhoTag; standard: boolean; duoc_sua: boolean
  loi: string | null                     // vì sao chưa gắn ⭐ được (NULL = được)
  giai_lai: TrangThaiLamLai | null       // NULL ở Kho trên lớp
  ve_lai: TrangThaiLamLai | null
}
export type KetQuaTag = { ok: { ma: string; goc?: string; so?: number }[]; loi: { ma: string; loi: string }[] }

/** Dấu ⭐ / 🔁 / 🖼 của MỘT trang câu đang hiện (≤ 500 mã) — một lượt gọi. */
export async function dauTag(kho: KhoHoiTag, ma: string[]): Promise<Map<string, DauTag>> {
  const { data, error } = await supabase.rpc('fn_kho_tag_cua_ma', { p_kho: kho, p_ma: ma.slice(0, 500) }).limit(500)
  if (error) throw error
  return new Map(((data ?? []) as (DauTag & { ma: string })[]).map(({ ma: m, ...d }) => [m, d]))
}
/** Gắn (bat = true) / gỡ ⭐ Standard. */
export async function ganStandard(kho: KhoTag, ma: string[], bat: boolean): Promise<KetQuaTag> {
  const { data, error } = await supabase.rpc('fn_kho_tag_gan', { p_kho: kho, p_ma: ma, p_tag: 'standard', p_bat: bat })
  if (error) throw error
  return data as KetQuaTag
}
/** 🔁 / 🖼: gửi Claude (bat = true, ghi chú tuỳ chọn) hoặc gỡ tag đang chờ (bat = false). `so` = số nhận xét vừa thêm / vừa đóng. */
export async function canLamLai(kho: KhoTag, ma: string[], loai: LoaiLamLai, bat: boolean, ghiChu?: string): Promise<KetQuaTag> {
  const { data, error } = await supabase.rpc('fn_kho_can_lam_lai', { p_kho: kho, p_ma: ma, p_loai: loai, p_bat: bat, p_ghi_chu: ghiChu ?? null })
  if (error) throw error
  return data as KetQuaTag
}
/** ✓ Đã xem — trưởng khối hậu kiểm xong bản Claude sửa (cả 🔁 lẫn 🖼 của câu / bài đó). */
export async function daXemBanSua(kho: KhoTag, ma: string[]): Promise<KetQuaTag> {
  const { data, error } = await supabase.rpc('fn_kho_tag_da_xem', { p_kho: kho, p_ma: ma })
  if (error) throw error
  return data as KetQuaTag
}
/** Số câu mang từng tag của MỘT nút — thanh lọc Tag của popup 📚 (`toan`: dạng bài / nhóm · `hinh_hoc`: bài học). */
export async function demTagNut(kho: 'toan' | 'hinh_hoc', loai: 'dang_bai' | 'nhom', id: string): Promise<{ standard: number; giai_lai: number; ve_lai: number }> {
  const { data, error } = await supabase.rpc('fn_kho_tag_dem_nut', { p_kho: kho, p_loai: loai, p_id: id })
  if (error) throw error
  return data as { standard: number; giai_lai: number; ve_lai: number }
}

// ⇄ CHUYỂN KHO giữa Kho trên lớp · Kho bài tập · Kho Test (§17.4 — đợt T3). `kho` = kho NGUỒN (mã tag); đích Trên lớp phải kèm vai.
// Bài tập ⇄ Test giữ mã (ma_moi rỗng); các đường khác câu nhận mã mới, câu cũ vào kho rác. Câu vướng bị từ chối riêng kèm lý do.
export type DichKho = 'bai_tap' | 'test' | 'lop'
export type KetQuaChuyen = { ok: { ma: string; ma_moi: string[] }[]; loi: { ma: string; loi: string }[] }
export async function chuyenKho3(kho: KhoTag, ma: string[], dich: DichKho, vai?: 'giang' | 'luyen'): Promise<KetQuaChuyen> {
  const { data, error } = await supabase.rpc('fn_kho_cau_chuyen_3kho', { p_kho: kho, p_ma: ma, p_dich: dich, p_vai: vai ?? null })
  if (error) throw error
  return data as KetQuaChuyen
}
