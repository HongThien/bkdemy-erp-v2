// ============================================================================
// testonline.ts — DATA-LAYER test online (seam: UI KHÔNG gọi supabase trực tiếp).
// Spec: spec-test-online.md. Slice 1 = BTVN + trac_nghiem/tra_loi_ngan.
// 3 tầng: KHO → bai_test (snapshot đề+key) → bai_lam (HS-facing) → đo lường.
// ============================================================================
import { supabase } from './supabase'
import { fetchCausMaDe, getBTVNCaus, getETCaus, getGiaoTrinhBuoiCaus, khoCuaMon, coFormTn, onlineFormOf, laMaDangBdm, NHANH_BDM, type CauHinh } from './tailieu'
import { getDeThiCaus } from './dethi'
import { maDeReady, type BaseItem } from './made'
import type { CauHoi } from './kho/api'
import { extractKey, gradeTracNghiem, gradeTraLoiNgan, gradeDungSai, gradeKeoTha, smartNormalize, LETTERS } from '../gami/testgrade'

const LIMIT = 1000
const SUPPORTED = new Set(['trac_nghiem', 'dung_sai', 'tra_loi_ngan', 'keo_tha']) // auto-chấm được

// bo_tro (lô luyện trong ca bổ trợ yếu) · bo_tro_test (test cuối ca) · retest (bài riêng sau ET buổi thường) —
// migration 202609030307, PLAN-botro-yeu-ca.md. Thêm giá trị = PHẢI nới CHECK bai_test_loai_check (§2.1).
export type TestLoai = 'et' | 'btvn' | 'giao_trinh' | 'de_thi' | 'tu_luyen' | 'bo_tro' | 'bo_tro_test' | 'retest' | 'thi_thu'
export type BaiTest = {
  id: string; nguon_tai_lieu_id: string | null; lop_id: string; hoc_sinh_id: string | null; ngay: string
  loai: TestLoai; mon: string; trang_thai: 'mo' | 'dong'; so_cau: number
  deadline: string | null; khoa_reveal: boolean; co_nhieu_ma_de: boolean; created_at: string
  luyen_de?: 'tren_lop' | 'btvn' | null // bài thuộc đường luyện đề nào (mig 202612041929); null = không áp dụng
  thoi_gian_phut?: number | null // đề thi: giới hạn phút tính từ bai_lam.bat_dau_at (mig 202609272027) — null = không giới hạn
}
export type BaiTestCau = {
  id: string; bai_test_id: string; thu_tu: number; bien_the: number; ma_cau: string | null; loai_cau: string
  noi_dung: string | null; lua_chon: string[] | null; menh_de: unknown; dap_an_key: unknown
  loi_giai: string | null; anh_de: string | null; anh_dap_an: string | null
  ma_dang: string | null; ly_thuyet: string | null; diem: number
  phan?: string | null // tên PHẦN của đề (Phần I / II / III) — chỉ bài phát hành từ đề thi; null = không áp dụng
  // Phiên bản TRẮC NGHIỆM AI (spec-mcq-form.md §8.2): snapshot từ <kho>_cau_form_tn khi GV chọn form trắc nghiệm cho câu
  // không có phương án sẵn. lua_chon_rule song song lua_chon (null = đúng, 'R19' = sai theo rule) — cùng INSERT.
  form_tn_id?: string | null; form_tn_hgt_id?: string | null; lua_chon_rule?: (string | null)[] | null
  // Ô nhập của câu trả lời ngắn: 'phieu_4o' = phiếu 4 ô của Bộ (bài phát hành từ đề thi, mig 202610011759). Thiếu/null = ô tự do.
  kieu_nhap?: string | null
  // Ngữ liệu chụp kèm câu lúc sinh bài (đoạn văn / thông báo / biển báo — mig 202610021403). null = câu không có ngữ liệu.
  ngu_lieu?: NguLieuSnap | null
}
export type NguLieuSnap = {
  ma: string; loai: string; tieu_de: string | null; noi_dung: string | null
  anh: string | null; am_thanh: string | null
  thu_tu: number | null // số chỗ trống / số câu của câu này trong ngữ liệu
}
export type BaiLam = { id: string; bai_test_id: string; hoc_sinh_id: string; trang_thai: 'dang_lam' | 'da_nop'; nop_at: string | null; bien_the: number; bat_dau_at?: string | null }
export type BaiLamCau = { id: string; bai_lam_id: string; bai_test_cau_id: string; dap_an_hs: unknown; verdict: string | null; diem: number | null; cham_boi: string | null }

// HS bấm "💡 Gợi ý" → ghi vết (idempotent — chỉ cần biết ĐÃ xem, không đếm số lần). GV dùng ở màn Xem live.
export async function xemGoiY(baiLamId: string, baiTestCauId: string): Promise<void> {
  const { error } = await supabase.from('bai_lam_goi_y')
    .upsert({ bai_lam_id: baiLamId, bai_test_cau_id: baiTestCauId }, { onConflict: 'bai_lam_id,bai_test_cau_id', ignoreDuplicates: true })
  if (error) throw error
}

// ── PHÁT HÀNH (staff) — snapshot đề + key 1 lần, idempotent (spec §5.1) ──────
export async function getBaiTestByDoc(nguonTaiLieuId: string, lopId: string, ngay: string, loai: TestLoai): Promise<BaiTest | null> {
  const { data, error } = await supabase.from('bai_test').select('*')
    .eq('nguon_tai_lieu_id', nguonTaiLieuId).eq('lop_id', lopId).eq('ngay', ngay).eq('loai', loai)
    .order('created_at', { ascending: false }).limit(1)
  if (error) throw error
  return ((data as BaiTest[])?.[0]) ?? null
}

export type PhatHanhKetQua = { baiTest: BaiTest; added: number; skipped: { ma_cau: string; warn: string }[]; canhBao?: string | null }

// Hết hạn = SUY từ deadline, không có job đóng test (CLAUDE.md §4 — đừng đẻ state chờ).
// `trang_thai='dong'` dành riêng cho staff đóng TAY (có actor). deadline null = không hạn.
export function daHetHan(t: { deadline: string | null; trang_thai?: string }, now = Date.now()): boolean {
  if (t.trang_thai === 'dong') return true
  return !!t.deadline && new Date(t.deadline).getTime() <= now
}
// Đã nộp MUỘN? (Thùy 13/09: HS BTVN vẫn nộp được sau deadline, chỉ đánh dấu muộn). deadline null =
// không hạn → không có khái niệm muộn. Chưa nộp (nop_at null) → cũng chưa muộn.
export function laNopMuon(baiLam: { nop_at: string | null } | null | undefined, deadline: string | null): boolean {
  if (!baiLam?.nop_at || !deadline) return false
  return new Date(baiLam.nop_at).getTime() > new Date(deadline).getTime()
}

// NGỮ LIỆU kèm câu (môn có đoạn văn/thông báo/biển báo — Tiếng Anh): HS không đọc được bảng ngữ liệu ⇒ chụp vào bài, CÙNG
// khuôn `_kho_snapshot_cau` ở DB ({ma, loai, tieu_de, noi_dung, anh, am_thanh, thu_tu}). Môn không có ngữ liệu ⇒ map rỗng.
async function nguLieuSnapCua(mon: string, nhanh: string | null, caus: CauHoi[], out: Map<string, NguLieuSnap>): Promise<void> {
  const tbl = khoCuaMon(mon, nhanh).nguLieuTbl
  const ids = [...new Set(caus.map((c) => c.ngu_lieu).filter((x): x is string => !!x))]
  if (!tbl || !ids.length) return
  const { data, error } = await supabase.from(tbl).select('ma_ngu_lieu, loai, tieu_de, noi_dung, anh, am_thanh').in('ma_ngu_lieu', ids).limit(LIMIT)
  if (error) throw error
  const theoMa = new Map(((data ?? []) as { ma_ngu_lieu: string; loai: string; tieu_de: string | null; noi_dung: string | null; anh: string | null; am_thanh: string | null }[])
    .map((r) => [r.ma_ngu_lieu, r]))
  for (const c of caus) {
    const r = c.ngu_lieu ? theoMa.get(c.ngu_lieu) : undefined
    if (r) out.set(c.ma_cau, { ma: r.ma_ngu_lieu, loai: r.loai, tieu_de: r.tieu_de, noi_dung: r.noi_dung, anh: r.anh, am_thanh: r.am_thanh, thu_tu: c.thu_tu_trong_ngu_lieu ?? null })
  }
}

// Doc loai → (câu resolver · loai bai_test · nhãn). ET/đề-thi=THI (giấu key); BTVN/giáo trình=tham khảo reveal-ngay.
const DOC_MAP: Record<string, { getCaus: (id: string) => Promise<CauHoi[]>; testLoai: TestLoai; ten: string }> = {
  btvn: { getCaus: getBTVNCaus, testLoai: 'btvn', ten: 'BTVN' },
  et: { getCaus: getETCaus, testLoai: 'et', ten: 'ET' },
  giao_trinh_buoi: { getCaus: getGiaoTrinhBuoiCaus, testLoai: 'giao_trinh', ten: 'giáo trình (bài tập)' },
  de_thi: { getCaus: getDeThiCaus, testLoai: 'de_thi', ten: 'Đề thi' },
}
export const PHAT_HANH_DUOC = new Set(Object.keys(DOC_MAP))

// Phát hành 1 doc (BTVN / ET / giáo trình buổi / đề thi) thành test online.
// Đề thi KHÔNG tự bám lớp+ngày (đề dùng lại cho nhiều lớp/lần) → `override` bắt buộc cho loại này;
// các loại còn lại lấy lop_id/ngay sẵn có trên doc (như trước, override optional).
export type CheDoPhatHanh = 'toan_bo' | 'tung_phan'
export async function phatHanhTest(taiLieuId: string, override?: { lopId: string; ngay: string } | null, opts?: { cheDo?: CheDoPhatHanh }): Promise<PhatHanhKetQua> {
  const { data: tl, error: e0 } = await supabase.from('tai_lieu').select('id, lop_id, ngay, mon, nhanh, loai, cau_hinh, khoi, nguon_id').eq('id', taiLieuId).single()
  if (e0) throw e0
  const doc = tl as { id: string; lop_id: string | null; ngay: string | null; mon: string; nhanh: string | null; loai: string; cau_hinh: any; khoi: string | null; nguon_id: string | null }
  const map = DOC_MAP[doc.loai]
  if (!map) throw new Error('Chỉ phát hành online được BTVN, ET, giáo trình buổi hoặc đề thi.')
  const lopId = override?.lopId ?? doc.lop_id
  const ngay = override?.ngay ?? doc.ngay
  if (!lopId || !ngay) throw new Error('Chưa có lớp+ngày — không phát hành được.')

  const existed = await getBaiTestByDoc(doc.id, lopId, ngay, map.testLoai)
  if (existed) throw new Error('Doc này đã phát hành rồi cho lớp+ngày này (1 doc×lớp×ngày = 1 test). Xoá test cũ nếu muốn phát lại.')

  // Lớp luyện đề: Giáo trình buổi gán từ đề mà buổi đó ĐÃ có lượt làm cả đề trên lớp (fn_luyen_de_giao) ⇒ không mở thêm bản
  // làm-từng-câu của cùng đề (một buổi, một đề, một lần đo).
  if (doc.loai === 'giao_trinh_buoi' && doc.nguon_id) {
    const luot = await getBaiTestByDoc(doc.nguon_id, lopId, ngay, 'de_thi')
    if (luot?.luyen_de === 'tren_lop') throw new Error('Buổi này đang dùng đề làm BÀI LUYỆN ĐỀ TRÊN LỚP (học sinh làm cả đề rồi nộp trên app) — không mở thêm bản làm từng câu.')
  }

  const caus = await map.getCaus(taiLieuId)
  // Snapshot LÝ THUYẾT dạng (HS ko đọc kho) — batch theo môn của doc.
  const dangs = [...new Set(caus.map((c) => c.dang_chinh).filter(Boolean))]
  const ltMap = new Map<string, string>()
  if (dangs.length) {
    // Dạng bài NDB (tài liệu bản đồ mới / ôn tập chọn theo cây mới) ⇒ LT dạng bài bdm_dang_ly_thuyet; mã cũ giữ bảng như trước.
    const ltTblCu = khoCuaMon(doc.mon).ltDangTbl, ltTblMoi = khoCuaMon(doc.mon, NHANH_BDM.ma).ltDangTbl
    for (const [ltTbl, mas] of [[ltTblCu, dangs.filter((m) => !laMaDangBdm(m))], [ltTblMoi, dangs.filter((m) => laMaDangBdm(m))]] as const) {
      if (!mas.length) continue
      const { data: lt } = await supabase.from(ltTbl).select('ma_dang, noi_dung').in('ma_dang', mas).limit(LIMIT)
      for (const r of (lt ?? []) as { ma_dang: string; noi_dung: string | null }[]) if (r.noi_dung) ltMap.set(r.ma_dang, r.noi_dung)
    }
  }
  // Form TRẮC NGHIỆM AI đã duyệt của các câu trong doc (spec-mcq-form.md §8.2) — dùng khi GV CHỌN form trắc
  // nghiệm cho câu không có phương án sẵn (etFormByCau), HOẶC (CEO chốt 20/09) tài liệu cấp 3 (khối 10-12)
  // mà GV CHƯA chọn gì — mặc định ép MCQ luôn cho ET/giáo trình/BTVN (xem onlineFormOf, tailieu.ts). Bản
  // IN GIẤY (ETPrintView/MTPrintView/BTPrintView) vẫn dùng etFormOf gốc, KHÔNG đổi — chỉ bản online lệch,
  // có chủ đích.
  const chDoc = (doc.cau_hinh ?? {}) as CauHinh
  const formTbl = khoCuaMon(doc.mon, doc.nhanh).formTnTbl
  // Form HGT phải ghi form_tn_hgt_id (FK riêng → hgt_cau_form_tn; form_tn_id FK → dai_cau_form_tn). Kho bản đồ mới gộp cả 2 ⇒ theo kho gốc của câu.
  const laFormHgt = (c: CauHoi) => formTbl === khoCuaMon(doc.mon, 'hinh_gt').formTnTbl
    || (formTbl === khoCuaMon(doc.mon, NHANH_BDM.ma).formTnTbl && (c as { kho_goc?: string | null }).kho_goc === 'hgt')
  const formMap = new Map<string, { id: string; lua_chon: { text: string; dung: boolean; rule?: string }[]; dap_an: string }>()
  if (coFormTn(formTbl) && caus.length) {
    const { data: fr } = await supabase.from(formTbl).select('id, ma_cau, lua_chon, dap_an')
      .in('ma_cau', caus.map((c) => c.ma_cau)).eq('da_duyet', true).is('xoa_at', null).limit(LIMIT)
    for (const f of (fr ?? []) as { id: string; ma_cau: string; lua_chon: any; dap_an: string }[]) formMap.set(f.ma_cau, f)
  }
  const nlMap = new Map<string, NguLieuSnap>()
  await nguLieuSnapCua(doc.mon, doc.nhanh, caus, nlMap)
  const skipped: { ma_cau: string; warn: string }[] = []
  const rows: Omit<BaiTestCau, 'id'>[] = []
  let thu_tu = 0
  // Đếm câu TLN cấp 3 (ET/giáo trình/BTVN) chưa có form MCQ đã duyệt — vẫn phát hành theo dạng gốc (không
  // chặn), chỉ CẢNH BÁO để GV biết mà chủ động thay/loại câu nếu muốn tuyệt đối 100% MCQ (CEO chốt 20/09).
  const CAP3 = doc.khoi === '10' || doc.khoi === '11' || doc.khoi === '12'
  let mcqGap = 0
  // Snapshot 1 câu THẬT ở 1 vị trí+biến thể — dùng lại cho cả mã gốc lẫn mã đề 2/3 (câu khác nhau,
  // cùng cấu trúc). effLoai giữ chung cho mọi biến thể của 1 vị trí (đều cùng dạng câu hỏi khi được
  // sinh bởi buildMaDe — made.ts ép canBeETForm khớp form câu gốc).
  const snap = (c: CauHoi, tt: number, bienThe: number): { row: Omit<BaiTestCau, 'id'> | null; warn?: { ma_cau: string; warn: string } } => {
    // GV chọn form TRẮC NGHIỆM cho câu KHÔNG có phương án sẵn + kho có form AI đã duyệt ⇒ snapshot form (§8.2).
    const ft = formMap.get(c.ma_cau)
    if (ft && !(c.lua_chon && c.lua_chon.length) && onlineFormOf(c, chDoc, doc.khoi) === 'trac_nghiem') {
      return {
        row: {
          bai_test_id: '', thu_tu: tt, bien_the: bienThe, ma_cau: c.ma_cau, loai_cau: 'trac_nghiem',
          noi_dung: c.noi_dung ?? null, lua_chon: ft.lua_chon.map((o) => o.text), menh_de: null, dap_an_key: ft.dap_an,
          loi_giai: c.loi_giai ?? null, anh_de: c.anh_de ?? null, anh_dap_an: c.anh_dap_an ?? null,
          ma_dang: c.dang_chinh ?? null, ly_thuyet: ltMap.get(c.dang_chinh) ?? null, diem: 1,
          ...(laFormHgt(c) ? { form_tn_hgt_id: ft.id } : { form_tn_id: ft.id }), lua_chon_rule: ft.lua_chon.map((o) => (o.dung ? null : o.rule ?? null)),
          ngu_lieu: nlMap.get(c.ma_cau) ?? null,
        },
      }
    }
    const effLoai = c.loai_cau === 'tu_luan' && c.dap_an?.trim() ? 'tra_loi_ngan' : c.loai_cau
    if (!SUPPORTED.has(effLoai)) return { row: null, warn: { ma_cau: c.ma_cau, warn: `loại "${c.loai_cau}" chưa hỗ trợ online` } }
    const k = extractKey({ ...c, loai_cau: effLoai })
    if (!k.ok) return { row: null, warn: { ma_cau: c.ma_cau, warn: k.warn! } }
    return {
      row: {
        bai_test_id: '', thu_tu: tt, bien_the: bienThe, ma_cau: c.ma_cau, loai_cau: effLoai,
        noi_dung: c.noi_dung ?? null, lua_chon: (c.lua_chon as string[] | null) ?? null,
        menh_de: c.menh_de ?? null, dap_an_key: k.key,
        loi_giai: c.loi_giai ?? null, anh_de: c.anh_de ?? null, anh_dap_an: c.anh_dap_an ?? null,
        ma_dang: c.dang_chinh ?? null, ly_thuyet: ltMap.get(c.dang_chinh) ?? null, diem: 1,
        ngu_lieu: nlMap.get(c.ma_cau) ?? null,
      },
    }
  }
  for (const c of caus) {
    ++thu_tu
    // Form đã được CHỌN TƯỜNG MINH (etFormByCau — GV chọn tay, hoặc đề thi gán vào buổi giữ trả lời ngắn theo K5) ⇒ không phải "thiếu MCQ"
    if (CAP3 && c.loai_cau === 'tra_loi_ngan' && !formMap.has(c.ma_cau) && !(c.lua_chon && c.lua_chon.length) && !chDoc.etFormByCau?.[c.ma_cau]) mcqGap++
    const { row, warn } = snap(c, thu_tu, 1)
    if (warn) skipped.push(warn)
    if (row) rows.push(row)
  }
  if (!rows.length) throw new Error(`Không có câu hợp lệ để phát hành${skipped.length ? ` (${skipped.length} câu bị bỏ qua)` : ''}.`)
  const soCauMotDe = rows.length // số câu MỖI HS thấy — chốt TRƯỚC khi cộng thêm câu mã 2/3 (rows.length
  // sau đó phình ra gấp ~3 để LƯU đủ cả 3 mã đề, không phải số câu 1 HS làm).

  // ⭐ 3 MÃ ĐỀ (chỉ ET — hsMaDe/etMaDe là cơ chế riêng của ETScreen/made.ts, BTVN/giáo trình/đề thi
  // trường-sở không dùng). GV đã "Sinh mã đề" ĐỦ (maDeReady) → snapshot LUÔN cả câu mã 2/3, cùng
  // `thu_tu` với câu gốc tương ứng (khác `bien_the`). Chưa sinh/chưa đủ → CHỈ 1 biến thể như cũ —
  // không suy đoán câu thay thế (§1.5 "thà bỏ trống"), tự khớp `bai_test_cau_bien_the` default 1.
  // true khi test này THẬT SỰ có ≥2 mã đề khác nội dung (không chỉ "GV đã bấm sinh" — phải có ÍT NHẤT
  // 1 câu biến thể snapshot thành công). App đọc cờ này để QUYẾT ĐỊNH CÓ XÁO THỨ TỰ CÂU HAY KHÔNG
  // (Thùy 18/08: "có nhiều mã đề thì không cần đảo thứ tự câu nữa" — mã đề đã tự phân biệt HS,
  // xáo thêm thứ tự là thừa). Ghi vào `bai_test` NGAY LÚC PHÁT HÀNH — snapshot 1 chiều, HS mở bài
  // sau không tự suy lại (GV sửa mã đề lúc nào cũng không ảnh hưởng bài đã phát).
  let nhieuMaDe = false
  if (map.testLoai === 'et') {
    const ch = doc.cau_hinh ?? {}
    const base: BaseItem[] = caus.map((c) => ({ maDang: c.dang_chinh, maCau: c.ma_cau }))
    if (maDeReady(base, ch)) {
      const maCauByThuTu = new Map(caus.map((c, i) => [i + 1, c.ma_cau]))
      const needMa = new Set<string>()
      for (const arr of Object.values(ch.etMaDe ?? {}) as (string | null)[][]) for (const m of arr) if (m) needMa.add(m)
      const varCaus = await fetchCausMaDe(doc.mon, doc.nhanh, [...needMa])
      await nguLieuSnapCua(doc.mon, doc.nhanh, varCaus, nlMap)
      const varByMa = new Map(varCaus.map((c) => [c.ma_cau, c]))
      for (let tt = 1; tt <= caus.length; tt++) {
        const baseMaCau = maCauByThuTu.get(tt)
        const variants = baseMaCau ? ch.etMaDe?.[baseMaCau] : null
        if (!variants) continue
        for (let v = 0; v < 2; v++) {
          const maCauV = variants[v]
          const cauV = maCauV ? varByMa.get(maCauV) : null
          // Thiếu câu biến thể (hiếm — dữ liệu made.ts lệch) → BỎ RIÊNG mã đề đó ở vị trí này, KHÔNG
          // chặn cả lượt phát hành: HS lỡ bị gán mã 2/3 sẽ thấy thiếu câu (rõ ràng hơn phát hành sai lặng lẽ).
          if (!cauV) { skipped.push({ ma_cau: maCauV ?? `(vị trí ${tt})`, warn: `thiếu câu mã đề ${v + 2}` }); continue }
          const { row, warn } = snap(cauV, tt, v + 2)
          if (warn) skipped.push(warn)
          if (row) { rows.push(row); nhieuMaDe = true }
        }
      }
    }
  }

  // Hạn nộp tính Ở POSTGRES (mig 202608171359, đổi luật 202609031701 — theo loại, giờ VN, đọc TKB):
  // et = hết ca +15' (Thùy 03/09) · btvn = 23:59 ngày trước buổi kế · giao_trinh = NULL (không hạn,
  // Thùy 03/09 "bỏ giới hạn với bài tập trên lớp") · de_thi = NULL (staff tự đặt).
  // NULL cho btvn = KHÔNG tìm ra buổi kế ⇒ phải báo người, đừng đoán.
  const { data: hanNop, error: eH } = await supabase.rpc('han_nop_bai_test',
    { p_lop: lopId, p_ngay: ngay, p_loai: map.testLoai })
  if (eH) throw eH
  const deadline = (hanNop as string | null) ?? null

  const { data: bt, error: e1 } = await supabase.from('bai_test').insert({
    nguon_tai_lieu_id: doc.id, lop_id: lopId, ngay, loai: map.testLoai, mon: doc.mon, so_cau: soCauMotDe,
    deadline, co_nhieu_ma_de: nhieuMaDe,
  }).select().single()
  if (e1) throw e1
  const baiTest = bt as BaiTest
  const { error: e2 } = await supabase.from('bai_test_cau').insert(rows.map((r) => ({ ...r, bai_test_id: baiTest.id })))
  if (e2) throw e2
  // Tài liệu GÁN TỪ ĐỀ THI (Giáo trình / BTVN có cau_hinh.deThi): ô trả lời ngắn 4 ký tự · câu dạng chờ không tính cho
  // dạng nào · tên phần — làm ở Postgres, cùng một hàm với lượt thi (fn_de_thi_mo).
  if ((doc.cau_hinh as { deThi?: unknown } | null)?.deThi) {
    const { error: e3 } = await supabase.rpc('fn_de_thi_hoan_thien_bai_test', { p_bt: baiTest.id })
    if (e3) throw e3
  }
  // ⭐ 2 CHẾ ĐỘ PHÁT HÀNH của bài trên lớp (CEO 02/10, mig 202610021201) — chỉ `giao_trinh` có khái niệm mở dần:
  //   toan_bo   = mở sẵn mọi câu (luyện tập)                      → fn_bt_mo_toan_bo
  //   tung_phan = chỉ phần đầu mở, GV mở phần kế ở tab Live (buổi học, MẶC ĐỊNH) → fn_bt_mo_phan_dau
  //     (bài từ đề: phần = Phần I/II/III của đề; giáo trình thường: phần = dạng, trigger DB đã mở dạng của câu 1).
  if (map.testLoai === 'giao_trinh') {
    const { error: e4 } = await supabase.rpc(opts?.cheDo === 'toan_bo' ? 'fn_bt_mo_toan_bo' : 'fn_bt_mo_phan_dau', { p_bt: baiTest.id })
    if (e4) throw e4
  }
  // Cảnh báo (không chặn): btvn không có hạn ⇒ bài mở vĩnh viễn, staff cần biết để xử tay.
  const hanBao = !deadline && map.testLoai === 'btvn'
    ? 'Không tính được hạn nộp: lớp chưa có thời khoá biểu hiệu lực nên không xác định được buổi kế tiếp. Bài sẽ KHÔNG tự hết hạn.'
    : null
  const mcqBao = mcqGap > 0 ? `${mcqGap} câu trả lời ngắn chưa có MCQ đã duyệt — vẫn phát hành theo dạng gốc (không chặn).` : null
  const canhBao = [hanBao, mcqBao].filter(Boolean).join(' ') || null
  return { baiTest, added: rows.length, skipped, canhBao }
}
/** @deprecated dùng phatHanhTest */
export const phatHanhBTVN = phatHanhTest

export async function xoaBaiTest(id: string): Promise<void> {
  const { error } = await supabase.from('bai_test').delete().eq('id', id) // cascade cau/lam
  if (error) throw error
}

// ── HS-FACING ───────────────────────────────────────────────────────────────
export async function getMyHocSinhId(): Promise<string | null> {
  const { data, error } = await supabase.rpc('my_hoc_sinh_id')
  if (error) throw error
  return (data as string | null) ?? null
}

export type BaiTestCuaHS = BaiTest & { lop_ten: string; bai_lam: BaiLam | null; so_cau: number }

// List test của các lớp HS đang ghi danh (RLS bai_test_hs_read tự lọc) + trạng thái bài làm.
// Loại bài có DANH SÁCH riêng ở app HS (ô Bài tập trên lớp · ET · BTVN · Đề thi thử). Các loại còn lại (tu_luyen, bo_tro, htd_*, bu_*,
// on_thi_*…) mỗi lượt là 1 bai_test riêng — một em cày tự luyện có hàng nghìn dòng, đẩy ET/BTVN ra ngoài LIMIT.
const LOAI_CO_DANH_SACH = ['giao_trinh', 'et', 'btvn', 'de_thi']

export async function listBaiTestCuaHS(): Promise<BaiTestCuaHS[]> {
  // 24/10 (Đạt báo: bấm ET/BTVN/Bài tập trên lớp hiện "không có bài", reload nhiều lần mới ra): trước đây kéo MỌI bai_test mở
  // (gồm cả nghìn lượt tự luyện) rồi mới lọc ở máy, cắt LIMIT=1000 theo `ngay` — cùng ngày thì thứ tự không xác định ⇒ ET/BTVN lúc
  // rớt lúc không. Giờ lọc loại ở DB + thứ tự ổn định.
  const { data, error } = await supabase.from('bai_test')
    .select('*, lop:lop_id(ten_lop)')
    .eq('trang_thai', 'mo').in('loai', LOAI_CO_DANH_SACH)
    .order('ngay', { ascending: false }).order('created_at', { ascending: false }).limit(LIMIT)
  if (error) throw error
  const tests = (data ?? []) as (BaiTest & { lop: { ten_lop: string } | null })[]
  if (!tests.length) return []
  const ids = tests.map((t) => t.id)
  // .in() với nghìn uuid làm URL quá dài ⇒ lỗi — chia lô; và KHÔNG nuốt lỗi (trước đây lỗi ⇒ mọi bài hiện như chưa làm).
  const lams: BaiLam[] = []
  for (let i = 0; i < ids.length; i += 100) {
    const { data: l, error: e2 } = await supabase.from('bai_lam').select('*').in('bai_test_id', ids.slice(i, i + 100)).limit(LIMIT)
    if (e2) throw e2
    lams.push(...((l ?? []) as BaiLam[]))
  }
  const lamMap = new Map(lams.map((l) => [l.bai_test_id, l]))
  // so_cau denormalize trên bai_test (HS ko đếm được bai_test_cau của ET do RLS).
  return tests.map((t) => ({ ...t, lop_ten: t.lop?.ten_lop ?? '?', bai_lam: lamMap.get(t.id) ?? null }))
}

export type BaiTestFull = { baiTest: BaiTest; caus: BaiTestCau[]; baiLam: BaiLam | null; daLam: Record<string, BaiLamCau> }

export async function getBaiTestFull(baiTestId: string): Promise<BaiTestFull> {
  const { data: bt, error } = await supabase.from('bai_test').select('*').eq('id', baiTestId).single()
  if (error) throw error
  const { data: causAll } = await supabase.from('bai_test_cau').select('*').eq('bai_test_id', baiTestId).order('thu_tu').limit(LIMIT)
  const { data: lams } = await supabase.from('bai_lam').select('*').eq('bai_test_id', baiTestId).order('bat_dau_at', { ascending: false }).limit(1)
  const baiLam = ((lams as BaiLam[])?.[0]) ?? null
  let daLam: Record<string, BaiLamCau> = {}
  if (baiLam) {
    const { data: blc } = await supabase.from('bai_lam_cau').select('*').eq('bai_lam_id', baiLam.id).limit(LIMIT)
    for (const r of (blc ?? []) as BaiLamCau[]) daLam[r.bai_test_cau_id] = r
  }
  // Giáo trình online phát hành theo TỪNG DẠNG (Thùy 13/09): HS chỉ thấy câu thuộc dạng đã phát hành
  // (bảng bai_test_dang_phat_hanh). ET/BTVN/đề thi/tự luyện — giữ nguyên (không dính nhịp học của lớp).
  const baiTest = bt as BaiTest
  let caus = (causAll ?? []) as BaiTestCau[]
  if (baiTest.loai === 'giao_trinh') {
    const { data: ph } = await supabase.from('bai_test_dang_phat_hanh').select('ma_dang').eq('bai_test_id', baiTestId).limit(LIMIT)
    const openDangs = new Set(((ph ?? []) as { ma_dang: string }[]).map((r) => r.ma_dang))
    // + câu mở LẺ (bai_test_cau_phat_hanh): đề thi gán làm bài trên lớp mở sẵn cả đề theo câu, kể cả câu chưa có dạng
    // (K6) — cùng luật với RLS `_btc_trang_thai` (mở theo câu HOẶC theo dạng).
    // Đúng thứ tự ưu tiên của `_btc_trang_thai`: câu có dòng mở lẻ thì theo dòng đó (đã ĐÓNG ⇒ ẩn, dù dạng đang mở);
    // không có dòng lẻ thì theo dạng.
    const { data: pc } = await supabase.from('bai_test_cau_phat_hanh').select('bai_test_cau_id, dong_at').eq('bai_test_id', baiTestId).limit(LIMIT)
    const le = new Map(((pc ?? []) as { bai_test_cau_id: string; dong_at: string | null }[]).map((r) => [r.bai_test_cau_id, r.dong_at == null]))
    caus = caus.filter((c) => (le.has(c.id) ? le.get(c.id) : c.ma_dang != null && openDangs.has(c.ma_dang)))
  }
  return { baiTest, caus, baiLam, daLam }
}

// ── PHÁT HÀNH TỪNG DẠNG (staff/GV, giáo trình online, Thùy 13/09) ─────────────────────────────
// Publish giáo trình → trigger DB auto phát hành dạng câu 1. GV chủ động dạng 2+ trên màn LIVE.
export type DangPhatHanh = { ma_dang: string; phat_hanh_at: string; phat_hanh_by: string | null }
export async function listDangDaPhatHanh(baiTestId: string): Promise<DangPhatHanh[]> {
  const { data, error } = await supabase.from('bai_test_dang_phat_hanh')
    .select('ma_dang, phat_hanh_at, phat_hanh_by').eq('bai_test_id', baiTestId).limit(LIMIT)
  if (error) throw error
  return (data ?? []) as DangPhatHanh[]
}
export async function phatHanhDang(baiTestId: string, maDang: string): Promise<string> {
  const { data, error } = await supabase.rpc('fn_bt_phat_hanh_dang', { p_bt: baiTestId, p_ma_dang: maDang })
  if (error) throw error
  return data as string
}
export async function thuHoiDang(baiTestId: string, maDang: string): Promise<void> {
  const { error } = await supabase.rpc('fn_bt_thu_hoi_dang', { p_bt: baiTestId, p_ma_dang: maDang })
  if (error) throw error
}
// Mở / đóng theo CÂU (bài gán từ đề thi mở theo PHẦN của đề = mở các câu của phần đó) và mở TOÀN BỘ bài (CEO 02/10).
// Đóng = câu thôi nhận câu trả lời và ẩn khỏi bài của HS; bài làm đã có giữ nguyên, mở lại được.
export async function moCau(baiTestId: string, cauIds: string[]): Promise<void> {
  const { error } = await supabase.rpc('fn_bt_mo_cau', { p_bt: baiTestId, p_cau: cauIds })
  if (error) throw error
}
export async function dongCau(baiTestId: string, cauIds: string[]): Promise<void> {
  const { error } = await supabase.rpc('fn_bt_dong_cau', { p_bt: baiTestId, p_cau: cauIds })
  if (error) throw error
}
export async function moToanBo(baiTestId: string): Promise<void> {
  const { error } = await supabase.rpc('fn_bt_mo_toan_bo', { p_bt: baiTestId })
  if (error) throw error
}

export async function getBaiTestCaus(baiTestId: string): Promise<BaiTestCau[]> {
  const { data, error } = await supabase.from('bai_test_cau').select('*').eq('bai_test_id', baiTestId).order('thu_tu').limit(LIMIT)
  if (error) throw error
  return (data ?? []) as BaiTestCau[]
}

// ── XEM LIVE (staff, buổi học) — giáo trình online CHỈ (reveal-ngay nên verdict có NGAY lúc HS trả
// lời, không cần chấm-ngầm như ET). Poll định kỳ 5-10s đủ dùng (Thùy 07-07: "dùng được ngay trên lớp
// thôi", không cần realtime). ────────────────────────────────────────────────────────────────────
export type LiveAnswer = { hocSinhId: string; baiTestCauId: string; verdict: string | null; xemGoiY: boolean }
// dangDaMo: map ma_dang → phat_hanh_at (giáo trình theo dạng, Thùy 13/09). Rỗng = chưa mở dạng nào.
// cauLe: câu có dòng mở LẺ (bai_test_cau_phat_hanh) → true = đang mở · false = đã đóng. Câu không có key = theo dạng.
export type LiveSnapshot = { baiLam: Record<string, BaiLam>; answers: LiveAnswer[]; dangDaMo: Record<string, string>; cauLe: Record<string, boolean> }

export async function getLiveSnapshot(baiTestId: string): Promise<LiveSnapshot> {
  const [{ data: lams, error }, { data: ph }, { data: pc }] = await Promise.all([
    supabase.from('bai_lam').select('*').eq('bai_test_id', baiTestId).limit(LIMIT),
    supabase.from('bai_test_dang_phat_hanh').select('ma_dang, phat_hanh_at').eq('bai_test_id', baiTestId).limit(LIMIT),
    supabase.from('bai_test_cau_phat_hanh').select('bai_test_cau_id, dong_at').eq('bai_test_id', baiTestId).limit(LIMIT),
  ])
  if (error) throw error
  const baiLam: Record<string, BaiLam> = {}
  for (const l of (lams ?? []) as BaiLam[]) baiLam[l.hoc_sinh_id] = l
  const dangDaMo: Record<string, string> = {}
  for (const r of ((ph ?? []) as { ma_dang: string; phat_hanh_at: string }[])) dangDaMo[r.ma_dang] = r.phat_hanh_at
  const cauLe: Record<string, boolean> = {}
  for (const r of ((pc ?? []) as { bai_test_cau_id: string; dong_at: string | null }[])) cauLe[r.bai_test_cau_id] = r.dong_at == null
  const lamIds = (lams ?? []).map((l: any) => l.id)
  if (!lamIds.length) return { baiLam, answers: [], dangDaMo, cauLe }
  const lamToHs = new Map((lams ?? []).map((l: any) => [l.id, l.hoc_sinh_id as string]))
  const [{ data: caus, error: e2 }, { data: goiY, error: e3 }] = await Promise.all([
    supabase.from('bai_lam_cau').select('bai_lam_id, bai_test_cau_id, verdict').in('bai_lam_id', lamIds).limit(LIMIT),
    supabase.from('bai_lam_goi_y').select('bai_lam_id, bai_test_cau_id').in('bai_lam_id', lamIds).limit(LIMIT),
  ])
  if (e2) throw e2
  if (e3) throw e3
  const goiYSet = new Set(((goiY ?? []) as any[]).map((g) => `${g.bai_lam_id}:${g.bai_test_cau_id}`))
  const answers: LiveAnswer[] = ((caus ?? []) as any[]).map((c) => ({
    hocSinhId: lamToHs.get(c.bai_lam_id)!, baiTestCauId: c.bai_test_cau_id, verdict: c.verdict,
    xemGoiY: goiYSet.has(`${c.bai_lam_id}:${c.bai_test_cau_id}`),
  }))
  return { baiLam, answers, dangDaMo, cauLe }
}

// HS mở bài → tạo SLOT bai_lam (idempotent — StrictMode/đua). Cần hoc_sinh_id (RLS chặn HS khác).
export async function moBaiLam(baiTestId: string, hocSinhId: string): Promise<BaiLam> {
  // Mã đề (1/2/3, ET có gán riêng HS chống liếc) — ĐÔNG CỨNG lúc mở lần đầu (upsert ignoreDuplicates
  // dưới không đè bản đã có). RPC vì `tai_lieu` staff-only (HS SELECT thẳng → 0 dòng, không lỗi —
  // đã verify; đọc thẳng client sẽ luôn ra mặc định 1 mà không ai biết là RLS chặn, không phải "chưa gán").
  const { data: bienThe } = await supabase.rpc('resolve_bien_the', { p_bai_test: baiTestId })
  const { error } = await supabase.from('bai_lam')
    .upsert({ bai_test_id: baiTestId, hoc_sinh_id: hocSinhId, bien_the: bienThe ?? 1 }, { onConflict: 'bai_test_id,hoc_sinh_id', ignoreDuplicates: true })
  if (error) throw error
  const { data, error: e2 } = await supabase.from('bai_lam').select('*').eq('bai_test_id', baiTestId).eq('hoc_sinh_id', hocSinhId).single()
  if (e2) throw e2
  return data as BaiLam
}

export type ChamKetQua = { verdict: string; cham_boi: string; key: unknown; baiLamCauId: string }

// HS xác nhận 1 câu → auto-chấm exact + lưu (upsert). BTVN reveal ngay → trả cả key + id (để báo sai).
// TLN sai theo key → tầng CACHE (đáp án người-đã-duyệt, rpc — HS không SELECT được bảng cache).
// Chấm 1 câu (key + cache) — KHÔNG ghi DB. Dùng chung traLoiCau (ghi) và vòng "làm lại câu sai" (không ghi,
// để không đè kết quả lượt đầu đã vào đo lường).
async function chamCau(cau: BaiTestCau, dapAnHs: unknown): Promise<{ verdict: string; cham_boi: string }> {
  let g: { verdict: string; cham_boi: string } = cau.loai_cau === 'trac_nghiem'
    ? gradeTracNghiem(dapAnHs as number, cau.dap_an_key as string)
    : cau.loai_cau === 'dung_sai'
      ? gradeDungSai(dapAnHs as string[], cau.dap_an_key as string[])
      : cau.loai_cau === 'keo_tha'
        ? gradeKeoTha(dapAnHs as string[], cau.dap_an_key as string[])
        : gradeTraLoiNgan(dapAnHs as string, cau.dap_an_key as string)
  if (cau.loai_cau === 'tra_loi_ngan' && g.verdict === 'wrong' && cau.ma_cau) {
    const { data: hit } = await supabase.rpc('tln_cache_check', { p_ma_cau: cau.ma_cau, p_norm: smartNormalize(dapAnHs as string) })
    if (hit === true) g = { verdict: 'correct', cham_boi: 'cache' }
  }
  return g
}

/** Vòng LÀM LẠI câu sai (giáo trình cấp 3): chấm tại chỗ, không ghi `bai_lam_cau` — lượt đầu mới là số đo. */
export async function chamLamLai(cau: BaiTestCau, dapAnHs: unknown): Promise<{ verdict: string; key: unknown }> {
  const g = await chamCau(cau, dapAnHs)
  return { verdict: g.verdict, key: cau.dap_an_key }
}

/** HS bấm "Bỏ qua" (không biết làm, Thùy 06/11): ghi câu là SAI (verdict wrong, 0 điểm, dap_an_hs = null) — vào mastery như một lần làm sai. Idempotent theo (bai_lam, câu). */
export async function boQuaCau(baiLamId: string, cau: BaiTestCau): Promise<ChamKetQua> {
  const { data, error } = await supabase.from('bai_lam_cau').upsert({
    bai_lam_id: baiLamId, bai_test_cau_id: cau.id, dap_an_hs: null,
    verdict: 'wrong', diem: 0, cham_boi: 'exact', cham_at: new Date().toISOString(),
  }, { onConflict: 'bai_lam_id,bai_test_cau_id' }).select('id').single()
  if (error) throw error
  return { verdict: 'wrong', cham_boi: 'exact', key: cau.dap_an_key, baiLamCauId: (data as { id: string }).id }
}

export async function traLoiCau(baiLamId: string, cau: BaiTestCau, dapAnHs: unknown): Promise<ChamKetQua> {
  const g = await chamCau(cau, dapAnHs)
  // dung_sai: lưu điểm thô THPT (0/0.1/0.25/0.5/1); loại khác: theo verdict × trọng số câu.
  const diem = 'diemTho' in g ? (g as any).diemTho * cau.diem
    : g.verdict === 'correct' ? cau.diem : g.verdict === 'partial' ? cau.diem * 0.5 : 0
  const { data, error } = await supabase.from('bai_lam_cau').upsert({
    bai_lam_id: baiLamId, bai_test_cau_id: cau.id, dap_an_hs: dapAnHs as any,
    verdict: g.verdict, diem, cham_boi: g.cham_boi, cham_at: new Date().toISOString(),
  }, { onConflict: 'bai_lam_id,bai_test_cau_id' }).select('id').single()
  if (error) throw error
  const baiLamCauId = (data as { id: string }).id
  // Vòng 2 (Thùy 21/08): key+cache đều KHÔNG khớp → hỏi AI NỀN, KHÔNG chờ (giữ "chấm tức thì").
  // HS thấy 'wrong' ngay; nếu AI xác nhận đúng thì tự tạo báo cáo chờ GV duyệt (KHÔNG tự sửa
  // điểm — xem chi tiết + lý do trong migration 202608211153_cham_tln_ai.sql).
  if (cau.loai_cau === 'tra_loi_ngan' && g.verdict === 'wrong') {
    void (async () => { try { await supabase.rpc('hs_cham_tln_ai', { p_bai_lam_cau_id: baiLamCauId }) } catch { /* nền — không chặn HS */ } })()
  }
  return { verdict: g.verdict, cham_boi: g.cham_boi, key: cau.dap_an_key, baiLamCauId }
}

// ── ET chế độ THI (giấu key) ─────────────────────────────────────────────────
// Đề ET đã LỌC key (rpc security-definer). Câu: id/thu_tu/loai_cau/noi_dung/lua_chon/menh_de(chỉ noi_dung)/ma_dang/ly_thuyet/diem.
export type ETCauDe = { id: string; thu_tu: number; loai_cau: string; noi_dung: string | null; lua_chon: string[] | null; anh_de: string | null; menh_de: { noi_dung: string }[] | null; ma_dang: string | null; ly_thuyet: string | null; diem: number; phan?: string | null; kieu_nhap?: string | null; ngu_lieu?: NguLieuSnap | null }
export async function getETDe(baiTestId: string): Promise<ETCauDe[]> {
  const { data, error } = await supabase.rpc('et_de', { p_bai_test: baiTestId })
  if (error) throw error
  return (data as ETCauDe[]) ?? []
}
// HS lưu đáp án ET (KHÔNG chấm — verdict để server làm lúc nộp). Sửa được tới khi nộp.
export async function luuDapAnET(baiLamId: string, baiTestCauId: string, dapAnHs: unknown): Promise<void> {
  const { error } = await supabase.from('bai_lam_cau').upsert(
    { bai_lam_id: baiLamId, bai_test_cau_id: baiTestCauId, dap_an_hs: dapAnHs as any, cham_at: new Date().toISOString() },
    { onConflict: 'bai_lam_id,bai_test_cau_id' })
  if (error) throw error
}
// Đáp án ET HS đã lưu (khôi phục khi mở lại bài đang làm).
export async function getETDapAnDaLuu(baiLamId: string): Promise<Record<string, unknown>> {
  const { data, error } = await supabase.from('bai_lam_cau').select('bai_test_cau_id, dap_an_hs').eq('bai_lam_id', baiLamId).limit(LIMIT)
  if (error) throw error
  const m: Record<string, unknown> = {}
  for (const r of (data ?? []) as { bai_test_cau_id: string; dap_an_hs: unknown }[]) m[r.bai_test_cau_id] = r.dap_an_hs
  return m
}
export type ETReveal = { bai_test_cau_id: string; verdict: string | null; dap_an_key: unknown; loi_giai: string | null; anh_dap_an: string | null; menh_de: unknown; khoa?: boolean } // khoa=true: đề thi đang khoá đáp án (et_nop chỉ trả id+khoa)
// Nộp ET → server chấm (đọc key) + đông cứng + trả reveal (key/lời giải/verdict). Idempotent claim.
export async function nopET(baiLamId: string): Promise<ETReveal[]> {
  const { data, error } = await supabase.rpc('et_nop', { p_bai_lam: baiLamId })
  if (error) throw error
  return (data as ETReveal[]) ?? []
}

// HS báo sai (chủ yếu tra_loi_ngan wrong mà HS tin mình đúng) — spec §7.
export async function baoSai(baiLamCauId: string, hocSinhId: string, yKien: string): Promise<void> {
  const { error } = await supabase.from('bai_test_report').insert({ bai_lam_cau_id: baiLamCauId, hoc_sinh_id: hocSinhId, y_kien: yKien })
  if (error) throw error
}

// HS nộp (ET nộp-1-lần khoá; BTVN không bắt buộc). Claim atomic (spec §10).
export async function nopBai(baiLamId: string): Promise<boolean> {
  const { data, error } = await supabase.from('bai_lam')
    .update({ trang_thai: 'da_nop', nop_at: new Date().toISOString() })
    .eq('id', baiLamId).eq('trang_thai', 'dang_lam').select('id')
  if (error) throw error
  return ((data as unknown[])?.length ?? 0) > 0
}

// Nhãn chữ cái A/B/C/D cho vị trí lựa chọn (UI + kho mất nhãn "A." ở phần tử [0]).
export function chuCaiChon(i: number): string { return LETTERS[i] ?? String(i + 1) }
// Chiều ngược: chữ cái đáp án đúng (dap_an_key) → chỉ số GỐC trong lua_chon (để so với orig sau khi xáo hiển thị).
export function chiSoCuaChu(letter: unknown): number { return LETTERS.indexOf(String(letter ?? '').trim().toUpperCase()) }

// ══ REVIEW TRẢ LỜI NGẮN (staff) — spec §7: hệ chấm sai → người duyệt → đúng thì ══
// ══ thêm vào question_accepted_answers + BACKFILL mọi bài làm cùng câu+đáp án.  ══
export type TLNSaiRow = {
  blcId: string; dapAnHs: string; chamAt: string
  hocSinh: { id: string; ho_ten: string; ma_hs: string | null }
  test: { loai: string; ngay: string; lopTen: string; khoi: string | null } // khoi = lop.khoi (filter khối ở màn duyệt)
  cau: { id: string; ma_cau: string | null; noi_dung: string | null; dapAnKey: string; loi_giai: string | null }
  reports: { id: string; y_kien: string | null; trang_thai: string; nguon: 'hs_bao_sai' | 'ai_de_xuat' }[]
}

// Mọi câu TLN đang verdict='wrong' (mọi test) + report của chúng (join client — bảng report nhỏ).
export async function listTLNSai(): Promise<TLNSaiRow[]> {
  const { data, error } = await supabase.from('bai_lam_cau')
    .select('id, dap_an_hs, cham_at, cau:bai_test_cau_id!inner(id, ma_cau, noi_dung, dap_an_key, loi_giai, loai_cau, test:bai_test_id(loai, ngay, lop:lop_id(ten_lop, khoi))), lam:bai_lam_id(hoc_sinh:hoc_sinh_id(id, ho_ten, ma_hs))')
    .eq('verdict', 'wrong').eq('cau.loai_cau', 'tra_loi_ngan')
    .order('cham_at', { ascending: false }).limit(LIMIT)
  if (error) throw error
  const rows = (data ?? []) as any[]
  const { data: reps } = await supabase.from('bai_test_report').select('id, bai_lam_cau_id, y_kien, trang_thai, nguon').limit(LIMIT)
  const repMap = new Map<string, { id: string; y_kien: string | null; trang_thai: string; nguon: 'hs_bao_sai' | 'ai_de_xuat' }[]>()
  for (const r of (reps ?? []) as any[]) {
    const arr = repMap.get(r.bai_lam_cau_id) ?? []
    arr.push({ id: r.id, y_kien: r.y_kien, trang_thai: r.trang_thai, nguon: r.nguon ?? 'hs_bao_sai' })
    repMap.set(r.bai_lam_cau_id, arr)
  }
  return rows.map((r) => ({
    blcId: r.id, dapAnHs: String(r.dap_an_hs ?? ''), chamAt: r.cham_at,
    hocSinh: { id: r.lam?.hoc_sinh?.id, ho_ten: r.lam?.hoc_sinh?.ho_ten ?? '?', ma_hs: r.lam?.hoc_sinh?.ma_hs ?? null },
    test: { loai: r.cau?.test?.loai ?? '?', ngay: r.cau?.test?.ngay ?? '', lopTen: r.cau?.test?.lop?.ten_lop ?? '?', khoi: r.cau?.test?.lop?.khoi ?? null },
    cau: { id: r.cau?.id, ma_cau: r.cau?.ma_cau ?? null, noi_dung: r.cau?.noi_dung ?? null, dapAnKey: String(r.cau?.dap_an_key ?? ''), loi_giai: r.cau?.loi_giai ?? null },
    reports: repMap.get(r.id) ?? [],
  }))
}

// Đáp án đã được duyệt chấp nhận của 1 loạt câu (hiện chip trên màn review).
export async function listAcceptedAnswers(maCaus: string[]): Promise<Map<string, string[]>> {
  const out = new Map<string, string[]>()
  if (!maCaus.length) return out
  const { data } = await supabase.from('question_accepted_answers').select('ma_cau, answer_raw, answer_normalized').in('ma_cau', maCaus).limit(LIMIT)
  for (const r of (data ?? []) as any[]) {
    const arr = out.get(r.ma_cau) ?? []
    arr.push(r.answer_raw || r.answer_normalized)
    out.set(r.ma_cau, arr)
  }
  return out
}

// TA duyệt "HS đúng": ① đáp án vào cache (lần sau auto đúng) ② BACKFILL mọi bai_lam_cau
// cùng ma_cau + cùng đáp-án-chuẩn-hoá đang wrong → correct (cham_boi='manual', diem theo câu)
// ③ resolve report 'moi' của các dòng đó → 'dung'. Trả số bài đã sửa.
// Mastery đọc bai_lam_cau LIVE (suy động) → tự đúng theo, không phải sync gì thêm.
export async function chapNhanDapAn(maCau: string, dapAnRaw: string): Promise<{ backfilled: number }> {
  // §2.0 (30/08): cache + backfill + resolve report trong MỘT transaction ở DB
  // (fn_chap_nhan_dap_an — mig 202608300251/0254). Chuẩn hoá = fn_tln_normalize, đã parity
  // 615/615 với smartNormalize JS sau khi vá bug unicode ở CẢ hai phía.
  const { data, error } = await supabase.rpc('fn_chap_nhan_dap_an', { p_ma_cau: maCau, p_dap_an_raw: dapAnRaw })
  if (error) throw error
  return { backfilled: Number((data as any)?.backfilled ?? 0) }
}

// ══ SỬA KEY SAI + CHẤM LẠI CẢ LỚP (spec §7) ═══════════════════════════════════
// KHÁC hẳn luồng accepted-answer ở trên. Trên kia = "key ĐÚNG, HS viết cách khác cũng
// đúng" → nới bộ đáp án. Dưới này = "KEY SAI" → cả lớp bị chấm oan, phải sửa key rồi
// chấm lại. Hai đường không được trộn: nhét đáp án đúng vào cache khi key sai thì kho
// vẫn sai và lần phát hành sau lại sai tiếp.

export type CauNghiSaiKey = {
  cauId: string; baiTestId: string; thuTu: number; loaiCau: string
  maCau: string | null; noiDung: string | null; dapAnKey: unknown
  test: { loai: string; ngay: string; lopTen: string; mon: string; khoi: string | null }
  daTraLoi: number; sai: number; tiLeSai: number
  lanChamLai: number
  // 🚩 HS báo "đề/đáp án sai" (TN/ĐS — giáo trình, Thùy 03/09) đang chờ: id report + ý kiến.
  baoSai: { reportIds: string[]; yKien: string[] }
}

// Report 'moi' của câu TN/ĐS (đường KEY SAI). TLN KHÔNG lấy ở đây — "em nghĩ mình đúng" của TLN
// đi đường accepted-answer (listTLNSai / tab 🚩 HS báo sai), hai đường không trộn (xem đầu mục).
export async function listBaoSaiDe(): Promise<{ id: string; bai_lam_cau_id: string; bai_test_cau_id: string; y_kien: string | null }[]> {
  const { data, error } = await supabase.from('bai_test_report')
    .select('id, y_kien, bai_lam_cau_id, blc:bai_lam_cau_id!inner(bai_test_cau_id, cau:bai_test_cau_id!inner(loai_cau))')
    .eq('trang_thai', 'moi').neq('blc.cau.loai_cau', 'tra_loi_ngan').limit(LIMIT)
  if (error) throw error
  return ((data ?? []) as any[]).map((r) => ({ id: r.id, bai_lam_cau_id: r.bai_lam_cau_id, bai_test_cau_id: r.blc?.bai_test_cau_id, y_kien: r.y_kien ?? null }))
}

// Sau khi sửa key + chấm lại 1 câu: đóng các báo sai 'moi' của câu đó theo kết quả chấm lại —
// bài HS đã thành correct ⇒ 'dung' (HS nói đúng), còn lại ⇒ 'sai'. Ghi status thuần (không tính
// toán) nên để client; fn_sua_key_va_cham_lai không đụng report (ghi vết chấm lại là việc của nó).
export async function dongBaoSaiSauChamLai(baiTestCauId: string): Promise<void> {
  const { data: blcs, error } = await supabase.from('bai_lam_cau').select('id, verdict').eq('bai_test_cau_id', baiTestCauId).limit(LIMIT)
  if (error) throw error
  const dung = (blcs ?? []).filter((b: any) => b.verdict === 'correct').map((b: any) => b.id as string)
  const sai = (blcs ?? []).filter((b: any) => b.verdict !== 'correct').map((b: any) => b.id as string)
  const uid = (await supabase.auth.getUser()).data.user?.id ?? null
  const patch = { duyet_boi: uid, duyet_at: new Date().toISOString() }
  if (dung.length) {
    const { error: e1 } = await supabase.from('bai_test_report').update({ ...patch, trang_thai: 'dung' }).eq('trang_thai', 'moi').in('bai_lam_cau_id', dung)
    if (e1) throw e1
  }
  if (sai.length) {
    const { error: e2 } = await supabase.from('bai_test_report').update({ ...patch, trang_thai: 'sai' }).eq('trang_thai', 'moi').in('bai_lam_cau_id', sai)
    if (e2) throw e2
  }
}

// Câu mà TỈ LỆ SAI CAO — dấu hiệu key sai (cả lớp cùng sai 1 câu thì nghi key trước, nghi HS sau).
// Ngưỡng mặc định: ≥3 HS đã trả lời và ≥70% sai. Trả mọi loại câu (key sai không riêng TLN).
// + câu TN/ĐS có 🚩 báo sai đề đang chờ — vào danh sách BẤT KỂ ngưỡng (1 HS báo cũng phải có người xem).
export async function listCauNghiSaiKey(nguongTiLe = 0.7, toiThieuHS = 3): Promise<CauNghiSaiKey[]> {
  const { data, error } = await supabase.from('bai_lam_cau')
    .select('verdict, cau:bai_test_cau_id!inner(id, bai_test_id, thu_tu, loai_cau, ma_cau, noi_dung, dap_an_key, test:bai_test_id(loai, ngay, mon, lop:lop_id(ten_lop, khoi)))')
    .not('verdict', 'is', null).limit(LIMIT)
  if (error) throw error
  const reps = await listBaoSaiDe()
  const repByCau = new Map<string, { reportIds: string[]; yKien: string[] }>()
  for (const r of reps) {
    if (!r.bai_test_cau_id) continue
    const g = repByCau.get(r.bai_test_cau_id) ?? { reportIds: [], yKien: [] }
    g.reportIds.push(r.id)
    if (r.y_kien && !g.yKien.includes(r.y_kien)) g.yKien.push(r.y_kien)
    repByCau.set(r.bai_test_cau_id, g)
  }
  const byCau = new Map<string, CauNghiSaiKey>()
  for (const r of (data ?? []) as any[]) {
    const c = r.cau
    if (!c) continue
    let g = byCau.get(c.id)
    if (!g) {
      g = {
        cauId: c.id, baiTestId: c.bai_test_id, thuTu: c.thu_tu, loaiCau: c.loai_cau,
        maCau: c.ma_cau ?? null, noiDung: c.noi_dung ?? null, dapAnKey: c.dap_an_key,
        test: { loai: c.test?.loai ?? '?', ngay: c.test?.ngay ?? '', lopTen: c.test?.lop?.ten_lop ?? '?', mon: c.test?.mon ?? '', khoi: c.test?.lop?.khoi ?? null },
        daTraLoi: 0, sai: 0, tiLeSai: 0, lanChamLai: 0,
        baoSai: repByCau.get(c.id) ?? { reportIds: [], yKien: [] },
      }
      byCau.set(c.id, g)
    }
    g.daTraLoi++
    if (r.verdict === 'wrong') g.sai++
  }
  const out = [...byCau.values()]
    .map((g) => ({ ...g, tiLeSai: g.daTraLoi ? g.sai / g.daTraLoi : 0 }))
    .filter((g) => g.baoSai.reportIds.length > 0 || (g.daTraLoi >= toiThieuHS && g.tiLeSai >= nguongTiLe))
  if (!out.length) return []
  // Đã chấm lại lần nào chưa (hiện lên UI để không chấm lại chồng chéo mà không biết).
  const { data: logs } = await supabase.from('bai_test_cham_lai_log')
    .select('bai_test_cau_id').in('bai_test_cau_id', out.map((g) => g.cauId)).limit(LIMIT)
  for (const l of (logs ?? []) as any[]) {
    const g = out.find((x) => x.cauId === l.bai_test_cau_id)
    if (g) g.lanChamLai++
  }
  // Câu có 🚩 báo sai lên đầu (có người đang chờ), rồi tỉ lệ sai giảm dần.
  return out.sort((a, b) => b.baoSai.reportIds.length - a.baoSai.reportIds.length || b.tiLeSai - a.tiLeSai || b.daTraLoi - a.daTraLoi)
}

export type ChamLaiKetQua = { soBai: number; saiThanhDung: number; dungThanhSai: number; khongDoi: number }

// Sửa `dap_an_key` của 1 câu SNAPSHOT rồi chấm lại MỌI bài làm của ĐÚNG câu đó.
// Scope CỨNG theo bai_test_cau_id (spec §7) — không lan sang test khác dù cùng ma_cau:
// mỗi lần phát hành là một phép đo riêng, sửa nhầm sang test cũ là ghi đè điểm đã chốt.
// Mastery đọc bai_lam_cau LIVE ⇒ tự đúng theo, KHÔNG resync gì (et_nop không ghi gami_grades).
export async function suaKeyVaChamLai(baiTestCauId: string, keyMoi: unknown, lyDo: string): Promise<ChamLaiKetQua> {
  // §2.0 (30/08): sửa key + chấm lại cả lớp + log trong MỘT transaction ở DB
  // (fn_sua_key_va_cham_lai — mig 202608300301). Bộ chấm 3 loại câu parity 983/983
  // với engine JS trên bài làm thật. Bản cũ N+1 update — chết giữa chừng là lớp
  // nửa điểm cũ nửa điểm mới (đúng ca audit nêu).
  const { data, error } = await supabase.rpc('fn_sua_key_va_cham_lai', {
    p_bai_test_cau_id: baiTestCauId, p_key: keyMoi as any, p_ly_do: lyDo || '',
  })
  if (error) throw error
  return data as ChamLaiKetQua
}

// TA giữ nguyên "HS sai" cho các report của 1 đáp án (đóng 🚩, verdict giữ wrong).
export async function tuChoiReports(reportIds: string[]): Promise<void> {
  if (!reportIds.length) return
  const uid = (await supabase.auth.getUser()).data.user?.id ?? null
  const { error } = await supabase.from('bai_test_report')
    .update({ trang_thai: 'sai', duyet_boi: uid, duyet_at: new Date().toISOString() })
    .in('id', reportIds)
  if (error) throw error
}
