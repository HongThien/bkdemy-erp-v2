// Data-layer "Làm tài liệu" (giáo trình…). Tài liệu = THAM CHIẾU vào kho; resolver kéo nội dung sống khi render.
import { supabase } from './supabase'
import { cumKey, listCauByDang, listDaiMap, listKhtnMap, listVatlyMap, listHoahocMap, listHgtMap, listAnhMap, listTsaMap, listBdmMap, khoiChayBanDoMoi, type CauHoi, type MapRow } from './kho/api'
import { listHinhHocMap } from './kho/hinhhoc'
import { listMoHinhLuyenMap } from './chuyenDeHinh'
import { laMaLop, bangLopCuaMa } from './kho/khoTrenLop'

const LIMIT = 10000

// ── DISPATCH KHO theo (MÔN, NHÁNH) của tài liệu (Toán→dai_, KHTN→khtn_, Toán+nhanh='hinh_gt'→hgt_).
// `nhanh` chỉ có ý nghĩa TRONG mon='Toán' (Đại/Hình giải tích cùng mon để RBAC/billing/lop.mon sạch —
// xem §1.6; phân biệt nhánh KHÔNG qua mon). Mặc định (mon≠KHTN, nhanh trống) → mã cũ KHÔNG đổi (Đại). ──
// nguLieuTbl = bảng NGỮ LIỆU (đoạn văn / thông báo / biển báo dùng chung nhiều câu) — chỉ môn có ngữ liệu (Tiếng Anh); null = môn không có.
// formTnTbl = phiên bản TRẮC NGHIỆM (distractor theo lỗi) của câu — spec-mcq-form.md. Mới có bảng dai_ (pool 1 lớp 7);
// khtn_/hgt_ là TÊN theo quy ước, bảng tạo cùng DDL khi môn đó cần — gọi sớm thì PostgREST báo lỗi to, không im lặng.
// Thiếu môn khi GHI dữ liệu học tập = lỗi (§1.6: không có dữ liệu "chung chung"); trước 16/11 các hàm tạo tự điền 'Toán'.
const canMon = (mon: string | null | undefined, viec: string): string => { if (!mon) throw new Error(`Thiếu môn khi ${viec} — không tự điền môn.`); return mon }
export function khoCuaMon(mon?: string | null, nhanh?: string | null): { cauTbl: string; banDoTbl: string; ltDangTbl: string; ltCdTbl: string; formTnTbl: string; nguLieuTbl: string | null; listMap: (khoi: string) => Promise<MapRow[]> } {
  return mon === 'KHTN'
    ? { cauTbl: 'khtn_cau_hoi', banDoTbl: 'khtn_ban_do', ltDangTbl: 'khtn_dang_ly_thuyet', ltCdTbl: 'khtn_chuyen_de_ly_thuyet', formTnTbl: 'khtn_cau_form_tn', nguLieuTbl: null, listMap: listKhtnMap }
    : mon === 'Vật lý'
    ? { cauTbl: 'vatly_cau_hoi', banDoTbl: 'vatly_ban_do', ltDangTbl: 'vatly_dang_ly_thuyet', ltCdTbl: 'vatly_chuyen_de_ly_thuyet', formTnTbl: 'vatly_cau_form_tn', nguLieuTbl: null, listMap: listVatlyMap }
    : mon === 'Hóa học'
    ? { cauTbl: 'hoahoc_cau_hoi', banDoTbl: 'hoahoc_ban_do', ltDangTbl: 'hoahoc_dang_ly_thuyet', ltCdTbl: 'hoahoc_chuyen_de_ly_thuyet', formTnTbl: 'hoahoc_cau_form_tn', nguLieuTbl: null, listMap: listHoahocMap }
    // Tiếng Anh (kho từ 02/10): KHÔNG có lý thuyết cấp chuyên đề, KHÔNG có form TN (câu vốn là trắc nghiệm) ⇒ ltCdTbl/formTnTbl
    // trỏ tên theo quy ước (bảng chưa có — gọi tới thì PostgREST báo to, không im lặng rơi về Toán như trước).
    // TSA = Toán độc lập (02/10): cùng khuôn KHTN/Đại, bảng tsa_*. (Bảng form TN/điền chưa có — gọi tới thì PostgREST báo to.)
    : mon === 'TSA'
    ? { cauTbl: 'tsa_cau_hoi', banDoTbl: 'tsa_ban_do', ltDangTbl: 'tsa_dang_ly_thuyet', ltCdTbl: 'tsa_chuyen_de_ly_thuyet', formTnTbl: 'tsa_cau_form_tn', nguLieuTbl: null, listMap: listTsaMap }
    : mon === 'Tiếng Anh'
    ? { cauTbl: 'anh_cau_hoi', banDoTbl: 'anh_ban_do', ltDangTbl: 'anh_dang_ly_thuyet', ltCdTbl: 'anh_chuyen_de_ly_thuyet', formTnTbl: 'anh_cau_form_tn', nguLieuTbl: 'anh_ngu_lieu', listMap: listAnhMap }
    // Bản đồ mới (dạng bài NDB, K6–12): toàn VIEW chỉ đọc (bdm_cau_hoi = câu theo dạng bài, bdm_ban_do = bản đồ phẳng) —
    // ghi vào view thì PostgREST báo lỗi to. Lý thuyết chuyên đề chưa có ở bản đồ mới ⇒ ltCdTbl tạm trỏ LT dạng bài.
    : nhanh === 'bdm'
    ? { cauTbl: 'bdm_cau_hoi', banDoTbl: 'bdm_ban_do', ltDangTbl: 'bdm_dang_ly_thuyet', ltCdTbl: 'bdm_dang_ly_thuyet', formTnTbl: 'bdm_cau_form_tn', nguLieuTbl: null, listMap: (k: string) => listBdmMap(k, mon ?? 'Toán') }
    : nhanh === 'hinh_gt'
    ? { cauTbl: 'hgt_cau_hoi', banDoTbl: 'hgt_ban_do', ltDangTbl: 'hgt_dang_ly_thuyet', ltCdTbl: 'hgt_chuyen_de_ly_thuyet', formTnTbl: 'hgt_cau_form_tn', nguLieuTbl: null, listMap: listHgtMap }
    // 'hinh' = giáo trình Hình bản đồ mới (mig 202610271757): phần HỌC giữ khuôn 'dang'/'btvn' của Hình·Học ⇒ đọc cùng kho;
    // phần LUYỆN (mô hình → bài) không qua đây — bản in đọc fn_tl_hl_noi_dung.
    : nhanh === 'hinh_hoc' || nhanh === 'hinh'
    // Hình học · phase HỌC (CEO 16/09): Bài phẳng, KHÔNG có cây chuyên đề/chuyên đề-lý-thuyết/formTN.
    // ltCdTbl/formTnTbl dùng lại tên bảng của Bài — botro_yeu/danhgia/detest chỉ được gọi khi tài liệu
    // Đại/KHTN/HGT (spec-mcq-form.md), chưa dùng cho phase Học ⇒ chưa cần bảng thật, tránh nợ schema.
    ? { cauTbl: 'hinh_hoc_cau_hoi', banDoTbl: 'hinh_hoc_bai', ltDangTbl: 'hinh_hoc_bai_ly_thuyet', ltCdTbl: 'hinh_hoc_bai_ly_thuyet', formTnTbl: 'hinh_hoc_bai_ly_thuyet', nguLieuTbl: null, listMap: listHinhHocMap }
    : { cauTbl: 'dai_cau_hoi', banDoTbl: 'dai_ban_do', ltDangTbl: 'dai_dang_ly_thuyet', ltCdTbl: 'dai_chuyen_de_ly_thuyet', formTnTbl: 'dai_cau_form_tn', nguLieuTbl: null, listMap: listDaiMap }
}
// REGISTRY nhánh dạng-based TRONG 1 môn (UI toggle "chọn bản đồ"). Môn không có trong registry = 1 nhánh
// duy nhất (nhanh=null), không hiện toggle. Thêm nhánh mới = thêm dòng ở đây + nhánh trong khoCuaMon —
// KHÔNG `if (mon === 'Toán')` rải rác ở component (symmetry test §1.6).
// `nhomBC` = cột báo cáo (Kết quả học tập / Report PH): Thùy 29/09 — Hình học và Hình giải tích là 2 nhánh
// RIÊNG nhưng báo cáo gộp chung nhãn "Hình". Thiếu = 'dai' (cột mặc định; môn 1 nhánh như KHTN rơi vào đây).
// `mucDoThieu` = độ khó dùng để CHIA cơ bản/nâng cao khi dạng chưa gán muc_do (Thùy 29/09: Bài Hình học
// chưa bấm độ khó ⇒ tạm tính Cơ bản). Chỉ dùng để chia cột, KHÔNG hiển thị như độ khó thật.
// `thangDo3` = mastery của nhánh tính trên 3 lần đo gần nhất thay vì 5 (Thùy 14/10: bài tập Hình làm được ít hơn Đại nhiều).
// Phải khớp fn_mastery_cells (mig 202610140130: dạng thuộc hinh_hoc_bai ⇒ cửa sổ 3). Hình giải tích = logic Đại ⇒ KHÔNG bật.
export type NhanhMon = { ma: string | null; ten: string; nhomBC?: 'dai' | 'hinh'; mucDoThieu?: number; thangDo3?: boolean }
const NHANH_CUA_MON: Record<string, NhanhMon[]> = {
  'Toán': [
    { ma: null, ten: 'Đại số' },
    { ma: 'hinh_gt', ten: 'Hình giải tích', nhomBC: 'hinh' },
    // Phase HỌC — Bài phẳng. Phase Luyện (Mô hình/Bổ đề cũ) đi luồng RIÊNG qua GiaoTrinhHinhEntry,
    // KHÔNG chung tab nhánh với Đại (CEO 16/09: "giáo trình chỉ học - giáo trình chỉ luyện độc lập").
    // ⭐ 02/10 (Thùy): rename ten → "Hình · Học" cho rõ cặp với pill mô hình "Hình · Luyện" ở MT —
    //    trước đây label "Hình học" + "Hình" (mô hình) sát nhau trong DangPickerOne, CEO không
    //    phân biệt được, tưởng MT chỉ chọn được ở "luyện".
    { ma: 'hinh_hoc', ten: 'Hình · Học', nhomBC: 'hinh', mucDoThieu: 1, thangDo3: true },
  ],
}
export function nhanhCuaMon(mon?: string | null): NhanhMon[] { return NHANH_CUA_MON[mon ?? ''] ?? [] }
// Nhánh 'bdm' (bản đồ mới K6–12) KHÔNG nằm trong NHANH_CUA_MON: nó chỉ có ở khối đã chạy bản đồ mới (DB quyết —
// _kho_ds_nhanh_khoi), thay cho Đại số + Hình giải tích; thêm vào registry tĩnh thì cấp 1 cũng hiện pill "Bản đồ mới".
export const NHANH_BDM: NhanhMon & { ma: 'bdm' } = { ma: 'bdm', ten: 'Bản đồ mới' }
export function tenNhanh(mon: string | null | undefined, nhanh: string | null | undefined): string | null {
  if (nhanh === NHANH_BDM.ma) return NHANH_BDM.ten
  return nhanhCuaMon(mon).find((n) => n.ma === (nhanh ?? null))?.ten ?? null
}
// Nhánh để CHỌN dạng/câu cho (môn, khối) — cùng luật DB `_kho_ds_nhanh_khoi`: khối đã chạy bản đồ mới ⇒ [Bản đồ mới,
// …nhánh ngoài bản đồ mới (Hình · Học)]; khối khác (cấp 1, môn khác) ⇒ registry tĩnh như cũ. Builder dùng hàm này thay
// cho nhanhCuaMon khi soạn MỚI; tài liệu cũ vẫn mở theo nhánh đã lưu.
export async function nhanhChonCuaKhoi(mon: string | null | undefined, khoi: string | null | undefined): Promise<NhanhMon[]> {
  const tinh = nhanhCuaMon(mon)
  if (!khoi || !(await khoiChayBanDoMoi(khoi, mon ?? 'Toán'))) return tinh
  return [NHANH_BDM, ...nhanhNgoaiBdm(mon)]
}
// Nhánh của môn KHÔNG nằm trong bản đồ mới (Hình · Học) — ở khối đã chạy bản đồ mới, bộ chọn dạng phải hiện thêm các nhánh
// này cạnh "Bản đồ mới" (cùng luật DB `_kho_ds_nhanh_khoi` = ['bdm', 'hinh_hoc']). Bản đồng bộ cho nơi ĐÃ biết khối chạy bản đồ mới.
export function nhanhNgoaiBdm(mon: string | null | undefined): NhanhMon[] {
  return nhanhCuaMon(mon).filter((n) => n.ma === 'hinh_hoc')
}
// Mã dạng thuộc bản đồ mới (dạng bài 'NDB…') — cùng luật DB `_kho_nhanh_cua_dang` (NDB ⇒ nhánh 'bdm'). MỘT chỗ cho
// client: tài liệu cũ (nhánh Đại) có thể mang ref_ma NDB (đổi mã lịch sử đợt 2, ôn tập/BT chọn theo bản đồ mới).
export const laMaDangBdm = (ma: string | null | undefined): boolean => !!ma && ma.startsWith('NDB')
// Nhánh kho của 1 dạng: NDB ⇒ 'bdm', còn lại giữ nhánh người gọi biết (nhánh tài liệu / nhánh mastery trả về).
export const nhanhKhoCuaDang = (ma: string | null | undefined, nhanh: string | null | undefined): string | null =>
  laMaDangBdm(ma) ? NHANH_BDM.ma : (nhanh ?? null)
// Môn có KHO HÌNH (mô hình/lưới `hinh_*` — đơn vị là BÀI/node, KHÔNG phải dạng) để ET/MT nhặt bài. Registry
// thay cho `if (mon === 'Toán')` rải ở màn hình (§1.6 symmetry test).
const KHO_HINH_MO_HINH = new Set(['Toán'])
export const coKhoHinh = (mon?: string | null): boolean => KHO_HINH_MO_HINH.has(mon ?? '')
// Nhánh MÔ HÌNH Hình–Luyện ở tầng "dạng" (DB: `_kho_nhanh_cua_dang` ⇒ 'hinh_mo_hinh', view `hmh_ban_do` — spec-bo-tro §7.5a):
// mã GỐC mô hình `MH.nnn` là một "dạng", dạy + chấm trên GIẤY. Tên thẻ = cặp với "Hình · Học" (như pill mô hình ở MT).
export const NHANH_MO_HINH = { ma: 'hinh_mo_hinh', ten: 'Hình · Luyện', banDoTbl: 'hmh_ban_do' } as const
// Mã gốc mô hình luôn dạng 'MH.nnn' (cấp lúc sinh, bất biến) — MỘT chỗ cho client, cùng vai `laMaDangBdm`.
export const laMaMoHinh = (ma: string | null | undefined): boolean => !!ma && ma.startsWith('MH.')
// Bản đồ NGOÀI bản đồ mới chọn được làm MỤC TIÊU HỌC TRÊN GIẤY (đuổi — Thùy 01/12): Hình · Học (bài học) + mô hình Hình–Luyện.
// Khác `nhanhNgoaiBdm` (bộ chọn dạng/câu cho tài liệu — mô hình ở đó đi đường nhặt BÀI riêng): đây là danh sách "dạng" để đặt mục tiêu.
export type BanDoGiay = { ma: string; ten: string; donVi: string; donViKho: string; hienMa: boolean; ghiChu: string; listMap: (khoi: string) => Promise<MapRow[]> }
export function banDoGiayNgoaiBdm(mon: string | null | undefined): BanDoGiay[] {
  const out: BanDoGiay[] = nhanhNgoaiBdm(mon).map((n) => ({
    ma: n.ma ?? '', ten: n.ten, donVi: 'bài', donViKho: 'câu', hienMa: false, ghiChu: 'TA in phiếu từ kho câu của bài', listMap: khoCuaMon(mon ?? '', n.ma).listMap,
  }))
  if (coKhoHinh(mon)) out.push({
    ma: NHANH_MO_HINH.ma, ten: NHANH_MO_HINH.ten, donVi: 'mô hình', donViKho: 'bài', hienMa: true,
    ghiChu: 'phiếu in lấy bài kho đủ lời giải của mô hình', listMap: listMoHinhLuyenMap,
  })
  return out
}

// ⭐ NHÁNH THEO TỪNG CÂU — tài liệu TRỘN nhánh (MT: Thùy 21/08 chốt "toggle chọn bản đồ lúc chọn câu",
// KHÔNG cứng "2 phần = Đại/Hình"). Lưu ở `cau_hinh.nhanhByCau[ma_cau]` — CHỈ ghi khi câu KHÁC nhánh mặc
// định của tài liệu (`tai_lieu.nhanh`); thiếu key = theo nhánh tài liệu (0 regression cho ET/giáo trình
// cũ). Câu mã đề 2/3 (etMaDe) luôn cùng dạng câu gốc → KẾ THỪA nhánh câu gốc, không lưu lặp.
// KHÔNG suy nhánh từ TIỀN TỐ mã câu — đã kiểm DB thật: dai_cau_hoi có mã 'T14T…', hgt_ban_do có 'T312…'
// (tiền tố không đáng tin, xem DEVLOG 08-21 findCauInKho).
export type TaiLieuNhanhCtx = { mon?: string | null; nhanh?: string | null; cau_hinh?: CauHinh | null }
export function nhanhCuaCau(tl: TaiLieuNhanhCtx, maCau: string): string | null {
  const byCau = tl.cau_hinh?.nhanhByCau ?? {}
  if (maCau in byCau) return byCau[maCau] ?? null
  for (const [goc, arr] of Object.entries(tl.cau_hinh?.etMaDe ?? {})) if (goc in byCau && arr.includes(maCau)) return byCau[goc] ?? null
  return tl.nhanh ?? null
}
// ⭐ Nạp câu MÃ ĐỀ 2/3 của ET: biến thể lấy theo DẠNG BÀI nên có thể nằm ở kho KHÁC kho của tài liệu (ET Hình giải tích 12B1 02/12:
//   câu gốc ở hgt_cau_hoi, đề 2/3 lại là câu Đại ⇒ đọc 1 bảng làm rụng 6/11 câu mã đề 3 khi phát hành / in). Toán: thử Đại rồi HGT cho mã còn thiếu.
export async function fetchCausMaDe(mon: string, nhanh: string | null | undefined, maCaus: string[]): Promise<CauHoi[]> {
  const out: CauHoi[] = []
  let thieu = [...new Set(maCaus.filter(Boolean))]
  for (const nh of [...new Set([nhanh ?? null, ...(mon === 'Toán' ? [null, 'hinh_gt'] : [])])]) {
    if (!thieu.length) break
    const rs = await fetchCausCuaTaiLieu({ mon, nhanh: nh, cau_hinh: {} }, thieu)
    out.push(...rs)
    const co = new Set(rs.map((c) => c.ma_cau)); thieu = thieu.filter((m) => !co.has(m))
  }
  return out
}
export const cauTblCuaCau = (tl: TaiLieuNhanhCtx, maCau: string): string => khoCuaMon(tl.mon, nhanhCuaCau(tl, maCau)).cauTbl
// Nạp nội dung câu của 1 tài liệu theo đúng kho từng câu — gom theo BẢNG, 1 query/bảng (không N+1).
export async function fetchCausCuaTaiLieu(tl: TaiLieuNhanhCtx, maCaus: string[]): Promise<CauHoi[]> {
  const byTbl = new Map<string, string[]>()
  const lop = new Map<string, string[]>()   // câu KHO TRÊN LỚP (mã 'LOP…' Đại · 'HHL…' Hình) — bảng riêng theo nhánh, GV trộn với kho luyện trong cùng tài liệu
  for (const ma of new Set(maCaus)) {
    if (laMaHinh(ma)) continue   // hàng Hình không ở kho câu
    if (laMaLop(ma)) { const b = bangLopCuaMa(ma); lop.set(b, [...(lop.get(b) ?? []), ma]); continue }
    const t = cauTblCuaCau(tl, ma); byTbl.set(t, [...(byTbl.get(t) ?? []), ma])
  }
  const out: CauHoi[] = []
  for (const [bang, mas] of lop) {
    const { data, error } = await supabase.from(bang).select('*').in('ma_cau', mas).limit(LIMIT)
    if (error) throw error
    // khuôn CauHoi để mọi chỗ render (builder, in, xem trước) dùng chung — dang_chinh = dạng bài bản đồ mới
    out.push(...((data ?? []) as Record<string, unknown>[]).map((r) => ({
      ...r, dang_chinh: r.dang_bai_id, nguon: 'lop', nguon_giai: 'nguoi', parent_ma_cau: null, clone_method: null, ma_cum: null, duyet_boi: r.duyet_boi ?? null,
    }) as unknown as CauHoi))
  }
  for (const [tbl, mas] of byTbl) {
    const { data, error } = await supabase.from(tbl).select('*').in('ma_cau', mas).limit(LIMIT)
    if (error) throw error
    out.push(...((data ?? []) as CauHoi[]))
    // Kho bản đồ mới là VIEW chỉ chứa câu ĐÃ có dạng bài: câu bị gỡ gán sau khi vào tài liệu sẽ RỤNG IM LẶNG khỏi đề
    // (CLAUDE.md §2 "tham chiếu text"). Câu vẫn sống ở kho gốc ⇒ nạp từ đó, dạng để TRỐNG (chưa có dạng bài — §1.5).
    if (tbl === khoCuaMon(tl.mon, NHANH_BDM.ma).cauTbl && tbl !== khoCuaMon(tl.mon, null).cauTbl) {
      const co = new Set(((data ?? []) as CauHoi[]).map((c) => c.ma_cau))
      let thieu = mas.filter((m) => !co.has(m))
      for (const [goc, nh] of [['dai', null], ['hgt', 'hinh_gt']] as const) {
        if (!thieu.length) break
        const { data: d2, error: e2 } = await supabase.from(khoCuaMon(tl.mon, nh).cauTbl).select('*').in('ma_cau', thieu).limit(LIMIT)
        if (e2) throw e2
        const rs = ((d2 ?? []) as CauHoi[]).map((c) => ({ ...c, dang_chinh: null, kho_goc: goc }) as unknown as CauHoi)
        out.push(...rs)
        const da = new Set(rs.map((c) => c.ma_cau)); thieu = thieu.filter((m) => !da.has(m))
      }
    }
  }
  return out
}

// buoi = mốc tầng-1 (Buổi 1, 2…). Trong 1 buổi: dang (trên lớp) + btvn (per-dạng) của các dạng đã chọn.
// Lý thuyết chuyên đề KHÔNG lưu phan — DERIVE từ chuyên đề của các dạng trong buổi (lt_chuyen_de chỉ còn cho data cũ).
// ontap = khối "Ôn tập" cuối phiếu BTVN (spec-btvn-ontap.md) — dạng ôn từ buổi trước, ref_ma = ma_dang
// giống 'dang'/'btvn'. KHÔNG có CHECK constraint thật trên loai_phan (verify pg_constraint) → thêm giá trị
// mới KHÔNG cần migration, chỉ cần mọi chỗ lọc 'dang'/'btvn' cân nhắc có nên gộp thêm 'ontap' hay không.
export type PhanLoai = 'buoi' | 'lt_chuyen_de' | 'dang' | 'btvn' | 'ontap' | 'custom'
  | 'nhom' | 'dang_bai' | 'nhom_chua_phan' | 'chua_khop' | 'btvn_nhom' | 'ontap_nhom' // giáo trình BẢN ĐỒ MỚI (spec-builder-ban-do-moi.md B1)
// Phần nào chứa câu GÌ — MỘT chỗ cho mọi bên đọc tài liệu (test online, đánh giá, test đầu vào…), gồm cả giáo trình cũ
// ('dang'/'btvn'/'ontap') lẫn bản đồ mới. Thêm loại phần mới = thêm vào đây, không rải `loai_phan === …` khắp nơi.
export const PHAN_LUYEN: readonly string[] = ['dang', 'dang_bai', 'nhom_chua_phan', 'chua_khop'] // câu luyện trên lớp
export const PHAN_BTVN: readonly string[] = ['btvn', 'btvn_nhom']
export const PHAN_ONTAP: readonly string[] = ['ontap', 'ontap_nhom']
// btvnLinesByCau = số dòng kẻ (chấm chấm) để HS viết, RIÊNG cho TỪNG bài BTVN (key = ma_cau).
// Không có entry cho câu nào → dùng DEFAULT_BTVN_LINES. (HS làm thẳng vào phiếu, không làm vào vở.)
// etFormByCau = FORM HIỂN THỊ của câu TRONG ET (khác loai_cau của kho) — vd câu kho "trả lời ngắn"
// vẫn in dạng "tự luận" (kẻ dòng) nếu GV muốn. Per ma_cau.
// phanBac (MT — nâng cao theo hệ, per phan.id) = ÉP TAY hệ tối thiểu thấy được cả PHẦN, đè lên
// suy-tự-động-từ-bac_toi_thieu-của-dạng (mt.ts). Không set (thiếu key) = tự tính theo dạng bên trong.
// etMaDe = 3 MÃ ĐỀ của ET (Thùy 07-31). Đề GỐC = câu trong phan 'custom' (như cũ). Mã đề 2/3 sinh tự động:
// mỗi câu gốc → câu KHÁC cùng DẠNG + cùng FORM. Neo theo CÂU GỐC (key = ma_cau gốc, KHÔNG theo vị trí —
// tránh lệch khi sortETCaus đảo thứ tự). Mỗi entry = [ma_cau đề2, ma_cau đề3]; null = TRỐNG (chặn lưu).
// hsMaDe = mã đề gán cho TỪNG HS (hoc_sinh_id → 1|2|3) để in phiếu tên sẵn, tránh HS cạnh nhau trùng đề.
// Mapping BỀN (Thùy 07-31: sau này đáp án/tự-chấm cũng theo mã đề = theo HS → cần lưu chắc ở đây).
// etColByGroup = SỐ CỘT khi in ET/MT theo NHÓM FORM (ETGroup 0=trắc nghiệm · 1=trả lời ngắn · 2=tự luận)
// → kiểu cột (BLOCK_KIEU: 'thuong'|'2cot'|'3cot'|'4cot'). Thiếu key = 'thuong' (1 cột). Giống 'kieu' của
// phan giáo trình nhưng ET chỉ có 1 phan 'custom' nên lưu ở cau_hinh, khoá theo nhóm form thay vì phan.
// colByCau = SỐ CỘT khi in RIÊNG TỪNG CÂU (key = ma_cau → 2/3/4; thiếu/1 = full width). Câu tag cột LIỀN
// NHAU tự xếp cạnh nhau (mỗi câu 1 cột); câu tag cột cách xa nhau KHÔNG ghép; câu lẻ = nửa trang. Thay cho
// kiểu cột theo-phần (tai_lieu_phan.kieu) / theo-nhóm-form (etColByGroup) cũ.
// nhanhByCau = NHÁNH KHO của TỪNG CÂU khi tài liệu trộn nhánh (MT: câu Đại + câu Hình giải tích trong cùng
// đề). Chỉ có key cho câu KHÁC `tai_lieu.nhanh`; resolve qua `nhanhCuaCau` (kế thừa cho câu mã đề 2/3).
// ⭐ 21/09 (CEO): áp cho GIÁO TRÌNH nhánh 'hinh_hoc' — mỗi câu có ảnh 3 chế độ in
//   hien (in ảnh) · o_trong (chừa ô Vẽ hình, GV vẫn thấy ảnh đối chiếu) · khong (không ảnh, không ô).
//   Kế thừa enum + xoay vòng từ builder Hình Luyện cũ (lib/kho/hinhGiaoTrinh.ts).
// diemByCau (MT — Thùy 30/09) = điểm CHO TỪNG CÂU (per ma_cau; Hình: per Ý `HINH:<uuid>#<i>` từ 07/10 — xem diemBaiHinh).
// Dropdown 12 mức 0.25→3.0 (bước 0.25; trước 08/10 tối đa 2.0). Thiếu key → DEFAULT_DIEM_MT = 1.0. Tổng in trên đầu đề MT
// (Tổng: N điểm) = sum diemByCau ?? default cho MỌI câu đang có trong phần. Chỉ MT dùng — ET/BTVN
// không có ràng buộc điểm số (ET chỉ ngưỡng làm được, BTVN không chấm điểm).
export type CauHinh = { /** Chuyên đề: cho học sinh đọc các mục kiến thức trong app HS › Sổ tay kiến thức (mig 202612021605) */ hienHS?: boolean; header?: 'wave' | 'none'; footer?: 'wave' | 'none'; watermark?: 'logo' | 'none'; mau?: string; inLyThuyet?: boolean; inViDu?: boolean; btvnLinesByCau?: Record<string, number>; etFormByCau?: Record<string, string>; phanBac?: Record<string, string>; etMaDe?: Record<string, (string | null)[]>; hsMaDe?: Record<string, number>; etColByGroup?: Record<number, string>; colByCau?: Record<string, number>; nhanhByCau?: Record<string, string>; hinhCheDoByCau?: Record<string, 'hien' | 'o_trong' | 'khong'>; hinhBuoiId?: string; hinhByMa?: Record<string, HinhRowInfo>; hinhMaDe?: Record<string, [HinhBanRefLite | null, HinhBanRefLite | null]>; mtMeta?: { loaiDe?: string | null; thang?: string | null }; diemByCau?: Record<string, number>; anhMmByCau?: Record<string, number>; anhPctByCau?: Record<string, number>; anhPhaiByCau?: Record<string, boolean>; khuonThi?: { phan: Partial<Record<'tn' | 'ds' | 'tln', string>>; dsChuDe?: string[] } }
// ⭐ 02/11 (Thùy: "hình bên phải, câu hỏi bên trái cho đỡ tốn giấy"): VỊ TRÍ hình đề khi in theo câu — true = hình nửa phải,
// đề + ý bên trái · false = hình dưới đề (cũ). Không đặt ⇒ MẶC ĐỊNH theo nhánh: câu Hình học (tài liệu nhánh hinh/hinh_hoc,
// hoặc câu có nhanhByCau = hinh_hoc / hinh_luyen — bài Hình–Luyện trong sổ tay, 07/12) ⇒ phải; còn lại ⇒ dưới (ảnh Đại thường là bảng/đồ thị rộng).
// Builder và bản in dùng CHUNG hàm này.
export const anhPhaiCua = (ch: CauHinh | null | undefined, nhanhTL: string | null | undefined) => (ma: string): boolean =>
  ch?.anhPhaiByCau?.[ma] ?? (nhanhTL === 'hinh' || nhanhTL === 'hinh_hoc' || ch?.nhanhByCau?.[ma] === 'hinh_hoc' || ch?.nhanhByCau?.[ma] === 'hinh_luyen')
export const DEFAULT_DIEM_MT = 1
// 08/10 (Thùy): điểm tối đa 1 câu / 1 ý Hình nâng từ 2đ lên 3đ.
export const MT_DIEM_OPTS: number[] = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3]
// ⭐ 07/10 (Thùy): điểm bài HÌNH do người soạn đặt THEO TỪNG Ý — key `HINH:<uuid>#<i>` (i = thứ tự ý từ 0, đúng thứ
// tự "Câu 19, 20…" trên phiếu) — KHÔNG tự chia đều điểm bài. Ý chưa đặt ⇒ DEFAULT_DIEM_MT như câu Đại.
// Đề CŨ (trước 07/10) chỉ có key cả bài `HINH:<uuid>` mà chưa có key ý nào ⇒ `cu`: giữ nguyên tổng bài, từng ý CHƯA
// có điểm (null) — người chấm tự cho trong khung điểm bài, người soạn đặt lại từng ý khi cần. Không đoán.
export const maYHinh = (ma: string, i: number): string => `${ma}#${i}`
export function diemBaiHinh(dbc: Record<string, number> | undefined, ma: string, soY: number): { yDiem: (number | null)[]; tong: number; cu: boolean } {
  const d = dbc ?? {}
  const coY = Object.keys(d).some((k) => k.startsWith(ma + '#'))
  if (!coY && d[ma] != null) return { yDiem: Array.from({ length: soY }, () => null), tong: d[ma], cu: true }
  const yDiem = Array.from({ length: soY }, (_, i) => d[maYHinh(ma, i)] ?? DEFAULT_DIEM_MT)
  return { yDiem, tong: yDiem.reduce((s, x) => s + x, 0), cu: false }
}
// hinhByMa (MT) = nội dung bài HÌNH của hàng `HINH:<uuid>` (xem laMaHinh). hinhMaDe = mã đề 2/3 của bài Hình, khoá =
// chuoiSig(nodeIds) (khuôn ET Hình). hinhBuoiId = DI SẢN (buổi Hình mẫu, bản 02/09 sáng) — chỉ còn để deleteMT dọn.
// mtMeta (MT) = phân loại đề (loaiDe: xem MTLoaiDe/mt.ts) + tháng dự kiến dùng ('YYYY-MM', gắn tay, KHÔNG
// suy từ ngày gán buổi) — kiểu lỏng ở đây để tránh vòng import với mt.ts, validate chặt ở mtMeta()/mt.ts.
export type HinhBanRefLite = { kind: 'ghep'; luaId: string | null } | { kind: 'bienthe'; bienTheId: string } | { kind: 'y'; yId: string } | { kind: 'bai'; baiId: string; moHinhId: string | null }
export const DEFAULT_BTVN_LINES = 5
// Form hiển thị trong ET (độc lập loai_cau kho).
export type ETForm = 'trac_nghiem' | 'tra_loi_ngan' | 'tu_luan'
export const ET_FORMS: { v: ETForm; lbl: string }[] = [{ v: 'trac_nghiem', lbl: 'Trắc nghiệm' }, { v: 'tra_loi_ngan', lbl: 'Trả lời ngắn' }, { v: 'tu_luan', lbl: 'Tự luận' }]
export function etFormOf(c: { ma_cau: string; loai_cau: string; lua_chon?: string[] | null }, ch: CauHinh): ETForm {
  const set = ch.etFormByCau?.[c.ma_cau]
  if (set === 'trac_nghiem' || set === 'tra_loi_ngan' || set === 'tu_luan') return set
  if (c.lua_chon && c.lua_chon.length) return 'trac_nghiem'      // mặc định: có phương án → trắc nghiệm
  return c.loai_cau === 'tu_luan' ? 'tu_luan' : 'tra_loi_ngan'   // còn lại theo kho, default trả lời ngắn
}
// ⭐ CEO chốt 20/09: cấp 3 (khối 10-12) CHỈ dùng MCQ cho ET/giáo trình/BTVN phát hành ONLINE — nhưng KHÔNG
// đụng `etFormOf` (dùng chung cho in giấy/ETScreen edit UI, đổi mặc định ở đó sẽ khiến BẢN IN GIẤY cũng
// tự đổi form, phá invariant "giấy dạy trên lớp giữ nguyên format gốc"). Hàm RIÊNG chỉ dùng ở nơi phát
// hành online (testonline.ts snap()) — GV đã CHỌN TAY qua etFormByCau thì tôn trọng, không ép; chỉ ép
// mặc định 'trac_nghiem' khi GV CHƯA chọn gì (thiếu key) và có form AI đã duyệt cho câu đó (caller đảm
// bảo `ft` tồn tại trước khi gọi).
export function onlineFormOf(c: { ma_cau: string; loai_cau: string; lua_chon?: string[] | null }, ch: CauHinh, khoi: string | null | undefined): ETForm {
  const base = etFormOf(c, ch)
  if (base === 'trac_nghiem') return base
  if (ch.etFormByCau?.[c.ma_cau]) return base // GV đã chọn tay → tôn trọng, không ép MCQ
  // Thùy 08/12: trả lời ngắn cấp 3 hiện ĐÚNG FORM GỐC — app đã có tấm tô 4 ô như phiếu của Bộ (DB tự gắn kieu_nhap 'phieu_4o'
  // cho lớp khối 10–12, mig 202612081751) nên không ép sang MCQ nữa. Câu TỰ LUẬN cấp 3 giữ luật 20/09 (có form đã duyệt ⇒ MCQ).
  if (base === 'tra_loi_ngan') return base
  return khoi === '10' || khoi === '11' || khoi === '12' ? 'trac_nghiem' : base
}
// Câu ứng viên có IN ĐƯỢC ở `form` không (cho sinh mã đề 2/3 — "phải cùng form"). Chỉ trắc nghiệm cần
// phương án; trả-lời-ngắn/tự-luận thì câu nào cũng ép được (set etFormByCau khi sinh). Câu Đúng/Sai
// (có menh_de) chỉ khớp trắc nghiệm — bảng TLN/TL không hiển thị nổi 4 mệnh đề.
export function canBeETForm(c: { lua_chon?: string[] | null; menh_de?: unknown[] | null; form_tn?: unknown }, form: ETForm): boolean {
  const coMenhDe = !!(c.menh_de && c.menh_de.length)
  if (coMenhDe) return form === 'trac_nghiem'
  // form_tn = phiên bản trắc nghiệm AI đã duyệt (spec-mcq-form.md §8.2) gắn lên câu bởi người gọi (khi có tải) — câu
  // không có phương án sẵn vẫn in/phát hành được ở form trắc nghiệm nhờ form này.
  if (form === 'trac_nghiem') return !!(c.lua_chon && c.lua_chon.length) || !!c.form_tn
  return true
}
// Kho nào ĐÃ CÓ bảng form trắc nghiệm AI (<kho>_cau_form_tn). khoCuaMon().formTnTbl là TÊN theo quy ước cho mọi kho;
// bảng chưa tạo thì PostgREST 404 → chỗ gọi kiểm qua đây trước. Tạo bảng cho kho mới = thêm tên vào đây (registry, §1.6).
// bdm_cau_form_tn = VIEW gộp dai_ + hgt_cau_form_tn (bản đồ mới) — id của dòng hgt KHÔNG nằm trong dai_cau_form_tn ⇒ ghi
// bai_test_cau theo kho gốc của câu (form_tn_id / form_tn_hgt_id, xem testonline.ts).
const KHO_CO_FORM_TN = new Set(['dai_cau_form_tn', 'hgt_cau_form_tn', 'bdm_cau_form_tn']) // hgt: bảng có từ mig 202609080230
export const coFormTn = (formTnTbl: string): boolean => KHO_CO_FORM_TN.has(formTnTbl)
// ⭐ THỨ TỰ CHUẨN CỦA ET (Thùy chốt 07-20) — gom theo NHÓM IN: trắc nghiệm → trả lời ngắn → tự luận,
// GIỮ NGUYÊN thứ tự chọn bên trong mỗi nhóm. Gom TẠI LÚC LƯU (ETScreen.luu) → ghi thẳng vào `thu_tu`.
// VÌ SAO: trước đây CHỈ ETPrintView gom lúc render, còn bảng phiếu chấm / màn Chấm ET / ET online đọc
// `thu_tu` thô → "Câu 3" trên giấy KHÔNG phải "Câu 3" trên hệ → GV chấm nhầm câu → gán sai `ma_dang`
// → BẨN MASTERY (đơn vị chân lý HS × dạng). Giờ `thu_tu` là thứ tự duy nhất, mọi nơi đọc cùng một nguồn.
// DÙNG CHUNG — đừng copy lại logic gom này ở nơi khác, lệch một bản là tái diễn đúng bug trên.
export type ETGroup = 0 | 1 | 2
export type ETCauLike = { ma_cau: string; loai_cau: string; lua_chon?: string[] | null; menh_de?: unknown[] | null; bai_y?: string | null; nhan_y?: string | null }
// Câu Đúng/Sai (có menh_de) LUÔN thuộc nhóm trắc nghiệm — bảng trả-lời-ngắn không hiển thị nổi 4 mệnh đề.
export function etGroupOf(c: ETCauLike, ch: CauHinh): ETGroup {
  if (c.menh_de && c.menh_de.length) return 0
  const f = etFormOf(c, ch)
  return f === 'trac_nghiem' ? 0 : f === 'tra_loi_ngan' ? 1 : 2
}
// Hình–Học bài nhiều ý (Thùy 09/11 "ET phải gom ý lại"): các ý CÙNG BÀI (bai_y) đứng LIỀN NHAU tại chỗ ý chọn đầu tiên của bài,
// theo thứ tự nhãn a → b → c ⇒ phiếu in lời dẫn + hình 1 lần. Gom ở đây (lúc LƯU) để `thu_tu` = thứ tự giấy, như luật trên.
export function sortETCaus<T extends ETCauLike>(caus: T[], ch: CauHinh): T[] {
  const x = caus.map((c, i) => ({ c, i, g: etGroupOf(c, ch), neo: i }))
  const dau = new Map<string, number>()
  for (const e of x) if (e.c.bai_y) { const k = `${e.g}|${e.c.bai_y}`; if (!dau.has(k)) dau.set(k, e.i); e.neo = dau.get(k)! }
  return x
    .sort((a, b) => a.g - b.g || a.neo - b.neo || (a.c.nhan_y ?? '').localeCompare(b.c.nhan_y ?? '') || a.i - b.i)
    .map((e) => e.c)
}
// ⭐ ET — bài nhiều ý (Thùy 14/12 "dòng chung tổng cả 3 ý — hiện 3 ý rồi hiện dòng"): MỘT khối dòng kẻ cho cả bài, in sau ý cuối.
// Số dòng của bài = TỔNG số dòng các ý (`maY` = mã các ý theo thứ tự in). Vì sao là tổng: đo 14/12, cả 40 bài nhiều ý trong ET đã lưu đều đặt
// dòng riêng từng ý (vd a=0 c=0 d=30 · a=10 b=12 c=12) ⇒ cộng lại thì ET cũ in ra đủ số dòng như trước, chỉ dồn về sau ý cuối.
// Ý chưa đặt: ý đầu cũng chưa đặt ⇒ mỗi ý `moiY` dòng (mặc định cũ của ET); ý đầu đã đặt ⇒ 0 (khối câu KhoiCau của bổ trợ sau giờ ghi
// "dòng cả bài" vào riêng ý đầu). MỘT nguồn cho builder (ETBdmEditor) lẫn bản in (ETPrintView) — đừng chép công thức.
export function etDongCaBai(ch: CauHinh, maY: string[], moiY = 4): number {
  const d = ch.btvnLinesByCau ?? {}
  const thieu = d[maY[0]] == null ? moiY : 0
  return maY.reduce((s, m) => s + (d[m] ?? thieu), 0)
}
// Ô "dòng cả bài" của builder ET: chia đều `n` dòng cho các ý (dư dồn về các ý cuối) ⇒ tổng đúng `n`; đề 2/3 kế thừa số dòng theo
// từng ý nên nếu ý thay rơi vào bài khác (in thành câu rời) thì câu rời vẫn có phần dòng của nó, không ý nào 0 dòng.
export function etChiaDong(maY: string[], n: number): Record<string, number> {
  const k = maY.length, moi = Math.floor(n / k), du = n % k
  return Object.fromEntries(maY.map((m, i) => [m, moi + (i >= k - du ? 1 : 0)]))
}
// ⭐ ET — bài Hình–Học nhiều ý: 3 MÃ ĐỀ DÙNG CHUNG MỘT BÀI (Thùy 14/12 "làm như MT" — MT đã vậy từ 26/11). Trả mã các ý thuộc bài có
// ≥ 2 ý trong đề: đề 2 / 3 của mỗi ý đó = chính nó (`etMaDe[ma] = [ma, ma]`). Vì sao: `fn_tl_bdm_et_ma_de` thay TỪNG ý bằng một câu khác cùng
// bài học ⇒ ý a / b / c của đề 2 / 3 rơi vào các bài khác nhau, bản in không gom được, phiếu ra ba câu rời. Ý đứng một mình vẫn đổi câu như cũ.
export function etYChungBai(caus: { ma_cau: string; bai_y?: string | null }[]): Set<string> {
  const soY = new Map<string, number>()
  for (const c of caus) if (c.bai_y) soY.set(c.bai_y, (soY.get(c.bai_y) ?? 0) + 1)
  return new Set(caus.filter((c) => !!c.bai_y && soY.get(c.bai_y)! >= 2).map((c) => c.ma_cau))
}
// file_url = link PDF public (bucket 'kho-tailieu') của bản export GẦN NHẤT — ghi đè mỗi lần "🔗 Lấy link" (uploadPagesAsLink, PrintView.tsx). "🖨 In / Xuất PDF" giờ dùng native window.print(), không upload.
// stt_lop = SỐ BUỔI CỦA LỚP (1,2,3…) cho doc vận hành bám (lop_id, ngay) — xem §"Bộ giáo trình riêng
// của lớp" phía dưới. NULL với master/ET/đề thi (không thuộc lớp nào).
// nhanh: chỉ có ý nghĩa trong mon='Toán' — null = Đại (mặc định, mã cũ) | 'hinh_gt' = Hình giải tích.
export type TaiLieu = { id: string; loai: string; ten: string; khoi: string; mon: string; nhanh?: string | null; ma_chuyen_de: string | null; theme: string; cau_hinh?: CauHinh; created_at?: string; updated_at?: string; created_by?: string | null; file_url?: string | null; stt_lop?: number | null; ban_do?: 'cu' | 'moi'; luu_tru_tu?: string | null; phase?: number | null; lop_id?: string | null; ngay?: string | null }
// kieu = KIỂU HIỂN THỊ của block (phan): 'thuong'(1 cột) | '2cot' | '3cot' | '4cot' | … (registry mở rộng). Câu giữ ma_dang.
export type BlockKieu = 'thuong' | '2cot' | '3cot' | '4cot'
export const BLOCK_KIEU: { v: BlockKieu; lbl: string; cols: number }[] = [
  { v: 'thuong', lbl: 'Thường', cols: 1 }, { v: '2cot', lbl: '2 cột', cols: 2 }, { v: '3cot', lbl: '3 cột', cols: 3 }, { v: '4cot', lbl: '4 cột', cols: 4 },
]
export const kieuCols = (k?: string): number => BLOCK_KIEU.find((x) => x.v === k)?.cols ?? 1
// hien_lt = BẬT/TẮT lý thuyết RIÊNG cho phan này (chỉ có ý nghĩa với loai_phan='dang') — khác
// cau_hinh.inLyThuyet (toàn doc): 1 buổi vừa học dạng mới (hien_lt=true) vừa ôn dạng cũ (hien_lt=false).
// Default true = giữ nguyên hành vi cũ (mọi phan trước đây coi như luôn hiện LT nếu kho có nội dung).
export type TaiLieuPhan = { id: string; tai_lieu_id: string; cha_id?: string | null; thu_tu: number; loai_phan: PhanLoai; ref_ma: string | null; tieu_de: string | null; noi_dung: string | null; kieu?: string; hien_lt?: boolean; nang_cao?: boolean; diem_moi_cau?: number | null }
// MT (08/10): phần có chữ "nâng cao" trong tên ⇒ mặc định là phần Nâng cao (người soạn bật/tắt được — tai_lieu_phan.nang_cao).
export const laTenPhanNangCao = (t: string | null | undefined): boolean => /n[âa]ng\s*cao/i.test(t ?? '')
type LtRow = { noi_dung: string; file_url: string | null; ten_file: string | null }
type DangRow = { ma_dang: string; ten_dang: string; muc_do: number | null; bac_toi_thieu: string; ma_chuyen_de: string; ten_chuyen_de: string }
export type PhanResolved = TaiLieuPhan & {
  dang?: DangRow | null       // dang | btvn (đều ref_ma = ma_dang)
  lyThuyetDang?: LtRow | null // dang (lý thuyết · ví dụ của dạng)
  caus: CauHoi[]              // câu luyện (dang) / câu BTVN (btvn)
  // maCaus = DANH SÁCH THÔ theo thứ tự tai_lieu_cau (kể cả mục KHÔNG phải câu kho, vd bài HÌNH `HINH:<id>` của
  // MT — xem `laMaHinh`). `caus` chỉ có câu kho resolve được; ai cần đúng THỨ TỰ IN trộn Hình thì đọc maCaus.
  maCaus: string[]
}
// MT trộn bài HÌNH (mô hình) NGAY TRONG PHẦN như 1 hàng câu (Thùy 02/09: "pick câu hình phải như ET, có dòng,
// là câu đấy, in cùng") — tai_lieu_cau.ma_cau là TEXT không FK nên hàng Hình lưu mã tổng hợp `HINH:<uuid>`
// giữ đúng VỊ TRÍ trong phần; nội dung bài (kind/nodeIds/cheDo/soDong) ở `cau_hinh.hinhByMa[ma]`.
export const HINH_PREFIX = 'HINH:'
export const laMaHinh = (ma: string): boolean => ma.startsWith(HINH_PREFIX)
// kind 'bai' (29/10) = nguyên 1 bài trong kho Hình luyện (hinh_bai) — nodeIds rỗng, moHinhId = mô hình gốc đã chọn bài từ đó.
export type HinhRowInfo = { kind: 'ghep' | 'bienthe' | 'y' | 'bai'; luaId?: string | null; bienTheId?: string; yId?: string; baiId?: string; moHinhId?: string | null; nodeIds: string[]; cheDo?: 'hien' | 'o_trong' | 'khong'; soDong?: number | null }
// ltChuyenDe / tenChuyenDe: map theo ma_chuyen_de — lý thuyết chuyên đề derive từ chuyên đề của các dạng.
export type TaiLieuFull = { taiLieu: TaiLieu; phans: PhanResolved[]; ltChuyenDe: Record<string, LtRow | null>; tenChuyenDe: Record<string, string> }

// ── Thư viện (CRUD tài liệu) ──────────────────────────────────────
// ⭐ 09-10 (Thùy: "Kho tài liệu cũng ko tải hết nữa, rất nhiều builder dùng trang trực tiếp") — thư viện
// càng lớn (ET/BTVN/giáo trình buổi tích luỹ theo lớp×ngày) thì list KHÔNG limit/offset càng chậm. Mặc
// định chỉ tải `PAGE_MOI_NHAT` dòng mới nhất; `opts.search` = người dùng CHỦ ĐỘNG tìm — quét rộng hơn
// (PAGE_SEARCH) vì tài liệu khớp tên có thể cũ hơn trang mặc định; `opts.before` = cursor (created_at
// của dòng cuối trang trước) cho "Tải thêm". Xem hook dùng chung `usePagedList` (src/hooks).
export const PAGE_MOI_NHAT = 20
const PAGE_SEARCH = 200
// banDo: lá "Giáo trình" (cũ) và "Giáo trình (bản đồ mới)" là 2 chức năng riêng (Thùy 18/10) ⇒ mỗi lá chỉ thấy giáo trình của mình.
// luuTru: Thùy 28/10 — giáo trình cũ chuyển sang bản đồ mới mang `phase=0` (mig 202610281051). Mặc định ẨN khỏi
//   danh sách giáo trình mới (chỉ xem khi `luuTru=true`) để không lẫn với giáo trình soạn thẳng bằng builder mới.
export type ListPageOpts = { before?: string; search?: string; limit?: number; banDo?: 'cu' | 'moi'; luuTru?: boolean }
// nhanh: undefined = không lọc (mọi nhánh) · null = CHỈ Đại (nhanh is null) · string = CHỈ nhánh đó.
export async function listTaiLieu(khoi?: string, loai = 'giao_trinh', mon?: string, nhanh?: string | null, opts?: ListPageOpts): Promise<TaiLieu[]> {
  // khoi = undefined → tất cả khối. mon = undefined → mọi môn.
  let q = supabase.from('tai_lieu').select('*').eq('loai', loai).order('created_at', { ascending: false })
  if (khoi) q = q.eq('khoi', khoi)
  if (mon) q = q.eq('mon', mon)
  if (nhanh === null) q = q.is('nhanh', null)
  else if (nhanh) q = q.eq('nhanh', nhanh)
  if (opts?.banDo) q = q.eq('ban_do', opts.banDo)
  if (opts?.luuTru) q = q.eq('phase', 0)
  else q = q.or('phase.is.null,phase.neq.0')
  if (opts?.before) q = q.lt('created_at', opts.before)
  if (opts?.search?.trim()) q = q.ilike('ten', `%${opts.search.trim()}%`)
  q = q.limit(opts?.limit ?? (opts?.search?.trim() ? PAGE_SEARCH : PAGE_MOI_NHAT))
  const { data, error } = await q
  if (error) throw error
  return (data ?? []) as TaiLieu[]
}
// Kho tài liệu = MỌI loại (giáo trình/ET/…). lop_id/ngay cho ET. mon = undefined → mọi môn (admin); set → lọc môn.
// loai: một loại hoặc MỘT NHÓM loại (tab nhóm của Kho tài liệu — Thùy 14/12). hoc_sinh = em của tài liệu gán theo học sinh (bo_tro); loại khác không có.
export type TaiLieuKho = TaiLieu & { hoc_sinh?: { ho_ten: string; ma_hs: string | null } | null }
export async function listAllTaiLieu(mon?: string | string[], opts?: ListPageOpts & { loai?: string | string[] }): Promise<TaiLieuKho[]> {
  // Đề thi KHÔNG nằm ở Kho tài liệu — chỗ của nó là Học thuật › Kho đề thi (Thùy 02/11)
  let q = supabase.from('tai_lieu').select('*, hoc_sinh:hoc_sinh_id(ho_ten, ma_hs)').neq('loai', 'de_thi').order('created_at', { ascending: false })
  if (Array.isArray(mon)) { if (mon.length) q = q.in('mon', mon) }
  else if (mon) q = q.eq('mon', mon)
  if (Array.isArray(opts?.loai)) q = q.in('loai', opts.loai)
  else if (opts?.loai) q = q.eq('loai', opts.loai)
  if (opts?.before) q = q.lt('created_at', opts.before)
  if (opts?.search?.trim()) q = q.ilike('ten', `%${opts.search.trim()}%`)
  q = q.limit(opts?.limit ?? (opts?.search?.trim() ? PAGE_SEARCH : PAGE_MOI_NHAT))
  const { data, error } = await q
  if (error) throw error
  return (data ?? []) as TaiLieuKho[]
}
// Facet cho tab lọc Loại/Môn ở Kho tài liệu — cần THẤY HẾT giá trị phân biệt kể cả ở tài liệu cũ (ngoài
// trang "20 mới nhất"). DISTINCT = phép tổng hợp (§2.0 CLAUDE.md) → chạy Ở POSTGRES (fn_tai_lieu_facets,
// mig 202609101159), không fetch cột về rồi new Set() ở client (vẫn phải quét hết dù chỉ 2 cột).
export async function listTaiLieuFacets(): Promise<{ loai: string; mon: string }[]> {
  const { data, error } = await supabase.rpc('fn_tai_lieu_facets')
  if (error) throw error
  return (data ?? []) as { loai: string; mon: string }[]
}
export async function createTaiLieu(input: { loai?: string; ten: string; khoi: string; mon?: string; nhanh?: string | null; ma_chuyen_de?: string | null; theme?: string; ban_do?: 'cu' | 'moi'; lopId?: string | null }): Promise<TaiLieu> {
  const { data: { user } } = await supabase.auth.getUser() // người tạo = session hiện tại
  const { data, error } = await supabase.from('tai_lieu')
    .insert({ loai: input.loai ?? 'giao_trinh', ten: input.ten, khoi: input.khoi, mon: canMon(input.mon, 'tạo tài liệu'), nhanh: input.nhanh ?? null, ma_chuyen_de: input.ma_chuyen_de ?? null, theme: input.theme ?? 'bkdemy', ban_do: input.ban_do ?? 'cu', lop_id: input.lopId ?? null, created_by: user?.id ?? null })
    .select().single()
  if (error) throw error
  return data as TaiLieu
}

// ⭐ Thùy 28/10: giáo trình đi theo lớp. Copy ĐỘC LẬP 1 buổi (= bài 13…) từ giáo trình lớp A sang giáo trình
// lớp B — câu + cấu hình riêng của câu (dòng/cột/chế độ hình/mm). Sau copy 2 lớp sửa riêng, không ảnh hưởng.
//
// Thùy 04/11: BAN ĐẦU chuỗi insert ở CLIENT không map `cha_id` ⇒ phần con mới mất liên kết với buổi mới,
// RPC fn_tl_bdm_noi_dung đọc theo cha_id trả về rỗng ⇒ buổi copy xong hiển thị trống. Chuyển SANG RPC
// `fn_tl_bdm_copy_buoi` (mig 202611041721): 1 transaction, đi theo cây cha_id, giữ map OLD→NEW.
export async function copyBuoiBdm(buoiPhanId: string, tlDichId: string, tenMoi?: string | null): Promise<{ buoiMoiId: string; soPhan: number; soCau: number }> {
  const { data, error } = await supabase.rpc('fn_tl_bdm_copy_buoi', {
    p_buoi_nguon: buoiPhanId,
    p_tai_lieu_dich: tlDichId,
    p_ten_moi: tenMoi ?? null,
  })
  if (error) throw error
  const row = Array.isArray(data) ? data[0] : data
  if (!row?.buoi_moi_id) throw new Error('Copy buổi: RPC không trả về buoi_moi_id')
  return { buoiMoiId: row.buoi_moi_id as string, soPhan: Number(row.so_phan ?? 0), soCau: Number(row.so_cau ?? 0) }
}
// ⭐ Thùy 06/12 (11B1 tách khỏi 11B2): NHÂN BẢN giáo trình sang lớp khác cùng khối/môn/nhánh — mig 202612061153.
// Một lượt gọi xem (buổi nguồn + ngày lớp nguồn dạy + lớp đích kèm giáo trình cùng nhánh đang có), một RPC ghi (một giao dịch).
export type NhanBanXem = {
  nguon: { id: string; ten: string; khoi: string; mon: string; nhanh: string | null; lop_id: string | null; ten_lop: string | null }
  buoi: { id: string; tieu_de: string | null; stt: number; ngay: string | null; so_cau: number; hoc_chung: boolean }[]
  lop: { id: string; ten_lop: string; bac: string | null; gt_id: string | null; gt_ten: string | null; gt_so_buoi: number | null }[]
}
export async function nhanBanXem(nguonId: string): Promise<NhanBanXem> {
  const { data, error } = await supabase.rpc('fn_tl_nhan_ban_xem', { p_nguon: nguonId })
  if (error) throw error
  if (!data) throw new Error('Không thấy giáo trình nguồn')
  return data as NhanBanXem
}
export type NhanBanKetQua = { tai_lieu_id: string; ten: string; tao_moi: boolean; nhanh: string | null; so_buoi: number; so_cau: number; hoc_chung: boolean }
export async function nhanBanGiaoTrinh(nguonId: string, lopDichId: string, buoiIds: string[] | null, hocChung: boolean, moTa?: string | null): Promise<NhanBanKetQua> {
  const { data, error } = await supabase.rpc('fn_tl_nhan_ban_giao_trinh', {
    p_nguon: nguonId, p_lop_dich: lopDichId, p_buoi: buoiIds, p_hoc_chung: hocChung, p_mo_ta: moTa?.trim() || null,
  })
  if (error) throw error
  return data as NhanBanKetQua
}
export async function updateTaiLieu(id: string, patch: Partial<Pick<TaiLieu, 'ten' | 'theme' | 'ma_chuyen_de' | 'cau_hinh' | 'nhanh'>>): Promise<void> {
  const { error } = await supabase.from('tai_lieu').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id)
  if (error) throw error
}
// Trả về doc bị ĐỔI TÊN/SỐ BUỔI theo (xoá 1 buổi giữa lịch ⇒ các buổi sau của lớp dồn số) — caller
// enqueueLinkGen cho chúng. Xoá doc không thuộc lớp nào → mảng rỗng.
export async function deleteTaiLieu(id: string): Promise<{ id: string; loai: string }[]> {
  const { data: row } = await supabase.from('tai_lieu').select('lop_id, loai').eq('id', id).maybeSingle()
  const { error } = await supabase.from('tai_lieu').delete().eq('id', id) // cascade phan + cau
  if (error) throw error
  const r = row as { lop_id: string | null; loai: string } | null
  if (!r?.lop_id || !LOAI_DOC_LOP.includes(r.loai)) return []
  return renumberBuoiLop(r.lop_id)
}
// Ghi link PDF public sau khi "🔗 Lấy link" upload lên Storage xong (uploadPagesAsLink, PrintView.tsx).
// KHÔNG đụng updated_at — đây là tác dụng phụ của xuất-file, không phải người dùng sửa nội dung tài liệu.
export async function setTaiLieuFileUrl(id: string, fileUrl: string): Promise<void> {
  const { error } = await supabase.from('tai_lieu').update({ file_url: fileUrl }).eq('id', id)
  if (error) throw error
}

// ── Phần (CRUD) ───────────────────────────────────────────────────
export async function listPhan(taiLieuId: string): Promise<TaiLieuPhan[]> {
  const { data, error } = await supabase.from('tai_lieu_phan').select('*').eq('tai_lieu_id', taiLieuId).order('thu_tu').limit(LIMIT)
  if (error) throw error
  return (data ?? []) as TaiLieuPhan[]
}
export async function addPhan(p: Omit<TaiLieuPhan, 'id'>): Promise<TaiLieuPhan> {
  const { data, error } = await supabase.from('tai_lieu_phan').insert(p).select().single()
  if (error) throw error
  return data as TaiLieuPhan
}
export async function updatePhan(id: string, patch: Partial<Pick<TaiLieuPhan, 'tieu_de' | 'noi_dung' | 'thu_tu' | 'nang_cao'>>): Promise<void> {
  const { error } = await supabase.from('tai_lieu_phan').update(patch).eq('id', id)
  if (error) throw error
}
// Đặt KIỂU HIỂN THỊ cho 1 block (phan).
export async function setPhanKieu(id: string, kieu: string): Promise<void> {
  const { error } = await supabase.from('tai_lieu_phan').update({ kieu }).eq('id', id)
  if (error) throw error
}
// Bật/tắt lý thuyết RIÊNG cho 1 phan 'dang' — xem ghi chú ở TaiLieuPhan.hien_lt.
export async function setPhanHienLt(id: string, hien_lt: boolean): Promise<void> {
  const { error } = await supabase.from('tai_lieu_phan').update({ hien_lt }).eq('id', id)
  if (error) throw error
}
export async function deletePhan(id: string): Promise<void> {
  const { error } = await supabase.from('tai_lieu_phan').delete().eq('id', id)
  if (error) throw error
}
export async function reorderPhan(ids: string[]): Promise<void> {
  for (let i = 0; i < ids.length; i++) {
    const { error } = await supabase.from('tai_lieu_phan').update({ thu_tu: i }).eq('id', ids[i])
    if (error) throw error
  }
}
// Thay TOÀN BỘ câu của 1 phần theo danh sách ma_cau (giữ thứ tự)
export async function setCauOfPhan(phanId: string, maCaus: string[]): Promise<void> {
  const { error: e1 } = await supabase.from('tai_lieu_cau').delete().eq('phan_id', phanId)
  if (e1) throw e1
  if (!maCaus.length) return
  const rows = maCaus.map((ma_cau, i) => ({ phan_id: phanId, ma_cau, thu_tu: i }))
  const { error } = await supabase.from('tai_lieu_cau').insert(rows)
  if (error) throw error
}

// ── Chống LẠM DỤNG câu: đếm số lần mỗi câu đã dùng (mọi tai_lieu_cau) → gợi ý câu ÍT DÙNG NHẤT trước.
// (Không khóa cứng toàn cục — câu vẫn dùng lại được, chỉ sau cùng → kho tự xoay vòng đều.)
export async function cauUsage(maCaus: string[]): Promise<Map<string, number>> {
  if (!maCaus.length) return new Map()
  const { data } = await supabase.from('tai_lieu_cau').select('ma_cau').in('ma_cau', maCaus).limit(LIMIT * 50)
  const m = new Map<string, number>()
  for (const r of (data ?? []) as { ma_cau: string }[]) m.set(r.ma_cau, (m.get(r.ma_cau) ?? 0) + 1)
  return m
}
// So sánh ưu tiên: ÍT DÙNG nhất trước, rồi câu GỐC ('le') trước clone.
const cmpUsageLe = (u: Map<string, number>) => (a: CauHoi, b: CauHoi) =>
  (u.get(a.ma_cau) ?? 0) - (u.get(b.ma_cau) ?? 0) || (a.nguon === 'le' ? 0 : 1) - (b.nguon === 'le' ? 0 : 1)
// "Nguồn bài" của 1 câu = CỤM BÀI của nó (`cumKey`: cụm người gán → chuỗi gốc-clone → chính nó).
// 1 dạng có thể có NHIỀU cụm — gộp phẳng theo loại_cau rồi lấy N câu đầu (như cũ) sẽ dồn hết vào 1-2 cụm
// nhiều bài nhất. Round-robin qua cụm thay vào đó (Thùy chốt 07-11): mỗi cụm góp 1 câu xoay vòng cho đến
// đủ N — không cụm nào bị bỏ quên.
// ⚠ ĐỔI 13/08 (spec-cum-bai.md): khoá trước là `parent_ma_cau ?? ma_cau` ⇒ HAI CÂU GỐC TƯƠNG ĐƯƠNG vẫn
// bị coi là 2 nguồn khác nhau nên lọt CHUNG một tài liệu — lặp nội dung mà hệ không thấy. Gom cụm xong
// là bịt lỗ đó. Đánh đổi: dạng ít cụm thì vòng lặp quay lại cụm cũ — đúng sự thật, kho chỉ có ngần ấy bài.
const nguonCuaCau = (c: CauHoi): string => cumKey(c)
function pickRoundRobinByNguon(pool: CauHoi[], n: number, u: Map<string, number>): CauHoi[] {
  const byNguon = new Map<string, CauHoi[]>()
  for (const c of pool) { const k = nguonCuaCau(c); (byNguon.get(k) ?? byNguon.set(k, []).get(k)!).push(c) }
  // Mỗi nguồn tự sắp ÍT DÙNG NHẤT trước bên trong nó; các nguồn xếp theo câu-ít-dùng-nhất-của-nguồn đó trước.
  const groups = [...byNguon.values()].map((g) => [...g].sort(cmpUsageLe(u)))
  groups.sort((a, b) => (u.get(a[0].ma_cau) ?? 0) - (u.get(b[0].ma_cau) ?? 0))
  const out: CauHoi[] = []
  for (let i = 0; out.length < n && groups.some((g) => g.length); i++) {
    const g = groups[i % groups.length]
    if (g.length) out.push(g.shift()!)
  }
  return out
}

// ── Rule auto gợi ý câu luyện: ít-dùng-nhất + ưu tiên GỐC, lấy N câu đầu ──
export async function autoSuggestCau(maDang: string, n = 6, cauTbl = 'dai_cau_hoi'): Promise<string[]> {
  const caus = await listCauByDang(maDang, cauTbl)
  const u = await cauUsage(caus.map((c) => c.ma_cau))
  return [...caus].sort(cmpUsageLe(u)).slice(0, n).map((c) => c.ma_cau)
}
// 1 câu gợi ý cho 1 dạng (cho ET): loại trừ câu đã dùng trong buổi/đề (`exclude`), lấy câu ÍT DÙNG nhất.
export async function suggestCauForDang(maDang: string, exclude: Set<string>, cauTbl = 'dai_cau_hoi'): Promise<string | null> {
  const caus = (await listCauByDang(maDang, cauTbl)).filter((c) => !exclude.has(c.ma_cau))
  if (!caus.length) return null
  const u = await cauUsage(caus.map((c) => c.ma_cau))
  return [...caus].sort(cmpUsageLe(u))[0].ma_cau
}
// N câu gợi ý cho 1 dạng trong 1 lượt (ET cấp 3 — trắc nghiệm nhiều câu, thêm nhanh theo dạng+số lượng
// thay vì gọi suggestCauForDang từng câu một). Cùng luật ít-dùng-nhất + loại trừ `exclude`, chỉ khác là
// trả về tối đa n mã câu thay vì 1. Thiếu câu trong kho → trả về ít hơn n (caller tự cảnh báo).
export async function suggestNForDang(maDang: string, n: number, exclude: Set<string>, cauTbl = 'dai_cau_hoi'): Promise<string[]> {
  const caus = (await listCauByDang(maDang, cauTbl)).filter((c) => !exclude.has(c.ma_cau))
  if (!caus.length) return []
  const u = await cauUsage(caus.map((c) => c.ma_cau))
  return [...caus].sort(cmpUsageLe(u)).slice(0, n).map((c) => c.ma_cau)
}
// Số câu luyện mặc định mỗi dạng (theo loại) — dùng khi thêm chuyên đề + làm default cho ô nhập.
export const DEFAULT_LUYEN_COUNTS: Record<string, number> = { trac_nghiem: 3, tra_loi_ngan: 2, tu_luan: 1 }
// Gợi ý câu theo SỐ LƯỢNG mỗi loại: { trac_nghiem: 3, tra_loi_ngan: 2, tu_luan: 1 } → ưu tiên gốc.
export async function autoSuggestByLoai(maDang: string, counts: Record<string, number>, cauTbl = 'dai_cau_hoi', exclude: Set<string> = new Set()): Promise<string[]> {
  const caus = (await listCauByDang(maDang, cauTbl)).filter((c) => !exclude.has(c.ma_cau)) // né câu đã dùng ở buổi/dạng khác
  const out: string[] = []
  const u = await cauUsage(caus.map((c) => c.ma_cau))
  for (const [loai, n] of Object.entries(counts)) {
    if (n <= 0) continue
    const pool = caus.filter((c) => c.loai_cau === loai)
    out.push(...pickRoundRobinByNguon(pool, n, u).map((c) => c.ma_cau))
  }
  return out
}
// Số câu BTVN mặc định mỗi dạng (theo loại) — nhẹ hơn Bài luyện một chút.
export const DEFAULT_BTVN_COUNTS: Record<string, number> = { trac_nghiem: 2, tra_loi_ngan: 1, tu_luan: 1 }
// Gợi ý câu BTVN trải khắp NHIỀU dạng (mỗi dạng theo counts), ưu tiên câu GỐC,
// BỎ câu đã dùng ở Bài luyện (`exclude`) → homework dùng câu KHÁC, chống học vẹt.
export async function autoSuggestBtvn(maDangs: string[], exclude: Set<string>, counts = DEFAULT_BTVN_COUNTS, cauTbl = 'dai_cau_hoi'): Promise<string[]> {
  const out: string[] = []
  for (const md of maDangs) {
    const caus = await listCauByDang(md, cauTbl)
    const u = await cauUsage(caus.map((c) => c.ma_cau))
    for (const [loai, n] of Object.entries(counts)) {
      if (n <= 0) continue
      const pool = caus.filter((c) => c.loai_cau === loai && !exclude.has(c.ma_cau))
      out.push(...pickRoundRobinByNguon(pool, n, u).map((c) => c.ma_cau))
    }
  }
  return out
}
// Câu ĐÃ DÙNG ở nơi khác trong CÙNG tài liệu (mọi buổi/dạng/BTVN), trừ 1 phần nếu truyền `exceptPhanId`.
// → CẤM chọn lại câu đã dùng trong buổi này / buổi trước (áp cho cả auto lẫn thủ công).
// Câu đã dùng TRONG CÙNG 1 BUỔI (Thùy 07-04: cùng buổi KHÔNG trùng; KHÁC buổi ĐƯỢC dùng lại).
// Chỉ quét phan (dạng + BTVN) thuộc buổi đó, KHÔNG toàn doc.
export async function usedCausOfBuoi(taiLieuId: string, buoiId: string, exceptPhanId?: string): Promise<Set<string>> {
  const phans = await listPhan(taiLieuId)
  const g = groupBuoi(phans, buoiId)
  const ids = [...Object.values(g.dangs), ...Object.values(g.btvns)].filter((id) => id !== exceptPhanId)
  if (!ids.length) return new Set()
  const { data } = await supabase.from('tai_lieu_cau').select('ma_cau').in('phan_id', ids).limit(LIMIT * 50)
  return new Set((data ?? []).map((r: { ma_cau: string }) => r.ma_cau))
}

// ── BUỔI = tầng 1 ─────────────────────────────────────────────────
// Danh sách RỖNG (chỉ mốc 'buoi': id/tieu_de/thu_tu, KHÔNG câu/dạng) — cho dropdown lọc buổi ở Builder.
// Nhẹ hơn getTaiLieuFull hẳn 1 bậc: 1 query trên tai_lieu_phan, không đụng câu/kho/lý thuyết.
export async function listBuoiTaiLieu(taiLieuId: string): Promise<{ id: string; tieu_de: string | null; thu_tu: number }[]> {
  const { data, error } = await supabase.from('tai_lieu_phan').select('id, tieu_de, thu_tu')
    .eq('tai_lieu_id', taiLieuId).eq('loai_phan', 'buoi').order('thu_tu').limit(LIMIT)
  if (error) throw error
  return (data ?? []) as { id: string; tieu_de: string | null; thu_tu: number }[]
}
// Cắt phans về ĐÚNG 1 buổi (mốc + các phan đến mốc kế/hết) — dùng để scope getTaiLieuFull khi builder
// chỉ cần load 1 buổi (giáo trình càng nhiều buổi, load cả doc càng nặng — §"onlyBuoiId" bên dưới).
function sliceBuoi(phans: TaiLieuPhan[], buoiId: string): TaiLieuPhan[] {
  const i = phans.findIndex((p) => p.id === buoiId)
  if (i < 0) return []
  const out = [phans[i]]
  for (let j = i + 1; j < phans.length && phans[j].loai_phan !== 'buoi'; j++) out.push(phans[j])
  // Phần LUYỆN LẠI buổi trước (BTVN xếp chồng — 'ontap_nhom', mig 202611131755) nằm ở thu_tu 900000+ (cuối tài liệu), KHÔNG liền sau
  // mốc buổi, nhưng thuộc buổi qua cha_id ⇒ phải gom theo cha_id, không thì "👁 Xem buổi" rụng im lặng câu luyện lại (câu không được nạp).
  const co = new Set(out.map((p) => p.id))
  for (const p of phans) if (p.cha_id === buoiId && !co.has(p.id)) out.push(p)
  return out
}
// Gom 1 buổi (mốc 'buoi' + các phan đến mốc kế / hết): trả thứ tự dạng + map dang/btvn theo ma_dang.
type BuoiGroup = { order: string[]; dangs: Record<string, string>; btvns: Record<string, string> }
function groupBuoi(phans: TaiLieuPhan[], buoiId: string): BuoiGroup {
  const i = phans.findIndex((p) => p.id === buoiId)
  const g: BuoiGroup = { order: [], dangs: {}, btvns: {} }
  for (let j = i + 1; j < phans.length && phans[j].loai_phan !== 'buoi'; j++) {
    const p = phans[j]
    if (p.loai_phan === 'dang' && p.ref_ma) { if (!(p.ref_ma in g.dangs)) g.order.push(p.ref_ma); g.dangs[p.ref_ma] = p.id }
    else if (p.loai_phan === 'btvn' && p.ref_ma) g.btvns[p.ref_ma] = p.id
  }
  return g
}
// Thêm 1 buổi mới (rỗng) vào cuối tài liệu.
// nhan: tên đơn vị hiện trên tiêu đề mặc định — "Buổi" (giáo trình) · "Phần" (chuyên đề, Thùy 21/10). Dữ liệu vẫn loai_phan='buoi'.
export async function addBuoi(taiLieuId: string, nhan = 'Buổi'): Promise<void> {
  const phans = await listPhan(taiLieuId)
  const n = phans.filter((p) => p.loai_phan === 'buoi').length + 1
  const tt = phans.length ? Math.max(...phans.map((p) => p.thu_tu)) + 1 : 0
  await addPhan({ tai_lieu_id: taiLieuId, thu_tu: tt, loai_phan: 'buoi', ref_ma: null, tieu_de: `${nhan} ${n}`, noi_dung: null })
}
// Xoá 1 buổi: mốc + toàn bộ phan thuộc buổi đó.
export async function deleteBuoi(taiLieuId: string, buoiId: string): Promise<void> {
  const phans = await listPhan(taiLieuId)
  const i = phans.findIndex((p) => p.id === buoiId)
  if (i < 0) return
  await deletePhan(buoiId)
  for (let j = i + 1; j < phans.length && phans[j].loai_phan !== 'buoi'; j++) await deletePhan(phans[j].id)
}
// Đặt TẬP dạng cho 1 buổi: dạng mới → tạo (dang+btvn) auto-suggest; dạng bỏ → xoá; rồi sắp lại thứ tự cả tài liệu.
// Mỗi buổi xếp: [tất cả 'dang' (trên lớp)] rồi [tất cả 'btvn' (về nhà)] — đúng thứ tự dạng.
export async function setDangOfBuoi(taiLieuId: string, buoiId: string, maDangs: string[], cauTbl = 'dai_cau_hoi'): Promise<void> {
  const phans = await listPhan(taiLieuId)
  const target = groupBuoi(phans, buoiId)
  const toRemove = target.order.filter((ma) => !maDangs.includes(ma))
  const toAdd = maDangs.filter((ma) => !(ma in target.dangs))
  for (const ma of toRemove) {
    if (target.dangs[ma]) await deletePhan(target.dangs[ma])
    if (target.btvns[ma]) await deletePhan(target.btvns[ma])
  }
  // Câu đã dùng trong CÙNG BUỔI này (đã trừ phan vừa xoá) → auto-suggest né, tích luỹ qua từng dạng mới. Khác buổi KHÔNG né.
  const usedInBuoi = await usedCausOfBuoi(taiLieuId, buoiId)
  const newDang: Record<string, string> = {}, newBtvn: Record<string, string> = {}
  for (const ma of toAdd) {
    const luyen = await autoSuggestByLoai(ma, DEFAULT_LUYEN_COUNTS, cauTbl, usedInBuoi)
    const dp = await addPhan({ tai_lieu_id: taiLieuId, thu_tu: 99999, loai_phan: 'dang', ref_ma: ma, tieu_de: null, noi_dung: null })
    if (luyen.length) await setCauOfPhan(dp.id, luyen)
    luyen.forEach((m) => usedInBuoi.add(m))
    const hw = await autoSuggestBtvn([ma], usedInBuoi, DEFAULT_BTVN_COUNTS, cauTbl) // exclude gồm cả câu luyện vừa thêm (cùng buổi)
    const bp = await addPhan({ tai_lieu_id: taiLieuId, thu_tu: 99999, loai_phan: 'btvn', ref_ma: ma, tieu_de: null, noi_dung: null })
    if (hw.length) await setCauOfPhan(bp.id, hw)
    hw.forEach((m) => usedInBuoi.add(m))
    newDang[ma] = dp.id; newBtvn[ma] = bp.id
  }
  // Dựng lại thứ tự toàn tài liệu (dùng snapshot `phans` cho các buổi KHÁC — chúng không đổi).
  const markers = phans.filter((p) => p.loai_phan === 'buoi')
  const firstMarkerIdx = phans.findIndex((p) => p.loai_phan === 'buoi')
  const order: string[] = []
  if (firstMarkerIdx > 0) for (let k = 0; k < firstMarkerIdx; k++) order.push(phans[k].id) // giữ phan rời (data cũ) ở đầu
  // ⭐ 07-24 (Thùy chốt): THỨ TỰ = ĐÚNG THỨ TỰ NGƯỜI CHỌN trong picker — chọn trước ra trước, chọn sau
  // ra sau. Trước đây dạng mới bị TỰ CHÈN cạnh dạng cùng chuyên đề (để LT chuyên đề gom 1 lần) → người
  // soạn chọn theo mạch dạy nhưng bản in lại nhảy chỗ, không đoán được. Gom LT chuyên đề vẫn chạy (nó
  // gom các dạng LIỀN NHAU cùng chuyên đề, xem PrintView.BuoiBlock) — chỉ là không tự sắp xếp lại nữa.
  // Dạng đã có mà picker giữ nguyên → vẫn ở đúng chỗ vì picker nhận `selected` = thứ tự hiện tại.
  const targetOrder = maDangs
  for (const m of markers) {
    order.push(m.id)
    const g = m.id === buoiId
      ? { order: targetOrder, dangs: { ...target.dangs, ...newDang }, btvns: { ...target.btvns, ...newBtvn } }
      : groupBuoi(phans, m.id)
    for (const ma of g.order) if (g.dangs[ma]) order.push(g.dangs[ma])
    for (const ma of g.order) if (g.btvns[ma]) order.push(g.btvns[ma])
  }
  await reorderPhan(order)
}

// Đổi thứ tự DẠNG trong 1 buổi (giữ nguyên dạng/btvn, chỉ sắp lại thu_tu). orderedMaDangs = thứ tự MỚI người chọn.
export async function reorderDangInBuoi(taiLieuId: string, buoiId: string, orderedMaDangs: string[]): Promise<void> {
  const phans = await listPhan(taiLieuId)
  const markers = phans.filter((p) => p.loai_phan === 'buoi')
  const firstMarkerIdx = phans.findIndex((p) => p.loai_phan === 'buoi')
  const order: string[] = []
  if (firstMarkerIdx > 0) for (let k = 0; k < firstMarkerIdx; k++) order.push(phans[k].id) // giữ phan rời (data cũ) ở đầu
  for (const m of markers) {
    order.push(m.id)
    const g = groupBuoi(phans, m.id)
    const ord = m.id === buoiId ? orderedMaDangs.filter((ma) => ma in g.dangs) : g.order
    for (const ma of ord) if (g.dangs[ma]) order.push(g.dangs[ma])
    for (const ma of ord) if (g.btvns[ma]) order.push(g.btvns[ma])
  }
  await reorderPhan(order)
}

// ── Resolver: gom phần + nội dung SỐNG từ kho (cho print-view) ──
// onlyBuoiId (Thùy 07/09 — giáo trình dài ra thì load CẢ DOC mỗi lần builder mở/tự-lưu ngày càng nặng):
// CẮT về đúng 1 buổi TRƯỚC khi chạy các query nặng (câu/dạng/lý thuyết) → chỉ trả nội dung buổi đó.
// Không truyền = load full như cũ (Xem/Xuất PDF cả giáo trình, ET/BT/Đề thi… vẫn 1-doc-1-buổi vốn nhẹ sẵn).
export async function getTaiLieuFull(id: string, opts?: { onlyBuoiId?: string }): Promise<TaiLieuFull> {
  const { data: tl, error } = await supabase.from('tai_lieu').select('*').eq('id', id).single()
  if (error) throw error
  const phansAll = await listPhan(id)
  const phans = opts?.onlyBuoiId ? sliceBuoi(phansAll, opts.onlyBuoiId) : phansAll
  const phanIds = phans.map((p) => p.id)
  const cauRows = phanIds.length
    ? (((await supabase.from('tai_lieu_cau').select('*').in('phan_id', phanIds).order('thu_tu').limit(LIMIT)).data ?? []) as { phan_id: string; ma_cau: string; thu_tu: number }[])
    : []
  const K = khoCuaMon((tl as any).mon, (tl as any).nhanh) // dispatch kho theo (MÔN, NHÁNH) của tài liệu
  const maCaus = [...new Set(cauRows.map((r) => r.ma_cau))]
  // Câu nạp theo NHÁNH TỪNG CÂU (cau_hinh.nhanhByCau — MT trộn Đại/Hình giải tích); câu không có key → K.cauTbl như cũ.
  const caus = await fetchCausCuaTaiLieu(tl as TaiLieuNhanhCtx, maCaus)
  const cauMap = new Map(caus.map((c) => [c.ma_cau, c]))
  // Dạng dùng cho CẢ 'dang' (trên lớp) lẫn 'btvn' (về nhà) — đều ref_ma = ma_dang.
  const dangMas = [...new Set(phans.filter((p) => (p.loai_phan === 'dang' || p.loai_phan === 'btvn' || p.loai_phan === 'ontap') && p.ref_ma).map((p) => p.ref_ma as string))]
  // Tra tên + LT dạng theo KHO CỦA TỪNG MÃ (không chỉ kho của tài liệu): tài liệu nhánh Đại cũ có thể mang ref_ma dạng bài NDB
  // (đổi mã lịch sử đợt 2 · ôn tập / BT chọn theo bản đồ mới) ⇒ NDB tra bdm_ban_do, mã cũ tra kho của tài liệu như trước.
  const K_CUA = (ma: string) => (laMaDangBdm(ma) ? khoCuaMon((tl as any).mon, nhanhKhoCuaDang(ma, (tl as any).nhanh)) : K)
  const theoKho = new Map<string, { k: ReturnType<typeof khoCuaMon>; mas: string[] }>() // khoá = bảng bản đồ
  for (const ma of dangMas) { const k = K_CUA(ma); const g = theoKho.get(k.banDoTbl) ?? { k, mas: [] }; g.mas.push(ma); theoKho.set(k.banDoTbl, g) }
  const dangs: DangRow[] = []
  const ltDangRows: (LtRow & { ma_dang: string })[] = []
  for (const { k, mas } of theoKho.values()) {
    dangs.push(...(((await supabase.from(k.banDoTbl).select('ma_dang,ten_dang,muc_do,bac_toi_thieu,ma_chuyen_de,ten_chuyen_de').in('ma_dang', mas).limit(LIMIT)).data ?? []) as DangRow[]))
    ltDangRows.push(...(((await supabase.from(k.ltDangTbl).select('*').in('ma_dang', mas).limit(LIMIT)).data ?? []) as (LtRow & { ma_dang: string })[]))
  }
  const dangMap = new Map(dangs.map((d) => [d.ma_dang, d]))
  const ltDangMap = new Map(ltDangRows.map((l) => [l.ma_dang, l]))
  // Lý thuyết chuyên đề DERIVE từ chuyên đề của các dạng TRÊN LỚP (mỗi buổi sẽ tự hiện LT của chuyên đề nó chứa).
  // Bản đồ mới KHÔNG có LT chuyên đề (ltCdTbl trỏ tạm LT dạng bài, không có cột ma_chuyen_de) ⇒ không tra.
  const cdMas = [...new Set(phans.filter((p) => p.loai_phan === 'dang' && p.ref_ma).map((p) => dangMap.get(p.ref_ma as string)?.ma_chuyen_de).filter(Boolean) as string[])]
  const cdMasTra = [...new Set(phans.filter((p) => p.loai_phan === 'dang' && p.ref_ma && K_CUA(p.ref_ma).ltCdTbl !== K_CUA(p.ref_ma).ltDangTbl)
    .map((p) => dangMap.get(p.ref_ma as string)?.ma_chuyen_de).filter(Boolean) as string[])]
  const ltCdRows = cdMasTra.length ? (((await supabase.from(K.ltCdTbl).select('*').in('ma_chuyen_de', cdMasTra).limit(LIMIT)).data ?? []) as (LtRow & { ma_chuyen_de: string })[]) : []
  const ltCdMap = new Map(ltCdRows.map((l) => [l.ma_chuyen_de, l]))
  const ltChuyenDe: Record<string, LtRow | null> = {}
  const tenChuyenDe: Record<string, string> = {}
  for (const cm of cdMas) ltChuyenDe[cm] = ltCdMap.get(cm) ?? null
  for (const d of dangs) tenChuyenDe[d.ma_chuyen_de] = d.ten_chuyen_de

  const phansResolved: PhanResolved[] = phans.map((p) => {
    const maList = cauRows.filter((r) => r.phan_id === p.id).sort((a, b) => a.thu_tu - b.thu_tu).map((r) => r.ma_cau)
    const dangLike = p.loai_phan === 'dang' || p.loai_phan === 'btvn' || p.loai_phan === 'ontap'
    return {
      ...p,
      dang: dangLike && p.ref_ma ? dangMap.get(p.ref_ma) ?? null : undefined,
      lyThuyetDang: p.loai_phan === 'dang' && p.ref_ma ? ltDangMap.get(p.ref_ma) ?? null : undefined,
      caus: maList.map((ma) => cauMap.get(ma)).filter(Boolean) as CauHoi[],
      maCaus: maList,
    }
  })
  return { taiLieu: tl as TaiLieu, phans: phansResolved, ltChuyenDe, tenChuyenDe }
}

// Gom mọi câu của 1 TÀI LIỆU BẤT KỲ theo THỨ TỰ ĐỌC — tự nhận diện hình dạng phan, không cần biết
// trước `loai` tài liệu (dùng cho luồng "trỏ vào 1 tài liệu có sẵn", vd Test đầu vào chọn từ Kho):
// có phan 'custom' (ET/MT/MT-buổi/Đề thi) → dùng đúng các phan đó, theo thu_tu phần rồi thu_tu câu;
// không có (giáo trình/BTVN) → gom 'dang'+'btvn' theo thu_tu. Đây là điểm DUY NHẤT xử lý ngoại lệ
// loại tài liệu — chỗ khác chỉ cần gọi hàm này, không cần if theo `loai`.
export async function layCauTheoThuTu(taiLieuId: string): Promise<CauHoi[]> {
  const full = await getTaiLieuFull(taiLieuId)
  const custom = full.phans.filter((p) => p.loai_phan === 'custom')
  const source = custom.length ? custom : full.phans.filter((p) => PHAN_LUYEN.includes(p.loai_phan) || PHAN_BTVN.includes(p.loai_phan) || PHAN_ONTAP.includes(p.loai_phan))
  return source.flatMap((p) => p.caus)
}

// ── ET (loai='et') — gắn buổi qua (lop_id, ngay); nội dung = phẳng các 'dang' (KHÔNG buổi/BTVN) ──
export type ETDoc = TaiLieu & { lop_id: string | null; ngay: string | null }
const thuLabelET = (ngay: string) => { const d = new Date(ngay + 'T00:00:00').getDay(); const t = d === 0 ? 8 : d + 1; return t === 8 ? 'CN' : 'T' + t }
// Mã ET = ma_buoi + ".ET" (8A1.T3.16062026.ET) — danh tính suy ra từ lớp+ngày.
export function maET(tenLop: string, ngay: string): string { const [y, m, d] = ngay.split('-'); return `${tenLop}.${thuLabelET(ngay)}.${d}${m}${y}.ET` }

export async function listET(lopId?: string): Promise<ETDoc[]> {
  let q = supabase.from('tai_lieu').select('*').eq('loai', 'et').order('ngay', { ascending: false }).limit(LIMIT)
  if (lopId) q = q.eq('lop_id', lopId)
  const { data, error } = await q
  if (error) throw error
  return (data ?? []) as ETDoc[]
}
// banDo: 'moi' = ET soạn ở mục "ET (bản đồ mới)" (bdm/ETBdmEditor) — mặc định 'cu' như trước (DB default).
export async function createET(input: { lopId: string; ngay: string; ten: string; khoi: string; mon?: string; nhanh?: string | null; banDo?: 'cu' | 'moi' }): Promise<ETDoc> {
  const { data: { user } } = await supabase.auth.getUser()
  const { data, error } = await supabase.from('tai_lieu')
    .insert({ loai: 'et', ten: input.ten, khoi: input.khoi, mon: canMon(input.mon, 'tạo ET'), nhanh: input.nhanh ?? null, lop_id: input.lopId, ngay: input.ngay, created_by: user?.id ?? null, ...(input.banDo ? { ban_do: input.banDo } : {}) })
    .select().single()
  if (error) throw error
  return data as ETDoc
}
// Cập nhật ET (tên / gán lại lớp+ngày / cấu hình). lop_id+ngay = đường nối buổi.
// Trả TRUE nếu update trúng dòng (doc còn tồn tại), FALSE nếu id không có trong tai_lieu (doc đã xoá) —
// caller dựa vào đây để KHÔNG setETCaus(id ma) rồi dính FK tai_lieu_phan_tai_lieu_id_fkey (tạo mới thay vì).
// `nhanh`: ET tạo mới (chưa từng mở từ Kho) đổi nhánh rồi lưu đè doc đã nạp của buổi ⇒ nhánh đi theo câu (câu đã reset theo nhánh mới).
export async function updateET(id: string, patch: { ten?: string; lop_id?: string | null; ngay?: string | null; cau_hinh?: CauHinh; nhanh?: string | null }): Promise<boolean> {
  const { data, error } = await supabase.from('tai_lieu').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id).select('id')
  if (error) throw error
  return ((data as unknown[])?.length ?? 0) > 0
}
// ET tìm theo buổi (lớp+ngày) — dùng khi tab Chấm ET load (buổi materialize).
export async function getETByBuoi(lopId: string, ngay: string): Promise<ETDoc | null> {
  // order+limit1 (KHÔNG maybeSingle) — cùng lý do getBTVNByBuoi: 1 doc trùng lọt thì lấy mới nhất, đừng throw.
  const { data, error } = await supabase.from('tai_lieu').select('*').eq('loai', 'et').eq('lop_id', lopId).eq('ngay', ngay).order('created_at', { ascending: false }).limit(1)
  if (error) throw error
  return ((data as ETDoc[])?.[0]) ?? null
}
/** ET BẢN ĐỒ MỚI của buổi (lớp, ngày) — mỗi buổi đúng MỘT (Thùy 17/11); bản cũ nhất thắng để 4 buổi trùng cũ luôn ra cùng một bản. */
export async function getETMoiByBuoi(lopId: string, ngay: string): Promise<{ id: string } | null> {
  const { data, error } = await supabase.from('tai_lieu').select('id').eq('loai', 'et').eq('ban_do', 'moi').eq('lop_id', lopId).eq('ngay', ngay).order('created_at', { ascending: true }).limit(1)
  if (error) throw error
  return ((data as { id: string }[])?.[0]) ?? null
}
// Nhân bản 1 tài liệu (copy tai_lieu + phans + câu + cau_hinh). Dùng cho: lưu MẪU (lop_id/ngay=null) hoặc tạo từ mẫu.
export async function duplicateTaiLieu(srcId: string, over: { ten: string; lop_id?: string | null; ngay?: string | null }): Promise<TaiLieu> {
  const { data: src, error: eS } = await supabase.from('tai_lieu').select('*').eq('id', srcId).single()
  if (eS) throw eS
  const s = src as any
  const { data: { user } } = await supabase.auth.getUser()
  const { data: nw, error } = await supabase.from('tai_lieu').insert({
    loai: s.loai, ten: over.ten, khoi: s.khoi, mon: canMon(s.mon, 'nhân bản tài liệu'), nhanh: s.nhanh ?? null, ma_chuyen_de: s.ma_chuyen_de, theme: s.theme, cau_hinh: s.cau_hinh,
    lop_id: over.lop_id ?? null, ngay: over.ngay ?? null, created_by: user?.id ?? null,
  }).select().single()
  if (error) throw error
  const phans = await listPhan(srcId)
  for (const p of phans) {
    // kieu (2cot/3cot/4cot…) PHẢI đi theo phan khi nhân bản — thiếu thì phan mới rơi về default 'thuong'
    // (bug 07-07: giáo trình 7B đặt 2 cột, trích xuất/gán vào 7B1 xong bản in tự về 1 cột).
    const np = await addPhan({ tai_lieu_id: (nw as TaiLieu).id, thu_tu: p.thu_tu, loai_phan: p.loai_phan, ref_ma: p.ref_ma, tieu_de: p.tieu_de, noi_dung: p.noi_dung, kieu: p.kieu })
    const { data: caus } = await supabase.from('tai_lieu_cau').select('ma_cau, thu_tu').eq('phan_id', p.id).order('thu_tu').limit(LIMIT)
    if (caus?.length) await supabase.from('tai_lieu_cau').insert(caus.map((c: any) => ({ phan_id: np.id, ma_cau: c.ma_cau, thu_tu: c.thu_tu })))
  }
  return nw as TaiLieu
}

// Copy 1 phan (+ câu) sang tài liệu khác. GIỮ `kieu` (kiểu cột) — xem ghi chú ở duplicateTaiLieu.
// Export (không chỉ dùng nội bộ trichXuatBuoi) — MT dùng lại y hệt cho "gán vào buổi" (mt.ts).
// `over` = ghi đè vài trường khi copy (hiện chỉ `tieu_de` — mốc buổi của doc lớp phải mang SỐ BUỔI CỦA
// LỚP, không phải số của giáo trình gốc; xem §"Bộ giáo trình riêng của lớp").
export async function copyPhanInto(targetId: string, p: TaiLieuPhan, thu_tu: number, over?: { tieu_de?: string }): Promise<void> {
  const np = await addPhan({ tai_lieu_id: targetId, thu_tu, loai_phan: p.loai_phan, ref_ma: p.ref_ma, tieu_de: over?.tieu_de ?? p.tieu_de, noi_dung: p.noi_dung, kieu: p.kieu })
  const { data: caus } = await supabase.from('tai_lieu_cau').select('ma_cau, thu_tu').eq('phan_id', p.id).order('thu_tu').limit(LIMIT)
  if (caus?.length) await supabase.from('tai_lieu_cau').insert((caus as any[]).map((c) => ({ phan_id: np.id, ma_cau: c.ma_cau, thu_tu: c.thu_tu })))
}
// ════════ BỘ GIÁO TRÌNH RIÊNG CỦA LỚP (Thùy 07-24) ══════════════════════════════════════════════
// 1 master (vd 10 buổi) gán cho nhiều lớp, mỗi lớp học một TẬP CON khác nhau (9A1: buổi 1,2,3,6,7,8,10
// · 9A2: buổi 1..7). Doc đã gán của một lớp = BỘ GIÁO TRÌNH CỦA RIÊNG LỚP ĐÓ: nội dung ánh xạ từ master
// (nguon_id/nguon_buoi) nhưng SỐ THỨ TỰ BUỔI LÀ SỐ CỦA LỚP — buổi thứ 7 của 9A1 là buổi 10 của master
// nhưng với 9A1 nó vẫn là "Buổi 7". Trước đây doc copy nguyên tiêu đề master → phiếu in ra "Buổi 10".
// Số của lớp = HẠNG CỦA NGÀY trong lịch đã gán của lớp (không phải "số lúc tạo": gán chèn vào giữa
// lịch thì các buổi sau phải dồn số) ⇒ mọi thao tác gán/gán lại/xoá đều gọi renumberBuoiLop.

const LOAI_DOC_LOP = ['giao_trinh_buoi', 'btvn'] // doc vận hành bám (lớp+ngày) = một buổi của lớp
// Thay SỐ trong tiêu đề buổi bằng số của lớp, GIỮ phần tên chuyên đề phía sau ("Buổi 10: Hằng đẳng
// thức" → "Buổi 7: Hằng đẳng thức"). Tiêu đề không theo mẫu "Buổi N" → gắn số vào trước.
export function tieuDeBuoiLop(tieuDeMaster: string | null | undefined, stt: number): string {
  const t = (tieuDeMaster ?? '').trim()
  if (/^buổi\s*\d+/i.test(t)) return t.replace(/^buổi\s*\d+/i, `Buổi ${stt}`)
  return t ? `Buổi ${stt} · ${t}` : `Buổi ${stt}`
}
export const tenDocBuoi = (loai: string, tenLop: string, ngay: string, tieuDe: string) =>
  `${loai === 'btvn' ? 'BTVN' : 'GT'} ${tenLop} ${ngay.split('-').reverse().join('/')} · ${tieuDe}`

// Đánh lại số buổi CHO CẢ LỚP theo thứ tự ngày. Trả về doc nào đã ĐỔI NỘI DUNG HIỂN THỊ (tên/tiêu đề
// buổi in ra giấy) → caller enqueueLinkGen cho chúng (lib không import store, tránh vòng phụ thuộc).
export async function renumberBuoiLop(lopId: string): Promise<{ id: string; loai: string }[]> {
  const { data: lopRow } = await supabase.from('lop').select('ten_lop').eq('id', lopId).single()
  const tenLop = (lopRow as { ten_lop?: string } | null)?.ten_lop ?? ''
  const { data, error } = await supabase.from('tai_lieu').select('id, loai, ngay, ten, stt_lop')
    .eq('lop_id', lopId).in('loai', LOAI_DOC_LOP).limit(LIMIT)
  if (error) throw error
  const rows = (data ?? []) as { id: string; loai: string; ngay: string | null; ten: string; stt_lop: number | null }[]
  const docs = rows.filter((r) => r.ngay)
  if (!docs.length) return []
  // 'YYYY-MM-DD' so chuỗi = so thời gian (không dựng Date — CLAUDE.md §2 cấm new Date('YYYY-MM-DD')).
  const ngays = [...new Set(docs.map((r) => r.ngay as string))].sort()
  const sttOf = new Map(ngays.map((n, i) => [n, i + 1]))
  // Mốc 'buoi' của từng doc — 1 query cho cả lớp (đừng listPhan từng doc: N round-trip).
  const { data: mk } = await supabase.from('tai_lieu_phan').select('id, tai_lieu_id, tieu_de')
    .in('tai_lieu_id', docs.map((r) => r.id)).eq('loai_phan', 'buoi').limit(LIMIT)
  const markerOf = new Map(((mk ?? []) as { id: string; tai_lieu_id: string; tieu_de: string | null }[]).map((p) => [p.tai_lieu_id, p]))
  const changed: { id: string; loai: string }[] = []
  for (const r of docs) {
    const stt = sttOf.get(r.ngay as string) as number
    const marker = markerOf.get(r.id)
    const tieuDe = tieuDeBuoiLop(marker?.tieu_de, stt)
    const ten = tenDocBuoi(r.loai, tenLop, r.ngay as string, tieuDe)
    let doi = false
    if (marker && marker.tieu_de !== tieuDe) { await updatePhan(marker.id, { tieu_de: tieuDe }); doi = true }
    const patch: Record<string, unknown> = {}
    if (r.stt_lop !== stt) patch.stt_lop = stt
    if (r.ten !== ten) { patch.ten = ten; doi = true }
    if (Object.keys(patch).length) {
      const { error: e2 } = await supabase.from('tai_lieu').update(patch).eq('id', r.id)
      if (e2) throw e2
    }
    if (doi) changed.push({ id: r.id, loai: r.loai })
  }
  return changed
}

// 1 buổi trong BỘ GIÁO TRÌNH CỦA LỚP: số của lớp + ngày + doc GT/BTVN + buổi gốc bên master.
export type BuoiLop = { stt: number; ngay: string; tieu_de: string; nguon_id: string | null; nguon_buoi: string | null; gt: TaiLieu | null; btvn: TaiLieu | null }
export async function listGiaoTrinhLop(lopId: string): Promise<BuoiLop[]> {
  const { data, error } = await supabase.from('tai_lieu').select('*')
    .eq('lop_id', lopId).in('loai', LOAI_DOC_LOP).order('ngay').limit(LIMIT)
  if (error) throw error
  const rows = (data ?? []).filter((r: { ngay: string | null }) => r.ngay) as (TaiLieu & { ngay: string; nguon_id: string | null; nguon_buoi: string | null })[]
  const byNgay = new Map<string, BuoiLop>()
  for (const r of rows) {
    const b = byNgay.get(r.ngay) ?? { stt: r.stt_lop ?? 0, ngay: r.ngay, tieu_de: '', nguon_id: r.nguon_id, nguon_buoi: r.nguon_buoi, gt: null, btvn: null }
    if (r.loai === 'btvn') b.btvn = r; else b.gt = r
    if (r.stt_lop) b.stt = r.stt_lop
    if (r.nguon_buoi) { b.nguon_id = r.nguon_id; b.nguon_buoi = r.nguon_buoi }
    byNgay.set(r.ngay, b)
  }
  const out = [...byNgay.values()].sort((a, b) => a.ngay.localeCompare(b.ngay))
  // Tiêu đề buổi = mốc 'buoi' THẬT trong doc (đúng cái in ra giấy), không parse ngược từ tên file.
  const { data: mk } = rows.length ? await supabase.from('tai_lieu_phan').select('tai_lieu_id, tieu_de')
    .in('tai_lieu_id', rows.map((r) => r.id)).eq('loai_phan', 'buoi').limit(LIMIT) : { data: [] }
  const tieuDeOf = new Map(((mk ?? []) as { tai_lieu_id: string; tieu_de: string | null }[]).map((p) => [p.tai_lieu_id, p.tieu_de]))
  out.forEach((b, i) => {
    if (!b.stt) b.stt = i + 1
    b.tieu_de = tieuDeBuoiLop(tieuDeOf.get(b.gt?.id ?? '') ?? tieuDeOf.get(b.btvn?.id ?? '') ?? null, b.stt)
  })
  return out
}

// TRÍCH XUẤT 1 buổi của giáo trình master → doc con BÁM (lớp+ngày): "Giáo trình buổi X" (lý thuyết+luyện) và/hoặc "BTVN buổi X".
// loai con: 'giao_trinh_buoi' (vận hành) · 'btvn' (vận hành). Master (giao_trinh) = phát triển. Cả 3 hiện ở Kho.
// Số buổi ghi vào doc + mốc buổi là SỐ CỦA LỚP (xem §"Bộ giáo trình riêng của lớp"), KHÔNG phải số của
// master — `opts.tenBuoi` (tên buổi bên master) chỉ còn dùng làm phần chữ phía sau số.
export async function trichXuatBuoi(masterId: string, buoiPhanId: string, opts: { lopId: string; ngay: string; khoi: string; tenLop: string; tenBuoi: string; giaoTrinh: boolean; btvn: boolean }): Promise<TaiLieu[]> {
  const phans = await listPhan(masterId)
  const { data: master } = await supabase.from('tai_lieu').select('cau_hinh, theme, mon, nhanh').eq('id', masterId).single()
  const i = phans.findIndex((p) => p.id === buoiPhanId)
  if (i < 0) throw new Error('Không thấy buổi.')
  const marker = phans[i]
  const dangPhans: TaiLieuPhan[] = [], btvnPhans: TaiLieuPhan[] = []
  for (let j = i + 1; j < phans.length && phans[j].loai_phan !== 'buoi'; j++) {
    if (phans[j].loai_phan === 'dang') dangPhans.push(phans[j])
    else if (phans[j].loai_phan === 'btvn') btvnPhans.push(phans[j])
  }
  const { data: { user } } = await supabase.auth.getUser()
  // Số buổi của LỚP cho ngày này = hạng của ngày trong lịch đã gán (kể cả ngày này nếu chưa có).
  // Tính TRƯỚC khi insert để đặt tên/tiêu đề đúng ngay; renumberBuoiLop cuối hàm chốt lại cả lớp.
  const { data: dsNgay } = await supabase.from('tai_lieu').select('ngay')
    .eq('lop_id', opts.lopId).in('loai', LOAI_DOC_LOP).limit(LIMIT)
  const ngays = [...new Set([...((dsNgay ?? []) as { ngay: string | null }[]).map((r) => r.ngay).filter(Boolean) as string[], opts.ngay])].sort()
  const stt = ngays.indexOf(opts.ngay) + 1
  const tieuDeLop = tieuDeBuoiLop(marker.tieu_de ?? opts.tenBuoi, stt)
  const mk = async (loai: string): Promise<TaiLieu> => {
    // Re-trích = THAY THẾ doc cũ cùng (lớp+ngày+loại) — chống trùng (unique uq_tai_lieu_van_hanh).
    await supabase.from('tai_lieu').delete().eq('loai', loai).eq('lop_id', opts.lopId).eq('ngay', opts.ngay)
    const { data, error } = await supabase.from('tai_lieu').insert({
      loai, ten: tenDocBuoi(loai, opts.tenLop, opts.ngay, tieuDeLop), khoi: opts.khoi, mon: canMon((master as any)?.mon, 'trích tài liệu buổi (không đọc được giáo trình gốc)'), nhanh: (master as any)?.nhanh ?? null, theme: (master as any)?.theme ?? 'bkdemy', cau_hinh: (master as any)?.cau_hinh ?? {},
      lop_id: opts.lopId, ngay: opts.ngay, nguon_id: masterId, nguon_buoi: buoiPhanId, stt_lop: stt, created_by: user?.id ?? null,
    }).select().single()
    if (error) throw error
    return data as TaiLieu
  }
  const out: TaiLieu[] = []
  if (opts.giaoTrinh) {
    const nw = await mk('giao_trinh_buoi')
    let t = 0; await copyPhanInto(nw.id, marker, t++, { tieu_de: tieuDeLop }); for (const p of dangPhans) await copyPhanInto(nw.id, p, t++)
    out.push(nw)
  }
  if (opts.btvn && btvnPhans.length) {
    const nw = await mk('btvn')
    let t = 0; await copyPhanInto(nw.id, marker, t++, { tieu_de: tieuDeLop }); for (const p of btvnPhans) await copyPhanInto(nw.id, p, t++)
    out.push(nw)
  }
  return out
}

// Trạng thái đã trích của 1 master cho 1 lớp: gom theo buổi nguồn → ngày + đã có GT buổi / BTVN chưa.
export type TrichState = { nguon_buoi: string; ngay: string | null; hasGT: boolean; hasBTVN: boolean; ids: string[] }
export async function listTrichXuat(masterId: string, lopId: string): Promise<Record<string, TrichState>> {
  const { data, error } = await supabase.from('tai_lieu').select('id, loai, ngay, nguon_buoi')
    .eq('nguon_id', masterId).eq('lop_id', lopId).limit(LIMIT)
  if (error) throw error
  const out: Record<string, TrichState> = {}
  for (const r of (data ?? []) as any[]) {
    if (!r.nguon_buoi) continue
    const s = (out[r.nguon_buoi] ??= { nguon_buoi: r.nguon_buoi, ngay: r.ngay, hasGT: false, hasBTVN: false, ids: [] })
    s.ngay = r.ngay; s.ids.push(r.id)
    if (r.loai === 'giao_trinh_buoi') s.hasGT = true
    if (r.loai === 'btvn') s.hasBTVN = true
  }
  return out
}

// ET câu-centric: 1 phan 'custom' chứa câu THEO THỨ TỰ (mỗi câu 1 "hàng" trong UI; dạng = câu.dang_chinh).
async function etPhanId(taiLieuId: string): Promise<string> {
  const ex = (await listPhan(taiLieuId)).find((p) => p.loai_phan === 'custom')
  if (ex) return ex.id
  return (await addPhan({ tai_lieu_id: taiLieuId, thu_tu: 0, loai_phan: 'custom', ref_ma: null, tieu_de: 'ET', noi_dung: null })).id
}
// Câu của ET (đúng thứ tự) — mỗi CauHoi có dang_chinh để biết dạng của hàng đó.
export async function getETCaus(taiLieuId: string): Promise<CauHoi[]> {
  const full = await getTaiLieuFull(taiLieuId)
  return full.phans.find((p) => p.loai_phan === 'custom')?.caus ?? []
}
// BTVN của buổi (lớp+ngày) — doc loai='btvn' (từ trích xuất). Câu gộp mọi phan 'btvn' theo thứ tự (mỗi dạng 1 phan).
export async function getBTVNByBuoi(lopId: string, ngay: string): Promise<{ id: string } | null> {
  // order+limit1 (KHÔNG maybeSingle): nếu lỡ còn 2 doc trùng (lớp+ngày) thì lấy bản mới nhất, đừng throw cả màn.
  const { data, error } = await supabase.from('tai_lieu').select('id').eq('loai', 'btvn').eq('lop_id', lopId).eq('ngay', ngay).order('created_at', { ascending: false }).limit(1)
  if (error) throw error
  return ((data as { id: string }[])?.[0]) ?? null
}
export async function getBTVNCaus(taiLieuId: string): Promise<CauHoi[]> {
  const full = await getTaiLieuFull(taiLieuId)
  return full.phans.filter((p) => PHAN_BTVN.includes(p.loai_phan) || PHAN_ONTAP.includes(p.loai_phan)).flatMap((p) => p.caus)
}
// Giáo trình buổi (lớp+ngày) — doc loai='giao_trinh_buoi' (từ trích xuất). Dùng để khớp buổi ↔ test online.
export async function getGiaoTrinhBuoiDoc(lopId: string, ngay: string): Promise<{ id: string } | null> {
  const { data, error } = await supabase.from('tai_lieu').select('id').eq('loai', 'giao_trinh_buoi').eq('lop_id', lopId).eq('ngay', ngay).order('created_at', { ascending: false }).limit(1)
  if (error) throw error
  return ((data as { id: string }[])?.[0]) ?? null
}
// Câu BÀI LUYỆN của giáo trình buổi (loai_phan='dang') — online chỉ giao BT, KHÔNG lý thuyết.
export async function getGiaoTrinhBuoiCaus(taiLieuId: string): Promise<CauHoi[]> {
  const full = await getTaiLieuFull(taiLieuId)
  return full.phans.filter((p) => PHAN_LUYEN.includes(p.loai_phan)).flatMap((p) => p.caus)
}
// Đặt LẠI toàn bộ câu ET theo thứ tự (UI tự dedup trong đề — trong buổi không trùng).
// Bump `updated_at`: sửa CÂU chỉ đụng tai_lieu_cau nên trước đây KHÔNG để lại dấu thời gian nào —
// `updated_at` chỉ đổi khi updateET (tên/lớp/ngày/cấu hình). Chẩn đoán bug ET 07-21 vì thế suýt đọc
// nhầm "đề này chưa ai sửa" trong khi câu đã bị thay. Đổi nội dung đề = phải có vết (§4).
export async function setETCaus(taiLieuId: string, maCaus: string[]): Promise<void> {
  await setCauOfPhan(await etPhanId(taiLieuId), maCaus)
  const { error } = await supabase.from('tai_lieu').update({ updated_at: new Date().toISOString() }).eq('id', taiLieuId)
  if (error) throw error
}
