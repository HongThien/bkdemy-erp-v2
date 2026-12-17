// ============================================================================
// dethi.ts — Đề thi (trường/sở), loai='de_thi'. Đi NGƯỢC giáo trình: đề thật → bóc câu
// đổ vào kho + giữ TỔ HỢP LIÊN KẾT (thứ tự + phần gốc) dùng thẳng (dual-membership, spec §1).
// KHÔNG bảng mới: tái dùng tai_lieu/tai_lieu_phan/tai_lieu_cau. Mỗi PHẦN gốc (Phần I/II…) = 1
// tai_lieu_phan(loai_phan='custom', tieu_de="Phần I…") — pattern y hệt ET (1 phan 'custom' câu-theo-thứ-tự),
// chỉ khác đề thi có NHIỀU phan 'custom' (mỗi phần 1 cái) thay vì 1. getTaiLieuFull đã generic, không cần đổi.
// ============================================================================
import { supabase } from './supabase'
import { listPhan, addPhan, getTaiLieuFull, khoCuaMon, renumberBuoiLop, type TaiLieuPhan } from './tailieu'
import type { CauHoi, MenhDe } from './kho/api'

// Kỳ của đề (Thùy 20/10). Vắng `ky` trong meta ⇒ DB SUY từ tên đề (_de_thi_ky_doan); đặt tay thì thắng.
export type KyDe = 'gk1' | 'ck1' | 'gk2' | 'ck2' | 'khao_sat' | 'khac'
export const KY_DE: { key: KyDe; ten: string }[] = [
  { key: 'gk1', ten: 'Giữa kì I' }, { key: 'ck1', ten: 'Cuối kì I' }, { key: 'gk2', ten: 'Giữa kì II' }, { key: 'ck2', ten: 'Cuối kì II' },
  { key: 'khao_sat', ten: 'Khảo sát' }, { key: 'khac', ten: 'Khác' },
]
export type DeThiMeta = {
  kieu?: 'de_cuong'      // đề cương ôn tập (tab "Đề cương" của Kho đề thi); vắng = đề thi
  ky?: KyDe              // kỳ đặt tay; vắng = suy từ tên đề
  namHoc?: number        // năm học đặt tay (số năm ĐẦU, 2025 = 2025–2026); vắng = DB suy (_de_thi_nam_hoc)
  nguon: string          // trường/sở
  cap: string            // vd 'vao_10', 'thpt_qg' — free text, vocab tái dùng nếu có
  nam: number | null
  thoiGianPhut: number | null
  thangDiem: number
  pdfGocUrl: string | null
}
const EMPTY_META: DeThiMeta = { nguon: '', cap: '', nam: null, thoiGianPhut: null, thangDiem: 10, pdfGocUrl: null }

export type DeThi = {
  id: string; ten: string; khoi: string; mon: string
  loai?: string            // 'de_thi' | 'so_tay' — Sổ tay bài tập dùng lại màn soạn / bản in của đề thi (spec-builder §7b)
  duyet_at?: string | null // dấu "Duyệt đề" (fn_de_thi_duyet) — NULL = chưa duyệt
  file_url?: string | null // link PDF dựng sẵn (máy dựng PDF ghi) — NULL = chưa có link
  cau_hinh: { deThi?: DeThiMeta;[k: string]: unknown }
  created_at?: string; updated_at?: string
}

// PAGE_MOI_NHAT/PAGE_SEARCH — cùng chủ trương "20 gần nhất" 09-10 (§tailieu.ts listAllTaiLieu).
const PAGE_MOI_NHAT = 20
const PAGE_SEARCH = 200
export async function listDeThi(mon?: string, opts?: { before?: string; search?: string }): Promise<DeThi[]> {
  let q = supabase.from('tai_lieu').select('*').eq('loai', 'de_thi').order('created_at', { ascending: false })
  if (mon) q = q.eq('mon', mon)
  const s = opts?.search?.trim()
  if (s) q = q.ilike('ten', `%${s}%`).limit(PAGE_SEARCH)
  else { if (opts?.before) q = q.lt('created_at', opts.before); q = q.limit(PAGE_MOI_NHAT) }
  const { data, error } = await q
  if (error) throw error
  return (data ?? []) as DeThi[]
}
export async function getDeThi(id: string): Promise<DeThi> {
  const { data, error } = await supabase.from('tai_lieu').select('*').eq('id', id).single()
  if (error) throw error
  return data as DeThi
}
export async function createDeThi(input: { ten: string; khoi: string; mon: string }): Promise<DeThi> {
  const { data: { user } } = await supabase.auth.getUser()
  const { data, error } = await supabase.from('tai_lieu').insert({
    loai: 'de_thi', ten: input.ten, khoi: input.khoi, mon: input.mon, created_by: user?.id ?? null,
    cau_hinh: { deThi: EMPTY_META },
  }).select().single()
  if (error) throw error
  return data as DeThi
}
export async function renameDeThi(id: string, ten: string): Promise<void> {
  const { error } = await supabase.from('tai_lieu').update({ ten, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}
export async function deleteDeThi(id: string): Promise<void> {
  const { error } = await supabase.from('tai_lieu').delete().eq('id', id) // cascade phan + cau (KHÔNG xoá câu ở kho — dual-membership)
  if (error) throw error
}
export function deThiMeta(d: Pick<DeThi, 'cau_hinh'>): DeThiMeta { return { ...EMPTY_META, ...(d.cau_hinh?.deThi ?? {}) } }
export async function updateDeThiMeta(id: string, patch: Partial<DeThiMeta>): Promise<void> {
  const { data: cur, error: e0 } = await supabase.from('tai_lieu').select('cau_hinh').eq('id', id).single()
  if (e0) throw e0
  const cauHinh = { ...(cur as { cau_hinh?: Record<string, unknown> }).cau_hinh, deThi: { ...EMPTY_META, ...((cur as any).cau_hinh?.deThi ?? {}), ...patch } }
  const { error } = await supabase.from('tai_lieu').update({ cau_hinh: cauHinh, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}
export async function attachPdfGoc(id: string, url: string): Promise<void> { await updateDeThiMeta(id, { pdfGocUrl: url }) }

// Số dòng kẻ để HS viết của câu TỰ LUẬN trên bản in — `cau_hinh.btvnLinesByCau` (key = ma_cau), CÙNG khoá với ET/MT/BTVN nên
// DeThiPrintView đọc sẵn và bản chép cho lớp (fn gán đề chép nguyên cau_hinh) theo luôn. Chưa đặt ⇒ DONG_TU_LUAN_MAC_DINH.
// Tự luận mặc định 4 dòng; TRẢ LỜI NGẮN mặc định 0 (như trước) nhưng ĐẶT ĐƯỢC — đề giấy hay xếp "Thực hiện phép tính" vào phần
// Tự luận, kho lưu là trả lời ngắn (để app chấm được) mà trên giấy em vẫn cần chỗ trình bày. Trắc nghiệm / Đúng-Sai: không kẻ dòng.
export const DONG_TU_LUAN_MAC_DINH = 4
export const coDongKeDeThi = (loaiCau: string | null | undefined) => loaiCau === 'tu_luan' || loaiCau === 'tra_loi_ngan'
export const dongMacDinhDeThi = (loaiCau: string | null | undefined) => (loaiCau === 'tu_luan' ? DONG_TU_LUAN_MAC_DINH : 0)
// ⭐ Thùy 08/12 (chốt lần 2, cùng ngày): tài liệu của KHO ĐỀ THI — ĐỀ THI và ĐỀ CƯƠNG — KHÔNG có dòng kẻ và KHÔNG có ô đặt dòng
// (đề in riêng, giấy làm bài của học sinh riêng). Bản in bỏ qua cả số dòng đã đặt tay trước đó (`btvnLinesByCau` còn nguyên trong DB,
// không xoá — bản đề gán vào buổi chép cau_hinh vẫn đọc). Bản đề đã gán vào buổi (in qua PrintView) giữ dòng kẻ như cũ.
// ⭐ Thùy 17/12: SỔ TAY cũng KHÔNG có dòng kẻ (sổ tay = bài + cách giải để đọc, không phải phiếu làm bài) và builder sổ tay
// không còn ô đặt dòng (spec-so-tay-kien-thuc.md §5b) ⇒ mọi tài liệu in qua màn đề thi (đề thi · đề cương · sổ tay) đều không kẻ.
export const deKhongKeDong = (_d: { loai?: string | null }): boolean => true
export const dongCuaCauDe = (khongKe: boolean, lines: Record<string, number>, maCau: string, loaiCau: string | null | undefined) =>
  khongKe || !coDongKeDeThi(loaiCau) ? 0 : (lines[maCau] ?? dongMacDinhDeThi(loaiCau))
export function soDongDeThi(d: Pick<DeThi, 'cau_hinh'>): Record<string, number> { return (d.cau_hinh?.btvnLinesByCau ?? {}) as Record<string, number> }
export async function setSoDongDeThi(id: string, patch: Record<string, number>): Promise<void> {
  const { data: cur, error: e0 } = await supabase.from('tai_lieu').select('cau_hinh').eq('id', id).single()
  if (e0) throw e0
  const ch = ((cur as { cau_hinh?: Record<string, unknown> }).cau_hinh ?? {}) as Record<string, unknown>
  const cauHinh = { ...ch, btvnLinesByCau: { ...((ch.btvnLinesByCau as Record<string, number>) ?? {}), ...patch } }
  const { error } = await supabase.from('tai_lieu').update({ cau_hinh: cauHinh, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}
// Cấu hình IN theo câu như builder giáo trình (Thùy 19/10): `colByCau` (2 cột) · `hinhCheDoByCau` (hiện/ô trống/ẩn hình) ·
// `anhMmByCau` + `anhPctByCau` (cỡ ảnh) · `mau`. Đọc lại bản DB rồi trộn ĐÚNG khoá được sửa (không đè meta/số dòng của đề):
// giá trị là object ⇒ trộn vào map cũ (giá trị null ⇒ bỏ khoá đó); còn lại ⇒ đặt thẳng.
export function tronCauHinh<T extends Record<string, unknown>>(goc: T, patch: Record<string, unknown>): T {
  const ch: Record<string, unknown> = { ...goc }
  for (const [k, v] of Object.entries(patch)) {
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      const m = { ...((ch[k] as Record<string, unknown>) ?? {}) }
      for (const [mk, mv] of Object.entries(v as Record<string, unknown>)) { if (mv == null) delete m[mk]; else m[mk] = mv }
      ch[k] = m
    } else ch[k] = v
  }
  return ch as T
}
export async function patchCauHinhDeThi(id: string, patch: Record<string, unknown>): Promise<void> {
  const { data: cur, error: e0 } = await supabase.from('tai_lieu').select('cau_hinh').eq('id', id).single()
  if (e0) throw e0
  const ch = tronCauHinh(((cur as { cau_hinh?: Record<string, unknown> }).cau_hinh ?? {}) as Record<string, unknown>, patch)
  const { error } = await supabase.from('tai_lieu').update({ cau_hinh: ch, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}

// ── PHẦN (Phần I/II…) = tai_lieu_phan loai_phan='custom', mỗi phần giữ CÂU THEO THỨ TỰ GỐC ──
export async function listPhanDeThi(taiLieuId: string): Promise<TaiLieuPhan[]> {
  return (await listPhan(taiLieuId)).filter((p) => p.loai_phan === 'custom')
}
export async function addPhanDeThi(taiLieuId: string, tieuDe: string): Promise<TaiLieuPhan> {
  const phans = await listPhan(taiLieuId)
  const tt = phans.length ? Math.max(...phans.map((p) => p.thu_tu)) + 1 : 0
  return addPhan({ tai_lieu_id: taiLieuId, thu_tu: tt, loai_phan: 'custom', ref_ma: null, tieu_de: tieuDe, noi_dung: null })
}

// Câu của đề thi ĐÚNG THỨ TỰ GỐC (mọi phần, theo thu_tu phần rồi thu_tu câu) — dùng cho in + phát hành online.
export async function getDeThiCaus(taiLieuId: string): Promise<CauHoi[]> {
  const full = await getTaiLieuFull(taiLieuId)
  return full.phans.filter((p) => p.loai_phan === 'custom').flatMap((p) => p.caus)
}

// Danh sách ma_cau hiện có của 1 phần (đúng thứ tự) — dùng để APPEND 1 câu mới vào cuối (giữ thứ tự bóc).
export async function getPhanCauList(phanId: string): Promise<string[]> {
  const { data, error } = await supabase.from('tai_lieu_cau').select('ma_cau').eq('phan_id', phanId).order('thu_tu').limit(1000)
  if (error) throw error
  return (data ?? []).map((r) => r.ma_cau as string)
}

// ═══════════ DUYỆT ĐỀ + THI TRÊN LỚP (spec-de-thi.md §9, mig 202609272027) ═══════════
// Mọi con số/invariant tính ở Postgres (fn_de_thi_*); client chỉ gọi + hiển thị + ghi dòng đơn khi người duyệt sửa câu.
export type Kho = 'dai' | 'hgt' | 'khtn' | 'vatly' | 'hoahoc' | 'hinh_hoc' | 'anh'
// REGISTRY môn → các kho câu của đề (§1.6): màn Kho đề thi lấy danh sách môn + chỗ "thêm câu có sẵn" từ đây,
// KHÔNG `if (mon === …)` ở màn. Thêm môn có đề thi = thêm 1 dòng (kho phải khớp `_de_thi_kho` ở DB).
export const KHO_DE_CUA_MON: Record<string, { kho: Kho; ten: string }[]> = {
  'Toán': [{ kho: 'dai', ten: 'Đại số' }, { kho: 'hgt', ten: 'Hình giải tích' }],
  'KHTN': [{ kho: 'khtn', ten: 'KHTN' }],
  'Vật lý': [{ kho: 'vatly', ten: 'Vật lý' }],
  'Hóa học': [{ kho: 'hoahoc', ten: 'Hóa học' }],
  'Tiếng Anh': [{ kho: 'anh', ten: 'Tiếng Anh' }],
}
export const MON_DE_THI = Object.keys(KHO_DE_CUA_MON)
// Kho → nhánh cho registry khoCuaMon (§1.6) — không rải tên bảng ở component.
// Dòng là BÀI HÌNH–LUYỆN trọn ý (`HLB…`) — chỉ sổ tay có (fn_so_tay_them ghi nhanhByCau = 'hinh_luyen', fn_de_thi_cau trả kho này; mig 202612071624).
// Không thêm vào union Kho: bài không ở bảng *_cau_hoi, mọi đường đọc/sửa câu kho không áp cho nó.
export const laBaiLuyen = (c: { kho: string }): boolean => c.kho === 'hinh_luyen'
const nhanhCuaKho = (kho: Kho): string | null => (kho === 'hgt' ? 'hinh_gt' : kho === 'hinh_hoc' ? 'hinh_hoc' : null)
export const bangCuaKho = (mon: string, kho: Kho) => khoCuaMon(mon, nhanhCuaKho(kho))
export const nhanhCuaKhoPicker = nhanhCuaKho

export type DeThiCau = {
  stt: number; phan_id: string; phan_thu_tu: number; phan_tieu_de: string; ma_cau: string; kho: Kho
  loai_cau: string | null; dang_chinh: string | null; dap_an: string | null; lua_chon: string[] | null
  menh_de: MenhDe[] | null; da_duyet: boolean; xoa: boolean; co_form: boolean; form_duyet: boolean; diem: number
}
export async function deThiCau(deId: string): Promise<DeThiCau[]> {
  const { data, error } = await supabase.rpc('fn_de_thi_cau', { p_de: deId })
  if (error) throw error
  return ((data ?? []) as DeThiCau[]).map((c) => ({ ...c, diem: Number(c.diem) }))
}
export type LoiDeThi = 'cau_da_xoa' | 'dang_cho' | 'thieu_dap_an' | 'thieu_phuong_an' | 'tln_chua_mcq' | 'thieu_menh_de' | 'md_thieu_dap_an' | 'md_dang_cho' | 'chua_chu_de' | 'tu_luan_chi_in'
export type DeThiThieu = { tong: number; so_chan: number; so_canh: number; so_chua_dang: number; so_cho_de_xuat: number; so_trung?: number; cau: { stt: number; ma_cau: string; kho: Kho; loai_cau: string | null; phan: string; loi: LoiDeThi[]; chan: boolean }[] }
export async function deThiThieu(deId: string): Promise<DeThiThieu> {
  const { data, error } = await supabase.rpc('fn_de_thi_thieu', { p_de: deId })
  if (error) throw error
  return data as DeThiThieu
}
export async function duyetDeThi(deId: string): Promise<{ so_cau: number; so_cau_cho_dang: number }> {
  const { data, error } = await supabase.rpc('fn_de_thi_duyet', { p_de: deId })
  if (error) throw error
  return data as { so_cau: number; so_cau_cho_dang: number }
}
export async function moDeThi(deId: string, lopId: string, ngay: string, thoiGianPhut: number | null, khoaDapAn: boolean): Promise<string> {
  const { data, error } = await supabase.rpc('fn_de_thi_mo', { p_de: deId, p_lop: lopId, p_ngay: ngay, p_thoi_gian_phut: thoiGianPhut, p_khoa_dap_an: khoaDapAn })
  if (error) throw error
  return data as string
}

// ── GÁN ĐỀ VÀO BUỔI CỦA LỚP (spec-de-thi.md §10.7, CEO 01/10) ──
// Đề gán vào buổi thành đúng MỘT tài liệu vận hành của lớp: Giáo trình buổi (bài trên lớp) hoặc BTVN — cùng khuôn với
// "trích xuất buổi" của giáo trình, nên in phiếu / chấm BTVN / mở trên app đi đúng đường sẵn có. Bản gán là BẢN CHÉP
// (sửa đề sau đó không đổi bản đã gán — muốn đổi thì xoá bản gán ở Kho tài liệu rồi gán lại), y như MT gán buổi.
export type LoaiGan = 'giao_trinh_buoi' | 'btvn'
export const TEN_LOAI_GAN: Record<LoaiGan, string> = { giao_trinh_buoi: 'Giáo trình (bài trên lớp)', btvn: 'BTVN' }
// Trả id tài liệu mới + các doc của lớp vừa ĐỔI SỐ BUỔI (gán chèn giữa lịch ⇒ buổi sau dồn số) để caller dựng lại link in.
export async function ganDeThi(deId: string, lopId: string, ngay: string, loai: LoaiGan): Promise<{ taiLieuId: string; doiTen: { id: string; loai: string }[] }> {
  const { data, error } = await supabase.rpc('fn_de_thi_gan', { p_de: deId, p_lop: lopId, p_ngay: ngay, p_loai: loai })
  if (error) throw error
  return { taiLieuId: data as string, doiTen: await renumberBuoiLop(lopId) }
}
// ── LỚP Ở GIAI ĐOẠN LUYỆN ĐỀ (spec-luyen-de.md §2, mig 202612041930) ──
// Trên lớp = MỘT lượt gọi: bản gán Giáo trình buổi (in đề) + lượt làm cả đề trên app có đồng hồ, nộp xong thấy đáp án, tính như bài test.
// BTVN = MỘT lượt gọi: bản gán BTVN của buổi (in đề) + bài làm cả đề rồi nộp trên app, không khoá giờ, hạn + cách tính như mọi BTVN (mig 202612041953).
export type LoiLuyenDe = 'chua_duyet' | 'thieu_du_lieu' | 'sai_khuon' | 'dap_so_khong_to_duoc'
export type KiemLuyenDe = {
  hop_le: boolean; loi: LoiLuyenDe[]
  so: { trac_nghiem: number; dung_sai: number; tra_loi_ngan: number; khac: number; dung_sai_khong_du_4_y: number }
  khong_to_duoc: { stt: number; ma_cau: string; dap_an: string | null }[]
}
export async function kiemLuyenDe(deId: string): Promise<KiemLuyenDe> {
  const { data, error } = await supabase.rpc('fn_luyen_de_kiem_de', { p_de: deId })
  if (error) throw error
  return data as KiemLuyenDe
}
export type DuongLuyenDe = 'tren_lop' | 'btvn'
export async function giaoLuyenDe(deId: string, lopId: string, ngay: string, duong: DuongLuyenDe = 'tren_lop'): Promise<{ taiLieuId: string; baiTestId: string; thoiGianPhut: number | null; hanNop: string | null; doiTen: { id: string; loai: string }[] }> {
  const { data, error } = await supabase.rpc('fn_luyen_de_giao', { p_de: deId, p_lop: lopId, p_ngay: ngay, p_duong: duong })
  if (error) throw error
  const r = data as { tai_lieu_id: string; bai_test_id: string; thoi_gian_phut: number | null; han_nop?: string | null }
  return { taiLieuId: r.tai_lieu_id, baiTestId: r.bai_test_id, thoiGianPhut: r.thoi_gian_phut, hanNop: r.han_nop ?? null, doiTen: await renumberBuoiLop(lopId) }
}
// Các lượt luyện đề của một đề (trên lớp + BTVN) — một lượt gọi cho bảng "Đã gán vào buổi".
export type LuotLuyenDe = { bai_test_id: string; tai_lieu_id: string | null; luyen_de: DuongLuyenDe; lop_id: string; ngay: string; deadline: string | null; khoa_reveal: boolean; thoi_gian_phut: number | null; so_cau: number; so_nop: number; so_dang_lam: number }
export async function listLuotLuyenDe(deId: string): Promise<LuotLuyenDe[]> {
  const { data, error } = await supabase.rpc('fn_luyen_de_luot', { p_de: deId })
  if (error) throw error
  return (data ?? []) as LuotLuyenDe[]
}
// Trợ giảng NHẬP THAY bài đề trên lớp theo bài giấy của em (em không có máy hôm đó) — spec-luyen-de §3. Đáp án cùng dạng app học sinh lưu:
// trắc nghiệm = số thứ tự lựa chọn (0..n−1) · đúng/sai = mảng 'D' | 'S' | null theo từng ý · trả lời ngắn = chuỗi (ô 4 ký tự).
export type DapAnNhapThay = number | ('D' | 'S' | null)[] | string
export type PhieuNhapThay = {
  luyen_de: DuongLuyenDe | null; trang_thai: 'chua_lam' | 'dang_lam' | 'da_nop'
  cau: { id: string; thu_tu: number; loai_cau: string; phan: string | null; kieu_nhap: string | null; so_lua_chon: number | null; so_y: number | null }[]
  da_luu: Record<string, DapAnNhapThay>
}
export async function phieuNhapThay(baiTestId: string, hocSinhId: string): Promise<PhieuNhapThay | null> {
  const { data, error } = await supabase.rpc('fn_luyen_de_phieu', { p_bai_test: baiTestId, p_hoc_sinh: hocSinhId })
  if (error) throw error
  return data as PhieuNhapThay | null
}
export async function nhapThayLuyenDe(baiTestId: string, hocSinhId: string, dapAn: Record<string, DapAnNhapThay>): Promise<{ so_cau: number; diem: number; toi_da: number; diem_10: number | null }> {
  const { data, error } = await supabase.rpc('fn_luyen_de_nhap_thay', { p_bai_test: baiTestId, p_hoc_sinh: hocSinhId, p_dap_an: dapAn })
  if (error) throw error
  return data as { so_cau: number; diem: number; toi_da: number; diem_10: number | null }
}
export type DeDaGan = { tai_lieu_id: string; loai: LoaiGan; ten: string; lop_id: string; lop_ten: string; ngay: string; created_at: string; bai_test_id: string | null; so_da_lam: number }
export async function listDeDaGan(deId: string): Promise<DeDaGan[]> {
  const { data, error } = await supabase.rpc('fn_de_thi_da_gan', { p_de: deId })
  if (error) throw error
  return (data ?? []) as DeDaGan[]
}

// Người sửa 1 câu ngay trên màn đề (CRUD dòng đơn — staff RLS). Sửa được MỌI thứ của câu: nội dung, phương án, đáp án,
// lời giải, hình, dạng; Đúng/Sai: mỗi MỆNH ĐỀ một dạng riêng (CEO 01/10) — không còn stamp 1 dạng cho cả 4 ý.
// `deId` có ⇒ bump tai_lieu.updated_at (đổi nội dung con phải để lại dấu thời gian ở cha — CLAUDE.md §2).
export type SuaCauPatch = {
  dang_chinh?: string; dap_an?: string | null; menh_de?: MenhDe[]
  noi_dung?: string; lua_chon?: string[] | null; loi_giai?: string | null; anh_de?: string | null; anh_dap_an?: string | null
}
export async function suaCauDeThi(mon: string, kho: Kho, maCau: string, patch: SuaCauPatch, deId?: string): Promise<void> {
  const { error } = await supabase.from(bangCuaKho(mon, kho).cauTbl).update(patch).eq('ma_cau', maCau)
  if (error) throw error
  if (deId) await supabase.from('tai_lieu').update({ updated_at: new Date().toISOString() }).eq('id', deId)
}

// ═══════════ KHO ĐỀ THI (spec-de-thi.md §10.5 K1, mig 202610011501) ═══════════
// 3 tab SUY ĐỘNG ở DB: chờ duyệt (chưa có dấu duyệt) · sẵn sàng (đã duyệt) · đã giao (có bài test trỏ về đề).
// Tab thứ tư `de_cuong` (CEO 10/10, mig 202610102204): đề cương ôn tập = cau_hinh.deThi.kieu='de_cuong', TÁCH khỏi 3 tab trên.
export type TabKhoDe = 'cho_duyet' | 'san_sang' | 'da_giao' | 'de_cuong'
export type DeThiDong = {
  id: string; ten: string; khoi: string; mon: string; created_at: string; updated_at: string; duyet_at: string | null
  nguon: string | null; nam: number | null; co_de_goc: boolean
  so_cau: number; so_chan: number; so_chua_dang: number; so_canh_bao_nhap: number; so_luot: number; luot_gan_nhat: string | null
  ky: KyDe; nam_hoc: number | null
  // ⭐ Standard trên đề (Thùy 09/12, spec-kho-cau-hoi §19): sao = đề có dấu · ghim = dòng được ghim đầu trang đầu ·
  // so_cho_de_xuat = câu Đại / Hình giải tích chưa có dạng VÀ chưa có đề xuất của Claude (đếm ở fn_de_thi_thieu)
  sao: boolean; ghim: boolean; so_cho_de_xuat: number
}
// Lọc năm học: '2025' (= 2025–2026) | 'chua_ro' | null = mọi năm (Thùy 20/10, mig 202610201833)
export type LocNamHoc = string | null
export const tenNamHoc = (n: number) => `${n}–${n + 1}`
export async function namHocKhoDeThi(mon: string): Promise<{ nam: number[]; co_chua_ro: boolean }> {
  const { data, error } = await supabase.rpc('fn_de_thi_nam_hoc', { p_mon: mon })
  if (error) throw error
  return data as { nam: number[]; co_chua_ro: boolean }
}
export type DemKhoDe = Record<TabKhoDe, number> & { sao: Record<TabKhoDe, number> }   // sao = số đề ⭐ của từng tab (luôn có)
export async function demKhoDeThi(mon: string, khoi: string | null, ky: KyDe | null, namHoc: LocNamHoc, chiSao = false): Promise<DemKhoDe> {
  const { data, error } = await supabase.rpc('fn_de_thi_dem', { p_mon: mon, p_khoi: khoi, p_ky: ky, p_nam_hoc: namHoc, p_standard: chiSao })
  if (error) throw error
  return data as DemKhoDe
}
/** Trang đầu (truoc rỗng): đề ⭐ ghim trên cùng (ghim = true) rồi 25 dòng thường; trang sau chỉ dòng thường. chiSao ⇒ chỉ đề ⭐, không ghim. */
export async function listKhoDeThi(mon: string, khoi: string | null, tab: TabKhoDe, tim: string, ky: KyDe | null, namHoc: LocNamHoc, truoc?: string | null, chiSao = false): Promise<DeThiDong[]> {
  const { data, error } = await supabase.rpc('fn_de_thi_ds', { p_mon: mon, p_khoi: khoi, p_tab: tab, p_tim: tim || null, p_gioi_han: 25, p_truoc: truoc ?? null, p_ky: ky, p_nam_hoc: namHoc, p_standard: chiSao })
  if (error) throw error
  return (data ?? []) as DeThiDong[]
}
// Dấu ⭐ Standard của MỘT đề (mig 202612091536). duoc_gan = người xem là trưởng khối đúng (môn × khối của đề) trở lên.
export type TagDe = { standard: boolean; boi_ten: string | null; at: string | null; duoc_gan: boolean }
export async function tagCuaDe(deId: string): Promise<TagDe | null> {
  const { data, error } = await supabase.rpc('fn_tai_lieu_tag', { p_de: deId })
  if (error) throw error
  return data as TagDe | null
}
/** Gắn / gỡ ⭐ Standard cho một đề; trả trạng thái MỚI của đúng đề đó (vá tại chỗ). */
export async function ganTagDe(deId: string, bat: boolean): Promise<TagDe> {
  const { data, error } = await supabase.rpc('fn_tai_lieu_tag_gan', { p_de: deId, p_tag: 'standard', p_bat: bat })
  if (error) throw error
  return data as TagDe
}

// ═══════════ DẠNG THEO BẢN ĐỒ MỚI (Thùy 20/10, mig 202610201623) ═══════════
// Kho đã có bản đồ mới (Đại, HGT): câu thường ⇒ DẠNG BÀI; câu Đúng/Sai ⇒ CHỦ ĐỀ (kho Đ/S). he='cu' ⇒ kho chưa có bản đồ mới, giữ dạng cũ.
export type DangMoi = { ma_cau: string; kho: Kho; he: 'moi' | 'cu'; loai: 'dang_bai' | 'chu_de' | null; id: string | null; ten: string | null; chu_de_id: string | null; chu_de: string | null }
export type DichMoi = { chu_de: { id: string; ten: string }[]; dang_bai: { id: string; ten: string; nhom: string; chuyen_de: string; chu_de_id: string; chu_de: string }[] }
export async function dangMoiCuaDe(deId: string): Promise<DangMoi[]> {
  const { data, error } = await supabase.rpc('fn_de_thi_dang_moi', { p_de: deId })
  if (error) throw error
  return (data ?? []) as DangMoi[]
}
export async function dichMoi(khoi: string, kho: Kho): Promise<DichMoi> {
  const { data, error } = await supabase.rpc('fn_de_thi_dich_moi', { p_khoi: khoi, p_kho: kho })
  if (error) throw error
  return data as DichMoi
}
export async function ganDangMoi(deId: string, maCau: string, id: string): Promise<Omit<DangMoi, 'ma_cau' | 'kho'>> {
  const { data, error } = await supabase.rpc('fn_de_thi_gan_dang_moi', { p_de: deId, p_ma_cau: maCau, p_id: id })
  if (error) throw error
  return data as Omit<DangMoi, 'ma_cau' | 'kho'>
}
// ═══════════ DUYỆT CÂU VÀO KHO NGAY TRÊN MÀN ĐỀ (Thùy 08/12, spec-kho-cau-hoi §18, mig 202612081622) ═══════════
// Một lượt đọc cho cả đề: 8 cột của DangMoi + đề xuất của Claude (≤ 2 dạng) + câu đang ở kho nào (SUY ở DB) + ai duyệt + người xem có quyền duyệt.
export type DeXuatDang = { id: string; ten: string; nhom: string; chu_de: string; chac: 'cao' | 'vua'; ly_do: string }
export type DichDuyet = 'bai_tap' | 'test' | 'lop'
// Nhóm câu TRÙNG đề bài giữa các đề (Thùy 09/12, spec-kho-cau-hoi §20, mig 202612092059). da_co = câu này CHƯA ở kho mà một bản khác của nhóm
// ĐÃ ở kho ⇒ thẻ câu hiện "Câu này đã có trong kho", không còn bảng duyệt. Trạng thái do DB suy lúc đọc (view kho_cau_trung_v).
export type TrungCau = { nhom: string; kieu: 'chu' | 'toan' | 'claude' | 'nguoi'; so_ban: number; da_co: boolean; ma_trong_kho: string | null; dang_trong_kho: string | null; ban_khac: string[] }
export type DuyetKho = DangMoi & {
  co_gan: boolean; dang_nguon: 'ai' | 'nguoi' | null; de_xuat: DeXuatDang[]
  o_kho: DichDuyet | null; lop_ma: string[]
  duyet_nguon: string | null; duyet_at: string | null; duyet_boi_ten: string | null; duoc_duyet: boolean
  trung: TrungCau | null
}
export async function duyetKhoCuaDe(deId: string): Promise<DuyetKho[]> {
  const { data, error } = await supabase.rpc('fn_de_thi_duyet_kho', { p_de: deId }).limit(800)   // đề cương dài nhất hiện ~510 câu
  if (error) throw error
  return (data ?? []) as DuyetKho[]
}
/** Máy đánh dấu trùng nhầm ⇒ trưởng khối gỡ: câu rời nhóm trùng, hiện lại bảng duyệt. Trả trạng thái MỚI của đúng câu đó. */
export async function goTrungCau(deId: string, maCau: string): Promise<DuyetKho> {
  const { data, error } = await supabase.rpc('fn_kho_cau_trung_go', { p_de: deId, p_ma_cau: maCau })
  if (error) throw error
  return data as DuyetKho
}
/** Người chọn dạng + kho đích rồi bấm Duyệt ⇒ câu vào thẳng kho đó. Trả trạng thái MỚI của đúng câu đó (vá tại chỗ). */
export async function duyetVaoKho(deId: string, maCau: string, dang: string, dich: DichDuyet, vai?: 'giang' | 'luyen'): Promise<DuyetKho> {
  const { data, error } = await supabase.rpc('fn_de_thi_duyet_vao_kho', { p_de: deId, p_ma_cau: maCau, p_dang: dang, p_dich: dich, p_vai: dich === 'lop' ? vai ?? null : null })
  if (error) throw error
  return data as DuyetKho
}
/** "Bỏ tick": câu ra khỏi kho (chưa duyệt), vẫn nằm trong đề; giữ dòng gán dạng. Trả trạng thái mới của đúng câu đó. (mig 202612121530) */
export async function goKhoiKho(deId: string, maCau: string): Promise<DuyetKho & DuyetHinh> {
  const { data, error } = await supabase.rpc('fn_de_thi_go_khoi_kho', { p_de: deId, p_ma_cau: maCau })
  if (error) throw error
  return data as DuyetKho & DuyetHinh
}
/** Xoá câu = vào KHO RÁC (lý do bắt buộc). Đề gốc GIỮ dòng câu — chỉ báo "câu đã vào kho rác". (mig 202612121530) */
export async function xoaCauVaoRac(deId: string, maCau: string, lyDo: string): Promise<void> {
  const { error } = await supabase.rpc('fn_de_thi_xoa_cau_vao_rac', { p_de: deId, p_ma_cau: maCau, p_ly_do: lyDo })
  if (error) throw error
}
// ═══════════ DUYỆT CÂU HÌNH VÀO KHO NGAY TRÊN MÀN ĐỀ (Thùy 08/12 tối, spec-kho-cau-hoi §18.6, mig 202612081808) ═══════════
// Người duyệt chọn TRƯỚC: Hình học (đích = BÀI HỌC `HH…`, kho Trên lớp · Bài tập · Test) hay Hình luyện (đích = MÔ HÌNH luyện,
// kho Bài tập · Test — câu được chép sang kho Hình–Luyện nếu chưa có bản luyện). Hai đường độc lập: một câu có thể ở cả hai.
export type LoaiHinh = 'hoc' | 'luyen'
export type BanLuyen = {
  bai_id: string; ma_bai: string; so_y: number; can_tach_tay: boolean; bo_qua: boolean
  mo_hinh_id: string | null; mo_hinh_ma: string | null; mo_hinh_ten: string | null; da_duyet: boolean
  o_kho: 'bai_tap' | 'test' | null; duyet_at: string | null; duyet_boi_ten: string | null
}
export type DuyetHinh = {
  ma_cau: string; loai_cau: string | null
  bai_hoc: string; bai_hoc_ten: string | null; bai_cho: boolean      // bài học câu đang xếp; bai_cho = bài "chưa phân dạng"
  de_xuat: { id: string; ten: string } | null                        // bài học Claude đề xuất lúc nhập (nếu là bài thật, khác bài đang xếp)
  hoc_kho: DichDuyet | null; lop_ma: string[]                        // câu Hình–Học đang ở kho nào (SUY ở DB)
  duyet_nguon: string | null; duyet_at: string | null; duyet_boi_ten: string | null
  luyen: BanLuyen | null                                             // bản luyện ở kho Hình–Luyện (null = chưa có)
  duoc_duyet: boolean
  // mô hình luyện Claude đề xuất (bảng hinh_cau_de_xuat_mo_hinh, mig 202612111722): 1 mô hình chac 'cao' · 2 mô hình chac 'vua' · null = không đề xuất
  de_xuat_mh: { id: string; ma: string; ten: string; chac: 'cao' | 'vua'; ly_do: string | null }[] | null
}
export async function duyetHinhCuaDe(deId: string): Promise<DuyetHinh[]> {
  const { data, error } = await supabase.rpc('fn_de_thi_duyet_hinh', { p_de: deId }).limit(800)
  if (error) throw error
  return (data ?? []) as DuyetHinh[]
}
/** Bấm Duyệt câu Hình: `dichId` = mã bài học (Hình học) hoặc id mô hình (Hình luyện). Trả trạng thái MỚI của đúng câu đó. */
export async function duyetHinhVaoKho(deId: string, maCau: string, loai: LoaiHinh, dichId: string, dich: DichDuyet, vai?: 'giang' | 'luyen'): Promise<DuyetHinh> {
  const { data, error } = await supabase.rpc('fn_de_thi_duyet_hinh_vao_kho', { p_de: deId, p_ma_cau: maCau, p_loai: loai, p_dich_id: dichId, p_dich: dich, p_vai: dich === 'lop' ? vai ?? null : null })
  if (error) throw error
  return data as DuyetHinh
}
// ⇄ Câu bị xếp nhầm vào kho Hình (vd câu lượng giác — Thùy 11/12, mig 202612111535 + 202612111537): chuyển sang kho Đại số / Hình giải tích.
// Câu nhận MÃ MỚI ở kho đích (chưa duyệt, dạng chờ), đề trỏ sang mã mới, câu cũ vào kho rác. Cổng + rào (câu đã dùng ở đâu…) ở DB.
export type KhoDichDe = { kho: 'dai' | 'hgt'; co_kho: boolean; chu_de: string[] }
export async function khoDichCuaDe(deId: string): Promise<KhoDichDe[]> {
  const { data, error } = await supabase.rpc('fn_de_thi_kho_dich', { p_de: deId }).limit(2)
  if (error) throw error
  return (data ?? []) as KhoDichDe[]
}
export async function chuyenKhoCauHinh(deId: string, maCau: string, sang: 'dai' | 'hgt'): Promise<{ ma_cau: string; ma_moi: string; kho: 'dai' | 'hgt' }> {
  const { data, error } = await supabase.rpc('fn_de_thi_cau_chuyen_kho', { p_de: deId, p_ma_cau: maCau, p_kho_dich: sang })
  if (error) throw error
  return data as { ma_cau: string; ma_moi: string; kho: 'dai' | 'hgt' }
}
// Thêm 1 câu ĐÃ CÓ trong kho vào cuối một phần của đề. Câu thuộc kho khác nhánh mặc định của đề ⇒ ghi nhánh của câu vào
// cau_hinh.nhanhByCau (khoá tự nhiên ma_cau) để mọi chỗ resolve (`_de_thi_kho`) tìm đúng bảng.
export async function themCauVaoPhan(deId: string, phanId: string, maCau: string, kho: Kho): Promise<void> {
  const { data: cur, error: e0 } = await supabase.from('tai_lieu').select('cau_hinh, nhanh').eq('id', deId).single()
  if (e0) throw e0
  const row = cur as { cau_hinh: Record<string, unknown> | null; nhanh: string | null }
  const nhanh = nhanhCuaKho(kho)
  const byCau = { ...((row.cau_hinh?.nhanhByCau as Record<string, string> | undefined) ?? {}) }
  if ((nhanh ?? null) !== (row.nhanh ?? null)) { if (nhanh) byCau[maCau] = nhanh; else throw new Error('Đề này mặc định nhánh khác — chưa hỗ trợ thêm câu Đại số vào đề nhánh Hình') }
  const ds = await getPhanCauList(phanId)
  if (ds.includes(maCau)) throw new Error('Câu này đã có trong phần')
  const { error: e1 } = await supabase.from('tai_lieu_cau').insert({ phan_id: phanId, ma_cau: maCau, thu_tu: ds.length })
  if (e1) throw e1
  const { error } = await supabase.from('tai_lieu').update({ cau_hinh: { ...(row.cau_hinh ?? {}), nhanhByCau: byCau }, updated_at: new Date().toISOString() }).eq('id', deId)
  if (error) throw error
}
/** Ghi chú của máy lúc nhập (đáp án 2 nguồn lệch, công thức là ảnh…) — theo ma_cau, do /nhap-de-thi ghi vào cau_hinh. */
export function canhBaoNhap(d: Pick<DeThi, 'cau_hinh'>): Record<string, string[]> {
  const v = (d.cau_hinh?.deThi as { canhBaoCau?: unknown } | undefined)?.canhBaoCau
  return v && typeof v === 'object' ? (v as Record<string, string[]>) : {}
}
/** Nhãn GỐC của câu trên đề (vd "Bài 2a", "Câu 5") — theo ma_cau, do ghi.mjs ghi vào cau_hinh.deThi.nhanCau. Để đối chiếu với đề gốc khi câu đã tách ý. */
export function nhanGocCau(d: Pick<DeThi, 'cau_hinh'>): Record<string, string> {
  const v = (d.cau_hinh?.deThi as { nhanCau?: unknown } | undefined)?.nhanCau
  return v && typeof v === 'object' ? (v as Record<string, string>) : {}
}
/** Nhóm BÀI của đề: nhiều câu kho (đã tách ý) thuộc MỘT bài của đề gốc (Bài 2a–2d ⇒ "Bài 2" có 4 ý). Đề giữ cấu trúc gốc, kho vẫn là câu riêng.
 *  `dan` = lời dẫn chung đứng đầu bài; nội dung mỗi câu kho = `dan` + ý của nó (ghi bởi ghi.mjs / ghi-nhan-cau.mjs). */
export type NhomBai = { nhan: string; dan: string; cau: { ma_cau: string; y: string }[] }
export function nhomBaiCuaDe(d: Pick<DeThi, 'cau_hinh'>): NhomBai[] {
  const v = (d.cau_hinh?.deThi as { nhomBai?: unknown } | undefined)?.nhomBai
  return Array.isArray(v) ? (v as NhomBai[]).filter((g) => g && typeof g.dan === 'string' && Array.isArray(g.cau) && g.cau.length > 1) : []
}
/** Bỏ lời dẫn chung ở đầu nội dung câu (chỉ để HIỂN THỊ trong nhóm bài; dữ liệu kho giữ nguyên). */
export function boLoiDan(noiDung: string | null | undefined, dan: string): string {
  const s = noiDung ?? ''
  return dan && s.startsWith(dan) ? s.slice(dan.length).trim() : s
}
/** In theo KHUÔN ĐỀ: các câu kho của MỘT bài nhiều ý in lại thành 1 bài — ĐẦU BÀI (số bài + lời dẫn + hình) rồi TỪNG Ý a) b)…
 *  (chỉ để HIỂN THỊ; kho vẫn là câu riêng). Mỗi ý giữ DÒNG KẺ + CỘT riêng của nó — Thùy 25/10: "gán dòng phải theo từng ý trong
 *  bài chứ không theo cả bài"; trước đây gộp thành 1 khối ⇒ dòng cộng dồn xuống cuối bài, cột lấy theo ý a rồi bị ghép cạnh bài khác.
 *  Hình chung của bài in 1 lần ở đầu bài (ý trùng hình thì không in lại). Thiếu ý trong danh sách ⇒ để nguyên từng câu.
 *  Dùng chung: bản in đề thi (DeThiPrintView) + BTVN gán từ đề (PrintView, Thùy 22/10). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type MucDe = { loai: 'cau'; c: any } | { loai: 'bai'; key: string; dan: string; dau: any; y: { c: any; nhan: string }[] }
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function baiTheoDe(d: Pick<DeThi, 'cau_hinh'>, caus: any[]): MucDe[] {
  const nhomOf = new Map<string, { g: NhomBai; k: number }>()
  for (const g of nhomBaiCuaDe(d)) g.cau.forEach((x, k) => nhomOf.set(x.ma_cau, { g, k }))
  const ra: MucDe[] = []
  for (const c of caus) {
    const r = nhomOf.get(c.ma_cau)
    if (!r) { ra.push({ loai: 'cau', c }); continue }
    if (r.k > 0) continue // các ý sau đã vào bài của ý đầu
    const mem = r.g.cau.map((x) => caus.find((cc) => cc.ma_cau === x.ma_cau))
    if (mem.some((m) => !m)) { ra.push({ loai: 'cau', c }); continue }
    const anhChung = mem[0].anh_de ?? null
    ra.push({
      loai: 'bai', key: mem[0].ma_cau, dan: r.g.dan, dau: mem[0],
      y: mem.map((m, i) => ({ nhan: r.g.cau[i].y, c: { ...m, noi_dung: boLoiDan(m.noi_dung, r.g.dan), anh_de: m.anh_de && m.anh_de !== anhChung ? m.anh_de : null } })),
    })
  }
  return ra
}
export type FormTLN = { id: string; ma_cau: string; lua_chon: { text: string; dung: boolean; rule?: string | null }[]; dap_an: string; da_duyet: boolean }
export async function listFormTLN(mon: string, kho: Kho, maCaus: string[]): Promise<FormTLN[]> {
  if (!maCaus.length) return []
  const { data, error } = await supabase.from(bangCuaKho(mon, kho).formTnTbl).select('id, ma_cau, lua_chon, dap_an, da_duyet')
    .in('ma_cau', maCaus).is('xoa_at', null).limit(1000)
  if (error) throw error
  return (data ?? []) as FormTLN[]
}
// Lưu 4 phương án người duyệt xác nhận cho câu TLN (đáp án đúng = đáp số). Chưa duyệt — fn_de_thi_duyet duyệt cùng đề.
export async function luuFormTLN(mon: string, kho: Kho, maCau: string, luaChon: string[], dung: number, dapSo: string, formId: string | null): Promise<FormTLN> {
  const row = {
    ma_cau: maCau, lua_chon: luaChon.map((text, i) => ({ text, dung: i === dung })), dap_an: 'ABCD'[dung],
    key_gia_tri: dapSo, nguon: 'nguoi', da_duyet: false, updated_at: new Date().toISOString(),
  }
  const tbl = bangCuaKho(mon, kho).formTnTbl
  const q = formId ? supabase.from(tbl).update(row).eq('id', formId) : supabase.from(tbl).insert(row)
  const { data, error } = await q.select('id, ma_cau, lua_chon, dap_an, da_duyet').single()
  if (error) throw error
  return data as FormTLN
}

// ── Lượt thi (bai_test loai='de_thi') của 1 đề ──
export type LuotThi = { id: string; lop_id: string; ngay: string; thoi_gian_phut: number | null; khoa_reveal: boolean; so_cau: number; created_at: string; lop_ten: string; luyen_de: 'tren_lop' | 'btvn' | null }
export async function listLuotThi(deId: string): Promise<LuotThi[]> {
  const { data, error } = await supabase.from('bai_test').select('id, lop_id, ngay, thoi_gian_phut, khoa_reveal, so_cau, created_at, luyen_de, lop:lop_id(ten_lop)')
    .eq('nguon_tai_lieu_id', deId).eq('loai', 'de_thi').order('created_at', { ascending: false }).limit(100)
  if (error) throw error
  return ((data ?? []) as any[]).map((r) => ({ ...r, lop_ten: r.lop?.ten_lop ?? '?' }))
}
export type KetQuaHS = {
  hoc_sinh_id: string; ho_ten: string; ma_hs: string | null; trang_thai: 'chua_lam' | 'dang_lam' | 'da_nop'
  bat_dau_at: string | null; nop_at: string | null; diem: number | null; diem_10: number | null; theo_phan: Record<string, number> | null
  nhap_thay?: string | null; nhap_thay_at?: string | null // người nhập thay theo bài giấy (NULL = em tự làm)
}
export type KetQuaLuot = { toi_da: number; thoi_gian_phut: number | null; khoa_reveal: boolean; luyen_de?: 'tren_lop' | 'btvn' | null; deadline?: string | null; phan: { phan: string; toi_da: number }[]; hs: KetQuaHS[] }
export async function ketQuaLuot(baiTestId: string): Promise<KetQuaLuot | null> {
  const { data, error } = await supabase.rpc('fn_de_thi_ket_qua', { p_bai_test: baiTestId })
  if (error) throw error
  return data as KetQuaLuot | null
}
export async function thuBaiLuot(baiTestId: string): Promise<number> {
  const { data, error } = await supabase.rpc('fn_de_thi_thu_bai', { p_bai_test: baiTestId })
  if (error) throw error
  return data as number
}
export async function datKhoaDapAn(baiTestId: string, khoa: boolean): Promise<void> {
  const { error } = await supabase.from('bai_test').update({ khoa_reveal: khoa }).eq('id', baiTestId)
  if (error) throw error
}
// HS: điểm của chính mình (NULL khi chưa nộp hoặc đáp án còn khoá)
export type DiemCuaToi = { diem: number; toi_da: number; diem_10: number | null; phan: { phan: string; toi_da: number; diem: number }[] }
export async function diemDeThiCuaToi(baiTestId: string): Promise<DiemCuaToi | null> {
  const { data, error } = await supabase.rpc('fn_de_thi_diem_cua_toi', { p_bai_test: baiTestId })
  if (error) throw error
  return data as DiemCuaToi | null
}
