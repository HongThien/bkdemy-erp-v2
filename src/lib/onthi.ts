// onthi.ts — Box "Ôn thi học kì I" của app HS (Thùy 16/10). Chỉ GỌI RPC (mig 202610161054): HS thấy đề ĐÃ DUYỆT đúng khối của em.
// 09/12 (mig 202612091542): đề cương còn hiện khi đã MỞ CHO HS (tai_lieu.hs_mo_at) dù chưa Duyệt đề vào kho.
// 14/12 (mig 202612142058): đề có ⭐ Standard + đã Duyệt đề hiện ở MỌI kỳ; câu TỰ LUẬN chỉ hiện đề + lời giải — không ô nhập, không chấm, không nộp ảnh.
import { supabase } from './supabase'
import type { MenhDe } from './kho/api'

export type TabOnThi = 'de_cuong' | 'de_thi'
export type DeOnThi = { id: string; ten: string; tab: TabOnThi; ky: string | null; nguon: string | null; nam: number | null; so_cau: number
  thoi_gian_phut: number; bai_thi_id: string | null; da_nop: boolean }
export type CauOnThi = {
  stt: number; ma_cau: string; loai_cau: string | null; noi_dung: string | null
  lua_chon: string[] | null; menh_de: MenhDe[] | null; dap_an: string | null; loi_giai: string | null
  anh_de: string | null; anh_dap_an: string | null
}
export type DeOnThiXem = { id: string; ten: string; phans: { tieu_de: string | null; cau: CauOnThi[] }[] }

export async function onThiDs(mon: string): Promise<DeOnThi[]> {
  const { data, error } = await supabase.rpc('fn_hs_on_thi_ds', { p_mon: mon })
  if (error) throw error
  return (data ?? []) as DeOnThi[]
}
export async function onThiXem(deId: string): Promise<DeOnThiXem | null> {
  const { data, error } = await supabase.rpc('fn_hs_on_thi_xem', { p_de: deId })
  if (error) throw error
  return (data ?? null) as DeOnThiXem | null
}

// Luyện tập đề cương (pha 1): sinh 1 lượt bai_test loai 'on_thi_luyen' — không ghi mastery.
// p_tu_luan: câu tự luận nằm trong lượt, đúng thứ tự đề; màn làm bài chỉ hiện đề + lời giải (LamBai tuLuanChiXem).
export async function onThiLuyenSinh(deId: string): Promise<{ baiTestId: string; soCau: number; soBoQua: number }> {
  const { data, error } = await supabase.rpc('fn_hs_on_thi_luyen_sinh', { p_de: deId, p_tu_luan: true })
  if (error) throw error
  const d = data as { bai_test_id: string; so_cau: number; so_bo_qua: number }
  return { baiTestId: d.bai_test_id, soCau: d.so_cau, soBoQua: d.so_bo_qua }
}

// Thi thử đề trường (pha 2): sinh / trả lại lượt thi duy nhất của em cho đề (loai 'thi_thu', không ghi mastery).
export async function onThiBatDau(deId: string): Promise<{ baiTestId: string; lai: boolean }> {
  const { data, error } = await supabase.rpc('fn_hs_thi_thu_bat_dau', { p_de: deId })
  if (error) throw error
  const d = data as { bai_test_id: string | null; lai: boolean } | null
  // Thiếu mã bài ⇒ báo lỗi rõ. (24/10: trước đây null lọt qua ⇒ app rơi về màn chính, em tưởng bị đá ra.)
  if (!d?.bai_test_id) throw new Error('Không mở được bài thi lúc này — em thử lại nhé.')
  return { baiTestId: d.bai_test_id, lai: d.lai }
}

// ── Điểm Thi thử: chỉ tính câu MÁY CHẤM (trắc nghiệm · đúng–sai · trả lời ngắn). so_tu_luan > 0 ⇒ đề còn câu tự luận em tự đối chiếu.
// (dang_cham / so_cho_cham còn trong kết quả cho bản app cũ, từ 14/12 luôn false / 0.)
export type DiemThiThu = {
  dang_cham: boolean; so_cho_cham: number; so_tu_luan?: number; tn_diem: number; tn_toi_da: number; toi_da: number
  diem: number | null; diem_10: number | null; phan: { phan: string; toi_da: number; diem: number }[]
}
export async function onThiDiem(baiTestId: string): Promise<DiemThiThu | null> {
  const { data, error } = await supabase.rpc('fn_hs_thi_thu_diem', { p_bai_test: baiTestId })
  if (error) throw error
  return (data ?? null) as DiemThiThu | null
}

// ── Ảnh tự luận (bucket PRIVATE 'thi-thu-anh', scripts/sql_thi_thu_anh_storage.sql) — từ 14/12 app KHÔNG còn chỗ nộp ảnh (Thùy: câu tự luận
// chỉ hiện đề); các hàm dưới + AnhTuLuanHS.tsx còn trong repo nhưng không màn nào gọi (bảng thi_thu_anh 0 dòng). Gỡ = việc riêng theo Luật xoá. ──
export const ANH_TL_BUCKET = 'thi-thu-anh'
export const ANH_TL_TOI_DA = 8 // khớp policy thi_thu_anh_hs_insert
export type AnhTuLuan = { id: string; bai_test_cau_id: string; path: string; thu_tu: number }

export async function listAnhTuLuan(baiLamId: string): Promise<AnhTuLuan[]> {
  const { data, error } = await supabase.from('thi_thu_anh').select('id,bai_test_cau_id,path,thu_tu').eq('bai_lam_id', baiLamId).order('thu_tu').limit(200)
  if (error) throw error
  return (data ?? []) as AnhTuLuan[]
}
export async function kyAnhTuLuan(paths: string[]): Promise<Record<string, string>> {
  if (!paths.length) return {}
  const { data, error } = await supabase.storage.from(ANH_TL_BUCKET).createSignedUrls(paths, 3600)
  if (error) throw error
  const out: Record<string, string> = {}
  for (const r of data ?? []) if (r.signedUrl && r.path) out[r.path] = r.signedUrl
  return out
}
// Upload file (đã thu nhỏ) rồi ghi dòng: dòng CHỈ có khi ảnh đã lên thật. Ảnh mồ côi (insert hỏng sau upload) vô hại — bucket private.
export async function nopAnhTuLuan(hocSinhId: string, baiLamId: string, cauId: string, blob: Blob, thuTu: number): Promise<AnhTuLuan> {
  const path = `${hocSinhId}/${baiLamId}/${crypto.randomUUID()}.jpg`
  const { error } = await supabase.storage.from(ANH_TL_BUCKET).upload(path, blob, { contentType: 'image/jpeg', upsert: false })
  if (error) throw error
  const { data, error: e2 } = await supabase.from('thi_thu_anh').insert({ bai_lam_id: baiLamId, bai_test_cau_id: cauId, path, thu_tu: thuTu }).select('id,bai_test_cau_id,path,thu_tu').single()
  if (e2) throw e2
  return data as AnhTuLuan
}
export async function xoaAnhTuLuan(id: string): Promise<void> {
  const { error } = await supabase.from('thi_thu_anh').delete().eq('id', id)
  if (error) throw error
}

// ── Phía NHÂN SỰ: nút "📱 Mở cho HS" trên màn đề ở Kho đề thi (mig 202612091549). Chỉ đề cương; không duyệt câu, không đụng kho.
export type MoChoHs = { ap_dung: boolean; mo?: boolean; at?: string | null; boi_ten?: string | null; duoc_mo?: boolean }
export async function moChoHsCuaDe(deId: string): Promise<MoChoHs> {
  const { data, error } = await supabase.rpc('fn_de_thi_mo_hs', { p_de: deId })
  if (error) throw error
  return data as MoChoHs
}
export async function datMoChoHs(deId: string, mo: boolean): Promise<MoChoHs> {
  const { data, error } = await supabase.rpc('fn_de_thi_mo_hs_dat', { p_de: deId, p_mo: mo })
  if (error) throw error
  return data as MoChoHs
}
