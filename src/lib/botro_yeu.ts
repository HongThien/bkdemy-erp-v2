// Data-layer BỔ TRỢ YẾU — case sinh từ ĐO LƯỜNG (dạng ≤0.5 / so-lớp kém), khác hẳn `bo_tro_duoi`
// (HS mới chậm chương trình, mig 202607222255 §0). Đợt (`bo_tro_yeu`, HS×MÔN — không phải HS×lớp)
// mở khi người duyệt chọn "Bổ trợ" ở màn Duyệt — `duyetLevel` (danhgia.ts) và hàm ở đây gọi CÙNG
// LÚC, xem `PLAN-botro-yeu.md`. 1 HS chỉ có 1 đợt "dang_xu"/môn (unique index DB) — dạng mới phát
// hiện khi đã có đợt mở thì GỘP vào đợt đó, không tạo đợt song song.
//
// ⭐ KHÔNG lưu `muc` riêng trên case: mức bổ trợ (1/2/3) = TRỰC TIẾP `hs_level.level` tại thời điểm
//   đọc (PLAN §0 mục 4: L1=mức1 sau giờ TA · L2=mức2 buổi riêng TA · L3=mức2 đổi GV cao cấp) — 2
//   field cùng 1 sự thật là trùng lặp, đọc JOIN thay vì lưu 2 nơi (CLAUDE.md §4: "1 cột trạng thái
//   hiện tại"). Chọn "mức" ở màn Duyệt = chọn thẳng `levelChot` truyền cho `duyetLevel`.
// ⭐ Thái độ THUẦN không qua đây (PLAN §0 mục 10) — chỉ `loai='kien_thuc'` mở case. Caller (UI)
//   chịu trách nhiệm không gọi hàm này cho case thái độ.
import { supabase } from './supabase'
import { monXemDuoc, locMon } from './monQuyen'
import { getMasteryHS, dangInfoCuaMon } from './mastery'
import { homNayVN, congNgay } from './tuan'
import { RESULT_VALUE } from '../gami/mastery.js'
import { fetchAllRows } from './pgrest' // phân trang THẬT — PostgREST cap 1000 dòng/query, xem pgrest.ts

import { RETEST_BAT, KET_QUA_CASE_TEN } from './botro_yeu_ca' // ⏸ hold retest 29/09 — định nghĩa + lý do ở botro_yeu_ca.ts
export { RETEST_BAT, KET_QUA_CASE_TEN }

const LIMIT = 10000

export type NguonBoTroYeu = 'ai_de_xuat' | 'thu_cong' | 'chuong_do' | 'gv_tien_quyet'

// Gộp dạng vào 1 case ĐÃ TỒN TẠI — idempotent (upsert ignoreDuplicates), an toàn gọi lại nhiều lần.
async function themDangVaoCase(boTroYeuId: string, maDangs: string[]): Promise<void> {
  if (!maDangs.length) return
  const { error } = await supabase.from('bo_tro_yeu_dang')
    .upsert(
      maDangs.map((ma) => ({ bo_tro_yeu_id: boTroYeuId, ma_dang: ma })),
      { onConflict: 'bo_tro_yeu_id,ma_dang', ignoreDuplicates: true },
    )
  if (error) throw error
}

// Mở đợt MỚI hoặc GỘP dạng vào đợt đang mở. Gọi SAU khi `duyetLevel` (loai='kien_thuc') chốt
// level_chot ≥ 1 VÀ người duyệt chọn "Bổ trợ" — KHÔNG gọi cho "theo dõi thêm"/"bỏ theo dõi" (2
// quyết định đó chỉ ghi log qua `duyetLevel`, không mở case).
// Idempotent theo dạng: gọi lại với cùng `maDangs` không tạo dòng trùng (upsert ignoreDuplicates) —
// an toàn nếu UI gọi lại do lỗi mạng giữa chừng.
export async function moHoacGopCaseBoTroYeu(input: {
  hocSinhId: string
  mon: string
  maDangs: string[]           // dạng cần bổ trợ — chọn ở bước "duyệt nội dung" (bước riêng, SAU bước này)
  nguon: NguonBoTroYeu
  lyDo?: string | null
  phan?: 'chung' | 'hinh'     // 19/12: bổ trợ Đại và Hình luôn riêng, mỗi phần một đợt mở. Không truyền ⇒ không lọc (DB chưa áp mig 202612190015 thì case chưa có phần)
  uuTien?: UuTienCase // Thùy 20/09: mức ưu tiên của CASE (khác level) — chỉ ghi khi MỞ MỚI; case đang mở giữ ưu tiên cũ (sửa ở Xếp lịch)
}): Promise<{ boTroYeuId: string; moMoi: boolean; caseTruocId: string | null }> {
  const { data: { user } } = await supabase.auth.getUser()
  const actor = user?.id ?? null
  const phan = input.phan

  let qDangXu = supabase.from('bo_tro_yeu')
    .select('id')
    .eq('hoc_sinh_id', input.hocSinhId).eq('mon', input.mon).eq('trang_thai', 'dang_xu')
  if (phan) qDangXu = qDangXu.eq('phan', phan)
  const { data: dangXu, error: eSel } = await qDangXu.order('created_at').limit(1).maybeSingle()
  if (eSel) throw eSel

  let boTroYeuId: string
  let moMoi = false
  let caseTruocId: string | null = null

  if (dangXu) {
    boTroYeuId = (dangXu as any).id
  } else {
    // Đợt gần nhất đã hoàn_thành của (HS, môn) — nối chuỗi lịch sử leo thang (mig 202608181007,
    // Thùy 08-18: cần biết "HS này đã bổ trợ mấy lần" ở màn Đánh giá hiệu suất).
    let qTruoc = supabase.from('bo_tro_yeu')
      .select('id')
      .eq('hoc_sinh_id', input.hocSinhId).eq('mon', input.mon).eq('trang_thai', 'hoan_thanh')
    if (phan) qTruoc = qTruoc.eq('phan', phan)
    const { data: dotTruoc } = await qTruoc
      .order('created_at', { ascending: false }).limit(1).maybeSingle()
    caseTruocId = (dotTruoc as any)?.id ?? null

    const { data: created, error: eIns } = await supabase.from('bo_tro_yeu').insert({
      hoc_sinh_id: input.hocSinhId, mon: input.mon, nguon: input.nguon,
      ly_do: input.lyDo ?? null, actor, case_truoc_id: caseTruocId, uu_tien: input.uuTien ?? 2, ...(phan ? { phan } : {}),
    }).select('id').single()
    if (eIns) throw eIns
    boTroYeuId = (created as any).id
    moMoi = true
  }

  await themDangVaoCase(boTroYeuId, input.maDangs)
  return { boTroYeuId, moMoi, caseTruocId }
}

// ── BƯỚC 4 — CHỌN NỘI DUNG (PLAN-botro-yeu.md quyết định 08 + 0.4) ─────────────────
// "Cấu hình đã chọn" = CHÍNH các dòng `bo_tro_yeu_dang` — không có bảng nháp riêng. Sinh tài
// liệu thật (câu, số lượng) là bước KHÁC, sau khi có ngày bổ trợ (bước xếp lịch).

export type CaseBoTroYeuItem = {
  id: string
  hoc_sinh_id: string
  ho_ten: string
  ma_hs: string | null
  khoi: string | null
  mon: string
  nguon: NguonBoTroYeu
  ly_do: string | null
  created_at: string
  soDang: number
  ban_do?: 'cu' | 'moi' // bản đồ mastery lúc MỞ ca (DB điền theo công tắc, không đổi suốt đời ca — mig 202610241000)
}

// Case đang mở (dang_xu) — cho màn "Nội dung bổ trợ yếu" chọn/rà dạng trước khi xếp lịch.
export async function listCaseDangMo(mon?: string): Promise<CaseBoTroYeuItem[]> {
  let q = supabase.from('bo_tro_yeu')
    .select('id, hoc_sinh_id, mon, nguon, ly_do, created_at, ban_do, hoc_sinh:hoc_sinh_id(ho_ten, ma_hs, khoi), bo_tro_yeu_dang(id)')
    .eq('trang_thai', 'dang_xu').order('created_at', { ascending: true }).limit(LIMIT)
  if (mon) q = q.eq('mon', mon)
  q = locMon(q, 'mon', await monXemDuoc())   // 16/11: quyền môn
  const { data, error } = await q
  if (error) throw error
  return (data ?? []).map((r: any) => ({
    id: r.id, hoc_sinh_id: r.hoc_sinh_id, ho_ten: r.hoc_sinh?.ho_ten ?? '?', ma_hs: r.hoc_sinh?.ma_hs ?? null,
    khoi: r.hoc_sinh?.khoi ?? null, mon: r.mon, nguon: r.nguon, ly_do: r.ly_do, created_at: r.created_at,
    soDang: (r.bo_tro_yeu_dang ?? []).length, ban_do: r.ban_do ?? 'cu',
  }))
}

// Nhóm của dạng + mastery theo lần (Thùy 10/11: bổ trợ theo NHÓM — màn Nội dung gom dạng theo nhóm). Tính ở DB.
export type NhomCuaDang = {
  nhom_id: string | null; ten_nhom: string | null; nhom_score: number | null; nhom_muc: 'dat' | 'can_luyen' | 'yeu' | null; nhom_n: number | null
}
export type DangCuaCase = {
  id: string; ma_dang: string; ten_dang: string; ten_chuyen_de: string
  day_at: string | null; dong_at: string | null
  score: number | null; muc: 'dat' | 'can_luyen' | 'yeu' | null; n: number | null
} & NhomCuaDang
const numOrNull = (v: unknown) => (v == null ? null : Number(v))
const nhomCua = (r: any): NhomCuaDang => ({
  nhom_id: r.nhom_id ?? null, ten_nhom: r.ten_nhom ?? null, nhom_score: numOrNull(r.nhom_score), nhom_muc: r.nhom_muc ?? null, nhom_n: r.nhom_n ?? null,
})

// Dạng đã chọn của 1 case, kèm TÊN (join bản đồ ĐÚNG BẢNG theo môn — ma_dang không unique xuyên môn,
// CLAUDE.md bẫy #1 / HANDOFF ②: không được suy tên mà thiếu `mon`).
export async function getDangCuaCase(boTroYeuId: string): Promise<DangCuaCase[]> {
  // 10/11: tên + nhóm + mastery dạng/nhóm lấy một lượt ở DB (fn_btyeu_case_dang_nhom), đã xếp nhóm yếu nhất trước
  const { data, error } = await supabase.rpc('fn_btyeu_case_dang_nhom', { p_case: boTroYeuId }).limit(LIMIT)
  if (error) throw error
  return ((data ?? []) as any[]).map((r) => ({
    id: r.id, ma_dang: r.ma_dang, ten_dang: r.ten_dang, ten_chuyen_de: r.ten_chuyen_de ?? '',
    day_at: r.day_at, dong_at: r.dong_at, score: numOrNull(r.score), muc: r.muc ?? null, n: r.n ?? null, ...nhomCua(r),
  }))
}

// Dạng YẾU/CẦN LUYỆN của HS theo mastery hiện tại — nguồn gợi ý cho nút "+ Thêm dạng" (Thùy 09-02:
// "bấm thêm dạng thì phải hiện dạng nó yếu, hiện toàn bộ thì chọn kiểu gì"). Số lấy từ `getMasteryHS`
// (fn_mastery_cells, §2.0) GỘP cả BTVN cho khớp `score` của stat sheet Dashboard (ET+MT+BTVN). Chỉ là
// GỢI Ý — người duyệt vẫn tick/bỏ; dạng chưa đo hoặc khối khác đi đường "tìm toàn bản đồ" (DangPicker).
export type DangGoiY = {
  ma_dang: string; ten_dang: string; ten_chuyen_de: string
  score: number; n: number; muc: 'yeu' | 'can_luyen'; tin: 'cao' | 'tb' | 'thap'
} & NhomCuaDang
export async function getDangYeuGoiY(hocSinhId: string, mon: string, banDo: 'cu' | 'moi' = 'moi'): Promise<DangGoiY[]> {
  // Ca mở sau khi bật bản đồ mới ⇒ gợi ý theo mastery bản đồ mới (lọc + tên + sắp ở DB — §2.0)
  if (banDo === 'moi') {
    // 10/11: kèm nhóm + mastery nhóm (fn_btyeu_dang_goi_y_nhom), nhóm yếu nhất trước
    const { data, error } = await supabase.rpc('fn_btyeu_dang_goi_y_nhom', { p_hs: hocSinhId, p_mon: mon }).limit(LIMIT)
    if (error) throw error
    return ((data ?? []) as any[]).map((d) => ({
      ma_dang: d.ma_dang, ten_dang: d.ten_dang, ten_chuyen_de: d.ten_chuyen_de,
      score: Number(d.score), n: d.n, muc: d.muc, tin: d.tin, ...nhomCua(d),
    }))
  }
  const all = await getMasteryHS(hocSinhId, mon, { includeBTVN: true })
  return all // mọi nhánh của môn — bổ trợ yếu bật cho Hình học + Hình giải tích (Thùy 29/09)
    .filter((d) => d.mastery && d.mastery.muc !== 'dat') // lọc theo NHÃN DB đã tính (fn_mastery_cells), không tính lại
    .map((d) => ({
      ma_dang: d.ma_dang, ten_dang: d.ten_dang, ten_chuyen_de: d.ten_chuyen_de,
      score: d.mastery!.score, n: d.mastery!.n, muc: d.mastery!.muc as 'yeu' | 'can_luyen', tin: d.mastery!.tin,
      nhom_id: null, ten_nhom: null, nhom_score: null, nhom_muc: null, nhom_n: null,
    }))
    .sort((a, b) => a.score - b.score || b.n - a.n) // yếu nhất lên đầu; cùng điểm thì đo nhiều (tin hơn) trước
}

// Thêm tay — dùng cho "chủ động search dạng bài" (kể cả dạng khối KHÁC, kiến thức năm trước).
// Dùng chung `DangPicker` (TaiLieuBuilder.tsx) truyền `khoi` tự chọn — picker không ép đúng khối HS.
export async function themDangTayVaoCase(boTroYeuId: string, maDangs: string[]): Promise<void> {
  await themDangVaoCase(boTroYeuId, maDangs)
}

// Bỏ 1 dạng khỏi case — CHỈ khi CHƯA dạy (`day_at` null). Dạng đã dạy là bằng chứng vận hành thật
// (GV đã tick "đã dạy"), xoá sẽ mất dấu — chặn cứng, không phải validate mềm ở UI (CLAUDE.md §1.5).
export async function boDangKhoiCase(dangId: string): Promise<void> {
  const { data: row, error: eSel } = await supabase.from('bo_tro_yeu_dang').select('day_at').eq('id', dangId).single()
  if (eSel) throw eSel
  if ((row as any)?.day_at) throw new Error('Dạng này đã dạy — không xoá được (mất dấu vận hành).')
  const { error } = await supabase.from('bo_tro_yeu_dang').delete().eq('id', dangId)
  if (error) throw error
}

// ── BƯỚC 6 — XẾP LỊCH (PLAN §0 mục 3+9) ────────────────────────────────────────────
// Buổi bổ trợ yếu = `buoi_hoc(loai='bo_tro_yeu')`, ĐỐI XỨNG buổi bù (`taoBuoiBu`, botro.ts) —
// TA/GV đứng lớp (nguoi_day_tg) làm cả chấm ET lẫn đánh giá, y hệt buổi bù (Thùy 07-26 nhất quán).
// Phòng: mảng `ROOMS` cứng tạm (TKBScreen.tsx) — KHÔNG check trùng lịch (PLAN mục 9, chờ dự án
// Quản lý phòng học riêng). `case_truoc_id`/mức đọc qua `hs_level`, KHÔNG lưu ở đây.

// Thùy 20/09: `daXep` = ĐANG CÓ buổi đã xếp CHƯA HỌC (không còn là "đã từng có buổi") — case học xong 1 buổi mà còn dạng chưa dạy
// quay lại cột "Chờ xếp". 1 case tối đa 1 buổi chờ học (trigger DB `trg_btyeu_mot_buoi_cho_hoc`).
export type UuTienCase = 1 | 2 | 3
export const UU_TIEN_TEN: Record<UuTienCase, string> = { 3: 'Ưu tiên cao', 2: 'Thường', 1: 'Thấp' }
export type BuoiChoHoc = { buoi_id: string; ngay: string; gio_bat_dau: string | null; gio_ket_thuc: string | null; phong: string | null; nguoi_day_tg: string | null; nguoi_ten: string | null; diem_danh: string | null; qua_ngay: boolean }
// Thùy 22/09 — 4 trạng thái giai đoạn (KHÔNG còn "vòng" — Thùy 23/11: 1 em · 1 lần xếp · 1 tuần): Chờ duyệt (hàng đợi, chưa có case) → Đang bổ trợ → Chờ retest → Hoàn thành. `giaiDoan` từ DB.
export type GiaiDoanVong = 'dang_bo_tro' | 'cho_retest' | 'hoan_thanh'
export const GIAI_DOAN_TEN: Record<GiaiDoanVong, string> = { dang_bo_tro: 'Đang bổ trợ', cho_retest: 'Chờ retest', hoan_thanh: 'Hoàn thành' }
export type CaseChoXep = CaseBoTroYeuItem & {
  phan?: 'chung' | 'hinh'   // 19/12: bổ trợ Đại và Hình là hai case riêng
  daXep: boolean; uuTien: UuTienCase; level: number; soDangChuaDay: number; soBuoiDaHoc: number
  buoiChoHoc: BuoiChoHoc | null; soDangMoiSauXep: number // >0 = "đợt mới" gộp vào SAU khi buổi đã xếp
  giaiDoan: GiaiDoanVong
  soDangCanDay: number; soDangChoRetest: number; soDangXong: number; soDangMay: number // dạng máy đề xuất (người bấm thêm), chưa dạy
  soDangBaoDong: number // dạng do GV/TA bấm chuông báo động KHI em đang có case ⇒ add thẳng (trigger DB), chưa dạy
  trangThai: 'dang_xu' | 'hoan_thanh'; hoanThanhAt: string | null; ketQua: string | null
  soBuoiKhongDienRa: number; khongDienRaGanNhat: string | null // buổi huỷ (qua ngày không điểm danh / TA huỷ) — tag "không diễn ra"
  retestNgay: string | null
}
// Dạng yếu MỚI của em đang bổ trợ (yếu + ≥3 lần đo + có lần đo SAU khi mở case) — máy ĐỀ XUẤT, người bấm "Thêm" mới vào case
// (nguon='may'). Không tự gộp: lần đo 22/09 tự gộp sẽ nhét 116 dạng yếu-cũ vào 63 case, đè quyết định của người duyệt ở bước Nội dung.
export type DangMayDeXuat = { case_id: string; hoc_sinh_id: string; ma_dang: string; ten_dang: string; score: number; n: number }
export async function deXuatDangMoi(mon?: string): Promise<DangMayDeXuat[]> {
  const { data, error } = await supabase.rpc('fn_btyeu_de_xuat_dang_moi', { p_mon: mon ?? null, p_case: null, p_thuc_hien: false })
  if (error) throw error
  return ((data as any)?.chi_tiet ?? []) as DangMayDeXuat[]
}
// Dọn ca ĐÃ XẾP mà KHÔNG DIỄN RA (qua ngày, không điểm danh có mặt) ⇒ tự huỷ (giữ dấu), case về Cần xếp. Gọi khi mở màn Xếp. Idempotent.
export async function donCaKhongDienRa(): Promise<{ buoi_id: string; ngay: string }[]> {
  const { data, error } = await supabase.rpc('fn_btyeu_don_ca_khong_dien_ra')
  if (error) throw error
  return (data as any[]) ?? []
}
// Tự bù retest (Thùy 24/09): dạng chờ retest mà chưa có câu retest nào đang mở ⇒ bổ sung (dạng chưa có MCQ tự thông khi có MCQ). Chạy khi mở màn Xếp.
export async function buRetestTon(): Promise<number> {
  const { data, error } = await supabase.rpc('fn_btyeu_bu_retest_ton')
  if (error) throw error
  return (data as number) ?? 0
}
// Lịch sử bổ trợ 1 em (1 môn) N ngày — mọi hoạt động (buổi yếu/bù/đuổi · retest · duyệt · báo động · case), sắp giảm dần theo thời gian.
export type SuKienBoTro = { t: string; loai: 'buoi' | 'retest' | 'duyet' | 'bao_dong' | 'case_mo' | 'case_dong'; d: Record<string, unknown> }
export async function lichSuBoTroHS(hocSinhId: string, mon: string, soNgay = 14): Promise<SuKienBoTro[]> {
  const { data, error } = await supabase.rpc('fn_btyeu_lich_su_hs', { p_hoc_sinh: hocSinhId, p_mon: mon, p_so_ngay: soNgay })
  if (error) throw error
  return (data as SuKienBoTro[]) ?? []
}
// Tab Retest (Thùy 23/09): mọi bài retest tầng 2 — chờ làm · quá hạn · đã nộp (kết quả từng dạng). Dời ngày khi quá hạn/em nghỉ.
export type RetestTheoDoi = {
  bai_test_id: string; ngay: string; mon: string; so_cau: number; trang_thai_bai: string
  hoc_sinh_id: string; ho_ten: string; ma_hs: string | null; khoi: string | null; lop: string | null; lop_id: string | null; ta_lop: string | null
  case_id: string | null; ca_ngay: string | null; ca_nguoi: string | null
  da_nop: boolean; nop_at: string | null; so_dung: number; qua_han: boolean; tre_ngay: number
  dang: { ma_dang: string; ten_dang: string; so_cau: number; so_dung: number; dat: boolean | null; diem: number | null }[]
}
export async function retestTheoDoi(mon?: string): Promise<RetestTheoDoi[]> {
  const { data, error } = await supabase.rpc('fn_btyeu_retest_theo_doi', { p_mon: mon ?? null, p_so_ngay_nop: 14 })
  if (error) throw error
  return (data as RetestTheoDoi[]) ?? []
}
export async function retestDoiNgay(baiTestId: string, ngay: string): Promise<void> {
  const { error } = await supabase.rpc('fn_btyeu_retest_doi_ngay', { p_bai_test: baiTestId, p_ngay: ngay })
  if (error) throw error
}
export async function themDangMayVaoCase(caseId: string): Promise<number> {
  const { data, error } = await supabase.rpc('fn_btyeu_de_xuat_dang_moi', { p_mon: null, p_case: caseId, p_thuc_hien: true })
  if (error) throw error
  return (data as any)?.them ?? 0
}
export async function datUuTienCase(boTroYeuId: string, uuTien: UuTienCase): Promise<void> {
  const { error } = await supabase.from('bo_tro_yeu').update({ uu_tien: uuTien }).eq('id', boTroYeuId) // trigger chặn quá trần Cao
  if (error) throw error
}

// ── SỨC CHỨA (Thùy 29/09; 09/10 nâng 50 → 70 vì thêm iPad): ≤ 70 em đang bổ trợ yếu cùng lúc, trong đó ≤ 20 ưu tiên Cao — chặn cứng bằng trigger
// trg_btyeu_suc_chua (mig 202609291556). Muốn thêm em: hạ L0 / huỷ em cũ, hoặc hạ ưu tiên 1 em Cao.
export type SucChua = { dang: number; cao: number; tran: number; tran_cao: number }
export async function laySucChua(): Promise<SucChua> {
  const { data, error } = await supabase.rpc('fn_btyeu_suc_chua')
  if (error) throw error
  return data as SucChua
}
// Capacity THEO KHỐI (Thùy 27/10): 40% × tổng đơn vị trong lịch bổ trợ (lịch trực) của khối. Chỉ hiển thị, không chặn. Mig 202610271546.
export type CapacityKhoi = { khoi: string; dv_lich: number; capacity: number; dung: number; case_n: number; cao_n: number }
export async function layCapacityKhoi(mon?: string): Promise<CapacityKhoi[]> {
  const { data, error } = await supabase.rpc('fn_btyeu_capacity_khoi', { p_mon: mon ?? null })
  if (error) throw error
  return (data ?? []) as CapacityKhoi[]
}
// null = được mở case mới với ưu tiên này; text = lý do chặn (kiểm TRƯỚC khi Duyệt ghi level).
export async function kiemSucChua(hocSinhId: string, mon: string, uuTien: UuTienCase): Promise<string | null> {
  const { data, error } = await supabase.rpc('fn_btyeu_kiem_suc_chua', { p_hs: hocSinhId, p_mon: mon, p_uu_tien: uuTien })
  if (error) throw error
  return (data as string | null) ?? null
}

// Case đã có ≥1 dạng (đã qua bước 4) — CẦN xếp lịch. `daXep` = đã có buổi nào gắn case này chưa
// (kể cả buổi đã huỷ vẫn tính đã-từng-xếp, hiển thị để OPS xếp buổi MỚI, không lặp tay tìm lại).
export async function listCaseChoXepLich(mon?: string): Promise<CaseChoXep[]> {
  // RPC `fn_btyeu_case_xep_lich` (migration 202609201300) — đã sắp: ưu tiên cao trước, cùng ưu tiên thì case mở lâu hơn trước.
  const { data, error } = await supabase.rpc('fn_btyeu_case_xep_lich', { p_mon: mon ?? null })
  if (error) throw error
  return ((data ?? []) as any[])
    .map((r) => ({
      id: r.id, hoc_sinh_id: r.hoc_sinh_id, ho_ten: r.ho_ten ?? '?', ma_hs: r.ma_hs ?? null, khoi: r.khoi ?? null, mon: r.mon,
      nguon: r.nguon, ly_do: r.ly_do, created_at: r.created_at, soDang: r.so_dang,
      daXep: !!r.buoi_cho_hoc, uuTien: r.uu_tien as UuTienCase, phan: r.phan, level: r.level ?? 0, soDangChuaDay: r.so_dang_chua_day, soBuoiDaHoc: r.so_buoi_da_hoc,
      buoiChoHoc: r.buoi_cho_hoc ?? null, soDangMoiSauXep: r.so_dang_moi_sau_xep ?? 0,
      giaiDoan: (r.giai_doan ?? 'dang_bo_tro') as GiaiDoanVong,
      soDangCanDay: r.so_dang_can_day ?? 0, soDangChoRetest: r.so_dang_cho_retest ?? 0, soDangXong: r.so_dang_xong ?? 0, soDangMay: r.so_dang_may ?? 0, soDangBaoDong: r.so_dang_bao_dong ?? 0,
      trangThai: r.trang_thai ?? 'dang_xu', hoanThanhAt: r.hoan_thanh_at ?? null, ketQua: r.ket_qua ?? null,
      soBuoiKhongDienRa: r.so_buoi_khong_dien_ra ?? 0, khongDienRaGanNhat: r.khong_dien_ra_gan_nhat ?? null,
      retestNgay: r.retest_ngay ?? null,
    }))
    // Thùy 22/09: MỌI case đang mở hiện ở màn Xếp suốt vòng (kể cả chờ retest) — không lọc nữa; màn tự chia nhóm theo giaiDoan.
}

// ── GỢI Ý MẶC ĐỊNH KHI XẾP LỊCH (Thùy 09-02) ─────────────────────────────────────────
// Mức 1 (L1, trước/sau giờ): ngày = BUỔI HỌC THƯỜNG của lớp HS (TKB × ngày, như `buoiAoCuaKhoang`
// gami.ts), mặc định buổi tiếp theo; giờ/phòng theo slot; người = TA chính của lớp (phan_cong_lop).
// Mức 2/3 (buổi riêng): mặc định giống CA BỔ TRỢ YẾU GẦN NHẤT em đã học; chưa có thì để trống.
// Đây là DEFAULT để người xếp sửa — không phải ràng buộc; chỉ là list thô + tra cứu (§2.0 cho phép).
const thuOf = (ngay: string): number => { const d = new Date(ngay + 'T00:00:00').getDay(); return d === 0 ? 8 : d + 1 } // CN=8, T2=2..T7=7
const SO_NGAY_TKB_TOI = 28

export type BuoiLopSapToi = {
  lop_id: string; ten_lop: string; ngay: string; thu: number
  gio_bat_dau: string | null; gio_ket_thuc: string | null; phong: string | null
  daMo: boolean // đã có dòng buoi_hoc thường (giờ/phòng lấy từ đó — có thể đã đổi so với TKB)
}
export type GoiYXepLich = {
  lops: { id: string; ten_lop: string }[]          // lớp đang học của HS ở MÔN này (thường 1)
  buoiSapToi: BuoiLopSapToi[]                       // hôm nay → +28 ngày, tăng dần
  ta_id: string | null                              // TA chính lớp đầu tiên
  ganNhat: { ngay: string; gio_bat_dau: string | null; gio_ket_thuc: string | null; phong: string | null; nguoi_day_tg: string | null } | null
}

export async function goiYXepLichBoTroYeu(hocSinhId: string, mon: string): Promise<GoiYXepLich> {
  const homNay = homNayVN()
  const den = congNgay(homNay, SO_NGAY_TKB_TOI)

  const [{ data: ghiDanh, error: eGd }, { data: buoiCu, error: eCu }] = await Promise.all([
    supabase.from('hoc_sinh_lop')
      .select('lop_id, lop:lop_id!inner(id, ten_lop, mon, ngay_khai_giang, trang_thai)')
      .eq('hoc_sinh_id', hocSinhId).eq('trang_thai', 'dang_hoc').eq('lop.mon', mon).limit(LIMIT),
    supabase.from('buoi_hoc_hs')
      .select('buoi:buoi_hoc_id(ngay, gio_bat_dau, gio_ket_thuc, phong, nguoi_day_tg, trang_thai, loai)')
      .eq('hoc_sinh_id', hocSinhId).not('bo_tro_yeu_id', 'is', null).limit(LIMIT),
  ])
  if (eGd) throw eGd
  if (eCu) throw eCu

  const lops = ((ghiDanh ?? []) as any[]).map((r) => r.lop).filter((l) => l && l.trang_thai === 'dang_hoc')
  const lopIds = lops.map((l) => l.id)

  let buoiSapToi: BuoiLopSapToi[] = []
  let ta_id: string | null = null
  if (lopIds.length) {
    const [{ data: slots, error: eTkb }, { data: daMo }, { data: pc }] = await Promise.all([
      supabase.from('thoi_khoa_bieu')
        .select('lop_id, thu, gio_bat_dau, gio_ket_thuc, phong, hieu_luc_tu, hieu_luc_den')
        .in('lop_id', lopIds).lte('hieu_luc_tu', den).limit(LIMIT),
      supabase.from('buoi_hoc').select('lop_id, ngay, gio_bat_dau, gio_ket_thuc, phong')
        .in('lop_id', lopIds).eq('loai', 'thuong').neq('trang_thai', 'huy').gte('ngay', homNay).lte('ngay', den).limit(LIMIT),
      supabase.from('phan_cong_lop').select('nhan_su_id, vai_tro, la_chinh').eq('lop_id', lopIds[0]).eq('vai_tro', 'tg').limit(LIMIT),
    ])
    if (eTkb) throw eTkb
    const lopMap = new Map(lops.map((l) => [l.id, l]))
    const moMap = new Map(((daMo ?? []) as any[]).map((b) => [`${b.lop_id}|${b.ngay}`, b]))
    const seen = new Set<string>() // 1 (lớp × ngày) = 1 buổi thường — TKB có thể có slot chồng (xem timBuoiTheoLop)
    for (let d = homNay; d <= den; d = congNgay(d, 1)) {
      const thu = thuOf(d)
      for (const s of (slots ?? []) as any[]) {
        const l = lopMap.get(s.lop_id)
        if (!l || s.thu !== thu || s.hieu_luc_tu > d || (s.hieu_luc_den && s.hieu_luc_den < d)) continue
        if (!l.ngay_khai_giang || l.ngay_khai_giang > d) continue
        const k = `${s.lop_id}|${d}`
        if (seen.has(k)) continue
        seen.add(k)
        const mo = moMap.get(k)
        buoiSapToi.push({
          lop_id: s.lop_id, ten_lop: l.ten_lop, ngay: d, thu,
          gio_bat_dau: mo?.gio_bat_dau ?? s.gio_bat_dau ?? null, gio_ket_thuc: mo?.gio_ket_thuc ?? s.gio_ket_thuc ?? null,
          phong: mo?.phong ?? s.phong ?? null, daMo: !!mo,
        })
      }
    }
    buoiSapToi.sort((a, b) => a.ngay.localeCompare(b.ngay) || (a.gio_bat_dau ?? '').localeCompare(b.gio_bat_dau ?? ''))
    const pcs = (pc ?? []) as any[]
    ta_id = pcs.find((p) => p.la_chinh)?.nhan_su_id ?? pcs[0]?.nhan_su_id ?? null
  }

  const cu = ((buoiCu ?? []) as any[]).map((r) => r.buoi)
    .filter((b) => b && b.loai === 'bo_tro_yeu' && b.trang_thai !== 'huy')
    .sort((a, b) => b.ngay.localeCompare(a.ngay))
  const g = cu[0]
  const ganNhat = g ? { ngay: g.ngay, gio_bat_dau: g.gio_bat_dau, gio_ket_thuc: g.gio_ket_thuc, phong: g.phong, nguoi_day_tg: g.nguoi_day_tg } : null

  return { lops: lops.map((l) => ({ id: l.id, ten_lop: l.ten_lop })), buoiSapToi, ta_id, ganNhat }
}

// Tạo buổi bổ trợ yếu MỚI + gắn case + HS. 1 buổi = 1 HS (khác buổi bù có thể gom nhiều lần-nghỉ,
// bổ trợ yếu luôn riêng-1-em dù mức 1 hay mức 2 — PLAN §0 mục 4, không có khái niệm gộp lớp).
export async function taoBuoiBoTroYeu(input: {
  boTroYeuId: string
  hocSinhId: string
  ngay: string
  gio_bat_dau?: string | null
  gio_ket_thuc?: string | null   // có giờ kết thúc thì lịch phòng (phong.ts) mới tính được trùng
  phong?: string | null
  nguoi_day_tg?: string | null   // TA (mức 1/2) hoặc GV cao cấp (mức 3) — người gọi tự chọn đúng pool
}): Promise<string> {
  const { data: { user } } = await supabase.auth.getUser()
  const { data, error } = await supabase.from('buoi_hoc').insert({
    loai: 'bo_tro_yeu', lop_id: null, ngay: input.ngay, thu: thuOf(input.ngay),
    gio_bat_dau: input.gio_bat_dau ?? null, gio_ket_thuc: input.gio_ket_thuc ?? null,
    phong: input.phong ?? null, nguoi_day_tg: input.nguoi_day_tg ?? null, trang_thai: 'mo', created_by: user?.id ?? null,
  }).select('id').single()
  if (error) throw error
  const buoiId = (data as any).id
  const { error: eHs } = await supabase.from('buoi_hoc_hs')
    .insert({ buoi_hoc_id: buoiId, hoc_sinh_id: input.hocSinhId, bo_tro_yeu_id: input.boTroYeuId })
  if (eHs) throw eHs
  return buoiId
}

// ── TRẠNG THÁI CA BỔ TRỢ (PLAN §2 "vòng đời — PURE-DERIVE") ─────────────────────────
// KHÔNG thêm cột trạng-thái-con nào — giai đoạn suy TỪ dữ liệu con (buổi + dạng day_at/dong_at),
// đúng CLAUDE.md §4 "1 cột trạng thái hiện tại, không đẻ state ảo".
export type TienDoCase = {
  id: string; hoc_sinh_id: string; ho_ten: string; mon: string
  soDang: number; soDaDay: number; soDaDong: number
  buoiGanNhat: { ngay: string; trang_thai: string; danh_gia_xong_at: string | null } | null
  giaiDoan: 'cho_noi_dung' | 'cho_xep_lich' | 'da_xep' | 'cho_retest' | 'hoan_thanh'
}

export async function layTienDoCa(mon?: string): Promise<TienDoCase[]> {
  let q = supabase.from('bo_tro_yeu')
    .select('id, hoc_sinh_id, mon, hoc_sinh:hoc_sinh_id(ho_ten), bo_tro_yeu_dang(id, day_at, dong_at)')
    .eq('trang_thai', 'dang_xu').limit(LIMIT)
  if (mon) q = q.eq('mon', mon)
  const { data, error } = await q
  if (error) throw error
  const rows = (data ?? []) as any[]
  if (!rows.length) return []

  const ids = rows.map((r) => r.id)
  const { data: buoiHs, error: eBh } = await supabase.from('buoi_hoc_hs')
    .select('bo_tro_yeu_id, buoi:buoi_hoc_id(ngay, trang_thai, danh_gia_xong_at)')
    .in('bo_tro_yeu_id', ids).limit(LIMIT)
  if (eBh) throw eBh
  const buoiMap = new Map<string, { ngay: string; trang_thai: string; danh_gia_xong_at: string | null }[]>()
  for (const r of (buoiHs ?? []) as any[]) {
    if (!r.buoi) continue
    const arr = buoiMap.get(r.bo_tro_yeu_id) ?? []
    arr.push(r.buoi)
    buoiMap.set(r.bo_tro_yeu_id, arr)
  }

  return rows.map((r) => {
    const dangs = (r.bo_tro_yeu_dang ?? []) as { id: string; day_at: string | null; dong_at: string | null }[]
    const soDang = dangs.length
    const soDaDay = dangs.filter((d) => d.day_at).length
    const soDaDong = dangs.filter((d) => d.dong_at).length
    const buois = (buoiMap.get(r.id) ?? []).sort((a, b) => Date.parse(b.ngay) - Date.parse(a.ngay))
    const buoiGanNhat = buois[0] ?? null

    let giaiDoan: TienDoCase['giaiDoan']
    if (soDang === 0) giaiDoan = 'cho_noi_dung'
    else if (!buoiGanNhat) giaiDoan = 'cho_xep_lich'
    else if (soDang > 0 && soDaDong === soDang) giaiDoan = 'hoan_thanh'
    else if (soDaDay < soDang) giaiDoan = 'da_xep'
    else giaiDoan = 'cho_retest'

    return { id: r.id, hoc_sinh_id: r.hoc_sinh_id, ho_ten: r.hoc_sinh?.ho_ten ?? '?', mon: r.mon, soDang, soDaDay, soDaDong, buoiGanNhat, giaiDoan }
  })
}

// Buổi bổ trợ yếu ĐÃ XẾP của 1 case — cho màn Xếp lịch hiện lại giờ/phòng/người dạy đã chốt.
export type BuoiBoTroYeuDaXep = {
  id: string; ngay: string; gio_bat_dau: string | null; gio_ket_thuc: string | null; phong: string | null
  nguoi_day_tg: string | null; trang_thai: string
  danh_gia_xong_at: string | null // buổi 'mo' nhưng ĐÃ HỌC + đóng ca ⇒ không phải "buổi chờ học" (Thùy 24/09: sửa buổi cũ rồi lưu ≠ xếp)
}
export async function listBuoiCuaCase(boTroYeuId: string): Promise<BuoiBoTroYeuDaXep[]> {
  const { data, error } = await supabase.from('buoi_hoc_hs')
    .select('buoi:buoi_hoc_id(id, ngay, gio_bat_dau, gio_ket_thuc, phong, nguoi_day_tg, trang_thai, danh_gia_xong_at)')
    .eq('bo_tro_yeu_id', boTroYeuId).limit(LIMIT)
  if (error) throw error
  return ((data ?? []) as any[]).map((r) => r.buoi).filter(Boolean)
    .sort((a, b) => Date.parse(b.ngay) - Date.parse(a.ngay))
}

// ── ĐÁNH GIÁ CA BỔ TRỢ (PLAN §12) — case ở mức "Chờ đánh giá" (hết dạng cần dạy, hết chờ retest) ────
// Mức tính ở DB (`fn_btyeu_trang_thai_ca`, buoc='cho_danh_gia') — cùng nguồn với màn Trạng thái ca. Đóng case thật khi người duyệt
// bấm 1 trong 5 hành vi — `dongCase`. ⚠ Hold retest (Thùy 29/09): bổ trợ yếu KẾT THÚC ngay khi hết dạng + TA đóng ca (DB đóng case,
// ket_qua 'day_xong') ⇒ không case nào tới mức này; "đánh giá sau bổ trợ" là việc học thuật — luồng khác, chưa build.
export type CaseHoanThanh = { phan?: 'chung' | 'hinh'; id: string; hoc_sinh_id: string; ho_ten: string; mon: string; created_at: string; caseTruocId: string | null }
export async function listCaseChoDanhGia(mon?: string): Promise<CaseHoanThanh[]> {
  const ds = await listTrangThaiCa(1) // chỉ cần case đang mở — hoàn thành lấy ngắn nhất
  return ds.filter((c) => c.buoc === 'cho_danh_gia' && (!mon || c.mon === mon)).map((c) => ({
    phan: c.phan, id: c.id, hoc_sinh_id: c.hoc_sinh_id, ho_ten: c.ho_ten, mon: c.mon, created_at: c.created_at, caseTruocId: c.case_truoc_id,
  }))
}

// So sánh điểm TRƯỚC (mọi lần đo trước `day_at`) và SAU (mọi lần đo từ `day_at` trở đi, gồm cả buổi
// dạy lẫn retest — không tách riêng vì cả 2 đều là "sau khi dạy") — cho popup detail bước đánh giá.
export type DangDanhGia = { ma_dang: string; ten_dang: string; truoc: number | null; nTruoc: number; sau: number | null; nSau: number; dayAt: string | null }
export async function getDanhGiaCase(boTroYeuId: string, hocSinhId: string, mon: string): Promise<DangDanhGia[]> {
  const { data: dangs, error } = await supabase.from('bo_tro_yeu_dang').select('ma_dang, day_at').eq('bo_tro_yeu_id', boTroYeuId).limit(LIMIT)
  if (error) throw error
  const rows = (dangs ?? []) as { ma_dang: string; day_at: string | null }[]
  if (!rows.length) return []
  const maDangs = rows.map((r) => r.ma_dang)

  // Per-HS, phân trang THẬT (PostgREST cap 1000/query, xem pgrest.ts) — hàm này chấm trước/sau của
  // case nên mất dòng MỚI NHẤT là kết luận sai "bổ trợ có work không". Chưa HS nào vượt 1000 (max 770
  // ngày 09-09) nhưng sẽ vượt ~giữa tháng 10, sửa sẵn cùng đợt với napLanDo.
  // Embed buoi:buoi_hoc_id(ngay) để cutoff so theo NGÀY BUỔI, không graded_at. Bài buổi 10/08 chấm
  // 23/08 phải xếp "TRƯỚC" case bổ trợ ngày 15/08 (vì buổi 10/08 xảy ra trước ngày case), không phải
  // "SAU" do graded_at=23/08 > 15/08. Sai chỗ này = kết luận "bổ trợ có work không" ngược 180°.
  const grades = await fetchAllRows<any>((from, to) => supabase.from('gami_grades')
    .select('result, graded_at, prob:problem_id(ma_dang, buoi:buoi_hoc_id(ngay))').eq('hoc_sinh_id', hocSinhId)
    .order('graded_at', { ascending: true }).order('id', { ascending: true }).range(from, to))
  const ten = new Map([...(await dangInfoCuaMon(mon, maDangs))].map(([ma, d]) => [ma, d.ten_dang])) // mọi nhánh của môn
  const avg = (arr: number[]) => arr.length ? arr.reduce((s, v) => s + v, 0) / arr.length : null

  return rows.map((r) => {
    const vals = ((grades ?? []) as any[])
      .filter((g) => g.prob?.ma_dang === r.ma_dang)
      .map((g) => ({ value: (RESULT_VALUE as Record<string, number>)[g.result], t: g.prob?.buoi?.ngay ?? g.graded_at }))
      .filter((e) => e.value !== undefined)
    const cutoff = r.day_at ? Date.parse(r.day_at) : null
    const truoc = cutoff ? vals.filter((e) => Date.parse(e.t) < cutoff) : vals
    const sau = cutoff ? vals.filter((e) => Date.parse(e.t) >= cutoff) : []
    return {
      ma_dang: r.ma_dang, ten_dang: ten.get(r.ma_dang) ?? r.ma_dang,
      truoc: avg(truoc.map((e) => e.value)), nTruoc: truoc.length,
      sau: avg(sau.map((e) => e.value)), nSau: sau.length, dayAt: r.day_at,
    }
  })
}

// Đóng case (kết thúc pipeline). KHÔNG tự "chốt level" — người duyệt vẫn gọi `duyetLevel` riêng nếu
// hành vi tiếp theo cần đổi level (giữ nguyên nguyên tắc "máy/luồng derive, người quyết level").
// Thùy 28/09: đổi mức bổ trợ của case. L0 = hết yếu, dừng bổ trợ ⇒ DB đóng case, huỷ buổi đã xếp chưa học, đóng retest chưa làm (fn_btyeu_doi_level).
export async function doiLevelCase(caseId: string, level: number, lyDo?: string | null): Promise<{ level_cu: number; level: number; buoi_huy: number; retest_dong: number; dong_case: boolean }> {
  const { data, error } = await supabase.rpc('fn_btyeu_doi_level', { p_case: caseId, p_level: level, p_ly_do: lyDo ?? null })
  if (error) throw error
  return data as any
}
// Thùy 02/12: em ở "Cần xếp" mà KHÔNG XẾP ĐƯỢC (HS bận, PH không đồng ý…) ⇒ huỷ hoạt động bổ trợ (03/12: không còn "lượt tuần"): case đóng 'bo', ghi chú
// "Không xếp được — <lý do>", không đụng mức (không phải "hết yếu"). Em đã có buổi chờ học ⇒ DB từ chối (gỡ ở Lịch phòng). Mig 202612021434.
export async function huyKhongXep(caseId: string, lyDo: string): Promise<{ case_id: string; ghi_chu_dong: string }> {
  const { data, error } = await supabase.rpc('fn_btyeu_huy_khong_xep', { p_case: caseId, p_ly_do: lyDo })
  if (error) throw error
  return data as any
}
export async function dongCase(boTroYeuId: string): Promise<void> {
  const { error } = await supabase.from('bo_tro_yeu')
    .update({ trang_thai: 'hoan_thanh', hoan_thanh_at: new Date().toISOString() }).eq('id', boTroYeuId)
  if (error) throw error
}

// ── LỊCH TRỰC BỔ TRỢ (Thùy 09-14) — slot lặp theo tuần cho môn × (khối | lớp); OPS nhập ở tab "Lịch trực" của màn
// Xếp bổ trợ yếu; form xếp tự đề xuất ca trực (xem `goiYTheoLichTruc`). Bảng + RPC: migration 202609141708.
export type LichTruc = {
  id: string; mon: string; khoi: string; bac: string; lop_id: string | null; thu: number // 09-16: phạm vi = khối + bậc (lop_id bỏ, giữ cột)
  gio_bat_dau: string; gio_ket_thuc: string; phong: string | null; nhan_su_id: string | null
  hieu_luc_tu: string; hieu_luc_den: string | null; ghi_chu: string | null
  suc_chua: number // mặc định 3 (Thùy 09-16: 1 ca tối đa 3 em — đầy là biến mất khỏi mọi chỗ chọn)
  so_ta: number; nhan_su_2_id: string | null // Thùy 24/09: ca 2 TA = 1 dòng 2 người (spec-xep-bo-tro-chung.md §2, G3)
  don_vi?: number // generated ở DB: 3 × (phút/30) × số TA
  lop_ten?: string | null; nhan_su_ten?: string | null; nhan_su_2_ten?: string | null
}
export async function listLichTruc(mon?: string): Promise<LichTruc[]> {
  let q = supabase.from('lich_truc_bo_tro')
    .select('*, lop:lop_id(ten_lop), ns:nhan_su_id(ho_ten), ns2:nhan_su_2_id(ho_ten)')
    .order('mon').order('khoi').order('thu').order('gio_bat_dau').limit(LIMIT)
  if (mon) q = q.eq('mon', mon)
  q = locMon(q, 'mon', await monXemDuoc())   // 16/11: quyền môn
  const { data, error } = await q
  if (error) throw error
  return ((data ?? []) as any[]).map(({ lop, ns, ns2, ...r }) => ({ ...r, lop_ten: lop?.ten_lop ?? null, nhan_su_ten: ns?.ho_ten ?? null, nhan_su_2_ten: ns2?.ho_ten ?? null }))
}
export async function themLichTruc(input: Omit<LichTruc, 'id' | 'lop_ten' | 'nhan_su_ten' | 'nhan_su_2_ten' | 'don_vi' | 'hieu_luc_tu'> & { hieu_luc_tu?: string }): Promise<string> {
  const { data: { user } } = await supabase.auth.getUser()
  const { data, error } = await supabase.from('lich_truc_bo_tro').insert({ ...input, created_by: user?.id ?? null }).select('id').single()
  if (error) throw error
  return (data as any).id
}
export async function suaLichTruc(id: string, patch: Partial<Omit<LichTruc, 'id' | 'lop_ten' | 'nhan_su_ten' | 'nhan_su_2_ten' | 'don_vi'>>): Promise<void> {
  const { error } = await supabase.from('lich_truc_bo_tro').update(patch).eq('id', id)
  if (error) throw error
}
// Kết thúc hiệu lực (không xoá cứng — giữ dấu để buổi đã xếp theo slot cũ vẫn giải thích được).
export async function ketThucLichTruc(id: string, den: string): Promise<void> { await suaLichTruc(id, { hieu_luc_den: den }) }

export type SlotTruc = { id: string; thu: number; gio_bat_dau: string; gio_ket_thuc: string; phong: string | null; nhan_su_id: string | null; nhan_su_ten: string | null; khoi: string; bac: string; lop_id: string | null; ghi_chu: string | null; suc_chua: number }
export async function lichTrucCuaHS(hocSinhId: string, mon: string): Promise<SlotTruc[]> {
  const { data, error } = await supabase.rpc('fn_lich_truc_cua_hs', { p_hoc_sinh: hocSinhId, p_mon: mon })
  if (error) throw error
  return (data as SlotTruc[]) ?? []
}
// Ca trực CỤ THỂ (ngày thật) trong N ngày tới, đã xếp thứ tự ưu tiên (Thùy 09-14):
//   (1) slot KHỚP ca bổ trợ lần trước của em (cùng thứ + giờ bắt đầu) — em/PH đã quen giờ đó;
//   (2) ca trực gần nhất sắp tới. Cùng bậc thì ngày sớm hơn trước.
export type CaTrucDeXuat = SlotTruc & { ngay: string; khopCaTruoc: boolean }
export function goiYTheoLichTruc(slots: SlotTruc[], ganNhat: GoiYXepLich['ganNhat'], soNgay = SO_NGAY_TKB_TOI): CaTrucDeXuat[] {
  if (!slots.length) return []
  const homNay = homNayVN(), den = congNgay(homNay, soNgay)
  const thuTruoc = ganNhat ? thuOf(ganNhat.ngay) : null
  const gioTruoc = ganNhat?.gio_bat_dau ? String(ganNhat.gio_bat_dau).slice(0, 5) : null
  const out: CaTrucDeXuat[] = []
  for (let d = congNgay(homNay, 1); d <= den; d = congNgay(d, 1)) {
    const thu = thuOf(d)
    for (const s of slots) if (s.thu === thu) out.push({ ...s, ngay: d, khopCaTruoc: thuTruoc === thu && gioTruoc === String(s.gio_bat_dau).slice(0, 5) })
  }
  return out.sort((a, b) => Number(b.khopCaTruoc) - Number(a.khopCaTruoc) || a.ngay.localeCompare(b.ngay) || String(a.gio_bat_dau).localeCompare(String(b.gio_bat_dau)))
}

// ── CA BỔ TRỢ SẮP TỚI (Thùy 09-16): buổi bổ trợ yếu `mo` gộp theo (môn, ngày, giờ, phòng, người) + số HS + sức chứa (từ lịch trực
// khớp). RPC `fn_btyeu_ca_sap_toi` (migration 202609161637) — tổng hợp ở DB.
export type CaSapToi = {
  mon: string; ngay: string; gio_bat_dau: string | null; gio_ket_thuc: string | null; phong: string | null
  nguoi_day_tg: string | null; nguoi_ten: string | null; so_hs: number
  hs: { buoi_id: string; hoc_sinh_id: string; ho_ten: string; khoi: string | null; diem_danh: string | null; case_id: string }[]
  lich_truc_id: string | null; suc_chua: number; lich_truc_pham_vi: string | null
}
export async function caSapToi(tu?: string, den?: string): Promise<CaSapToi[]> {
  const { data, error } = await supabase.rpc('fn_btyeu_ca_sap_toi', { p_tu: tu ?? null, p_den: den ?? null })
  if (error) throw error
  return (data as CaSapToi[]) ?? []
}
// Khoá ca = môn|ngày|giờ bđ|người dạy (KHÔNG có phòng — sửa phòng sau không được tách ca; khớp group by của fn_btyeu_ca_sap_toi).
export const khoaCa = (c: { mon: string; ngay: string; gio_bat_dau: string | null; nguoi_day_tg: string | null }) =>
  `${c.mon}|${c.ngay}|${String(c.gio_bat_dau ?? '').slice(0, 5)}|${c.nguoi_day_tg ?? ''}`
// Ca trực đề xuất CÒN CHỖ (Thùy 09-16: đầy = biến mất). `dem` = số HS hiện có theo khoá ca (từ caSapToi). Trả kèm soHs để hiện n/3.
export function caTrucConCho(ct: CaTrucDeXuat[], mon: string, dem: Map<string, number>): (CaTrucDeXuat & { soHs: number })[] {
  return ct.map((s) => ({ ...s, soHs: dem.get(khoaCa({ mon, ngay: s.ngay, gio_bat_dau: s.gio_bat_dau, nguoi_day_tg: s.nhan_su_id })) ?? 0 }))
    .filter((s) => s.soHs < s.suc_chua)
}

// ── Trạng thái ca bổ trợ (Thùy 24/09 tối) — MỨC tính ở DB (fn_btyeu_trang_thai_ca), chi tiết popup (fn_btyeu_chi_tiet_case) ──
export type MucCa = 'cho_noi_dung' | 'can_xep' | 'da_xep' | 'cho_retest' | 'cho_danh_gia' | 'hoan_thanh'
export const MUC_CA: { k: MucCa; ten: string }[] = [
  { k: 'cho_noi_dung', ten: 'Chờ chọn dạng' }, { k: 'can_xep', ten: 'Cần xếp' }, { k: 'da_xep', ten: 'Đã xếp' },
  { k: 'cho_retest', ten: 'Chờ retest' }, { k: 'cho_danh_gia', ten: 'Chờ đánh giá' }, { k: 'hoan_thanh', ten: 'Hoàn thành' },
].filter((m) => RETEST_BAT || (m.k !== 'cho_retest' && m.k !== 'cho_danh_gia')) as { k: MucCa; ten: string }[]
// ↑ hold retest: bổ trợ yếu KẾT THÚC khi hết dạng + TA đóng ca (Thùy 29/09) — "Chờ đánh giá" là việc học thuật, DB không trả 2 mức này nữa
export type TrangThaiCa = {
  phan?: 'chung' | 'hinh'; id: string; hoc_sinh_id: string; ho_ten: string; ma_hs: string | null; khoi: string | null; mon: string; lop: string | null
  level: number; uu_tien: number; created_at: string; hoan_thanh_at: string | null; ket_qua: string | null; case_truoc_id: string | null
  so_dang: number; so_dang_can_day: number; so_dang_cho_retest: number; so_dang_xong: number
  buoi_cho_ngay: string | null; buoi_cho_gio: string | null; buoi_cho_nguoi: string | null; retest_ngay: string | null
  buoc: MucCa
}
export async function listTrangThaiCa(soNgayHoanThanh = 60): Promise<TrangThaiCa[]> {
  const { data, error } = await supabase.rpc('fn_btyeu_trang_thai_ca', { p_so_ngay_ht: soNgayHoanThanh })
  if (error) throw error
  return (data as TrangThaiCa[]) ?? []
}
export type ChiTietCase = {
  case: { id: string; ho_ten: string; ma_hs: string | null; khoi: string | null; mon: string; lop: string | null; nguon: string; ly_do: string | null
    trang_thai: string; uu_tien: number; created_at: string; hoan_thanh_at: string | null; ket_qua: string | null; ghi_chu_dong: string | null
    level: number; mo_boi: string | null }
  dang: { ma_dang: string; ten_dang: string; nguon: string; them_at: string; diem_luc_mo: number | null; so_lan_do_luc_mo: number | null
    day_at: string | null; retest_diem: number | null; retest_at: string | null; dat: boolean | null; dong_at: string | null; tt: 'chua_day' | 'day_lai' | 'cho_retest' | 'da_day' | 'xong' }[] // da_day = hold retest
  buoi: { ngay: string; gio_bat_dau: string | null; gio_ket_thuc: string | null; phong: string | null; nguoi: string | null; trang_thai: string
    ly_do_huy: string | null; diem_danh: string | null; danh_gia_xong_at: string | null; che_do: string | null; ca_truc: boolean }[]
  retest: { ngay: string; so_cau: number; da_nop: boolean; so_dung: number }[]
  duyet: { at: string; level_cu: number | null; level_may: number | null; level_chot: number; ly_do_may: string[] | null; kenh: string[] | null; ly_do_nguoi: string | null; nguoi: string | null }[]
}
export async function chiTietCase(caseId: string): Promise<ChiTietCase> {
  const { data, error } = await supabase.rpc('fn_btyeu_chi_tiet_case', { p_case: caseId })
  if (error) throw error
  return data as ChiTietCase
}
