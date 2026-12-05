// KHO TEST (Thùy 01/12 + 05/12, spec-kho-cau-hoi.md §16): kho thứ ba của mỗi dạng bài, cạnh Kho trên lớp (giảng) và Kho bài tập (luyện).
// Không phải bảng câu riêng — là DẤU trên câu đang ở kho bài tập (bảng kho_test_cau). Hai nguồn dấu: 'chon' = trưởng khối trở lên chọn
// (cả họ gốc–bản sao là câu test) · 'bai_test' = câu tự rơi vào vì đã nằm trong một bài test (chỉ đúng câu đã thi).
// Mọi đọc / ghi qua RPC (CLAUDE.md §2.0) — quyền, điều kiện vào kho, quy mã câu → đơn vị đều ở DB. Rẽ theo kho DUY NHẤT ở NUT_KHO (§1.6).
import { supabase } from '../supabase'

export type KhoTest = 'dai' | 'hgt' | 'hinh_hoc' | 'hinh_luyen'
/** Nút bản đồ mở được popup Kho Test: dạng bài (Đại · Hình giải tích) · bài học Hình–Học · mô hình Hình–Luyện. */
export type NutTest = 'dang_bai' | 'bai_hoc' | 'mo_hinh'
/** Kho của popup kho bài tập khi hỏi dấu: `toan` = câu Đại hoặc Hình giải tích (DB tự tìm bảng). */
export type KhoHoiDau = 'toan' | 'hinh_hoc' | 'hinh_luyen'

export type YTest = { nhan: string | null; noi_dung: string | null; dap_an: string | null; loi_giai: string | null; anh_de: string | null; anh_loi_giai: string | null }
export type CauTest = {
  ma_cau: string; loai_cau: string | null; noi_dung: string | null; lua_chon: string[] | null; menh_de: { noi_dung?: string; dap_an?: string }[] | null
  dap_an: string | null; loi_giai: string | null; anh_de: string | null; anh_dap_an: string | null; kho_chuan?: boolean
  la_goc: boolean; goc: string; don_vi: string
  bai_y?: string | null; nhan_y?: string | null; cau_hoi_y?: string | null; da_biet?: string | null; loi_dan?: string | null   // Hình–Học bài nhiều ý
  gia_thiet_chung?: string | null; y?: YTest[]                                                                             // Hình–Luyện
  chon_at: string | null; chon_boi: string | null; thi_at: string | null; thi_tai_lieu: string | null; so_lan_dung: number
}
export type KhoTestCuaNut = { kho: KhoTest; khoi: string; duoc_sua: boolean; cau: CauTest[] }
export type KetQuaGan = { ok: { ma: string; goc: string }[]; loi: { ma: string; loi: string }[] }
export type DauTest = { kho: KhoTest; chon: boolean; bai_test: boolean; duoc_sua: boolean; loi: string | null }
export type DemTest = { so: number; so_chon: number }

/** Câu của Kho Test của MỘT nút bản đồ (popup 🎯 Kho Test). */
export async function khoTestCuaNut(loai: NutTest, id: string): Promise<KhoTestCuaNut> {
  const { data, error } = await supabase.rpc('fn_kho_test_cua_nut', { p_loai: loai, p_id: id })
  if (error) throw error
  return data as KhoTestCuaNut
}
/** Cho vào (bat = true) / bỏ ra khỏi Kho Test. Bài nào vướng thì DB từ chối riêng bài đó, kèm lý do. */
export async function ganKhoTest(kho: KhoTest, ma: string[], bat: boolean): Promise<KetQuaGan> {
  const { data, error } = await supabase.rpc('fn_kho_test_gan', { p_kho: kho, p_ma: ma, p_bat: bat })
  if (error) throw error
  return data as KetQuaGan
}
/** Số đơn vị Kho Test theo nút bản đồ của MỘT khối — khoá `${kho}:${nút}` (nút = id dạng bài · mã bài học · id mô hình). */
export async function demKhoTest(mon: string, khoi: string): Promise<Map<string, DemTest>> {
  // trần 800: khối đông nhất có ~260 nút (K6 230 dạng bài · K8T 186 + 21 bài học — đo 05/12); mỗi nút tối đa một dòng
  const { data, error } = await supabase.rpc('fn_kho_test_dem', { p_mon: mon, p_khoi: khoi }).limit(800)
  if (error) throw error
  return new Map(((data ?? []) as { kho: string; nut: string; so: number; so_chon: number }[]).map((r) => [`${r.kho}:${r.nut}`, { so: Number(r.so), so_chon: Number(r.so_chon) }]))
}
/** Số Kho Test của một dạng bài Toán — dạng bài vùng Đại hoặc Hình giải tích (một dạng bài chỉ ở một vùng). */
export const demCuaDangBai = (m: Map<string, DemTest>, id: string): DemTest | undefined => m.get(`dai:${id}`) ?? m.get(`hgt:${id}`)
/** Dấu Kho Test của các câu đang hiện (popup kho bài tập, hàng câu ET, hộp ✎ Chọn) — DB nhận ≤ 500 mã một lượt ⇒ chia lượt. */
export async function dauKhoTest(kho: KhoHoiDau, ma: string[]): Promise<Map<string, DauTest>> {
  const ra = new Map<string, DauTest>()
  for (let i = 0; i < ma.length; i += 500) {
    const { data, error } = await supabase.rpc('fn_kho_test_cua_ma', { p_kho: kho, p_ma: ma.slice(i, i + 500) }).limit(500)
    if (error) throw error
    for (const { ma: m, ...r } of (data ?? []) as (DauTest & { ma: string })[]) ra.set(m, r)
  }
  return ra
}
/** Câu này đang ở Kho Test (bất kể nguồn). */
export const laCauTest = (d: DauTest | undefined): boolean => !!d && (d.chon || d.bai_test)
/** Một dòng nguồn để hiện: "Thùy chọn 01/12" · "từ bài test: ET 7A1 · 12/11". */
export function nguonTest(c: Pick<CauTest, 'chon_at' | 'chon_boi' | 'thi_at' | 'thi_tai_lieu'>): string[] {
  const ngay = (s: string | null) => (s ? new Date(s).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', timeZone: 'Asia/Ho_Chi_Minh' }) : '')
  const ra: string[] = []
  if (c.chon_at) ra.push(`${c.chon_boi ?? 'trưởng khối'} chọn ${ngay(c.chon_at)}`)
  if (c.thi_at) ra.push(`từ bài test${c.thi_tai_lieu ? `: ${c.thi_tai_lieu}` : ''} · ${ngay(c.thi_at)}`)
  return ra
}
