// ============================================================================
// sotayBaiTap.ts — SỔ TAY BÀI TẬP (Thùy 02/12, spec-builder §7b, mig 202612021546).
// Sổ tay = tai_lieu(loai='so_tay'), cùng khuôn đề thi: Mục (tai_lieu_phan 'custom') → bài (tai_lieu_cau trỏ ma_cau ở kho).
// Giáo viên đọc đề thi / kho, bấm 📓 trên thẻ câu ⇒ đẩy vào sổ tay. Soạn + in dùng lại màn đề thi (DeThiSoan · DeThiPrintView).
// KHÁC `sotay.ts` (Sổ tay KIẾN THỨC của app HS — lý thuyết theo dạng). Mọi ghi / đếm ở Postgres (fn_so_tay_*); file này chỉ gọi.
// ============================================================================
import { supabase } from './supabase'

export type SoTayMuc = { id: string; tieu_de: string | null; so_bai: number }
export type SoTayDong = { id: string; ten: string; khoi: string; updated_at: string; so_bai: number; da_co: boolean; muc: SoTayMuc[] }

/** Sổ tay của một môn (mới sửa trước). `maCau` có ⇒ môn + KHỐI lấy theo câu đó (chỉ sổ tay đúng khối câu — Thùy 11/12) và mỗi sổ kèm `da_co`.
 *  `khoi` trả về = khối của câu (null = chưa xác định, khi đó DB trả mọi sổ của môn). */
export async function listSoTay(o: { mon?: string | null; khoi?: string | null; maCau?: string | null }): Promise<{ mon: string; khoi: string | null; so_tay: SoTayDong[] }> {
  const { data, error } = await supabase.rpc('fn_so_tay_ds', { p_mon: o.mon ?? null, p_khoi: o.khoi ?? null, p_ma: o.maCau ?? null })
  if (error) throw error
  return data as { mon: string; khoi: string | null; so_tay: SoTayDong[] }
}
export async function taoSoTay(ten: string, mon: string, khoi: string): Promise<string> {
  const { data, error } = await supabase.rpc('fn_so_tay_tao', { p_ten: ten, p_mon: mon, p_khoi: khoi })
  if (error) throw error
  return data as string
}
export type KetQuaDay = { phan_id: string; them: string[]; trung: string[]; loi: { ma: string; loi: string }[] }
/** Đẩy bài vào sổ tay. Mục: `phanId` › `mucMoi` (tạo mục) › mục cuối của sổ. `tuDe` = đề đang đọc — để bài nhiều ý đi cả bài. */
export async function dayVaoSoTay(soTayId: string, maCau: string[], o: { phanId?: string | null; mucMoi?: string | null; tuDe?: string | null } = {}): Promise<KetQuaDay> {
  const { data, error } = await supabase.rpc('fn_so_tay_them', { p_so_tay: soTayId, p_ma: maCau, p_phan: o.phanId ?? null, p_muc_moi: o.mucMoi ?? null, p_tu_de: o.tuDe ?? null })
  if (error) throw error
  return data as KetQuaDay
}
/** Câu nào đang nằm trong sổ tay nào — một lượt cho cả danh sách đang hiện (màn đọc đề). */
export async function soTayCuaCau(maCau: string[]): Promise<Record<string, string[]>> {
  if (!maCau.length) return {}
  const { data, error } = await supabase.rpc('fn_so_tay_cua_cau', { p_ma: maCau }).limit(5000)
  if (error) throw error
  const out: Record<string, string[]> = {}
  for (const r of (data ?? []) as { ma_cau: string; ten: string }[]) (out[r.ma_cau] ??= []).push(r.ten)
  return out
}
