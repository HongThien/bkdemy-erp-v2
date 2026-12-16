// Bản đồ MỚI (nháp). spec-ban-do-4-tang.md §0 + §9.0 · mig 202610081147.
// VÙNG KIẾN THỨC (Đại · Hình giải tích · Hình — mig 202610121613/202610121621) là thuộc tính của CHỦ ĐỀ, đổi được sau khi tạo.
// Phần đụng CÂU (gán câu, đối ứng dạng cũ) hiện chỉ có cho Đại ('toan'); hgt/hinh soạn cấu trúc 4 tầng + lý thuyết/ví dụ.
// CEO soạn 4 tầng trên bản nháp (chia tầng · lý thuyết · ví dụ · mô tả); bản đồ đang chạy KHÔNG bị đụng.
// Cây đọc 1 lần qua RPC fn_bdm_cay (đếm/ghép ở DB, §2.0). Ghi = CRUD dòng đơn + RPC chuyển/sắp xếp/nâng/hạ.
import { supabase } from '../supabase'
import type { LyThuyet, CauHoi } from './api'
import type { LyThuyetApi } from '../../screens/kho/branches'

// ⭐ MÔN (Thùy 29/10 — KHTN có bản đồ mới riêng, mig 202610291707/1712): mỗi môn một bộ bảng + hàm (§1.6 bảng riêng), dispatch qua
// ĐÚNG 1 registry này. Màn BanDoMoi đặt môn đang soạn (datMonBdm); mọi hàm dưới đọc/ghi đúng bộ của môn đó.
// coVung = chủ đề có cột "vùng" (Đại · HGT · Hình) — KHTN một vùng.
export type BdmMon = 'Toán' | 'KHTN' | 'Vật lý' | 'Hóa học'
// aiDuyet = luồng AI xếp câu (Duyệt kho · Đề xuất · Thiếu dạng · Chưa khớp · Đúng/Sai) · khoLop = kho trên lớp · mastery = công tắc mastery
// khoTest = KHO TEST (Thùy 01/12 + 05/12, spec-kho-cau-hoi §16): nút 🎯 + dấu ★ ở popup kho bài tập; DB đã mở cho kho dai · hgt · hinh_hoc · hinh_luyen
// chuaPhan = hiện "⚠ n câu chưa gán dạng bài · gán →" ở nhóm/chuyên đề (KHTN: câu không cụm sau chuyển 29/10)
// chonQuaCay = chuyển câu sang dạng bài khác: chọn thẳng trên cây đang mở (Toán dùng DangPickerOne — nhiều khối, bản đồ cũ)
// taiLieu = đã nối giáo trình / ET theo bản đồ mới (DB fn_tl_bdm_* có nhánh của môn) — môn mới bật khi DB đã nối, không thì cây chọn ra Toán
// nhanhTl = p_nhanh của cây chọn giáo trình / ET (fn_tl_bdm_cay_chon, mig 202611031655) cho vùng chính của môn
export const BDM_MON: Record<BdmMon, { bang: string; ham: string; coVung: boolean; aiDuyet: boolean; khoLop: boolean; khoTest: boolean; mastery: boolean; chuaPhan: boolean; chonQuaCay: boolean; nhanhTl: string; taiLieu: boolean }> = {
  'Toán': { bang: 'dai_bdm_', ham: 'fn_bdm_', coVung: true, aiDuyet: true, khoLop: true, khoTest: true, mastery: true, chuaPhan: false, chonQuaCay: false, nhanhTl: 'toan', taiLieu: true },
  'KHTN': { bang: 'khtn_bdm_', ham: 'fn_khtn_bdm_', coVung: false, aiDuyet: true, khoLop: false, khoTest: false, mastery: false, chuaPhan: true, chonQuaCay: true, nhanhTl: 'khtn', taiLieu: true },
  'Vật lý': { bang: 'vatly_bdm_', ham: 'fn_vatly_bdm_', coVung: false, aiDuyet: true, khoLop: false, khoTest: false, mastery: false, chuaPhan: true, chonQuaCay: true, nhanhTl: 'vatly', taiLieu: true },
  'Hóa học': { bang: 'hoahoc_bdm_', ham: 'fn_hoahoc_bdm_', coVung: false, aiDuyet: true, khoLop: false, khoTest: false, mastery: false, chuaPhan: true, chonQuaCay: true, nhanhTl: 'hoahoc', taiLieu: true },
}
export const BDM_DS_MON = Object.keys(BDM_MON) as BdmMon[]
// Bảng câu GỐC của môn (popup Kho › ✎ Sửa — Thùy 08/11). Toán có 2 nhánh (Đại · Hình giải tích), mã câu không trùng giữa 2 bảng.
const BANG_CAU_GOC: Record<BdmMon, string[]> = { 'Toán': ['dai_cau_hoi', 'hgt_cau_hoi'], 'KHTN': ['khtn_cau_hoi'], 'Vật lý': ['vatly_cau_hoi'], 'Hóa học': ['hoahoc_cau_hoi'] }
/** Nguyên dòng câu ở bảng gốc để mở màn sửa có sẵn (CauModal / DungSaiModal). `bang` = ép bảng (vd Hình–Học: hinh_hoc_cau_hoi). */
export async function layCauDeSua(maCau: string, bang?: string): Promise<{ cau: CauHoi; tbl: string }> {
  for (const tbl of bang ? [bang] : BANG_CAU_GOC[monBdm]) {
    const { data, error } = await supabase.from(tbl).select('*').eq('ma_cau', maCau).maybeSingle()
    if (error) loi(error)
    if (data) return { cau: data as CauHoi, tbl }
  }
  throw new Error(`Không thấy câu ${maCau} ở kho gốc`)
}
/** Cờ của môn tài liệu (giáo trình / ET); môn chưa có bản đồ mới ⇒ null. */
export const bdmCuaMon = (mon: string | null | undefined) => (mon && mon in BDM_MON ? BDM_MON[mon as BdmMon] : null)
/** p_nhanh của cây chọn nhóm (fn_tl_bdm_cay_chon) cho MỘT giáo trình — chuyên đề HGT có nhánh riêng. Một chỗ cho builder + Giáo trình tuần. */
export const nhanhCayChon = (mon: string | null | undefined, nhanh: string | null | undefined) =>
  nhanh === 'hinh_gt' ? 'hgt' : bdmCuaMon(mon)?.nhanhTl ?? 'toan'
export const tinhNangBdm = () => BDM_MON[monBdm]
let monBdm: BdmMon = 'Toán'
export function datMonBdm(m: BdmMon): void { monBdm = m }
export const layMonBdm = (): BdmMon => monBdm
const T = (x: string) => BDM_MON[monBdm].bang + x
const F = (x: string) => BDM_MON[monBdm].ham + x

// so = số thứ tự hệ tự đánh (tính ở DB): chuyên đề trái→phải · nhóm theo tiền đề (chiều sâu, trái trước) · dạng bài trên→dưới
// dang_cu = dạng cũ (bản đồ đang chạy) CEO gắn vào đích này · chua_gan = số câu (kể cả bản sao) chưa ra được dạng bài
export type BdmDangCuRef = { ma: string; ten: string }
// MCQ (mig 202612081711, tính ở DB trong cây): so_mcq = câu trắc nghiệm gốc hoặc có form trắc nghiệm ĐÃ duyệt · mcq_cho = câu có form còn chờ duyệt ·
// pt_mcq = % so_mcq / so_cau (null khi chưa có câu). Ở nhóm = cộng các dạng bài của nhóm. Màn chỉ HIỆN, không tự tính.
export type BdmSoMcq = { so_cau?: number; so_mcq?: number; mcq_cho?: number; pt_mcq?: number | null }
export type BdmDangBai = BdmSoMcq & { id: string; ten: string; mo_ta: string; thu_tu: number; so: number; co_ly_thuyet: boolean; co_vi_du: boolean; so_cau: number; dang_cu: BdmDangCuRef[]
  // độ khó 1–5 + hệ tối thiểu S/A/B/C (dạng dành cho hệ đó trở lên) — như dai_ban_do cũ (mig 202611111647); null = chưa đặt
  muc_do: number | null; bac_toi_thieu: string | null }
export type BdmNhom = BdmSoMcq & { id: string; ten: string; mo_ta: string; thu_tu: number; so: number; tang: number; tien_de: string[]; co_ly_thuyet: boolean; dang_cu: BdmDangCuRef[]; chua_gan: number; dang_bai: BdmDangBai[]
  do_kho_tb: number | null; so_co_muc: number }   // TB mức các dạng bài ĐÃ đặt (tính ở DB) · số dạng đã đặt mức
export type BdmO = { chuyen_de_id: string; ten: string; mo_ta: string; thu_tu: number; so: number; so_chu_de: number; cung_co_o: { chu_de_id: string; ten: string; khoi: string }[]; dang_cu: BdmDangCuRef[]; chua_gan: number; nhom: BdmNhom[] }
export type BdmChuDe = { id: string; ten: string; thu_tu: number; nhanh: BdmNhanh; so_ds?: number; o: BdmO[] }
export type BdmChuyenDe = { id: string; ten: string; so_chu_de: number; khoi: string[] }
// tong: tổng hợp khối (dạng cũ CỦA khối) — khối xong khi dang_cu_chua_gan = 0 và cau_chua_gan = 0
export type BdmTong = { dang_cu: number; dang_cu_chua_gan: number; cau_dang_cu_chua_gan: number; cau: number; cau_chua_gan: number }
export type BdmCay = { chu_de: BdmChuDe[]; chuyen_de: BdmChuyenDe[]; so_chu_de_theo_khoi: Record<string, number>; tong: BdmTong }
export type BdmDangCu = {
  ma: string; ten: string; chu_de: string; chuyen_de: string; so_cau: number; so_cum: number; chua_gan: number
  dich: { id: number; loai: 'dang_bai' | 'nhom' | 'o'; nhan: string }[]
}
export type BdmDich = { dangBai: string } | { nhom: string } | { chuDe: string; chuyenDe: string }
export type BdmCauChuaGan = {
  tong_cau: number; tong_goc: number
  cum: { ma_cum: string; ten: string | null; thu_tu: number; ma_dang_cu: string; so_cau: number }[]
  cau: { ma_cau: string; noi_dung: string; loai_cau: string; anh_de: string | null; ma_cum: string | null; ma_dang_cu: string; so_ban_sao: number }[]
}

// Lỗi Postgres → câu người đọc được (FK chặn xoá khi còn con · ô trùng).
function loi(e: { code?: string; message?: string } | null): never {
  const m = e?.message ?? ''
  if (e?.code === '23503' && m.includes('_bdm_doi_ung_cum')) throw new Error('Dạng bài này đang có cụm cũ được gán — gỡ gán trước.')
  if (e?.code === '23503' && m.includes('_bdm_gan_cau')) throw new Error('Dạng bài này đang có câu được gán — chuyển hoặc gỡ gán trước.')
  if (e?.code === '23503' && m.includes('_bdm_doi_ung')) throw new Error('Còn dạng cũ đang gắn vào đây — gỡ ở ngăn «Bản đồ cũ» hoặc khung chi tiết trước.')
  if (e?.code === '23503') throw new Error('Còn mục con bên trong — chuyển hoặc xoá các mục con trước.')
  if (e?.code === '23505') throw new Error('Đã có sẵn — không thêm trùng.')
  throw new Error(e?.message ?? 'Lỗi không rõ')
}

// Vùng kiến thức của chủ đề — khoá khớp KhoNhanh (api.ts): toan = Đại.
// ⭐ 14/10 (Thùy): 'hinh' tách thành hinh_hoc · hinh_luyen — mỗi vùng một KHUÔN màn (spec-hinh-cay-nhanh §10):
//   bon_tang   = chủ đề → chuyên đề → nhóm → dạng bài (Đại, Hình giải tích — cùng logic)
//   hinh_hoc   = chủ đề (chương) → bài học → bài tập; đo ở bài học; bảng riêng hinh_hoc_*
//   hinh_luyen = chủ đề → mô hình → nhánh → bài (cây nhánh)
//   chon       = 'hinh' cũ, chưa chọn Học/Luyện ⇒ màn hỏi người, KHÔNG tự đoán
// Thêm vùng mới = thêm 1 dòng ở đây; màn BanDoMoi dispatch theo `khuon`, không `if (nhanh === …)` rải rác.
export type BdmNhanh = 'toan' | 'hgt' | 'hinh' | 'hinh_hoc' | 'hinh_luyen'
export type BdmKhuon = 'bon_tang' | 'hinh_hoc' | 'hinh_luyen' | 'chon'
// Thùy 27/10: Hình cùng chương = MỘT chủ đề vùng 'hinh' có 2 phần Học | Luyện (khuôn chọn ở màn, xem PHAN_HINH); vùng chủ đề KHOÁ khi đã
// có nội dung (trigger DB _trg_bdm_chu_de_khoa_vung). hinh_hoc / hinh_luyen = vùng cũ trước khi gộp — DB không cho ghi mới.
export const BDM_NHANH: { id: BdmNhanh; nhan: string; khuon: BdmKhuon; an?: boolean }[] = [
  { id: 'toan', nhan: 'Đại', khuon: 'bon_tang' },
  { id: 'hgt', nhan: 'Hình giải tích', khuon: 'bon_tang' },
  { id: 'hinh', nhan: 'Hình', khuon: 'hinh_hoc' },
  { id: 'hinh_hoc', nhan: 'Hình – Học (cũ)', khuon: 'hinh_hoc', an: true },
  { id: 'hinh_luyen', nhan: 'Hình – Luyện (cũ)', khuon: 'hinh_luyen', an: true },
]
// 2 phần của chủ đề Hình — khuôn màn tương ứng
export const PHAN_HINH: { id: 'hoc' | 'luyen'; nhan: string; khuon: BdmKhuon }[] = [
  { id: 'hoc', nhan: '📖 Học', khuon: 'hinh_hoc' },
  { id: 'luyen', nhan: '🌿 Luyện', khuon: 'hinh_luyen' },
]
export const khuonCuaVung = (nhanh: BdmNhanh): BdmKhuon => BDM_NHANH.find((n) => n.id === nhanh)?.khuon ?? 'bon_tang'
export async function getCay(khoi: string): Promise<BdmCay> {
  const { data, error } = await supabase.rpc(F('cay'), { p_khoi: khoi })
  if (error) loi(error)
  return data as BdmCay
}

// ── Xoá TRỌN GÓI (CEO 08/10): xoá 1 mục = xoá mọi thứ bên dưới; DB chỉ chặn khi bên dưới có câu đã gán ──
export type KqXoa = { nhom: number; dang_bai: number; chuyen_de?: number; xoa_khoi_danh_muc?: boolean }
export async function xoaNhomTronGoi(id: string): Promise<KqXoa> {
  const { data, error } = await supabase.rpc(F('xoa_nhom'), { p_id: id })
  if (error) loi(error)
  return data as KqXoa
}
export async function xoaChuyenDeKhoiChuDe(chuDeId: string, chuyenDeId: string): Promise<KqXoa> {
  const { data, error } = await supabase.rpc(F('xoa_o'), { p_chu_de: chuDeId, p_chuyen_de: chuyenDeId })
  if (error) loi(error)
  return data as KqXoa
}
export async function xoaChuDeTronGoi(id: string): Promise<KqXoa> {
  const { data, error } = await supabase.rpc(F('xoa_chu_de'), { p_id: id })
  if (error) loi(error)
  return data as KqXoa
}

// ── Chủ đề ──
export async function themChuDe(khoi: string, ten: string, nhanh: BdmNhanh = 'toan'): Promise<void> {
  const { error } = await supabase.from(T('chu_de')).insert(BDM_MON[monBdm].coVung ? { khoi, ten: ten.trim(), nhanh } : { khoi, ten: ten.trim() }) // vùng chọn lúc tạo — có nội dung rồi thì khoá
  if (error) loi(error)
}
export async function doiVungChuDe(id: string, nhanh: BdmNhanh): Promise<void> {
  const { error } = await supabase.from(T('chu_de')).update({ nhanh }).eq('id', id)
  if (error) loi(error)
}
export async function suaChuDe(id: string, ten: string): Promise<void> {
  const { error } = await supabase.from(T('chu_de')).update({ ten: ten.trim() }).eq('id', id)
  if (error) loi(error)
}
export async function xoaChuDe(id: string): Promise<void> {
  const { error } = await supabase.from(T('chu_de')).delete().eq('id', id)
  if (error) loi(error)
}

// ── Chuyên đề (dùng chung) + ô ──
export async function themChuyenDeVaoChuDe(chuDeId: string, a: { chuyenDeId?: string; tenMoi?: string }): Promise<void> {
  let id = a.chuyenDeId
  if (!id) {
    const { data, error } = await supabase.from(T('chuyen_de')).insert({ ten: (a.tenMoi ?? '').trim() }).select('id').single()
    if (error) loi(error)
    id = (data as { id: string }).id
  }
  const { error } = await supabase.from(T('o')).insert({ chu_de_id: chuDeId, chuyen_de_id: id })
  if (error) loi(error)
}
export async function suaChuyenDe(id: string, patch: { ten?: string; mo_ta?: string }): Promise<void> {
  const { error } = await supabase.from(T('chuyen_de')).update(patch).eq('id', id)
  if (error) loi(error)
}
export async function goO(chuDeId: string, chuyenDeId: string): Promise<void> {
  const { error } = await supabase.from(T('o')).delete().match({ chu_de_id: chuDeId, chuyen_de_id: chuyenDeId })
  if (error) loi(error)
}
export async function xoaChuyenDe(id: string): Promise<void> {
  const { error } = await supabase.from(T('chuyen_de')).delete().eq('id', id)
  if (error) loi(error)
}

// ── Nhóm bài (tầng 3) ──
export async function themNhom(chuDeId: string, chuyenDeId: string, ten: string): Promise<void> {
  const { error } = await supabase.from(T('nhom')).insert({ chu_de_id: chuDeId, chuyen_de_id: chuyenDeId, ten: ten.trim() })
  if (error) loi(error)
}
export async function suaNhom(id: string, patch: { ten?: string; mo_ta?: string }): Promise<void> {
  const { error } = await supabase.from(T('nhom')).update(patch).eq('id', id)
  if (error) loi(error)
}
export async function xoaNhom(id: string): Promise<void> {
  const { error } = await supabase.from(T('nhom')).delete().eq('id', id)
  if (error) loi(error)
}

// ── Dạng bài (tầng 4) ──
export async function themDangBai(nhomId: string, ten: string): Promise<void> {
  const { error } = await supabase.from(T('dang_bai')).insert({ nhom_id: nhomId, ten: ten.trim() })
  if (error) loi(error)
}
export async function suaDangBai(id: string, patch: { ten?: string; mo_ta?: string; muc_do?: number | null; bac_toi_thieu?: string | null }): Promise<void> {
  const { error } = await supabase.from(T('dang_bai')).update(patch).eq('id', id)
  if (error) loi(error)
}
export async function xoaDangBai(id: string): Promise<void> {
  const { error } = await supabase.from(T('dang_bai')).delete().eq('id', id)
  if (error) loi(error)
}

// ── Tiền đề nhóm bài (đợt này: trong cùng chuyên đề — DB chặn chéo + vòng tròn) ──
export async function themTienDe(nhomHocSau: string, nhomHocTruoc: string): Promise<void> {
  const { error } = await supabase.from(T('nhom_tien_de')).insert({ nhom_id: nhomHocSau, tien_de_nhom_id: nhomHocTruoc })
  if (error) loi(error)
}
export async function goTienDe(nhomHocSau: string, nhomHocTruoc: string): Promise<void> {
  const { error } = await supabase.from(T('nhom_tien_de')).delete().match({ nhom_id: nhomHocSau, tien_de_nhom_id: nhomHocTruoc })
  if (error) loi(error)
}

// ── Đối ứng dạng cũ → bản mới (① dạng bài · ② nhóm · ③ chuyên đề) + gán câu/cụm ──
export async function getDangCu(khoi: string): Promise<BdmDangCu[]> {
  const { data, error } = await supabase.rpc(F('dang_cu'), { p_khoi: khoi })
  if (error) loi(error)
  return (data ?? []) as BdmDangCu[]
}
const cotDich = (d: BdmDich) => ('dangBai' in d ? { dich_dang_bai: d.dangBai } : 'nhom' in d ? { dich_nhom: d.nhom } : { dich_chu_de: d.chuDe, dich_chuyen_de: d.chuyenDe })
export async function ganDangCu(maDangCu: string, d: BdmDich): Promise<void> {
  const { error } = await supabase.from(T('doi_ung')).insert({ ma_dang_cu: maDangCu, ...cotDich(d) })
  if (error) loi(error)
}
export async function goDoiUng(id: number): Promise<void> {
  const { error } = await supabase.from(T('doi_ung')).delete().eq('id', id)
  if (error) loi(error)
}
export async function goDoiUngTheoDich(maDangCu: string, d: BdmDich): Promise<void> {
  const { error } = await supabase.from(T('doi_ung')).delete().match({ ma_dang_cu: maDangCu, ...cotDich(d) })
  if (error) loi(error)
}
export async function getCauChuaGan(d: { nhom: string } | { chuDe: string; chuyenDe: string }, limit = 200, offset = 0): Promise<BdmCauChuaGan> {
  const { data, error } = await supabase.rpc(F('cau_chua_gan'), 'nhom' in d
    ? { p_nhom: d.nhom, p_chu_de: null, p_chuyen_de: null, p_limit: limit, p_offset: offset }
    : { p_nhom: null, p_chu_de: d.chuDe, p_chuyen_de: d.chuyenDe, p_limit: limit, p_offset: offset })
  if (error) loi(error)
  return data as BdmCauChuaGan
}
export async function ganCau(maCauGocs: string[], dangBai: string): Promise<void> {
  const { error } = await supabase.rpc(F('gan_cau'), { p_ma_caus: maCauGocs, p_dang_bai: dangBai, p_nguon: 'nguoi' })
  if (error) loi(error)
}
export async function ganCum(maCum: string, dangBai: string): Promise<void> {
  const { error } = await supabase.rpc(F('gan_cum'), { p_ma_cum: maCum, p_dang_bai: dangBai })
  if (error) loi(error)
}

// ── Chuyển · sắp xếp · nâng · hạ (RPC transactional) ──
export type LoaiSapXep = 'chu_de' | 'o' | 'nhom' | 'dang_bai'
export async function sapXep(loai: LoaiSapXep, ids: string[]): Promise<void> {
  const { error } = await supabase.rpc(F('sap_xep'), { p_loai: loai, p_ids: ids })
  if (error) loi(error)
}
export async function chuyenNhom(id: string, chuDeId: string, chuyenDeId: string, thuTuDich: string[] | null): Promise<void> {
  const { error } = await supabase.rpc(F('chuyen_nhom'), { p_id: id, p_chu_de_id: chuDeId, p_chuyen_de_id: chuyenDeId, p_thu_tu_dich: thuTuDich })
  if (error) loi(error)
}
export async function chuyenDangBai(id: string, nhomId: string, thuTuDich: string[] | null): Promise<void> {
  const { error } = await supabase.rpc(F('chuyen_dang_bai'), { p_id: id, p_nhom_id: nhomId, p_thu_tu_dich: thuTuDich })
  if (error) loi(error)
}
// Gộp chuyên đề X vào Y (thành dùng chung): nhóm, mũi tên, đối ứng đi theo; X biến mất
export async function gopChuyenDe(tu: string, vao: string): Promise<void> {
  const { error } = await supabase.rpc(F('gop_chuyen_de'), { p_tu: tu, p_vao: vao })
  if (error) loi(error)
}
export async function chuyenO(chuDeCu: string, chuyenDeId: string, chuDeMoi: string): Promise<void> {
  const { error } = await supabase.rpc(F('chuyen_o'), { p_chu_de_cu: chuDeCu, p_chuyen_de_id: chuyenDeId, p_chu_de_moi: chuDeMoi })
  if (error) loi(error)
}
export async function nangDangBai(id: string, chuDeId: string, chuyenDeId: string): Promise<void> {
  const { error } = await supabase.rpc(F('nang_dang_bai'), { p_id: id, p_chu_de_id: chuDeId, p_chuyen_de_id: chuyenDeId })
  if (error) loi(error)
}
export async function haNhom(id: string, nhomDich: string): Promise<void> {
  const { error } = await supabase.rpc(F('ha_nhom'), { p_id: id, p_nhom_dich: nhomDich })
  if (error) loi(error)
}

// ── Lý thuyết (nhóm) · Ví dụ (dạng bài) — cùng shape LyThuyetApi để dùng nguyên LyThuyetModal ──
export async function getLyThuyetNhom(id: string): Promise<LyThuyet> {
  const { data, error } = await supabase.from(T('nhom')).select('ly_thuyet, ly_thuyet_file_url, ly_thuyet_ten_file').eq('id', id).single()
  if (error) loi(error)
  const r = data as { ly_thuyet: string; ly_thuyet_file_url: string | null; ly_thuyet_ten_file: string | null }
  return { noi_dung: r.ly_thuyet, file_url: r.ly_thuyet_file_url, ten_file: r.ly_thuyet_ten_file }
}
export async function getViDuDangBai(id: string): Promise<LyThuyet> {
  const { data, error } = await supabase.from(T('dang_bai')).select('vi_du, vi_du_file_url, vi_du_ten_file').eq('id', id).single()
  if (error) loi(error)
  const r = data as { vi_du: string; vi_du_file_url: string | null; vi_du_ten_file: string | null }
  return { noi_dung: r.vi_du, file_url: r.vi_du_file_url, ten_file: r.vi_du_ten_file }
}
export const lyThuyetNhomApi: LyThuyetApi = {
  list: async () => ({}), // LyThuyetModal không gọi list; màn tải đúng 1 nhóm khi mở (getLyThuyetNhom)
  upsert: async (id, noiDung, fileUrl, tenFile) => {
    const { error } = await supabase.from(T('nhom')).update({ ly_thuyet: noiDung, ly_thuyet_file_url: fileUrl, ly_thuyet_ten_file: tenFile }).eq('id', id)
    if (error) loi(error)
  },
  remove: async (id) => {
    const { error } = await supabase.from(T('nhom')).update({ ly_thuyet: '', ly_thuyet_file_url: null, ly_thuyet_ten_file: null }).eq('id', id)
    if (error) loi(error)
  },
}
// Dạng bài (tầng 4) có 2 ô riêng: LÝ THUYẾT + VÍ DỤ (CEO 08/10)
export async function getLyThuyetDangBai(id: string): Promise<LyThuyet> {
  const { data, error } = await supabase.from(T('dang_bai')).select('ly_thuyet, ly_thuyet_file_url, ly_thuyet_ten_file').eq('id', id).single()
  if (error) loi(error)
  const r = data as { ly_thuyet: string; ly_thuyet_file_url: string | null; ly_thuyet_ten_file: string | null }
  return { noi_dung: r.ly_thuyet, file_url: r.ly_thuyet_file_url, ten_file: r.ly_thuyet_ten_file }
}
export const lyThuyetDangBaiApi: LyThuyetApi = {
  list: async () => ({}),
  upsert: async (id, noiDung, fileUrl, tenFile) => {
    const { error } = await supabase.from(T('dang_bai')).update({ ly_thuyet: noiDung, ly_thuyet_file_url: fileUrl, ly_thuyet_ten_file: tenFile }).eq('id', id)
    if (error) loi(error)
  },
  remove: async (id) => {
    const { error } = await supabase.from(T('dang_bai')).update({ ly_thuyet: '', ly_thuyet_file_url: null, ly_thuyet_ten_file: null }).eq('id', id)
    if (error) loi(error)
  },
}
export const viDuDangBaiApi: LyThuyetApi = {
  list: async () => ({}),
  upsert: async (id, noiDung, fileUrl, tenFile) => {
    const { error } = await supabase.from(T('dang_bai')).update({ vi_du: noiDung, vi_du_file_url: fileUrl, vi_du_ten_file: tenFile }).eq('id', id)
    if (error) loi(error)
  },
  remove: async (id) => {
    const { error } = await supabase.from(T('dang_bai')).update({ vi_du: '', vi_du_file_url: null, vi_du_ten_file: null }).eq('id', id)
    if (error) loi(error)
  },
}

// ── Bản đồ mới → KHO: câu của 1 dạng bài / 1 nhóm / rổ "chưa khớp" của 1 chủ đề (mig 202610181756, chỉ đọc) ──
export type KhoCauLoc = 'tat_ca' | 'da_duyet' | 'chua_duyet' | 'kho_chuan'
export type KhoCauRow = {
  tong: number; ma_cau: string; loai_cau: string; noi_dung: string; lua_chon: string[] | null
  menh_de: { noi_dung?: string; dap_an?: string }[] | null; dap_an: string | null; loi_giai: string | null
  anh_de: string | null; anh_dap_an: string | null; da_duyet: boolean; kho_chuan: boolean; kiem_may: string | null
  nguon: string; la_goc: boolean; nguon_gan: string; dang_bai_id: string | null; dang_bai: string | null; ly_do: string | null
  // Hình–Học bài nhiều ý (mig 202611091550): câu là 1 ý của bài HHB… — chỉ kho Hình–Học trả, Đại/HGT để trống
  bai_y?: string | null; nhan_y?: string | null; cau_hoi_y?: string | null; da_biet?: string | null; loi_dan?: string | null
  // Nhãn lọc (Thùy 23/11, mig 202611232047 — chỉ kho của bài học Hình–Học trả): ma_nhan = mã gốc của BÀI mà nhãn bám vào
  // (HHB… / HHC… gốc) · nhan_loc = id các nhãn của bài. Lib: nhanLoc.ts.
  ma_nhan?: string | null; nhan_loc?: string[]
}
// Thùy 27/10 — ngăn 📚 Kho câu: chuyển 1 câu sang dạng bài khác (gán của người; mặc định kèm bản sao của câu gốc) · đưa câu vào
// KHO RÁC (xoa_at, khôi phục ở màn Kho rác). Kho gốc (Đại/HGT) và mọi luật chặn nằm ở DB (fn_bdm_cau_chuyen_dang / fn_bdm_cau_xoa).
export async function chuyenCauSangDang(maCau: string, dangBai: string, caBanSao = true): Promise<{ id: string; ten: string; nhom: string; chu_de: string; so_cau: number }> {
  const { data, error } = await supabase.rpc(F('cau_chuyen_dang'), { p_ma_cau: maCau, p_dang_bai: dangBai, p_ca_ban_sao: caBanSao })
  if (error) loi(error)
  return data as { id: string; ten: string; nhom: string; chu_de: string; so_cau: number }
}
export async function xoaCauKho(maCau: string, caBanSao: boolean): Promise<number> {
  const { data, error } = await supabase.rpc(F('cau_xoa'), { p_ma_cau: maCau, p_ca_ban_sao: caBanSao })
  if (error) loi(error)
  return Number(data ?? 0)
}
export async function getKhoCau(loai: 'dang_bai' | 'nhom' | 'chua_khop' | 'de_xuat' | 'thieu_dang' | 'dung_sai', id: string, loc: KhoCauLoc = 'tat_ca', limit = 40, offset = 0): Promise<KhoCauRow[]> {
  const { data, error } = await supabase.rpc(F('kho_cau'), { p_loai: loai, p_id: id, p_loc: loc, p_limit: limit, p_offset: offset })
  if (error) loi(error)
  return ((data ?? []) as (Omit<KhoCauRow, 'tong'> & { tong: number | string })[]).map((r) => ({ ...r, tong: Number(r.tong) }))
}

// ── Kho câu HÌNH–HỌC (04/11) — cùng hình dạng trả về với Đại để KhoModal dùng chung; bảng hinh_hoc_*, hàm fn_hh_* ──
// `nhan` = id các nhãn lọc đang bật: DB chỉ trả bài mang ĐỦ mọi nhãn đó ("và" — Thùy 23/11); rỗng = không lọc.
export async function getKhoCauHinh(loai: 'dang_bai' | 'dung_sai' | 'de_xuat' | 'chua_khop', id: string, loc: KhoCauLoc = 'tat_ca', limit = 40, offset = 0, nhan: readonly string[] = []): Promise<KhoCauRow[]> {
  const { data, error } = await supabase.rpc('fn_hh_kho_cau', { p_loai: loai, p_id: id, p_loc: loc, p_limit: limit, p_offset: offset, p_nhan: nhan.length ? nhan : null })
  if (error) loi(error)
  return ((data ?? []) as (Omit<KhoCauRow, 'tong'> & { tong: number | string })[]).map((r) => ({ ...r, tong: Number(r.tong) }))
}
// ── Kho câu lọc theo TAG (spec-kho-cau-hoi §17, mig 202612051201): ⭐ Standard · 🔁 chờ giải lại · 🖼 chờ vẽ lại — lọc ở DB rồi mới cắt trang,
// cùng hình dạng trả về + cùng thứ tự với getKhoCau / getKhoCauHinh. Chỉ một dạng bài / một nhóm (Đại, HGT) hoặc một bài học (Hình–Học).
export type KhoCauTagLoc = 'standard' | 'giai_lai' | 've_lai'
export async function getKhoCauTag(loai: 'dang_bai' | 'nhom', id: string, loc: KhoCauLoc, tag: KhoCauTagLoc, limit = 40, offset = 0): Promise<KhoCauRow[]> {
  const { data, error } = await supabase.rpc('fn_bdm_kho_cau_tag', { p_loai: loai, p_id: id, p_loc: loc, p_tag: tag, p_limit: limit, p_offset: offset })
  if (error) loi(error)
  return ((data ?? []) as (Omit<KhoCauRow, 'tong'> & { tong: number | string })[]).map((r) => ({ ...r, tong: Number(r.tong) }))
}
export async function getKhoCauHinhTag(id: string, loc: KhoCauLoc, tag: KhoCauTagLoc, limit = 40, offset = 0, nhan: readonly string[] = []): Promise<KhoCauRow[]> {
  const { data, error } = await supabase.rpc('fn_hh_kho_cau_tag', { p_loai: 'dang_bai', p_id: id, p_loc: loc, p_tag: tag, p_limit: limit, p_offset: offset, p_nhan: nhan.length ? nhan : null })
  if (error) loi(error)
  return ((data ?? []) as (Omit<KhoCauRow, 'tong'> & { tong: number | string })[]).map((r) => ({ ...r, tong: Number(r.tong) }))
}
// Sửa 1 ý của bài nhiều ý (Thùy 28/11): đề ý = lời dẫn (của BÀI, đổi là đổi mọi ý) + đã biết + câu hỏi ý — `noi_dung` do trigger ghép nên KHÔNG ghi thẳng.
export async function suaYCuaBai(a: { maCau: string; baiY: string; cauHoiY: string; daBiet: string | null; dapAn: string | null; loiGiai: string | null; loiDan: string | null }): Promise<void> {
  const { error } = await supabase.from('hinh_hoc_cau_hoi').update({ cau_hoi_y: a.cauHoiY, da_biet: a.daBiet, dap_an: a.dapAn, loi_giai: a.loiGiai }).eq('ma_cau', a.maCau)
  if (error) loi(error)
  if (a.loiDan != null) {   // chỉ gửi khi người dùng đổi lời dẫn
    const { error: e2 } = await supabase.from('hinh_hoc_bai_y').update({ loi_dan: a.loiDan }).eq('ma_bai_y', a.baiY)
    if (e2) loi(e2)
  }
}
// Bài nhiều ý (Thùy 28/11): thêm ý mới (sau ý `sau`, null = cuối) · đổi thứ tự ý. Nhãn a/b/c cấp lại ở DB, mã câu không đổi.
export async function themYVaoBai(baiY: string, cauHoiY: string, daBiet: string | null, sau: string | null): Promise<string> {
  const { data, error } = await supabase.rpc('fn_hh_bai_y_them_y', { p_bai_y: baiY, p_cau_hoi_y: cauHoiY, p_da_biet: daBiet, p_sau: sau })
  if (error) loi(error)
  return data as string
}
export async function doiThuTuYCuaBai(baiY: string, dsMaCau: string[]): Promise<void> {
  const { error } = await supabase.rpc('fn_hh_bai_y_doi_thu_tu', { p_bai_y: baiY, p_ds: dsMaCau })
  if (error) loi(error)
}
// Chuyển CẢ BÀI nhiều ý Hình–Học sang bài học khác (Thùy 16/12): mọi ý + bản sao đi theo, ghi sổ kho_doi_dang_log. Chỉ trưởng khối (khối cũ + khối mới) trở lên.
export async function chuyenBaiYHinhSangBai(baiY: string, maBai: string): Promise<{ id: string; ten: string; nhom: string; chu_de: string; so_cau: number; so_ban_sao: number }> {
  const { data, error } = await supabase.rpc('fn_hh_bai_y_chuyen_dang', { p_bai_y: baiY, p_ma_bai: maBai })
  if (error) loi(error)
  return data as { id: string; ten: string; nhom: string; chu_de: string; so_cau: number; so_ban_sao: number }
}
export async function chuyenCauHinhSangBai(maCau: string, maBai: string, caBanSao = true): Promise<{ id: string; ten: string; nhom: string; chu_de: string; so_cau: number }> {
  const { data, error } = await supabase.rpc('fn_hh_cau_chuyen_dang', { p_ma_cau: maCau, p_ma_bai: maBai, p_ca_ban_sao: caBanSao })
  if (error) loi(error)
  return data as { id: string; ten: string; nhom: string; chu_de: string; so_cau: number }
}
export async function xoaCauHinh(maCau: string, caBanSao: boolean): Promise<number> {
  const { data, error } = await supabase.rpc('fn_hh_cau_xoa', { p_ma_cau: maCau, p_ca_ban_sao: caBanSao })
  if (error) loi(error)
  return Number(data ?? 0)
}
