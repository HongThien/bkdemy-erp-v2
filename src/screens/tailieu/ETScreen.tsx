// Màn "ET" = CHÍNH LÀ form tạo ET (không list, không popup gate). Vào là thấy luôn:
//   - gán LỚP + NGÀY (buổi) ở đầu · cấu trúc câu (mặc định 5 hàng) ở dưới.
//   - mỗi hàng: chọn DẠNG → hệ gợi ý câu ít-dùng-nhất (đổi được) → câu không trùng trong đề.
// Bấm "Lưu ET" → lưu vào KHO TÀI LIỆU → form reset về tạo ET mới. Sửa ET cũ = từ Kho tài liệu (mở ETEditor edit).
// ET nối buổi qua (lớp+ngày); tab Chấm ET (buổi học) tự load câu qua getETByBuoi.
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  createET, updateET, getTaiLieuFull, setETCaus, suggestCauForDang, suggestNForDang, khoCuaMon, getETByBuoi,
  maET, ET_FORMS, etFormOf, sortETCaus, nhanhChonCuaKhoi, tenNhanh, coKhoHinh,
  type ETDoc, type CauHinh, type ETForm as ETFormKind, type TaiLieuFull, type NhanhMon,
} from '../../lib/tailieu'
import { buildMaDe as buildMaDeLib, oTrongMaDe, usedMoiDe as usedMoiDeLib, setVarInCh, setFormInCh } from '../../lib/made'
import { listLop, type Lop } from '../../lib/nhansu'
import { hsCoMatCuaBuoi } from '../../lib/gami'
import { listCauByDang, khoiDungBanDoCu, LOAI_CAU, type CauHoi } from '../../lib/kho/api'
import { fetchCausByMa } from '../../lib/ontap'
import { MathText, TenCT } from '../kho/ui'
import { KhoPicker, DangPicker } from './TaiLieuBuilder'
import ETPrintView from './ETPrintView'
import SearchSelect from '../../components/SearchSelect'
import DangPickerOne from '../../components/DangPickerOne'
import BuoiNgaySelect from '../../components/BuoiNgaySelect'
import { useStore, type PickItem } from '../../store/useStore'
import { BuoiPickEditor, banInTheoMoHinh, goiYMaDeChoBai, type Ban } from '../kho/hinh/SoanTaiLieu'
import { loadLuoi, chuoiKetNoi, type Luoi } from '../../lib/kho/hinh'
import {
  ensureHinhGtBuoiForBuoi, loadBuoiPicksPhan, saveBuoiSelectionPhan, getHinhCauHinh, patchHinhCauHinh,
  chuoiSig, applyBanToPick, type CheDoHinh, type HinhBanRef,
} from '../../lib/kho/hinhGiaoTrinh'
import HinhPrintView, { type HinhPerHS, type BanIn as HinhBanIn } from '../kho/hinh/HinhPrintView'

const loaiLabel = (v: string) => LOAI_CAU.find((x) => x.value === v)?.label ?? v
const DEFAULT_ROWS = 5
export type ETView = ETDoc & { ten_lop: string }
type Row = { maDang: string | null; maCau: string | null }
const blankRows = () => Array.from({ length: DEFAULT_ROWS }, () => ({ maDang: null, maCau: null } as Row))

// Leaf "ET" = form tạo mới (reset sau khi lưu).
// chiBanDoCu (Thùy 28/10): lá "ET (bản đồ cũ)" — chỉ chọn được lớp có (môn, khối) còn chạy bản đồ cũ (tiểu học Toán, KHTN…).
export default function ETScreen({ chiBanDoCu = false }: { chiBanDoCu?: boolean } = {}) {
  return <ETEditor chiBanDoCu={chiBanDoCu} />
}

// et === undefined → tạo mới (lưu xong reset form). et !== undefined → sửa (lưu xong gọi onClose).
// ⭐ 23/08 (Thùy: "làm đầy đủ giống Đại" cho ET Hình) — Hình KHÔNG có tài liệu tai_lieu riêng cho ET
// (nội dung nằm hẳn trong hinh_gt_buoi/hinh_gt_bai, xem luuHinh() dưới), nên "Sửa" 1 dòng ET-Hình từ Kho
// tài liệu không có `et: ETView` thật để truyền — chỉ có (lopId, ngày) của buổi đó. `presetHinh` mở
// THẲNG vào form với lớp/ngày/nhánh đã điền sẵn — effect load-Hình-theo-(lopId,ngay) bên dưới tự chạy,
// kéo đúng nội dung ET đã lưu lên (y hệt hành vi "chọn trúng buổi đã có ET" khi tạo mới, không cần code
// load riêng). `onClose` vẫn hiện nút "← Kho tài liệu" bất kể editing hay không (xem JSX cuối file).
export function ETEditor({ et, onClose, presetHinh, chiBanDoCu = false }: { et?: ETView; onClose?: () => void; presetHinh?: { lopId: string; ngay: string }; chiBanDoCu?: boolean }) {
  const editing = !!et
  // Nháp ET tạo-mới đã lưu ở store (Thùy 07-31: rời màn rồi quay lại KHÔNG reset). Chỉ khôi phục khi TẠO MỚI.
  const draft0 = et ? null : useStore.getState().etDraft
  const [lops, setLops] = useState<Lop[]>([])
  const [lopId, setLopId] = useState<string | null>(et?.lop_id ?? presetHinh?.lopId ?? draft0?.lopId ?? null)
  const [ngay, setNgay] = useState<string>(et?.ngay ?? presetHinh?.ngay ?? draft0?.ngay ?? '')
  // nhánh (Đại số | Hình giải tích, chỉ có ý nghĩa mon='Toán') — thuộc TÀI LIỆU (như giáo trình), KHÔNG
  // thuộc lớp (schema.md: bảng lop không có cột nhanh). Cố định 1 lần: sửa ET đã lưu KHÔNG đổi được nữa
  // (giống giáo trình — CreateModal chọn 1 lần), tránh đổi kho giữa chừng làm lệch câu đã chọn.
  const [nhanh, setNhanh] = useState<string | null>(et?.nhanh ?? (presetHinh ? 'hinh' : null) ?? draft0?.nhanh ?? null)
  const [rows, setRows] = useState<Row[]>(() => (draft0?.rows as Row[] | undefined) ?? blankRows())
  const [cau, setCau] = useState<Record<string, CauHoi>>(() => (draft0?.cau as Record<string, CauHoi>) ?? {}) // cache để preview
  const [dangOpts, setDangOpts] = useState<{ ma_dang: string; ten_dang: string; ten_chuyen_de: string }[]>([])
  const [ch, setCh] = useState<CauHinh>(() => (draft0?.ch as CauHinh) ?? {})
  // ── Thêm nhanh theo dạng + số câu (ET cấp 3 — trắc nghiệm nhiều câu, click từng dòng rất mệt).
  // planRows = kế hoạch "dạng nào bao nhiêu câu" (vd Dạng 1: 5 · Dạng 2: 6 · Dạng 3: 3), sinh 1 lượt →
  // đổ thẳng vào `rows` (đè các hàng trống mặc định, giữ nguyên hàng đã có câu).
  // ⭐ 27/09 (CEO): "làm giống BTVN — pick nhiều dạng cùng lúc, chỉnh số lượng bài mỗi dạng". Mặc định MỞ luôn,
  //   nút "+ Chọn dạng" dùng DangPicker MULTI (giống BTVN) thay cho DangPickerOne 1-dạng-1-lần.
  const [planOpen, setPlanOpen] = useState(true)
  const [planPickerOpen, setPlanPickerOpen] = useState(false)
  const [planRows, setPlanRows] = useState<{ maDang: string | null; soCau: number }[]>([{ maDang: null, soCau: 5 }])
  const [bulkBusy, setBulkBusy] = useState(false)
  const [picker, setPicker] = useState<{ idx: number; maDang: string } | null>(null)
  const [varPicker, setVarPicker] = useState<{ baseMaCau: string; v: number; maDang: string; form: ETFormKind } | null>(null)
  const [dangModal, setDangModal] = useState<number | null>(null)
  const [printing, setPrinting] = useState(false)
  const [roster, setRoster] = useState<{ id: string; ho_ten: string; ma_hs: string | null }[]>([])
  const [classPrint, setClassPrint] = useState<{ id: string; ho_ten: string; maDe: number }[] | null>(null)
  const [savedId, setSavedId] = useState<string | null>(et?.id ?? draft0?.savedId ?? null)  // id doc đã lưu (create xong → update, không đẻ trùng)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const [flash, setFlash] = useState<string | null>(null)

  const lop = lops.find((l) => l.id === lopId)
  const khoi = lop?.khoi ?? et?.khoi ?? ''
  const mon = lop?.mon ?? et?.mon ?? 'Toán'      // ET theo môn của lớp → chọn kho
  const cauTbl = khoCuaMon(mon, nhanh).cauTbl
  const tenDang = (md: string | null) => dangOpts.find((d) => d.ma_dang === md)?.ten_dang ?? md ?? ''

  // ── Hình (mô hình, Thùy 21/08) — builder ET RIÊNG, tái dùng NGUYÊN `BuoiPickEditor` (đúng cơ chế pick
  // của giáo trình Hình, KHÔNG phải giáo trình) với `phans=['et']` (1 tab, không lop/nha). Lưu vào
  // `hinh_gt_bai(phan='et')` của 1 `hinh_gt_buoi` khớp (lớp,ngày) — khác hẳn tầng lưu Đại/hgt (`tai_lieu`),
  // cùng UX ETScreen (gán lớp+ngày, Lưu ET). `editing` (sửa ET Đại/hgt đã lưu) KHÔNG áp cho Hình — nhánh
  // Hình chỉ có ở form TẠO MỚI (xem toggle bar: ẩn khi editing, giống Đại/hgt).
  const [hinhL, setHinhL] = useState<Luoi | null>(null)
  const [hinhBuoiId, setHinhBuoiId] = useState<string | null>(null)
  const [hinhPicks, setHinhPicks] = useState<PickItem[]>([])
  const [hinhCheDo, setHinhCheDo] = useState<Record<string, CheDoHinh>>({})
  const [hinhSoDong, setHinhSoDong] = useState<Record<string, number>>({})
  const [hinhLoading, setHinhLoading] = useState(false)
  // ── 3 MÃ ĐỀ + gán theo HS (Thùy 21/08, "làm đầy đủ giống Đại"): KHÔNG phải AI đổi đỉnh sinh mới —
  // Thùy chốt "biến thể Hình là cùng node là được". Mã đề 2/3 = BẢN KHÁC đã CÓ SẴN trong kho của cùng
  // chuỗi/node (goiYMaDeChoBai, ít-dùng-nhất trước — y hệt cơ chế "câu khác cùng dạng" của Đại). Sống
  // trong state y hệt `ch.etMaDe`/`ch.hsMaDe` của Đại — chỉ FLUSH xuống DB lúc luuHinh()/in (không
  // autosave riêng), khớp UX "Lưu ET" hiện có.
  const [hinhMaDe, setHinhMaDe] = useState<Record<string, [HinhBanRef | null, HinhBanRef | null]>>({})
  const [hinhHsMaDe, setHinhHsMaDe] = useState<Record<string, number>>({})
  const [hinhMaDeBusy, setHinhMaDeBusy] = useState(false)
  const [hinhClassPrint, setHinhClassPrint] = useState<{ mucs: HinhPerHS[]; ban: HinhBanIn } | null>(null)
  useEffect(() => {
    if (nhanh !== 'hinh' || !khoi) { setHinhL(null); return }
    let alive = true
    loadLuoi(khoi).then((L) => { if (alive) setHinhL(L) }).catch(() => { if (alive) setHinhL(null) })
    return () => { alive = false }
  }, [nhanh, khoi])
  useEffect(() => {
    if (nhanh !== 'hinh' || !lopId || !ngay) { setHinhBuoiId(null); setHinhPicks([]); setHinhCheDo({}); setHinhSoDong({}); setHinhMaDe({}); setHinhHsMaDe({}); return }
    let alive = true
    setHinhLoading(true)
    ;(async () => {
      const id = await ensureHinhGtBuoiForBuoi(lopId, ngay)
      if (!alive) return
      setHinhBuoiId(id)
      const [nhap, ch2] = await Promise.all([loadBuoiPicksPhan(id, 'et'), getHinhCauHinh(id, 'et')])
      if (!alive) return
      setHinhPicks(nhap.picks); setHinhCheDo(nhap.cheDo); setHinhSoDong(nhap.soDong)
      setHinhMaDe(ch2.maDe ?? {}); setHinhHsMaDe(ch2.hsMaDe ?? {})
    })().catch((e) => { if (alive) setErr(e?.message ?? String(e)) }).finally(() => { if (alive) setHinhLoading(false) })
    return () => { alive = false }
  }, [nhanh, lopId, ngay])
  async function luuHinh() {
    if (!lop) { setErr('Chọn lớp.'); return }
    if (!ngay) { setErr('Chọn ngày buổi học.'); return }
    if (!hinhPicks.length) { setErr('ET cần ít nhất 1 bài.'); return }
    setBusy(true); setErr(null)
    try {
      const id = hinhBuoiId ?? await ensureHinhGtBuoiForBuoi(lop.id, ngay)
      await saveBuoiSelectionPhan(id, 'et', { picks: hinhPicks, cheDo: hinhCheDo, soDong: hinhSoDong })
      await patchHinhCauHinh(id, 'et', { maDe: hinhMaDe, hsMaDe: hinhHsMaDe })
      setHinhBuoiId(id)
      setFlash('Đã lưu ET (Hình) — nội dung sẽ tự hiện ở tab Chấm ET của buổi.')
    } catch (e: any) { setErr(e.message ?? String(e)) } finally { setBusy(false) }
  }
  /** Sinh mã đề 2/3 cho MỌI bài đang chọn — bản KHÁC đã có sẵn trong kho (không AI sinh mới), ưu tiên
   *  ít-dùng-nhất. Giữ mã đề CŨ của bài chưa đổi nội dung (không sinh lại tràn lan mỗi lần bấm). */
  async function sinhMaDeHinh() {
    if (!hinhL || !hinhPicks.length) return
    setHinhMaDeBusy(true)
    try {
      const next = { ...hinhMaDe }
      const thieu: string[] = []
      for (const p of hinhPicks) {
        const sig = chuoiSig(p.nodeIds)
        const chuoi = chuoiKetNoi(hinhL, p.nodeIds[0])
        const gocBan: Ban = p.kind === 'ghep' ? { kind: 'ghep', luaId: p.luaId } : p.kind === 'bienthe' ? { kind: 'bienthe', bienTheId: p.bienTheId } : p.kind === 'bai' ? { kind: 'bai', baiId: p.baiId, moHinhId: p.moHinhId } : { kind: 'y', yId: p.yId }
        const opts = await goiYMaDeChoBai(chuoi, gocBan, 2)
        // ⭐ 24/08 (Thùy: "chốt logic là nếu ko đủ bài trong cụm thì cùng lấy bài gốc cho đề 2 đề 3" —
        // đúng khuôn buildMaDe của Đại, made.ts: hết biến thể khác thì CHO TRÙNG TRONG CỤM, tệ nhất
        // dùng lại chính câu gốc — KHÔNG BAO GIỜ để trống). Trước đây thiếu bước cuối này ở Hình: opts
        // ít hơn 2 thì để `null`, mà `null` chặn VĨNH VIỄN "👥 Gán mã đề theo HS"/"🖨 Cả lớp" qua
        // hinhDeReady() (không tự lấp lại được nữa) — sinh 3 mã đề coi như bế tắc.
        next[sig] = [opts[0]?.ban ?? gocBan, opts[1]?.ban ?? gocBan]
        if (opts.length < 2) thieu.push(chuoi.map((b) => b.ma).join('+'))
      }
      setHinhMaDe(next)
      if (thieu.length) alert(`Kho chưa đủ 2 bản khác cho ${thieu.length} bài (chỉ đếm biến thể CÙNG node, không tự sinh AI) — đã tự dùng lại bài gốc cho phần thiếu:\n${thieu.join('\n')}`)
    } finally { setHinhMaDeBusy(false) }
  }
  const hinhTrong = () => hinhPicks.filter((p) => { const m = hinhMaDe[chuoiSig(p.nodeIds)]; return !m || !m[0] || !m[1] }).length
  const hinhDeReady = () => hinhPicks.length > 0 && hinhTrong() === 0
  /** Dựng đủ 3 bản (gốc + mã đề 2/3) rồi in theo danh sách HS đã gán — TỰ LƯU trước (khuôn persistET của
   *  Đại: "bấm in cả lớp phải tự lưu, khỏi lưu-riêng rồi mới in được"). */
  async function inTheoHSHinh(list: { id: string; ho_ten: string }[]) {
    if (!hinhL || !hinhPicks.length) return
    await luuHinh()
    // tieuDe = nhãn NỘI BỘ (thanh công cụ + tên file tải) — KHÔNG phải tiêu đề in trên giấy (ETHeaderBK
    // tự dựng "Đề kiểm tra cuối giờ lớp X", xem HinhPrintView.tsx). Lớp/ngày IN thật lấy từ meta dưới.
    const tieuDe = lop && ngay ? `ET Hình ${lop.ten_lop} · ${ngay.split('-').reverse().join('/')}` : 'ET Hình'
    const meta = { lop: lop?.ten_lop, ngay: ngay ? ngay.split('-').reverse().join('/') : '' }
    const picksCho = (v: 0 | 1) => hinhPicks.map((p) => { const alt = hinhMaDe[chuoiSig(p.nodeIds)]?.[v]; return alt ? applyBanToPick(p, alt) : p })
    const [base, v2, v3] = await Promise.all([
      banInTheoMoHinh(tieuDe, 'et', hinhPicks, hinhL, hinhCheDo, hinhSoDong),
      banInTheoMoHinh(tieuDe, 'et', picksCho(0), hinhL, hinhCheDo, hinhSoDong),
      banInTheoMoHinh(tieuDe, 'et', picksCho(1), hinhL, hinhCheDo, hinhSoDong),
    ])
    const byMaDe: Record<number, HinhBanIn> = { 1: { ...base, ...meta }, 2: { ...v2, ...meta }, 3: { ...v3, ...meta } }
    setHinhClassPrint({
      ban: byMaDe[1],
      mucs: list.map((hs) => { const md = hinhHsMaDe[hs.id] ?? 1; return { hoTen: hs.ho_ten, maDe: md, mucs: (byMaDe[md] ?? byMaDe[1]).mucs } }),
    })
  }

  // Nạp toàn bộ nội dung 1 ET (câu gốc + 3 mã đề + cấu hình) vào form. Dùng CHUNG cho: (a) sửa từ Kho
  // (et prop), (b) auto-load ET có sẵn khi tạo mới chọn trúng (lớp+ngày). KHÔNG set savedId/flash ở đây —
  // caller tự quyết (sửa vs auto-load khác nhau).
  async function fillFromET(docId: string) {
    const full = await getTaiLieuFull(docId)
    const caus = full.phans.find((p) => p.loai_phan === 'custom')?.caus ?? []
    const cMap: Record<string, CauHoi> = Object.fromEntries(caus.map((c) => [c.ma_cau, c]))
    const ch0 = full.taiLieu.cau_hinh ?? {}
    // Nạp thêm nội dung câu MÃ ĐỀ 2/3 (etMaDe) — trên chỉ nạp câu GỐC (phan.caus) nên nếu không nạp bù,
    // cột Mã đề 2/3 chỉ thấy MÃ câu, không thấy đề (chỉ "…") dù dữ liệu vẫn còn nguyên trong cau_hinh.
    const need = new Set<string>()
    for (const arr of Object.values(ch0.etMaDe ?? {})) for (const m of arr) if (m && !cMap[m]) need.add(m)
    if (need.size) { const vs = await fetchCausByMa([...need], khoCuaMon(full.taiLieu.mon, full.taiLieu.nhanh).cauTbl); for (const v of vs) cMap[v.ma_cau] = v }
    setCau(cMap)
    setCh(ch0)
    setNhanh(full.taiLieu.nhanh ?? null)
    const r: Row[] = caus.map((c) => ({ maDang: c.dang_chinh, maCau: c.ma_cau }))
    while (r.length < DEFAULT_ROWS) r.push({ maDang: null, maCau: null })
    setRows(r)
  }

  async function loadBase() {
    setLoading(true)
    try {
      const ls = await listLop()
      if (chiBanDoCu) {
        const cu = new Set((await khoiDungBanDoCu([...new Set(ls.map((l) => l.mon))], [...new Set(ls.map((l) => l.khoi ?? '').filter(Boolean))])).map((x) => `${x.mon}|${x.khoi}`))
        setLops(ls.filter((l) => cu.has(`${l.mon}|${l.khoi ?? ''}`)))
      } else setLops(ls)
      if (et) await fillFromET(et.id)
    } catch (e: any) { setErr(e.message ?? String(e)) } finally { setLoading(false) }
  }
  useEffect(() => { loadBase() }, []) // eslint-disable-line

  // ── AUTO-LOAD ET có sẵn (Thùy 08-07): tạo mới, chọn (lớp+ngày) mà buổi đó ĐÃ có ET → tự nạp lại để khỏi
  // soạn lại + lấy lại "3 mã đề" cho việc chia mã theo HS. Set savedId = doc cũ → Lưu là UPDATE (không đẻ
  // trùng). GIỮ AN TOÀN: KHÔNG đè khi đang có nội dung tự soạn CHƯA lưu (rows có câu mà savedId null) — chỉ
  // nạp khi form còn trống hoặc đang xem 1 doc đã lưu (đổi ngày giữa các ET đã lưu). autoRef chặn lặp/vòng.
  const autoRef = useRef<string>('')
  useEffect(() => {
    if (et) return                                   // sửa từ Kho → không auto
    if (nhanh === 'hinh') return                      // Hình tự nạp riêng (effect khác) — đừng lẫn nhánh Đại/hgt vào
    if (!lopId || !ngay) return
    const key = lopId + '|' + ngay
    if (autoRef.current === key) return
    if (rows.some((r) => r.maCau) && !savedId) return // có nội dung chưa lưu → đừng đè
    autoRef.current = key
    let alive = true
    ;(async () => {
      const doc = await getETByBuoi(lopId, ngay)
      if (!alive || !doc || doc.id === savedId) return
      // ET soạn ở mục "ET (bản đồ mới)" (ban_do='moi') — không nạp vào màn cũ (Thùy 20/10: 2 bản tách hẳn); DB cũng chặn trộn.
      if (doc.ban_do === 'moi') { setErr('Buổi này đã có ET soạn theo bản đồ MỚI — sửa ở mục "ET (bản đồ mới)".'); return }
      await fillFromET(doc.id)
      if (!alive) return
      setSavedId(doc.id)
      setFlash('Đã nạp ET có sẵn của buổi này — sửa rồi Lưu để cập nhật (3 mã đề & gán HS giữ nguyên).')
    })().catch((e) => { if (alive) setErr(e?.message ?? String(e)) })
    return () => { alive = false }
  }, [lopId, ngay]) // eslint-disable-line
  // Giữ NHÁP ET tạo-mới vào store mỗi khi state đổi → rời màn rồi quay lại KHÔNG mất. Form rỗng → xoá nháp.
  useEffect(() => {
    if (et) return
    const empty = !lopId && !ngay && rows.every((r) => !r.maCau)
    useStore.getState().setEtDraft(empty ? null : { lopId, ngay, savedId, nhanh, rows, cau, ch })
  }, [et, lopId, ngay, savedId, nhanh, rows, cau, ch])
  // Người dùng ĐỔI LỚP → câu/mã đề/ngày cũ thuộc kho (khối/môn) khác → RESET. Không reset lúc mount/khôi phục
  // nháp (lopRef khởi tạo bằng lopId ban đầu) hay lần chọn lớp ĐẦU TIÊN (prev = null, chưa có câu ý nghĩa).
  const lopRef = useRef(lopId)
  useEffect(() => {
    if (lopRef.current === lopId) return
    const prev = lopRef.current
    lopRef.current = lopId
    if (prev == null) return
    setRows(blankRows()); setCau({}); setCh({}); setNgay(''); setRoster([]); setClassPrint(null)
    if (!et) setSavedId(null)   // tạo mới + đổi lớp → doc mới, KHÔNG update đè doc lớp cũ (sửa từ Kho thì giữ id)
  }, [lopId])
  // dạng theo khối (đổi khi chọn lớp khác khối)
  useEffect(() => {
    if (!khoi) { setDangOpts([]); return }
    khoCuaMon(mon, nhanh).listMap(khoi).then((ds) => setDangOpts(ds.map((d) => ({ ma_dang: d.leafMa, ten_dang: d.leafTen, ten_chuyen_de: d.t2Ten })))).catch(() => { /* */ })
  }, [khoi, mon, nhanh])
  useEffect(() => { if (!flash) return; const t = setTimeout(() => setFlash(null), 2500); return () => clearTimeout(t) }, [flash])
  // Đổi nhánh (Đại số ↔ Hình giải tích) TRƯỚC khi lưu → câu đã chọn thuộc kho CŨ, không còn hợp lệ → RESET
  // giống đổi lớp (lopRef ở trên). Chỉ đổi thủ công qua nút bấm (KHÔNG qua effect theo dõi `nhanh`) để
  // tránh đụng fillFromET (nó cũng gọi setNhanh khi nạp ET có sẵn — effect sẽ xoá luôn câu vừa nạp).
  const chonNhanh = (v: string | null) => {
    if (v === nhanh || editing) return   // sửa ET đã lưu: nhánh cố định, không đổi được nữa
    setNhanh(v); setRows(blankRows()); setCau({}); setCh({}); setDangOpts([])
  }
  // ── NHÁNH CHỌN theo khối (Thùy 26/10 "chuyển hẳn sang bản đồ + kho mới"): khối đã chạy bản đồ mới (DB quyết,
  // _kho_ds_nhanh_khoi) ⇒ "Bản đồ mới" (dạng bài NDB, kho bdm_cau_hoi — gộp Đại + Hình giải tích) + Hình · Học; cấp 1 /
  // môn khác giữ registry cũ. Soạn MỚI tự về nhánh đầu của khối; ET cũ đã lưu (nhánh cũ) vẫn mở/sửa/in theo nhánh của nó.
  const [nhanhOpts, setNhanhOpts] = useState<NhanhMon[]>([])
  useEffect(() => {
    let alive = true
    nhanhChonCuaKhoi(mon, khoi).then((o) => { if (alive) setNhanhOpts(o) }).catch(() => { if (alive) setNhanhOpts([]) })
    return () => { alive = false }
  }, [mon, khoi])
  useEffect(() => {
    if (editing || nhanh === 'hinh' || !nhanhOpts.length) return            // Hình (Luyện) không thuộc kho câu
    if (nhanhOpts.some((o) => o.ma === nhanh)) return
    if (savedId || rows.some((r) => r.maCau)) return                         // đang mở / đang soạn ET nhánh cũ ⇒ giữ
    chonNhanh(nhanhOpts[0].ma)
  }, [nhanhOpts]) // eslint-disable-line

  const usedExcept = (idx: number) => new Set(rows.filter((_, i) => i !== idx).map((r) => r.maCau).filter(Boolean) as string[])
  async function ensureCache(maDang: string) {
    if (Object.values(cau).some((c) => c.dang_chinh === maDang)) return
    const list = await listCauByDang(maDang, cauTbl)
    setCau((p) => ({ ...p, ...Object.fromEntries(list.map((c) => [c.ma_cau, c])) }))
  }
  async function pickDang(idx: number, maDang: string) {
    await ensureCache(maDang)
    const sug = await suggestCauForDang(maDang, usedExcept(idx), cauTbl)
    if (sug && !cau[sug]) { const list = await listCauByDang(maDang, cauTbl); setCau((p) => ({ ...p, ...Object.fromEntries(list.map((c) => [c.ma_cau, c])) })) }
    setRows((rs) => rs.map((r, i) => (i === idx ? { maDang, maCau: sug } : r)))
  }
  async function doiCau(idx: number) {
    const r = rows[idx]; if (!r.maDang) return
    const sug = await suggestCauForDang(r.maDang, new Set([...usedExcept(idx), r.maCau].filter(Boolean) as string[]), cauTbl)
    if (!sug) { alert('Hết câu khác cho dạng này (đã dùng hết trong đề).'); return }
    setRows((rs) => rs.map((x, i) => (i === idx ? { ...x, maCau: sug } : x)))
  }
  const themCau = () => setRows((rs) => [...rs, { maDang: null, maCau: null }])
  const xoaRow = (idx: number) => setRows((rs) => rs.filter((_, i) => i !== idx))
  // Sinh hàng loạt theo kế hoạch (planRows): mỗi dạng lấy N câu ÍT DÙNG NHẤT trong 1 lượt (suggestNForDang,
  // không lặp suggestCauForDang từng câu — tránh N round-trip). `usedNow` cộng dồn XUYÊN các dạng trong
  // CÙNG 1 lượt sinh (không chỉ trong nội bộ 1 dạng) để câu không trùng nhau giữa các dạng khác nhau.
  // 27/09: bỏ themDongKeHoach/xoaDongKeHoach — DangPicker MULTI thay bằng replace toàn bộ planRows (giữ soCau cũ).
  async function sinhTheoKeHoach() {
    const plans = planRows.filter((p) => p.maDang && p.soCau > 0)
    if (!plans.length) return
    setBulkBusy(true)
    try {
      const usedNow = new Set(rows.map((r) => r.maCau).filter(Boolean) as string[])
      const newRows: Row[] = []
      const thieu: string[] = []
      for (const p of plans) {
        const maDang = p.maDang!
        await ensureCache(maDang)
        const picked = await suggestNForDang(maDang, p.soCau, usedNow, cauTbl)
        picked.forEach((m) => { usedNow.add(m); newRows.push({ maDang, maCau: m }) })
        if (picked.length < p.soCau) thieu.push(`${tenDang(maDang)}: chỉ được ${picked.length}/${p.soCau} câu (kho không đủ câu chưa dùng)`)
      }
      setRows((rs) => { const conNoiDung = rs.filter((r) => r.maDang || r.maCau); return [...conNoiDung, ...newRows] })
      setPlanRows([{ maDang: null, soCau: 5 }])
      if (thieu.length) alert(`Thiếu câu ở 1 vài dạng (đã dùng hết trong kho hoặc đã dùng hết trong đề):\n${thieu.join('\n')}`)
    } finally { setBulkBusy(false) }
  }
  const setLines = (maCau: string, n: number) => setCh((c) => ({ ...c, btvnLinesByCau: { ...(c.btvnLinesByCau ?? {}), [maCau]: n } }))
  const setForm = (maCau: string, f: ETFormKind) => setCh((c) => setFormInCh(c, maCau, f, (m) => cau[m]))
  // ── CHẾ ĐỘ CỘT khi in — RIÊNG TỪNG CÂU (Thùy): tag số cột trên mỗi câu; câu tag cột LIỀN NHAU tự xếp
  // cạnh nhau (mỗi câu 1 cột), cách xa thì không ghép. Lưu ở cau_hinh.colByCau; áp cho cả 3 mã đề. ──
  const setColCau = (maCau: string, n: number) => setCh((c) => ({ ...c, colByCau: { ...(c.colByCau ?? {}), [maCau]: n } }))

  // ── 3 MÃ ĐỀ (Thùy 07-31) — đề GỐC = rows; đề 2/3 sinh tự động: mỗi câu gốc → câu KHÁC cùng dạng+form.
  // Logic PURE tách sang lib/made.ts (DÙNG CHUNG với MT). Wrapper mỏng dưới đây bơm cauTbl + cache `cau`. ──
  const buildMaDe = (base: { maDang: string; maCau: string }[], baseCh: CauHinh) => buildMaDeLib(base, baseCh, cauTbl, cau)
  const baseRows = () => rows.filter((r) => r.maCau && r.maDang).map((r) => ({ maDang: r.maDang!, maCau: r.maCau! }))
  async function sinhMaDe() {
    const base = baseRows()
    if (!base.length) return
    const { ch: chNew, caus } = await buildMaDe(base, ch)
    setCau((p) => { const n = { ...p }; for (const c of caus) n[c.ma_cau] = c; return n })
    setCh(chNew)
  }
  // Gán tay 1 ô mã đề (đề 2/3) khi TRỐNG hoặc muốn đổi — ép cùng form với câu gốc (setVarInCh lib/made).
  const setVar = (baseMaCau: string, v: number, maCau: string, form: ETFormKind) => setCh((c) => setVarInCh(c, baseMaCau, v, maCau, form))
  // Câu đã dùng ở BẤT KỲ đề nào (gốc + 2/3) — cấm chọn lại để 3 đề không đụng câu nhau (lib/made).
  const usedMoiDe = (): Set<string> => usedMoiDeLib(baseRows(), ch)
  // Danh sách ô TRỐNG (đề 2/3 chưa có câu) theo câu gốc đang có — dùng để chặn lưu + cảnh báo (lib/made).
  const oTrong = (chk: CauHinh = ch): { maCau: string; v: number }[] => oTrongMaDe(baseRows(), chk)

  function resetForm() { setLopId(null); setNgay(''); setRows(blankRows()); setCau({}); setCh({}) }

  // ── GÁN MÃ ĐỀ THEO HS (Thùy 07-31) — LÀM NGAY trong màn tạo ET (không cần lưu-rồi-mở-lại). Bảng = HS CÓ
  // MẶT của buổi (điểm danh co_mat). Gán 1/2/3 mỗi HS → preview/in phiếu tên sẵn, tránh HS cạnh nhau trùng đề. ──
  useEffect(() => {
    if (!lopId || !ngay) { setRoster([]); return }
    let alive = true
    hsCoMatCuaBuoi(lopId, ngay).then((r) => { if (alive) setRoster(r) }).catch(() => { if (alive) setRoster([]) })
    return () => { alive = false }
  }, [lopId, ngay])
  const deReady = !!ch.etMaDe && baseRows().length > 0 && oTrong().length === 0   // đủ 3 mã đề, không ô trống
  const setHsMa = (hsId: string, maDe: number) => setCh((c) => ({ ...c, hsMaDe: { ...(c.hsMaDe ?? {}), [hsId]: maDe } }))
  const raiTuDong = () => setCh((c) => { const m = { ...(c.hsMaDe ?? {}) }; roster.forEach((hs, i) => { m[hs.id] = (i % 3) + 1 }); return { ...c, hsMaDe: m } })
  // In theo HS = TỰ LƯU (giữ hsMaDe cho học bù) rồi mở preview. HS chưa gán → mặc định mã 1.
  async function inTheoHS(list: typeof roster) {
    const id = await persistET()
    if (!id) return   // lưu lỗi / mã đề còn trống → đã báo, không in
    setClassPrint(list.map((hs) => ({ id: hs.id, ho_ten: hs.ho_ten, maDe: ch.hsMaDe?.[hs.id] ?? 1 })))
  }
  // TaiLieuFull DỰNG TỪ STATE để ETPrintView render preview không cần đọc DB (chưa lưu vẫn xem được).
  const previewFull = useMemo<TaiLieuFull>(() => {
    const chon = rows.filter((r) => r.maCau && cau[r.maCau!])
    const baseCaus = sortETCaus(chon.map((r) => cau[r.maCau!]), ch)
    const ten = lop && ngay ? `ET ${lop.ten_lop} · ${ngay.split('-').reverse().join('/')}` : (et?.ten ?? 'ET')
    return {
      taiLieu: { ...(et ?? {}), id: et?.id ?? 'preview', ten, loai: 'et', mon, nhanh, khoi, lop_id: lopId, ngay, cau_hinh: ch } as any,
      phans: [{ id: 'custom', tai_lieu_id: 'preview', thu_tu: 0, loai_phan: 'custom', ref_ma: null, tieu_de: 'ET', noi_dung: null, hien_lt: false, caus: baseCaus } as any],
    } as TaiLieuFull
  }, [rows, cau, ch, lop, ngay, mon, nhanh, khoi, lopId, et])

  // persistET = LƯU (create/update) không đóng/không reset → trả id đã lưu, null nếu chặn/lỗi. Dùng chung cho
  // nút Lưu ET và In cả lớp/🖨 (Thùy 07-31: bấm in cả lớp phải TỰ LƯU, khỏi lưu-riêng rồi mới in được).
  async function persistET(): Promise<string | null> {
    if (!lop) { setErr('Chọn lớp.'); return null }
    if (!ngay) { setErr('Chọn ngày buổi học.'); return null }
    const chon = rows.filter((r) => r.maCau) as { maDang: string | null; maCau: string }[]
    if (!chon.length) { setErr('ET cần ít nhất 1 câu.'); return null }
    setBusy(true); setErr(null)
    try {
      // ⭐ 07-20: GOM THEO NHÓM IN NGAY LÚC LƯU → `thu_tu` trong DB = đúng thứ tự sẽ in ra giấy.
      // Mọi nơi đọc ET (đề in, bảng phiếu chấm, Chấm ET, ET online) đều theo `thu_tu` → khớp nhau.
      // Cache `cau` CÓ THỂ THIẾU câu: ensureCache early-return khi dạng đó đã có câu khác trong cache
      // (mở ET cũ để sửa rồi ✎ Chọn câu khác cùng dạng). Thiếu cache = không biết nhóm → phải nạp bù,
      // TUYỆT ĐỐI không được lặng lẽ bỏ câu đó ra khỏi đề.
      let bank = cau
      const thieu = chon.filter((r) => !bank[r.maCau])
      if (thieu.length) {
        const them: Record<string, CauHoi> = {}
        for (const md of new Set(thieu.map((r) => r.maDang).filter(Boolean) as string[])) {
          for (const c of await listCauByDang(md, cauTbl, { tatCa: true })) them[c.ma_cau] = c // RESOLVE câu đã trong đề — kể cả câu đã rút khỏi kho chuẩn
        }
        bank = { ...bank, ...them }
        setCau(bank)
      }
      const conThieu = chon.filter((r) => !bank[r.maCau]).map((r) => r.maCau)
      if (conThieu.length) { setErr(`Không nạp được nội dung câu: ${conThieu.join(', ')} — chưa lưu. Thử lại.`); return null }
      // ── 3 MÃ ĐỀ: đề 2/3 phải phủ ĐÚNG bộ câu gốc hiện tại. Đổi câu gốc → sinh lại; còn TRỐNG → CHẶN lưu.
      const baseList = chon.map((r) => ({ maDang: r.maDang ?? bank[r.maCau]?.dang_chinh ?? '', maCau: r.maCau }))
      const baseSet = baseList.map((r) => r.maCau)
      const curDe = ch.etMaDe ?? {}
      const stale = baseSet.some((m) => !curDe[m]) || Object.keys(curDe).some((k) => !baseSet.includes(k))
      let chSave = ch
      if (stale) {
        const built = await buildMaDe(baseList, ch)
        chSave = built.ch; setCh(chSave)
        setCau((p) => { const n = { ...p }; for (const c of built.caus) n[c.ma_cau] = c; return n })
      }
      const soTrong = baseSet.filter((m) => { const a = chSave.etMaDe?.[m]; return !a || !a[0] || !a[1] }).length
      if (soTrong) { setErr(`Mã đề 2/3 còn ${soTrong} ô TRỐNG (không đủ câu cùng dạng + cùng form) — bấm ✎ ở đề 2/đề 3 để chọn tay rồi lưu lại. Chưa lưu.`); return null }
      const maCaus = sortETCaus(chon.map((r) => bank[r.maCau]), chSave).map((c) => c.ma_cau)
      const ten = `ET ${lop.ten_lop} · ${ngay.split('-').reverse().join('/')}`
      const id = savedId ?? et?.id ?? null
      // updateET trả false = doc không còn (savedId trỏ doc đã xoá) → RƠI xuống tạo mới, tránh FK khi setETCaus.
      // nhanh ghi kèm: tạo mới nạp trúng ET cũ của buổi rồi đổi sang "Bản đồ mới" (câu đã reset theo nhánh) ⇒ doc theo nhánh mới,
      // kho câu khi in / chấm / phát hành online (getTaiLieuFull → khoCuaMon(mon, nhanh)) mới khớp câu đang lưu.
      if (id && await updateET(id, { ten, lop_id: lop.id, ngay, cau_hinh: chSave, nhanh: lop.mon === 'Toán' ? nhanh : null })) {
        await setETCaus(id, maCaus)
        // ⭐ 07-12: link PDF có sẵn ngay khi lưu → enqueue hàng đợi TOÀN CỤC (LinkGenWorker, App.tsx).
        useStore.getState().enqueueLinkGen(id, 'et')
        return id
      }
      const created = await createET({ lopId: lop.id, ngay, ten, khoi: lop.khoi ?? '', mon: lop.mon, nhanh: lop.mon === 'Toán' ? nhanh : null })
      await setETCaus(created.id, maCaus)
      if (Object.keys(chSave).length) await updateET(created.id, { cau_hinh: chSave })
      useStore.getState().enqueueLinkGen(created.id, 'et')
      setSavedId(created.id)   // create xong → lần lưu sau UPDATE, không đẻ doc trùng
      return created.id
    } catch (e: any) { setErr(e.message ?? String(e)); return null } finally { setBusy(false) }
  }
  async function luu() {
    const id = await persistET()
    if (!id) return
    if (editing) { onClose?.(); return }   // sửa từ Kho → đóng builder
    resetForm(); setSavedId(null); setFlash('Đã lưu ET vào Kho tài liệu. Form đã reset để tạo ET mới.')
  }

  if (loading) return <div className="p-8 text-sm text-slate-400">Đang tải…</div>
  const laHinh = nhanh === 'hinh'
  const soCau = laHinh ? hinhPicks.length : rows.filter((r) => r.maCau).length

  return (
    <div className="flex h-full flex-col bg-[#fafafb]">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white px-5 py-2.5">
        {onClose && <button onClick={onClose} className="text-[13px] font-medium text-slate-400 hover:text-indigo-600">← Kho tài liệu</button>}
        <span className="text-sm font-semibold text-slate-900">{editing ? 'Sửa ET' : 'Tạo ET'}</span>
        <span className="rounded bg-violet-50 px-2 py-0.5 text-[11px] font-medium text-violet-600">gắn buổi (lớp + ngày)</span>
        <div className="ml-2 flex items-center gap-1.5 text-[12px] text-slate-500">Lớp
          <div className="w-44"><SearchSelect value={lopId} onChange={setLopId} placeholder="chọn lớp…"
            options={lops.map((l) => ({ id: l.id, label: l.ten_lop, sub: `${l.mon}${l.khoi ? ' · K' + l.khoi : ''}` }))} /></div>
        </div>
        {(nhanhOpts.length > 0 || coKhoHinh(mon)) && (
          <div className="flex gap-0.5 rounded-lg bg-slate-100 p-0.5" title={editing ? 'Nhánh cố định khi sửa ET đã lưu' : 'Chọn nhánh trước khi soạn câu'}>
            {/* Pill nhánh theo KHỐI (nhanhChonCuaKhoi): K6–12 = Bản đồ mới + Hình · Học; cấp 1 = Đại số / Hình giải tích / Hình · Học.
                ET đã lưu theo nhánh cũ mà khối giờ không còn nhánh đó ⇒ vẫn hiện pill của nó (đánh dấu "bản đồ cũ") để mở/sửa/in. */}
            {[...nhanhOpts, ...(nhanh !== 'hinh' && !nhanhOpts.some((o) => o.ma === nhanh) && nhanhOpts.length ? [{ ma: nhanh, ten: `${tenNhanh(mon, nhanh) ?? 'Đại số'} · bản đồ cũ` }] : [])].map((o) => (
              <button key={o.ma ?? 'dai'} onClick={() => chonNhanh(o.ma)} disabled={editing} className={`rounded-md px-3 py-1 text-[13px] font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${nhanh === o.ma ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{o.ten}</button>
            ))}
            {/* Hình (Luyện) = panel mô hình riêng (BuoiPickEditor), không phải kho câu — guard `nhanh === 'hinh'` chỉ áp Luyện. */}
            {coKhoHinh(mon) && <button onClick={() => chonNhanh('hinh')} disabled={editing} className={`rounded-md px-3 py-1 text-[13px] font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${laHinh ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Hình (Luyện)</button>}
          </div>
        )}
        <div className="flex items-center gap-1.5 text-[12px] text-slate-500">Ngày
          <BuoiNgaySelect lopId={lopId} value={ngay} onChange={setNgay} defaultToday />
        </div>
        {lop && ngay && <span className="font-mono text-[11px] text-violet-500">{maET(lop.ten_lop, ngay)}</span>}
        <span className="ml-auto text-[12px] text-slate-400">{soCau} {laHinh ? 'bài' : 'câu'}</span>
        {!laHinh && soCau > 0 && <button onClick={() => setPrinting(true)} className="rounded-md border border-slate-300 px-3 py-1.5 text-[13px] font-medium text-slate-600 hover:border-indigo-400">🖨 Xem / In (3 mã đề)</button>}
        {laHinh && soCau > 0 && <button onClick={() => inTheoHSHinh(roster)} className="rounded-md border border-slate-300 px-3 py-1.5 text-[13px] font-medium text-slate-600 hover:border-indigo-400">🖨 Xem / In (3 mã đề)</button>}
        <button onClick={laHinh ? luuHinh : luu} disabled={busy || !lop || !ngay || !soCau} className="rounded-md bg-indigo-600 px-4 py-1.5 text-[13px] font-medium text-white shadow-sm hover:bg-indigo-500 disabled:opacity-40">{busy ? 'Đang lưu…' : '💾 Lưu ET'}</button>
      </div>

      <div className="min-h-0 flex flex-1 overflow-hidden">
      <div className="min-h-0 flex-1 overflow-auto p-5">
        <div className={laHinh ? 'mx-auto max-w-none' : 'mx-auto max-w-[820px]'}>
          {flash && <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[13px] font-medium text-emerald-700">✓ {flash}</div>}
          {err && <div className="mb-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[13px] text-rose-600">{err}</div>}
          {laHinh ? (
            <div className="max-w-none">
              <p className="mb-3 text-[12px] text-slate-400">Chọn bài (chuỗi/biến thể/ý thật) cho ET — <b>đúng cơ chế</b> pick của giáo trình Hình, không phải soạn câu rời.{(!lopId || !ngay) && <span className="text-amber-600"> Chọn <b>lớp + ngày</b> trước.</span>}</p>
              {hinhLoading || !hinhL ? (
                <p className="text-[12px] text-slate-400">{lopId && ngay ? 'Đang tải kho Hình…' : 'Chọn lớp + ngày để bắt đầu chọn bài.'}</p>
              ) : (
                <>
                  {hinhPicks.length > 0 && (
                    <div className="mb-3 flex flex-wrap items-center gap-2 rounded-lg border border-violet-100 bg-violet-50/40 px-3 py-2">
                      <span className="text-[12px] font-semibold text-violet-700">🧩 3 mã đề</span>
                      <span className="text-[11px] text-slate-500">Đề gốc = các bài trên; đề 2 &amp; 3 = BẢN KHÁC đã có sẵn trong kho (biến thể cùng node) — không AI sinh mới.</span>
                      <button onClick={sinhMaDeHinh} disabled={hinhMaDeBusy} className="ml-auto rounded-md border border-violet-300 bg-white px-2.5 py-1 text-[11px] font-medium text-violet-700 hover:bg-violet-100 disabled:opacity-50">{hinhMaDeBusy ? '⏳ Đang sinh…' : `🎲 ${Object.keys(hinhMaDe).length ? 'Sinh lại' : 'Sinh'} đề 2 & 3`}</button>
                      {hinhTrong() ? <span className="rounded bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-600">{hinhTrong()} bài thiếu bản khác (kho chưa đủ biến thể)</span>
                        : hinhDeReady() ? <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-600">✓ đủ 3 mã đề</span> : null}
                    </div>
                  )}
                  <BuoiPickEditor L={hinhL} picks={hinhPicks} cheDo={hinhCheDo} soDong={hinhSoDong}
                    onChangePicks={setHinhPicks} onChangeCheDo={setHinhCheDo} onChangeSoDong={setHinhSoDong} phans={['et']} />
                </>
              )}
            </div>
          ) : (<>
          <p className="mb-3 text-[12px] text-slate-400">Mỗi câu chọn 1 dạng → hệ gợi ý câu <b>ít dùng nhất</b> (đổi được). Câu không trùng nhau trong đề.{!khoi && <span className="text-amber-600"> Chọn <b>lớp</b> trước để chọn dạng.</span>}</p>
          {khoi && (
            <div className="mb-3 rounded-xl border border-indigo-100 bg-indigo-50/40 p-3">
              <button onClick={() => setPlanOpen((v) => !v)} className="flex items-center gap-1.5 text-[13px] font-semibold text-indigo-700">
                ⚡ Thêm nhanh theo dạng — nhiều câu 1 lúc <span className="text-[11px] text-indigo-400">{planOpen ? '▲ thu gọn' : '▼ mở'}</span>
              </button>
              {!planOpen && <p className="mt-1 text-[11px] text-slate-400">Hợp cho ET cấp 3 (trắc nghiệm nhiều câu): gõ dạng + số câu, hệ tự gợi ý cả loạt câu ít-dùng-nhất, không cần bấm từng dòng.</p>}
              {planOpen && (
                <div className="mt-2 space-y-1.5">
                  {planRows.filter((p) => p.maDang).length === 0
                    ? <div className="rounded-md border border-dashed border-indigo-200 bg-white px-3 py-4 text-center text-[12px] italic text-slate-400">Chưa chọn dạng nào — bấm <b>+ Chọn dạng</b> để chọn nhiều dạng cùng lúc.</div>
                    : planRows.filter((p) => p.maDang).map((p, i) => (
                    <div key={p.maDang!} className="flex items-center gap-2">
                      <span className="w-6 shrink-0 text-center text-[12px] font-bold text-violet-600">{i + 1}</span>
                      <span className="min-w-0 flex-1 truncate rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[13px] text-slate-700" title={tenDang(p.maDang)}><TenCT ten={tenDang(p.maDang)} /></span>
                      <span className="text-[12px] text-slate-400">×</span>
                      <input type="number" min={1} max={50} value={p.soCau}
                        onChange={(e) => { const v = Math.max(1, Math.min(50, +e.target.value || 1)); setPlanRows((rs) => rs.map((x) => (x.maDang === p.maDang ? { ...x, soCau: v } : x))) }}
                        className="h-8 w-16 rounded border border-slate-300 px-1 text-center text-[13px]" />
                      <span className="text-[12px] text-slate-400">câu</span>
                      <button onClick={() => setPlanRows((rs) => rs.filter((x) => x.maDang !== p.maDang))} title="Bỏ dạng" className="text-[13px] text-slate-300 hover:text-rose-600">✕</button>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 pt-1">
                    <button onClick={() => setPlanPickerOpen(true)} className="rounded-md border border-dashed border-indigo-300 px-2.5 py-1 text-[12px] font-medium text-indigo-600 hover:bg-indigo-50">+ Chọn dạng {planRows.filter((p) => p.maDang).length > 0 ? '(thêm)' : '(nhiều dạng cùng lúc)'}</button>
                    <button onClick={sinhTheoKeHoach} disabled={bulkBusy || !planRows.some((p) => p.maDang && p.soCau > 0)}
                      className="ml-auto rounded-md bg-indigo-600 px-3 py-1.5 text-[12px] font-medium text-white hover:bg-indigo-500 disabled:opacity-40">
                      {bulkBusy ? 'Đang sinh…' : `⚡ Sinh ${planRows.reduce((s, p) => s + (p.maDang ? p.soCau : 0), 0)} câu`}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
          {/* ⭐ 27/09 (CEO): DangPicker MULTI (giống BTVN) — pick nhiều dạng 1 lượt, gộp vào planRows.
              Dạng đã có sẵn giữ nguyên soCau; dạng mới thêm vào với soCau=5 (mặc định). */}
          {planPickerOpen && (
            <DangPicker khoi={khoi} mon={mon} nhanh={nhanh}
              selected={planRows.map((p) => p.maDang).filter((m): m is string => !!m)}
              onClose={() => setPlanPickerOpen(false)}
              onConfirm={(maDangs) => {
                setPlanPickerOpen(false)
                setPlanRows((rs) => {
                  const cu = new Map(rs.filter((p) => p.maDang).map((p) => [p.maDang!, p.soCau]))
                  return maDangs.map((md) => ({ maDang: md, soCau: cu.get(md) ?? 5 }))   // thứ tự = thứ tự pick, giữ soCau cũ nếu đã có
                })
              }} />
          )}
          {soCau > 0 && (() => { const t = oTrong().length; const gen = !!(ch.etMaDe && Object.keys(ch.etMaDe).length)
            return (
              <div className="mb-3 flex flex-wrap items-center gap-2 rounded-lg border border-violet-100 bg-violet-50/40 px-3 py-2">
                <span className="text-[12px] font-semibold text-violet-700">🧩 3 mã đề</span>
                <span className="text-[11px] text-slate-500">Đề gốc = các câu trên; đề 2 &amp; 3 tự sinh — cùng dạng + cùng form, khác câu (mỗi HS 1 mã).</span>
                <button onClick={sinhMaDe} className="ml-auto rounded-md border border-violet-300 bg-white px-2.5 py-1 text-[11px] font-medium text-violet-700 hover:bg-violet-100">🎲 {gen ? 'Sinh lại' : 'Sinh'} đề 2 &amp; 3</button>
                {t ? <span className="rounded bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-600">{t} ô trống — chọn tay trước khi lưu</span>
                  : gen ? <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-600">✓ đủ 3 mã đề</span> : null}
              </div>
            ) })()}
          <p className="mb-3 text-[11px] text-slate-400">🧱 Tích <b>2 cột</b> ở từng câu (ô bên phải mỗi hàng). Các câu tích 2 cột <b>liền nhau</b> tự xếp cạnh nhau; câu ngắn (trắc nghiệm / trả lời ngắn) nên để 2 cột cho tiết kiệm giấy.</p>
          <div className="space-y-2">
            {rows.map((r, i) => {
              const c = r.maCau ? cau[r.maCau] : null
              const form = c ? etFormOf(c, ch) : null
              const formOpts = ET_FORMS.filter((f) => f.v !== 'trac_nghiem' || !!(c?.lua_chon && c.lua_chon.length))
              return (
                <div key={i} className="rounded-xl border border-slate-200 bg-white p-2.5">
                  <div className="flex items-start gap-2">
                  <span className="mt-1.5 w-6 shrink-0 text-center text-[13px] font-bold text-violet-600">{i + 1}</span>
                  <button onClick={() => khoi && setDangModal(i)} disabled={!khoi} className="w-56 shrink-0 rounded-md border border-slate-300 bg-white px-2.5 py-2 text-left text-[13px] hover:border-indigo-400 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-300">
                    {r.maDang ? <span className="text-slate-700"><TenCT ten={tenDang(r.maDang)} /></span> : <span className={khoi ? 'text-indigo-500' : ''}>{khoi ? '+ chọn dạng…' : 'chọn lớp trước'}</span>}
                  </button>
                  <div className="min-w-0 flex-1 pt-1">
                    {c ? <div className="truncate text-[13px] text-slate-700"><MathText>{c.noi_dung}</MathText></div>
                      : r.maDang ? <span className="text-[12px] italic text-slate-400">chưa có câu</span>
                      : <span className="text-[12px] italic text-slate-300">chọn dạng để hệ gợi ý câu</span>}
                    {c && (
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500" title="Mã câu">{c.ma_cau}</span>
                        <span className="text-[10px] text-slate-300">kho: {loaiLabel(c.loai_cau)} · in dạng:</span>
                        <div className="flex gap-0.5">
                          {formOpts.map((f) => (
                            <button key={f.v} onClick={() => setForm(c.ma_cau, f.v)} title="Form hiển thị trong đề (khác loại kho)"
                              className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${form === f.v ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>{f.lbl}</button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  {c && form === 'tu_luan' && (
                    <label className="flex shrink-0 items-center gap-1 pt-1.5 text-[11px] text-slate-400" title="Số dòng kẻ cho HS viết (bản in)">dòng
                      <input type="number" min={0} max={100} value={ch.btvnLinesByCau?.[c.ma_cau] ?? 4} onChange={(e) => setLines(c.ma_cau, Math.max(0, Math.min(100, +e.target.value || 0)))} className="h-7 w-12 rounded border border-slate-300 px-1 text-center text-[12px]" />
                    </label>
                  )}
                  {r.maDang && (
                    <div className="flex shrink-0 gap-1 pt-0.5">
                      <button onClick={() => doiCau(i)} title="Đổi câu khác (ít dùng kế tiếp)" className="rounded-md bg-indigo-50 px-2 py-1 text-[12px] font-medium text-indigo-700 hover:bg-indigo-100">↻ Đổi</button>
                      <button onClick={() => setPicker({ idx: i, maDang: r.maDang! })} className="rounded-md border border-slate-300 px-2 py-1 text-[12px] font-medium text-slate-600 hover:border-indigo-400">✎ Chọn</button>
                    </div>
                  )}
                  {c && (
                    <label className="flex shrink-0 items-center gap-1 self-start pt-1.5 text-[11px] text-slate-500" title="Tích = in 2 cột — các câu 2 cột LIỀN NHAU tự xếp cạnh nhau">
                      <input type="checkbox" checked={(ch.colByCau?.[c.ma_cau] ?? 1) === 2} onChange={(e) => setColCau(c.ma_cau, e.target.checked ? 2 : 1)} className="h-3.5 w-3.5 accent-sky-600" />
                      2 cột
                    </label>
                  )}
                  <button onClick={() => xoaRow(i)} title="Xoá hàng" className="shrink-0 px-1 pt-1 text-[13px] text-slate-300 hover:text-rose-600">✕</button>
                  </div>
                  {/* Mã đề 2 & 3 — câu khác cùng dạng + cùng form với câu gốc; TRỐNG thì chặn lưu, chọn tay. */}
                  {c && (
                    <div className="mt-2 ml-8 space-y-1 border-t border-dashed border-slate-100 pt-2">
                      {[0, 1].map((v) => {
                        const vm = ch.etMaDe?.[c.ma_cau]?.[v] ?? null
                        const vc = vm ? cau[vm] : null
                        const f = etFormOf(c, ch)
                        return (
                          <div key={v} className="flex items-center gap-2 text-[12px]">
                            <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">Mã đề {v + 2}</span>
                            {vm ? (
                              <>
                                <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">{vm}</span>
                                <span className="min-w-0 flex-1 truncate text-slate-600">{vc ? <MathText>{vc.noi_dung}</MathText> : '…'}</span>
                              </>
                            ) : (
                              <span className="min-w-0 flex-1 font-medium text-rose-500">⚠ TRỐNG — chưa có câu cùng dạng + form khác</span>
                            )}
                            <button onClick={() => setVarPicker({ baseMaCau: c.ma_cau, v, maDang: r.maDang ?? c.dang_chinh, form: f })}
                              className="shrink-0 rounded-md border border-slate-300 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:border-violet-400">✎ {vm ? 'Đổi' : 'Chọn'}</button>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          <button onClick={themCau} className="mt-3 w-full rounded-xl border-2 border-dashed border-violet-200 bg-violet-50/40 py-2.5 text-[14px] font-medium text-violet-700 transition hover:bg-violet-50">+ Thêm câu</button>
          </>)}
        </div>
      </div>
      {/* Bảng gán mã đề theo HS — làm ngay khi soạn (có câu). Học bù: bấm 🖨 in lại phiếu 1 HS.
          Hình dùng panel RIÊNG bên dưới (state khác hẳn — hinhMaDe/hinhHsMaDe, không chung ch.hsMaDe). */}
      {laHinh && soCau > 0 && (
        <div className="w-80 shrink-0 overflow-auto border-l border-slate-200 bg-white p-4">
          <div className="mb-2 text-[13px] font-semibold text-slate-800">👥 Gán mã đề theo HS</div>
          {!hinhDeReady() ? (
            <p className="text-[12px] italic text-slate-400">Bấm <b>🎲 Sinh đề 2 &amp; 3</b> (đủ 3 mã đề, không còn bài thiếu) rồi gán mã đề cho từng HS ở đây.</p>
          ) : roster.length === 0 ? (
            <p className="text-[12px] italic text-slate-400">Chưa có HS <b>điểm danh có mặt</b> cho buổi này. Điểm danh xong (có mặt) sẽ hiện danh sách.</p>
          ) : (
            <>
              <div className="mb-2 flex items-center gap-2">
                <button onClick={() => setHinhHsMaDe(Object.fromEntries(roster.map((hs, i) => [hs.id, (i % 3) + 1])))} className="rounded-md border border-violet-300 bg-white px-2.5 py-1 text-[11px] font-medium text-violet-700 hover:bg-violet-100">🎲 Rải tự động</button>
                <button onClick={() => inTheoHSHinh(roster)} className="ml-auto rounded-md bg-indigo-600 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-indigo-500">🖨 Xem &amp; In cả lớp</button>
              </div>
              <ol className="space-y-1">
                {roster.map((hs) => { const cur = hinhHsMaDe[hs.id]
                  return (
                    <li key={hs.id} className="flex items-center gap-2 rounded-md border border-slate-100 px-2 py-1.5">
                      <span className="min-w-0 flex-1 truncate text-[12px] text-slate-700" title={hs.ma_hs ?? ''}>{hs.ho_ten}</span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3].map((n) => (
                          <button key={n} onClick={() => setHinhHsMaDe((s) => ({ ...s, [hs.id]: n }))} title={`Mã đề ${n}`}
                            className={`h-6 w-6 rounded text-[12px] font-bold ${cur === n ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>{n}</button>
                        ))}
                      </div>
                      <button onClick={() => inTheoHSHinh([hs])} title="In lại phiếu HS này (học bù)" className="shrink-0 text-[13px] text-slate-400 hover:text-indigo-600">🖨</button>
                    </li>
                  )
                })}
              </ol>
              <p className="mt-2 text-[11px] text-slate-400">Rải tự động = xoay vòng 1·2·3 theo thứ tự (HS cạnh nhau khác mã). Gán xong bấm <b>Lưu ET</b> để dùng lại khi học bù.</p>
            </>
          )}
        </div>
      )}
      {!laHinh && soCau > 0 && (
        <div className="w-80 shrink-0 overflow-auto border-l border-slate-200 bg-white p-4">
          <div className="mb-2 text-[13px] font-semibold text-slate-800">👥 Gán mã đề theo HS</div>
          {!deReady ? (
            <p className="text-[12px] italic text-slate-400">Bấm <b>🎲 Sinh đề 2 &amp; 3</b> (đủ 3 mã đề, không còn ô trống) rồi gán mã đề cho từng HS ở đây.</p>
          ) : roster.length === 0 ? (
            <p className="text-[12px] italic text-slate-400">Chưa có HS <b>điểm danh có mặt</b> cho buổi này. Điểm danh xong (có mặt) sẽ hiện danh sách.</p>
          ) : (
            <>
              <div className="mb-2 flex items-center gap-2">
                <button onClick={raiTuDong} className="rounded-md border border-violet-300 bg-white px-2.5 py-1 text-[11px] font-medium text-violet-700 hover:bg-violet-100">🎲 Rải tự động</button>
                <button onClick={() => inTheoHS(roster)} className="ml-auto rounded-md bg-indigo-600 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-indigo-500">🖨 Xem &amp; In cả lớp</button>
              </div>
              <ol className="space-y-1">
                {roster.map((hs) => { const cur = ch.hsMaDe?.[hs.id]
                  return (
                    <li key={hs.id} className="flex items-center gap-2 rounded-md border border-slate-100 px-2 py-1.5">
                      <span className="min-w-0 flex-1 truncate text-[12px] text-slate-700" title={hs.ma_hs ?? ''}>{hs.ho_ten}</span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3].map((n) => (
                          <button key={n} onClick={() => setHsMa(hs.id, n)} title={`Mã đề ${n}`}
                            className={`h-6 w-6 rounded text-[12px] font-bold ${cur === n ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>{n}</button>
                        ))}
                      </div>
                      <button onClick={() => inTheoHS([hs])} title="In lại phiếu HS này (học bù)" className="shrink-0 text-[13px] text-slate-400 hover:text-indigo-600">🖨</button>
                    </li>
                  )
                })}
              </ol>
              <p className="mt-2 text-[11px] text-slate-400">Rải tự động = xoay vòng 1·2·3 theo thứ tự (HS cạnh nhau khác mã). Gán xong bấm <b>Lưu ET</b> để dùng lại khi học bù.</p>
            </>
          )}
        </div>
      )}
      </div>

      {printing && <ETPrintView id={savedId ?? et?.id ?? 'preview'} fullOverride={previewFull} varCauOverride={cau} onClose={() => setPrinting(false)} />}
      {classPrint && <ETPrintView id={savedId ?? et?.id ?? 'preview'} fullOverride={previewFull} varCauOverride={cau} perHS={classPrint} onClose={() => setClassPrint(null)} />}
      {hinhClassPrint && <HinhPrintView ban={hinhClassPrint.ban} perHS={hinhClassPrint.mucs} onClose={() => setHinhClassPrint(null)} />}
      {dangModal !== null && <DangPickerOne khoi={khoi} mon={mon} nhanh={nhanh} onClose={() => setDangModal(null)}
        onPick={(ma) => { const i = dangModal; setDangModal(null); pickDang(i, ma) }} />}
      {picker && <KhoPicker maDangs={[picker.maDang]} cauTbl={cauTbl} selected={rows[picker.idx].maCau ? [rows[picker.idx].maCau!] : []}
        disabled={[...usedExcept(picker.idx)]} onClose={() => setPicker(null)}
        onConfirm={async (m) => {
          const used = usedExcept(picker.idx)
          const pick = m.find((x) => !used.has(x)) ?? null
          if (pick) await ensureCache(picker.maDang)
          setRows((rs) => rs.map((x, i) => (i === picker.idx ? { ...x, maCau: pick } : x)))
          setPicker(null)
        }} />}
      {varPicker && <KhoPicker maDangs={[varPicker.maDang]} cauTbl={cauTbl}
        selected={ch.etMaDe?.[varPicker.baseMaCau]?.[varPicker.v] ? [ch.etMaDe[varPicker.baseMaCau][varPicker.v]!] : []}
        disabled={[...usedMoiDe()]} onClose={() => setVarPicker(null)}
        onConfirm={async (m) => {
          const used = usedMoiDe()
          const pick = m.find((x) => !used.has(x)) ?? m[0] ?? null
          if (pick) {
            const list = await listCauByDang(varPicker.maDang, cauTbl)
            setCau((p) => ({ ...p, ...Object.fromEntries(list.map((cc) => [cc.ma_cau, cc])) }))
            setVar(varPicker.baseMaCau, varPicker.v, pick, varPicker.form)
          }
          setVarPicker(null)
        }} />}
    </div>
  )
}
