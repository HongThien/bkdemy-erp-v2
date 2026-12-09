import { useContext, useEffect, useState } from 'react'
import {
  getTaiLieuFull, updateTaiLieu, updatePhan, setCauOfPhan,
  addBuoi, deleteBuoi, setDangOfBuoi, reorderDangInBuoi, autoSuggestByLoai, autoSuggestBtvn, trichXuatBuoi, listTrichXuat, listGiaoTrinhLop, renumberBuoiLop, tieuDeBuoiLop, khoCuaMon, setPhanHienLt, listBuoiTaiLieu,
  DEFAULT_LUYEN_COUNTS, DEFAULT_BTVN_COUNTS, DEFAULT_BTVN_LINES, anhPhaiCua,
  type TaiLieuFull, type PhanResolved, type CauHinh, type TrichState, type BuoiLop,
} from '../../lib/tailieu'
import { groupMap, khoiChayBanDoMoi, LOAI_CAU, type CauHoi, type Tier1Node } from '../../lib/kho/api'
import { CHE_DO_HINH, cheDoKe, type CheDoHinh } from '../../lib/kho/hinhGiaoTrinh'
import { listLop, type Lop } from '../../lib/nhansu'
import { MathText, inp, TenCT } from '../kho/ui'
import SearchSelect from '../../components/SearchSelect'
import BuoiNgaySelect from '../../components/BuoiNgaySelect'
import { ngayBuoiHopLeCuaLop } from '../../lib/gami'
import { homNayVN, congNgay, ddmmVN, thuCuaNgay } from '../../lib/tuan'
import { KhoPicker } from '../../components/KhoPicker'
import OnTapConfirmScreen from './OnTapConfirmScreen'
import PrintView from './PrintView'
import { AnhMmEditCtx } from './anhMmCtx'
import { coGocMm } from '../../lib/kho/anhCoThat'
import { useStore } from '../../store/useStore'
import { NutBaoSai } from '../../components/BaoSaiCau'
import { NutSoTay } from '../../components/SoTayDay'

export { KhoPicker } // re-export — ETScreen/MTScreen/BTScreen import KhoPicker từ đây (giữ nguyên, khỏi sửa 3 nơi)

const loaiLabel = (v: string) => LOAI_CAU.find((x) => x.value === v)?.label ?? v
export const MAU_PRESET = [['#E91E8C', 'Hồng'], ['#F7941E', 'Cam'], ['#2D9CDB', 'Xanh dương'], ['#16a34a', 'Xanh lá'], ['#7c3aed', 'Tím']]

// Gom phan → BUỔI (cho builder): giữ marker + ghép dang↔btvn theo ma_dang. Phan rời (data cũ) bỏ qua.
type BuoiUI = { marker: PhanResolved; dangs: PhanResolved[]; btvnByMa: Record<string, PhanResolved> }
function groupBuois(phans: PhanResolved[]): BuoiUI[] {
  const out: BuoiUI[] = []
  let cur: BuoiUI | null = null
  for (const p of phans) {
    if (p.loai_phan === 'buoi') { cur = { marker: p, dangs: [], btvnByMa: {} }; out.push(cur) }
    else if (!cur) continue
    else if (p.loai_phan === 'dang') cur.dangs.push(p)
    else if (p.loai_phan === 'btvn' && p.ref_ma) cur.btvnByMa[p.ref_ma] = p
  }
  return out
}

// Lọc buổi lưu theo TỪNG tài liệu (mở lại đúng buổi đang soạn dở, khỏi phải chọn lại mỗi lần).
const filterKey = (id: string) => `tlb_buoi_${id}`

// Thùy 26/10 ("chỉ cần cảnh báo là hiện tại đã chuyển sang giáo trình mới"): khối đã chạy bản đồ mới (DB quyết —
// fn_bdm_dang_chon / _kho_ds_nhanh_khoi) ⇒ dải cảnh báo + lối sang lá "Giáo trình (bản đồ mới)". KHÔNG chặn: giáo trình
// cũ đang dạy dở vẫn mở / sửa / trích được. Cấp 1 + môn chưa có bản đồ mới ⇒ không hiện gì.
export function CanhBaoGiaoTrinhMoi({ khoi, mon }: { khoi: string | null | undefined; mon: string | null | undefined }) {
  const [moi, setMoi] = useState(false)
  useEffect(() => {
    if (!khoi) { setMoi(false); return }
    let alive = true
    khoiChayBanDoMoi(khoi, mon ?? 'Toán').then((m) => { if (alive) setMoi(m) }).catch(() => { if (alive) setMoi(false) })
    return () => { alive = false }
  }, [khoi, mon])
  if (!moi) return null
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-amber-200 bg-amber-50 px-5 py-2 text-[13px] text-amber-800">
      <span>⚠️ <b>Hiện tại đã chuyển sang giáo trình mới</b> (bản đồ mới) cho khối {khoi}. Giáo trình cũ chỉ để dạy nốt / xem lại — soạn giáo trình mới ở mục Giáo trình (bản đồ mới).</span>
      <button onClick={() => useStore.getState().setStaffLeaf('lamtailieu:giao_trinh_bdm')}
        className="ml-auto rounded-md border border-amber-300 bg-white px-2.5 py-1 text-[12px] font-medium text-amber-800 hover:bg-amber-100">→ Sang Giáo trình (bản đồ mới)</button>
    </div>
  )
}

export default function TaiLieuBuilder({ id, onClose }: { id: string; onClose: () => void }) {
  const [full, setFull] = useState<TaiLieuFull | null>(null)
  const [ten, setTen] = useState('')
  const [ch, setCh] = useState<CauHinh>({})
  const [err, setErr] = useState<string | null>(null)
  const [printing, setPrinting] = useState(false)
  const [picker, setPicker] = useState<null | { phanId: string; maDangs: string[]; selected: string[]; disabled: string[] }>(null)
  const [dangPicker, setDangPicker] = useState<null | { buoiId: string; selected: string[] }>(null)
  const [trichOpen, setTrichOpen] = useState(false)
  const [previewBuoiId, setPreviewBuoiId] = useState<string | null>(null) // "👁 Xem buổi" — review nhanh 1 buổi, khác nút "Xem/Xuất PDF" (cả giáo trình)
  const [saved, setSaved] = useState(false) // chỉ báo "đã tự động lưu" (builder lưu ngay mỗi thao tác, không có nút Lưu)
  const markSaved = () => setSaved(true)
  useEffect(() => { if (!saved) return; const t = setTimeout(() => setSaved(false), 2000); return () => clearTimeout(t) }, [saved])

  // ⭐ 07/09 (Thùy: giáo trình dài ra load càng nặng) — builder chỉ NẠP 1 BUỔI mỗi lần, có dropdown lọc.
  // 'all' = nạp cả giáo trình (chỉ cần lúc Xem/Xuất PDF cả bộ). buoiList = danh sách mốc buổi RIÊNG, nhẹ,
  // luôn đủ (không phụ thuộc buổi đang lọc) để dropdown + StructureTree biết còn những buổi nào khác.
  const [buoiList, setBuoiList] = useState<{ id: string; tieu_de: string | null; thu_tu: number }[]>([])
  const [filterBuoi, setFilterBuoi] = useState<string>('all')

  async function reload(scope?: string) {
    const s = scope ?? filterBuoi
    const f = await getTaiLieuFull(id, s !== 'all' ? { onlyBuoiId: s } : undefined)
    setFull(f); setTen(f.taiLieu.ten); setCh(f.taiLieu.cau_hinh ?? {})
  }
  async function switchBuoi(v: string) {
    setFilterBuoi(v)
    try { localStorage.setItem(filterKey(id), v) } catch { /* ignore (private mode…) */ }
    await reload(v)
  }
  useEffect(() => {
    (async () => {
      try {
        const list = await listBuoiTaiLieu(id)
        setBuoiList(list)
        let saved: string | null = null
        try { saved = localStorage.getItem(filterKey(id)) } catch { /* ignore */ }
        // Mặc định: buổi đã lọc lần trước (nếu còn) → buổi CUỐI (đang soạn dở, hợp lý nhất) → 'all' nếu doc rỗng.
        const initial = saved && (saved === 'all' || list.some((b) => b.id === saved)) ? saved : (list.length ? list[list.length - 1].id : 'all')
        setFilterBuoi(initial)
        await reload(initial)
      } catch (e: any) { setErr(e.message ?? String(e)) }
    })()
  }, [id]) // eslint-disable-line
  // Buổi đang lọc bị xoá ở nơi khác (vd danh sách đổi sau addBuoi/deleteBuoi) → tự lùi về buổi hợp lệ gần nhất.
  async function refreshBuoiListAndSettle(preferId?: string) {
    const list = await listBuoiTaiLieu(id)
    setBuoiList(list)
    const want = preferId ?? filterBuoi
    const v = want === 'all' || list.some((b) => b.id === want) ? want : (list.length ? list[list.length - 1].id : 'all')
    await switchBuoi(v)
  }

  async function saveTen() { if (full && ten.trim() && ten.trim() !== full.taiLieu.ten) { await updateTaiLieu(id, { ten: ten.trim() }); markSaved() } }
  async function saveCh(patch: Partial<CauHinh>) { const next = { ...ch, ...patch }; setCh(next); await updateTaiLieu(id, { cau_hinh: next }); markSaved() }
  async function applyCaus(phanId: string, maCaus: string[]) { await setCauOfPhan(phanId, maCaus); await reload(); markSaved() }
  // Số cột khi in — RIÊNG TỪNG CÂU (cau_hinh.colByCau). Câu tag cột LIỀN NHAU tự xếp cạnh nhau (mỗi câu 1 cột).
  const onCol = (maCau: string, n: number) => saveCh({ colByCau: { ...(ch.colByCau ?? {}), [maCau]: n } })
  // Cỡ IN của ảnh đề từng câu (mm, bề rộng) — null = bỏ, về tự động. Thùy 12/10: ảnh tự phóng to rất xấu / ảnh cầm thước phải đúng cm.
  const onAnhMm = (maCau: string, v: { pct: number; mm: number } | null) => {
    const mm = { ...(ch.anhMmByCau ?? {}) }, pct = { ...(ch.anhPctByCau ?? {}) }
    if (v && v.mm > 0) { mm[maCau] = v.mm; pct[maCau] = v.pct } else { delete mm[maCau]; delete pct[maCau] }
    saveCh({ anhMmByCau: mm, anhPctByCau: pct })
  }
  // Optimistic (không await reload() cả tài liệu — nặng, chỉ đổi 1 cờ boolean): tự sửa state tại chỗ,
  // lưu nền; sai thì lùi lại đúng ô đó (không kéo cả app về "Lỗi" vì 1 checkbox).
  function onSetHienLt(phanId: string, v: boolean) {
    setFull((f) => (f ? { ...f, phans: f.phans.map((p) => (p.id === phanId ? { ...p, hien_lt: v } : p)) } : f))
    markSaved()
    setPhanHienLt(phanId, v).catch(() => setFull((f) => (f ? { ...f, phans: f.phans.map((p) => (p.id === phanId ? { ...p, hien_lt: !v } : p)) } : f)))
  }
  // Câu đã dùng ở phần khác CÙNG BUỔI → cấm chọn lại (auto & thủ công). Khác buổi ĐƯỢC dùng lại (Thùy 07-04).
  const usedExcept = (phanId: string): Set<string> => {
    const s = new Set<string>()
    const buois = groupBuois(full?.phans ?? [])
    const b = buois.find((bu) => bu.dangs.some((d) => d.id === phanId) || Object.values(bu.btvnByMa).some((p) => p.id === phanId))
    if (!b) return s
    for (const p of [...b.dangs, ...Object.values(b.btvnByMa)]) if (p.id !== phanId) for (const c of p.caus) s.add(c.ma_cau)
    return s
  }
  const openPicker = (phanId: string, ma: string, selected: string[]) => setPicker({ phanId, maDangs: [ma], selected, disabled: [...usedExcept(phanId)] })
  const onLine = (maCau: string, n: number) => saveCh({ btvnLinesByCau: { ...(ch.btvnLinesByCau ?? {}), [maCau]: n } })
  // ⭐ 21/09 (CEO): áp cho nhánh 'hinh_hoc' — mỗi câu có ảnh có nút xoay 3 chế độ in
  // (hien / o_trong / khong). Chỉ đổi cấu hình IN — preview builder KHÔNG đổi (CEO chốt Q2: preview đủ).
  const onHinhCheDo = (maCau: string, next: CheDoHinh) => saveCh({ hinhCheDoByCau: { ...(ch.hinhCheDoByCau ?? {}), [maCau]: next } })
  // Áp dụng 1 số dòng cho CẢ dạng (Thùy 07-16: khỏi click từng câu khi soạn số lượng lớn) — vẫn sửa
  // riêng từng câu được SAU KHI áp dụng (áp dụng cả dạng chỉ ghi đè 1 lần, không khoá per-câu).
  const onLineAll = (maCaus: string[], n: number) => {
    const next = { ...(ch.btvnLinesByCau ?? {}) }
    for (const ma of maCaus) next[ma] = n
    saveCh({ btvnLinesByCau: next })
  }

  const jump = (pid: string) => document.getElementById('p-' + pid)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const sel = 'h-8 rounded-md border border-slate-300 bg-white px-2 text-[13px] outline-none focus:border-indigo-500'

  if (err) return <div className="p-8 text-sm text-rose-600">Lỗi: {err}</div>
  if (!full) return <div className="p-8 text-sm text-slate-400">Đang tải…</div>
  const buois = groupBuois(full.phans)
  const linesByCau = ch.btvnLinesByCau ?? {}
  const colByCau = ch.colByCau ?? {}
  const mon = full.taiLieu.mon                    // môn của tài liệu → chọn kho (Toán dai_ / KHTN khtn_)
  const nhanh = full.taiLieu.nhanh                 // nhánh TRONG Toán (null=Đại / 'hinh_gt'=Hình giải tích / 'hinh_hoc'=Hình học Bài)
  const cauTbl = khoCuaMon(mon, nhanh).cauTbl
  const hinhCheDoByCau = ch.hinhCheDoByCau ?? {}
  const coCheDoHinh = true                           // 12/10 (Thùy): MỌI nhánh đều có tuỳ chọn hình (hiện/ẩn + %); Hình học Bài có thêm 'ô trống' (CEO 21/09)

  return (
    <AnhMmEditCtx.Provider value={{ mm: ch.anhMmByCau ?? {}, pct: ch.anhPctByCau ?? {}, set: onAnhMm, baChe: nhanh === 'hinh_hoc', phai: anhPhaiCua(ch, nhanh), setPhai: (m, v) => saveCh({ anhPhaiByCau: { ...(ch.anhPhaiByCau ?? {}), [m]: v } }) }}>
    <div className="flex h-full flex-col bg-[#fafafb]">
      <CanhBaoGiaoTrinhMoi khoi={full.taiLieu.khoi} mon={mon} />
      {/* Thanh trên */}
      <div className="flex items-center gap-3 border-b border-slate-200 bg-white px-5 py-2.5">
        {/* ⭐ 07-12: builder tự lưu liên tục (không nút Lưu) — điểm "xong 1 lượt sửa" DUY NHẤT là lúc
            đóng builder, nên enqueue link ở ĐÂY (không phải mỗi lần autosave — sẽ hâm nóng máy liên tục
            trong lúc đang gõ). Link PDF phải sẵn sàng khi Thùy quay lại Kho tài liệu, không cần bấm gì. */}
        <button onClick={() => { useStore.getState().enqueueLinkGen(id, 'giao_trinh'); onClose() }} className="text-[13px] font-medium text-slate-400 hover:text-indigo-600">← Thư viện</button>
        <input value={ten} onChange={(e) => setTen(e.target.value)} onBlur={saveTen} className={`${inp} h-9 max-w-[420px] flex-1 font-semibold`} placeholder="Tên giáo trình" />
        <span className="text-[12px] text-slate-400">Khối {full.taiLieu.khoi}</span>
        <label className="flex items-center gap-1.5 text-[12px] text-slate-500" title="Giáo trình càng nhiều buổi, chỉ nạp 1 buổi cho nhẹ — chọn 'Tất cả' để xem/soạn toàn bộ">
          Buổi
          <select value={filterBuoi} onChange={(e) => switchBuoi(e.target.value)} className={sel}>
            <option value="all">Tất cả ({buoiList.length})</option>
            {buoiList.map((b) => <option key={b.id} value={b.id}>{b.tieu_de || `Buổi ${b.thu_tu + 1}`}</option>)}
          </select>
        </label>
        <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition ${saved ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-400'}`} title="Mọi thay đổi được lưu tự động — không cần nút Lưu">{saved ? '✓ Đã lưu' : '↻ Tự động lưu'}</span>
        <button onClick={() => setTrichOpen(true)} className="ml-auto rounded-md border border-violet-300 px-3 py-1.5 text-sm font-medium text-violet-700 hover:bg-violet-50" title="Gán giáo trình cho 1 lớp → trích từng buổi thành GT buổi + BTVN bám ngày">⬇ Trích xuất / Gán lớp</button>
        <button onClick={() => setPrinting(true)} className="rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-500">🖨 Xem / Xuất PDF</button>
      </div>

      {/* Setting chrome */}
      <div className="flex flex-wrap items-center gap-4 border-b border-slate-200 bg-white px-5 py-2.5 text-[13px]">
        <span className="text-[12px] font-semibold uppercase tracking-wide text-slate-500">Trình bày</span>
        <label className="flex items-center gap-1.5" title="Ôn tập → chọn Không để in chỉ bài (không kèm lý thuyết). Trích xuất buổi kế thừa cài này.">Lý thuyết <select value={ch.inLyThuyet === false ? 'khong' : 'co'} onChange={(e) => saveCh({ inLyThuyet: e.target.value === 'co' })} className={sel}><option value="co">Có kèm</option><option value="khong">Không (ôn tập)</option></select></label>
        <label className="flex items-center gap-1.5">Màu
          <span className="flex gap-1">{MAU_PRESET.map(([c, n]) => (
            <button key={c} title={n} onClick={() => saveCh({ mau: c })} className={`h-6 w-6 rounded-full border-2 ${(ch.mau ?? '#E91E8C') === c ? 'border-slate-800' : 'border-white shadow'}`} style={{ background: c }} />
          ))}</span>
        </label>
      </div>

      {/* Cây trái (Buổi → Dạng → BTVN) + nội dung phải */}
      <div className="grid min-h-0 flex-1 grid-cols-[270px_1fr] overflow-hidden">
        <aside className="min-h-0 overflow-auto border-r border-slate-200 bg-white p-3">
          <StructureTree buois={buois} ten={ten} onJump={jump} />
        </aside>
        <div className="min-h-0 overflow-auto p-5">
          <div className="mx-auto max-w-[860px] space-y-4">
            {buois.length === 0 && <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-[13px] text-slate-400">Chưa có buổi nào. Bấm “+ Thêm buổi” để bắt đầu.</div>}
            {buois.map((b) => {
              return (
                <BuoiCard
                  key={b.marker.id} buoi={b} linesByCau={linesByCau} colByCau={colByCau} onCol={onCol} onLine={onLine} onLineAll={onLineAll}
                  hinhCheDoByCau={hinhCheDoByCau} onHinhCheDo={onHinhCheDo} coCheDoHinh={coCheDoHinh}
                  onRename={(t) => updatePhan(b.marker.id, { tieu_de: t }).then(() => reload()).then(markSaved)}
                  onDelete={async () => { if (confirm('Xoá cả buổi này (gồm dạng trên lớp + BTVN)?')) { await deleteBuoi(id, b.marker.id); await refreshBuoiListAndSettle(); markSaved() } }}
                  onChonDang={() => setDangPicker({ buoiId: b.marker.id, selected: b.dangs.map((d) => d.ref_ma!).filter(Boolean) })}
                  onReorderDang={async (order) => { await reorderDangInBuoi(id, b.marker.id, order); await reload(); markSaved() }}
                  onApply={applyCaus} openPicker={openPicker} cauTbl={cauTbl} onSetHienLt={onSetHienLt} usedExcept={usedExcept}
                  onPreview={() => setPreviewBuoiId(b.marker.id)}
                />
              )
            })}
            <button onClick={async () => { await addBuoi(id); const list = await listBuoiTaiLieu(id); setBuoiList(list); await switchBuoi(list.length ? list[list.length - 1].id : 'all'); markSaved() }} className="w-full rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 py-3 text-[14px] font-medium text-indigo-700 transition hover:bg-indigo-50">+ Thêm buổi</button>
          </div>
        </div>
      </div>

      {dangPicker && <DangPicker khoi={full.taiLieu.khoi} mon={mon} nhanh={nhanh} selected={dangPicker.selected} onClose={() => setDangPicker(null)} onConfirm={async (maDangs) => { const bid = dangPicker.buoiId; setDangPicker(null); await setDangOfBuoi(id, bid, maDangs, cauTbl); await reload(); markSaved() }} />}
      {picker && <KhoPicker {...picker} cauTbl={cauTbl} onClose={() => setPicker(null)} onConfirm={async (m) => { await applyCaus(picker.phanId, m); setPicker(null) }} />}
      {trichOpen && <TrichPanel masterId={id} khoi={full.taiLieu.khoi} nhanh={nhanh} onClose={() => setTrichOpen(false)} />}
      {printing && <PrintView id={id} onClose={() => setPrinting(false)} />}
      {previewBuoiId && <PrintView id={id} onlyBuoiId={previewBuoiId} onClose={() => setPreviewBuoiId(null)} />}
    </div>
    </AnhMmEditCtx.Provider>
  )
}

// ── 1 BUỔI: tiêu đề (sửa được) + nút Chọn dạng + danh sách dạng (mỗi dạng có Bài luyện + BTVN) ──
function BuoiCard({ buoi, linesByCau, colByCau, onCol, onLine, onLineAll, hinhCheDoByCau, onHinhCheDo, coCheDoHinh, onRename, onDelete, onChonDang, onReorderDang, onApply, openPicker, cauTbl, onSetHienLt, usedExcept, onPreview }: {
  buoi: BuoiUI; linesByCau: Record<string, number>; colByCau: Record<string, number>; onCol: (maCau: string, n: number) => void; onLine: (maCau: string, n: number) => void; onLineAll: (maCaus: string[], n: number) => void
  hinhCheDoByCau: Record<string, CheDoHinh>; onHinhCheDo: (maCau: string, next: CheDoHinh) => void; coCheDoHinh: boolean
  onRename: (t: string) => void; onDelete: () => void; onChonDang: () => void; onReorderDang: (order: string[]) => void
  onApply: (phanId: string, maCaus: string[]) => void; openPicker: (phanId: string, ma: string, selected: string[]) => void; cauTbl: string; onSetHienLt: (phanId: string, v: boolean) => void
  usedExcept: (phanId: string) => Set<string>; onPreview: () => void
}) {
  const order = buoi.dangs.map((d) => d.ref_ma!).filter(Boolean)
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir
    if (j < 0 || j >= order.length) return
    const next = [...order]; [next[i], next[j]] = [next[j], next[i]]
    onReorderDang(next)
  }
  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div id={`p-${buoi.marker.id}`} className="scroll-mt-3 flex items-center gap-2 rounded-t-xl border-b border-slate-100 bg-indigo-50/50 px-4 py-2.5">
        <span className="text-[14px]">🗓️</span>
        <input defaultValue={buoi.marker.tieu_de ?? ''} onBlur={(e) => { const v = e.target.value.trim(); if (v && v !== buoi.marker.tieu_de) onRename(v) }}
          className="w-[200px] rounded-md border border-transparent bg-transparent px-1.5 py-1 text-[15px] font-bold text-indigo-800 outline-none hover:border-slate-200 focus:border-indigo-400 focus:bg-white" />
        <span className="text-[12px] text-slate-400">{buoi.dangs.length} dạng</span>
        <button onClick={onPreview} title="Xem nhanh bản in CHỈ buổi này (khỏi cuộn cả giáo trình)" className="ml-auto rounded-md border border-indigo-200 bg-white px-2.5 py-1 text-[12px] font-medium text-indigo-600 hover:bg-indigo-50">👁 Xem buổi</button>
        <button onClick={onChonDang} className="rounded-md bg-indigo-600 px-2.5 py-1 text-[12px] font-medium text-white hover:bg-indigo-500">+ Chọn dạng</button>
        <button onClick={onDelete} title="Xoá buổi" className="rounded border border-slate-200 px-1.5 py-1 text-[12px] text-slate-400 hover:border-rose-300 hover:text-rose-600">✕</button>
      </div>
      <div className="space-y-3 p-4">
        {buoi.dangs.length === 0
          ? <div className="text-[12px] italic text-slate-400">Chưa có dạng — bấm “+ Chọn dạng” để chọn các dạng cho buổi (mọi chuyên đề).</div>
          : buoi.dangs.map((d, i) => (
            <DangCard key={d.id} dang={d} btvn={d.ref_ma ? buoi.btvnByMa[d.ref_ma] : undefined}
              linesByCau={linesByCau} colByCau={colByCau} onCol={onCol} onLine={onLine} onLineAll={onLineAll} onApply={onApply} openPicker={openPicker} cauTbl={cauTbl} onSetHienLt={onSetHienLt} usedExcept={usedExcept}
              hinhCheDoByCau={hinhCheDoByCau} onHinhCheDo={onHinhCheDo} coCheDoHinh={coCheDoHinh}
              canUp={i > 0} canDown={i < buoi.dangs.length - 1} onUp={() => move(i, -1)} onDown={() => move(i, 1)} />
          ))}
      </div>
    </div>
  )
}

// ── 1 DẠNG trong buổi: 2 khối cấu hình — Bài luyện (trên lớp) + BTVN (về nhà), đều theo số câu mỗi loại ──
function DangCard({ dang, btvn, linesByCau, colByCau, onCol, onLine, onLineAll, onApply, openPicker, cauTbl, onSetHienLt, usedExcept, hinhCheDoByCau, onHinhCheDo, coCheDoHinh, canUp, canDown, onUp, onDown }: {
  dang: PhanResolved; btvn?: PhanResolved; linesByCau: Record<string, number>; colByCau: Record<string, number>; onCol: (maCau: string, n: number) => void
  hinhCheDoByCau: Record<string, CheDoHinh>; onHinhCheDo: (maCau: string, next: CheDoHinh) => void; coCheDoHinh: boolean
  onLine: (maCau: string, n: number) => void; onLineAll: (maCaus: string[], n: number) => void; onApply: (phanId: string, maCaus: string[]) => void; openPicker: (phanId: string, ma: string, selected: string[]) => void; cauTbl: string; onSetHienLt: (phanId: string, v: boolean) => void
  usedExcept: (phanId: string) => Set<string>
  canUp: boolean; canDown: boolean; onUp: () => void; onDown: () => void
}) {
  const ma = dang.ref_ma!
  const [luyenCnt, setLuyenCnt] = useState<Record<string, number>>({ ...DEFAULT_LUYEN_COUNTS })
  const [btvnCnt, setBtvnCnt] = useState<Record<string, number>>({ ...DEFAULT_BTVN_COUNTS })
  const numIn = 'h-7 w-11 rounded border border-slate-300 px-1 text-center text-[12px]'
  // Gợi ý né câu đã dùng ở buổi/dạng khác (usedExcept) — luyện né phần khác; BTVN né cả câu luyện cùng dạng (khác phan).
  async function goiYLuyen() { onApply(dang.id, await autoSuggestByLoai(ma, luyenCnt, cauTbl, usedExcept(dang.id))) }
  async function goiYBtvn() { if (btvn) onApply(btvn.id, await autoSuggestBtvn([ma], usedExcept(btvn.id), btvnCnt, cauTbl)) }

  const counts = (cnt: Record<string, number>, set: (f: (s: Record<string, number>) => Record<string, number>) => void) => (
    LOAI_CAU.map((l) => (
      <label key={l.value} className="flex items-center gap-1">{l.label}
        <input type="number" min={0} value={cnt[l.value] ?? 0} onChange={(e) => set((s) => ({ ...s, [l.value]: Math.max(0, +e.target.value || 0) }))} className={numIn} />
      </label>
    ))
  )

  return (
    <div id={`p-${dang.id}`} className="scroll-mt-3 overflow-hidden rounded-lg border border-slate-200">
      <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2">
        <span className="flex shrink-0 flex-col leading-none" title="Đổi thứ tự dạng trong buổi">
          <button onClick={onUp} disabled={!canUp} className="text-[10px] text-slate-400 hover:text-indigo-600 disabled:opacity-25">▲</button>
          <button onClick={onDown} disabled={!canDown} className="text-[10px] text-slate-400 hover:text-indigo-600 disabled:opacity-25">▼</button>
        </span>
        {/* ⭐ 07-24 (Thùy chốt): KHÔNG đánh số dạng chạy 1,2,3… nữa — số chạy tự nhảy mỗi lần thêm/bớt/
            đổi thứ tự dạng nên "Dạng 5" hôm nay ≠ "Dạng 5" hôm qua, đối chiếu là loạn. Hiện MÃ DẠNG của
            bản đồ kiến thức — mã bất biến, trỏ thẳng về đúng KP (đơn vị chân lý HS × dạng). */}
        <span className="text-[14px] font-semibold text-pink-600">Dạng {ma}: <TenCT ten={dang.dang?.ten_dang ?? ma} /></span>
        <span className="truncate text-[11px] text-slate-400">· <TenCT ten={dang.dang?.ten_chuyen_de ?? ''} /></span>
        <label className="ml-auto flex shrink-0 items-center gap-1.5 text-[11px] text-slate-500" title="Bật/tắt hiện khối Lý thuyết của RIÊNG dạng này khi in (vd dạng ôn lại — tắt để đỡ lặp, dạng mới học — bật)">
          <input type="checkbox" checked={dang.hien_lt !== false} onChange={(e) => onSetHienLt(dang.id, e.target.checked)} />
          Lý thuyết
        </label>
        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${dang.lyThuyetDang?.noi_dung?.trim() ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-700'}`}>{dang.lyThuyetDang?.noi_dung?.trim() ? 'có lý thuyết' : 'chưa có lý thuyết'}</span>
      </div>

      {/* Bài luyện (trên lớp) */}
      <div className="border-b border-slate-100 p-3">
        <div className="flex flex-wrap items-center gap-2 text-[12px]">
          <span className="font-semibold text-sky-700">📘 Bài luyện</span>
          {counts(luyenCnt, setLuyenCnt)}
          <button onClick={goiYLuyen} className="rounded-md bg-indigo-50 px-2.5 py-1 font-medium text-indigo-700 hover:bg-indigo-100">↻ Gợi ý</button>
          <button onClick={() => openPicker(dang.id, ma, dang.caus.map((c) => c.ma_cau))} className="rounded-md border border-slate-300 px-2.5 py-1 font-medium text-slate-600 hover:border-indigo-400">✎ Chọn câu</button>
        </div>
        {dang.caus.length > 0
          ? <ol className="mt-2 space-y-1">{dang.caus.map((c, i) => <CauRow key={c.ma_cau} no={i + 1} c={c} col={colByCau[c.ma_cau] ?? 1} onCol={(n) => onCol(c.ma_cau, n)} onRemove={() => onApply(dang.id, dang.caus.filter((x) => x.ma_cau !== c.ma_cau).map((x) => x.ma_cau))} cheDo={hinhCheDoByCau[c.ma_cau] ?? 'hien'} onCheDo={coCheDoHinh ? (v) => onHinhCheDo(c.ma_cau, v) : undefined} />)}</ol>
          : <div className="mt-2 text-[12px] italic text-slate-400">Chưa có câu luyện — bấm “Gợi ý” hoặc “Chọn câu”.</div>}
      </div>

      {/* BTVN (về nhà) — phiếu HS viết thẳng, có ô số dòng kẻ mỗi bài */}
      <div className="bg-orange-50/30 p-3">
        <div className="flex flex-wrap items-center gap-2 text-[12px]">
          <span className="font-semibold text-orange-600">📝 BTVN</span>
          {btvn ? counts(btvnCnt, setBtvnCnt) : <span className="italic text-slate-400">—</span>}
          {btvn && <button onClick={goiYBtvn} className="rounded-md bg-indigo-50 px-2.5 py-1 font-medium text-indigo-700 hover:bg-indigo-100">↻ Gợi ý</button>}
          {btvn && <button onClick={() => openPicker(btvn.id, ma, btvn.caus.map((c) => c.ma_cau))} className="rounded-md border border-slate-300 px-2.5 py-1 font-medium text-slate-600 hover:border-indigo-400">✎ Chọn câu</button>}
          {btvn && btvn.caus.length > 0 && <ApplyLinesAll maCaus={btvn.caus.map((c) => c.ma_cau)} onApply={(n) => onLineAll(btvn.caus.map((c) => c.ma_cau), n)} />}
        </div>
        {btvn && (btvn.caus.length > 0
          ? <ol className="mt-2 space-y-1">{btvn.caus.map((c, i) => (
            <li key={c.ma_cau} className="rounded-md border border-slate-100 bg-white/70 px-2.5 py-1.5">
              {/* ⭐ 10-14 (Thùy "BTVN đề bị hình che khuất trong builder") — tách 3 KHỐI dọc, không ép
                  đề vào flex row với controls + truncate (MathText render <div> cho câu multi-line làm
                  truncate chết, đề wrap 4 dòng chen giữa controls, hình ở dưới trông như che text).
                  Giờ: Hàng 1 = header (số + mã + loại) + controls (dòng/cột/chế độ/mm/✕) đẩy phải. Hàng
                  2 = đề đầy đủ (wrap tự nhiên). Hàng 3 = ảnh (nếu có). */}
              <div className="flex items-center gap-2">
                <span className="text-[12px] font-bold text-slate-400">{i + 1}.</span>
                <MaCau ma={c.ma_cau} rac={!!c.xoa_at} />
                <span className="shrink-0 rounded bg-slate-100 px-1.5 text-[10px] font-medium text-slate-500">{loaiLabel(c.loai_cau)}</span>
                <span className="ml-auto flex flex-wrap items-center justify-end gap-2">
                  <label className="flex shrink-0 items-center gap-1 text-[11px] text-slate-400" title="Số dòng kẻ để HS viết bài này">dòng
                    <input type="number" min={0} max={100} value={linesByCau[c.ma_cau] ?? DEFAULT_BTVN_LINES} onChange={(e) => onLine(c.ma_cau, Math.max(0, Math.min(100, +e.target.value || 0)))} className="h-7 w-12 rounded border border-slate-300 px-1 text-center text-[12px]" />
                  </label>
                  <ColSel value={colByCau[c.ma_cau] ?? 1} onChange={(n) => onCol(c.ma_cau, n)} />
                  {coCheDoHinh && c.anh_de && <CheDoHinhBtn cur={hinhCheDoByCau[c.ma_cau] ?? 'hien'} onChange={(v) => onHinhCheDo(c.ma_cau, v)} />}
                  {c.anh_de && <AnhMmCtl ma={c.ma_cau} url={c.anh_de} />}
                  <button onClick={() => onApply(btvn.id, btvn.caus.filter((x) => x.ma_cau !== c.ma_cau).map((x) => x.ma_cau))} className="shrink-0 text-[12px] text-slate-400 hover:text-rose-600">✕</button>
                </span>
              </div>
              <div className="mt-1.5 text-[13px] leading-relaxed text-slate-700"><MathText>{c.noi_dung}</MathText></div>
              {/* ⭐ 16/09 (CEO): preview HÌNH đầy đủ ở builder (không chỉ ở KhoPicker) — câu có hình phải nhìn thấy hình khi soạn giáo trình, tránh chọn nhầm. */}
              {c.anh_de && <AnhXem ma={c.ma_cau} url={c.anh_de} cheDo={hinhCheDoByCau[c.ma_cau] ?? 'hien'} />}
            </li>
          ))}</ol>
          : <div className="mt-2 text-[12px] italic text-slate-400">Chưa có câu BTVN — bấm “Gợi ý” hoặc “Chọn câu”.</div>)}
      </div>
    </div>
  )
}

// Áp số dòng cho CẢ dạng cùng lúc (Thùy 07-16) — gõ số rồi Enter/blur mới ghi (tránh ghi đè N câu mỗi
// keystroke). Ghi xong vẫn sửa riêng từng câu bình thường (áp cả dạng chỉ là 1 lần ghi đè, không khoá).
export function ApplyLinesAll({ maCaus, onApply }: { maCaus: string[]; onApply: (n: number) => void }) {
  const [val, setVal] = useState('')
  const commit = () => { if (val.trim() === '') return; onApply(Math.max(0, Math.min(100, +val || 0))); setVal('') }
  return (
    <label className="flex shrink-0 items-center gap-1 text-[11px] text-slate-400" title={`Áp số dòng này cho cả ${maCaus.length} câu BTVN của dạng — vẫn sửa riêng từng câu được sau đó`}>
      dòng cả dạng
      <input type="number" min={0} max={100} value={val} placeholder="—"
        onChange={(e) => setVal(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === 'Enter' && commit()}
        className="h-7 w-12 rounded border border-violet-300 px-1 text-center text-[12px]" />
    </label>
  )
}

// Số cột khi in — RIÊNG TỪNG CÂU. Mặc định 1 cột; tích = 2 cột. Các câu tích 2 cột LIỀN NHAU tự xếp cạnh
// nhau (mỗi câu 1 cột), cách xa thì không ghép; câu lẻ = nửa trang. Tối đa 2 cột (câu ngắn cho tiết kiệm giấy).
export function ColSel({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <label className="flex shrink-0 items-center gap-1 text-[11px] text-slate-500" title="Tích = in 2 cột — các câu 2 cột LIỀN NHAU tự xếp cạnh nhau">
      <input type="checkbox" checked={value === 2} onChange={(e) => onChange(e.target.checked ? 2 : 1)} className="h-3.5 w-3.5 accent-sky-600" />
      2 cột
    </label>
  )
}

// Badge mã câu — chỉ hiện khi SOẠN (đối chiếu với Tìm câu), KHÔNG lên bản in HS.
// `rac` (17/11, spec-builder §12 L15): câu đã vào KHO RÁC nhưng tài liệu vẫn trỏ — vẫn in / chấm được (đúng luật kho rác), chỉ CẢNH BÁO để người soạn thay.
export function MaCau({ ma, rac }: { ma: string; rac?: boolean }) {
  return (
    <>
      <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500" title="Mã câu">{ma}</span>
      <NutBaoSai maCau={ma} />
      <NutSoTay maCau={ma} />
      {rac && <span className="shrink-0 rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-semibold text-rose-700" title="Câu này đã bị đưa vào kho rác. Tài liệu vẫn in và chấm được, nhưng nên thay bằng câu khác.">đã vào kho rác</span>}
    </>
  )
}

function CauRow({ no, c, col, onCol, onRemove, cheDo, onCheDo }: { no: number; c: CauHoi; col: number; onCol: (n: number) => void; onRemove: () => void; cheDo?: CheDoHinh; onCheDo?: (v: CheDoHinh) => void }) {
  return (
    <li className="rounded-md border border-slate-100 bg-slate-50/50 px-2.5 py-1.5">
      {/* ⭐ 10-14 (Thùy): tách 3 KHỐI dọc như BTVN — truncate chết khi MathText render <div> cho câu
          multi-line (câu có a/b/c), đề chen giữa controls trông loạn. Header + text + ảnh mỗi khối riêng. */}
      <div className="flex items-center gap-2">
        <span className="text-[12px] font-bold text-slate-400">{no}.</span>
        <MaCau ma={c.ma_cau} rac={!!c.xoa_at} />
        <span className="shrink-0 rounded bg-slate-100 px-1.5 text-[10px] font-medium text-slate-500">{loaiLabel(c.loai_cau)}</span>
        <span className="ml-auto flex flex-wrap items-center justify-end gap-2">
          <ColSel value={col} onChange={onCol} />
          {onCheDo && c.anh_de && <CheDoHinhBtn cur={cheDo ?? 'hien'} onChange={onCheDo} />}
          {c.anh_de && <AnhMmCtl ma={c.ma_cau} url={c.anh_de} />}
          <button onClick={onRemove} className="shrink-0 text-[12px] text-slate-400 hover:text-rose-600">✕</button>
        </span>
      </div>
      <div className="mt-1.5 text-[13px] leading-relaxed text-slate-700"><MathText>{c.noi_dung}</MathText></div>
      {/* ⭐ 16/09 (CEO): preview hình đầy đủ khi câu có ảnh đề — không chỉ text truncate.
          ⭐ 21/09: preview KHÔNG bị `cheDo` ảnh hưởng (CEO chốt Q2: preview đủ, cheDo chỉ áp lúc IN). */}
      {c.anh_de && <AnhXem ma={c.ma_cau} url={c.anh_de} cheDo={cheDo} />}
    </li>
  )
}

// Ảnh xem trước trong dòng câu: chưa đặt cỡ ⇒ thu nhỏ như cũ (max-h-40); đã đặt ⇒ hiện ĐÚNG bề rộng in (mm, 96 dpi) để thấy ngay
//   tỉ lệ (bị cột builder cắt thì co theo khung — chỉ để xem). Câu đang ẩn hình khi in ⇒ mờ đi.
export function AnhXem({ ma, url, cheDo }: { ma: string; url: string; cheDo?: CheDoHinh }) {
  const mm = useContext(AnhMmEditCtx).mm[ma]
  const mo = cheDo === 'khong' ? ' opacity-30' : ''
  return mm > 0
    ? <img src={url} alt="" style={{ width: `${mm}mm`, height: 'auto' }} className={`mx-auto mt-1.5 block max-w-full rounded border border-violet-300${mo}`} />
    : <img src={url} alt="" className={`mx-auto mt-1.5 block max-h-40 w-auto max-w-full rounded border border-slate-200${mo}`} />
}

// ⭐ 12/10 (Thùy): cỡ ảnh đề khi IN = % ẢNH GỐC (100% = cỡ gốc: PNG có DPI thì theo DPI, còn lại theo pixel 96 dpi).
//   Để trống = tự động (vừa cột, tối đa 60mm — như cũ). Lưu cả % (hiển thị) lẫn mm (in, không phải đoán lúc dựng trang).
//   Ảnh cầm thước (hinh-doan-thang-thuoc.mjs, 600 dpi) bấm 100% = ĐÚNG cm. Ghi khi rời ô / Enter, không ghi từng phím.
export function AnhMmCtl({ ma, url }: { ma: string; url: string }) {
  const { mm, pct, set, phai, setPhai } = useContext(AnhMmEditCtx)
  const [goc, setGoc] = useState<number | null>(null)
  const [txt, setTxt] = useState('')
  const [bao, setBao] = useState('')
  const mmHt = mm[ma]
  useEffect(() => { let on = true; coGocMm(url).then((g) => { if (on) setGoc(g) }); return () => { on = false } }, [url])
  const pctHt = pct[ma] ?? (mmHt && goc ? Math.round((mmHt / goc) * 100) : undefined)
  useEffect(() => { setTxt(pctHt ? String(pctHt) : '') }, [pctHt])
  async function dat(p: number) {
    const g = goc ?? (await coGocMm(url))
    if (!g) { setBao('không đọc được cỡ ảnh'); return }
    setBao(''); setGoc(g)
    set(ma, { pct: p, mm: Math.round(g * p) / 100 })
  }
  const commit = () => {
    const n = parseFloat(txt.replace(',', '.'))
    if (!(n > 0)) { if (mmHt) set(ma, null); setTxt(''); return }
    if (n !== pctHt) dat(Math.min(n, 400))
  }
  const nut = 'rounded border border-slate-200 bg-white px-1 py-0.5 text-[10px] font-medium text-slate-500 hover:border-violet-300 hover:text-violet-700'
  return (
    <span className="flex shrink-0 items-center gap-1 text-[11px] text-slate-400" title="Cỡ ảnh khi in, tính theo % ảnh gốc (100% = cỡ gốc). Để trống = tự động.">
      cỡ
      <input value={txt} onChange={(e) => setTxt(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
        placeholder="auto" inputMode="decimal" className={`h-7 w-12 rounded border px-1 text-center text-[12px] ${mmHt ? 'border-violet-400 bg-violet-50' : 'border-slate-300'}`} />%
      {[50, 75, 100].map((p) => <button key={p} onClick={() => dat(p)} className={nut}>{p}</button>)}
      {mmHt ? <span className="text-slate-400" title="Bề rộng ảnh khi in">={mmHt}mm</span> : null}
      {mmHt ? <button onClick={() => set(ma, null)} className="text-slate-400 hover:text-rose-600" title="Về tự động">↺</button> : null}
      {bao && <span className="text-rose-500">{bao}</span>}
      {/* ⭐ 02/11 (Thùy): vị trí hình khi IN — nửa phải (đề + ý bên trái, đỡ tốn giấy) / dưới đề. Mặc định theo nhánh (anhPhaiCua). */}
      {setPhai && phai && (
        <button onClick={() => setPhai(ma, !phai(ma))} title={phai(ma) ? 'Hình đang in NỬA PHẢI, đề bên trái — bấm để đưa hình xuống dưới đề' : 'Hình đang in DƯỚI đề, cả hàng — bấm để đưa hình sang nửa phải'}
          className={`ml-1 rounded border px-1.5 py-0.5 text-[10px] font-medium ${phai(ma) ? 'border-violet-300 bg-violet-50 text-violet-700' : 'border-slate-200 bg-white text-slate-500 hover:border-violet-300'}`}>
          {phai(ma) ? '◨ hình phải' : '⬓ hình dưới'}</button>
      )}
    </span>
  )
}

// ⭐ 21/09 (CEO): nút xoay 3 chế độ IN hình (chỉ nhánh 'hinh_hoc', chỉ câu có anh_de).
//   Xoay vòng: hien → o_trong → khong → hien (cheDoKe từ lib/kho/hinhGiaoTrinh — dùng chung với builder Hình Luyện).
export function CheDoHinhBtn({ cur, onChange }: { cur: CheDoHinh; onChange: (v: CheDoHinh) => void }) {
  const { baChe } = useContext(AnhMmEditCtx)
  // 12/10: nhánh khác Hình học Bài chỉ có hiện ↔ ẩn (không có 'ô trống' cho HS vẽ).
  const ke = (c: CheDoHinh): CheDoHinh => (baChe ? cheDoKe(c) : c === 'khong' ? 'hien' : 'khong')
  const cur2: CheDoHinh = !baChe && cur === 'o_trong' ? 'hien' : cur
  const info = CHE_DO_HINH.find((x) => x.ma === cur2) ?? CHE_DO_HINH[0]
  return (
    <button onClick={() => onChange(ke(cur2))} title={`Chế độ IN hình: ${info.nhan}. ${baChe || cur2 === 'khong' ? info.goi : 'Đang IN hình. Bấm để bỏ hẳn hình khỏi bản in.'}`}
      className="shrink-0 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] font-medium text-slate-600 hover:border-violet-300 hover:text-violet-700">
      {info.icon} {info.nhan}
    </button>
  )
}

// ── Bộ chọn DẠNG cho 1 buổi (đa chọn, mọi chuyên đề; chọn 1 phần chuyên đề được) ──
export function DangPicker({ khoi, mon, nhanh, selected, onClose, onConfirm }: { khoi: string; mon?: string; nhanh?: string | null; selected: string[]; onClose: () => void; onConfirm: (maDangs: string[]) => void }) {
  const [tree, setTree] = useState<Tier1Node[]>([])
  const [sel, setSel] = useState<Set<string>>(new Set(selected))
  const [loading, setLoading] = useState(true)
  // ⭐ 27/09 (CEO): filter độ khó 1-5 khi chọn Bài (Hình học). Toggle set — rỗng = KHÔNG lọc; có mục = chỉ hiện Bài có mucDo khớp.
  const [mucDoLoc, setMucDoLoc] = useState<Set<number>>(new Set())
  useEffect(() => { khoCuaMon(mon, nhanh).listMap(khoi).then((r) => { setTree(groupMap(r)); setLoading(false) }).catch(() => setLoading(false)) }, [khoi, mon, nhanh])
  const toggle = (ma: string) => setSel((s) => { const n = new Set(s); n.has(ma) ? n.delete(ma) : n.add(ma); return n })
  const toggleCd = (mas: string[], on: boolean) => setSel((s) => { const n = new Set(s); mas.forEach((m) => on ? n.add(m) : n.delete(m)); return n })
  const toggleMd = (n: number) => setMucDoLoc((s) => { const x = new Set(s); x.has(n) ? x.delete(n) : x.add(n); return x })
  const coMucDo = tree.some((t1) => t1.tier2s.some((t2) => t2.leaves.some((l) => l.mucDo != null)))   // chỉ hiện bar khi có Bài đã gán độ khó
  const khopMucDo = (mucDo: number | null) => mucDoLoc.size === 0 || (mucDo != null && mucDoLoc.has(mucDo))
  // ⭐ 07-24 (Thùy chốt): trả về ĐÚNG THỨ TỰ CHỌN — chọn trước ra trước. `sel` là Set, JS Set giữ thứ tự
  // CHÈN nên [...sel] chính là thứ tự bấm (dạng đã có sẵn nạp vào theo thứ tự hiện tại của buổi → không
  // bị xáo khi mở lại picker; bỏ chọn rồi chọn lại = đưa xuống cuối, đúng ý "chọn sau thì ở sau").
  // TRƯỚC: sắp theo thứ tự BẢN ĐỒ (dạng cùng chuyên đề liền nhau) — máy tự quyết, người soạn không nắn được.
  function confirm() {
    const all = new Set(tree.flatMap((t1) => t1.tier2s.flatMap((t2) => t2.leaves.map((l) => l.leafMa))))
    onConfirm([...sel].filter((m) => all.has(m))) // lọc mã lạ (dạng đã xoá khỏi bản đồ) nhưng GIỮ thứ tự chọn
  }
  return (
    <div className="fixed inset-0 z-[70] bg-slate-900/50 backdrop-blur-sm" onClick={onClose}>
      <div className="absolute inset-x-[14%] inset-y-10 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-slate-200 px-6 py-3">
          <h3 className="text-base font-semibold text-slate-900">Chọn dạng cho buổi · Khối {khoi}</h3>
          <span className="text-[13px] text-slate-400">đã chọn <b className="text-indigo-600">{sel.size}</b></span>
          <button onClick={onClose} className="ml-auto flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100">✕</button>
        </div>
        {/* ⭐ 27/09 (CEO): filter độ khó 1-5 — chỉ hiện khi bản đồ có Bài đã gán mucDo (Hình học Học). */}
        {coMucDo && (
          <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50/60 px-6 py-2">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">Độ khó</span>
            {[1, 2, 3, 4, 5].map((n) => {
              const on = mucDoLoc.has(n)
              const tone = ['bg-emerald-500', 'bg-lime-500', 'bg-amber-500', 'bg-orange-500', 'bg-rose-500'][n - 1]
              return (
                <button key={n} onClick={() => toggleMd(n)}
                  className={`h-6 w-6 rounded-md text-[11px] font-bold shadow-sm ${on ? `${tone} text-white` : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:ring-slate-300'}`}>
                  {n}
                </button>
              )
            })}
            {mucDoLoc.size > 0 && <button onClick={() => setMucDoLoc(new Set())} className="ml-1 text-[12px] text-slate-400 hover:text-rose-600">✕ Bỏ lọc</button>}
            <span className="ml-auto text-[11px] italic text-slate-400">Rỗng = không lọc</span>
          </div>
        )}
        <div className="min-h-0 flex-1 overflow-auto p-5">
          {loading ? <p className="text-sm text-slate-400">Đang tải…</p>
            : tree.length === 0 ? <p className="text-sm text-slate-400">Khối này chưa có dạng.</p>
            : tree.map((t1) => (
              <div key={t1.t1Ma} className="mb-4">
                <div className="mb-1 text-[12px] font-bold uppercase tracking-wide text-slate-500"><TenCT ten={t1.t1Ten} /></div>
                {t1.tier2s.map((t2) => {
                  const leavesLoc = t2.leaves.filter((l) => khopMucDo(l.mucDo))
                  if (leavesLoc.length === 0) return null                           // ẩn t2 nếu tất cả Bài bị lọc
                  const mas = leavesLoc.map((l) => l.leafMa)
                  const allOn = mas.every((m) => sel.has(m))
                  return (
                    <div key={t2.t2Ma} className="mb-3 rounded-lg border border-slate-100 p-2">
                      <div className="mb-1 flex items-center gap-2">
                        <span className="text-[13px] font-semibold text-sky-700"><TenCT ten={t2.t2Ten} /></span>
                        <button onClick={() => toggleCd(mas, !allOn)} className="ml-auto rounded px-2 py-0.5 text-[11px] font-medium text-indigo-600 hover:bg-indigo-50">{allOn ? 'Bỏ cả chuyên đề' : 'Chọn cả chuyên đề'}</button>
                      </div>
                      <div className="grid grid-cols-2 gap-1">
                        {leavesLoc.map((l) => (
                          <label key={l.leafMa} className={`flex cursor-pointer items-start gap-2 rounded-md border px-2.5 py-1.5 ${sel.has(l.leafMa) ? 'border-indigo-300 bg-indigo-50/40' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="checkbox" checked={sel.has(l.leafMa)} onChange={() => toggle(l.leafMa)} className="mt-0.5" />
                            <span className="min-w-0 flex-1 text-[13px] text-slate-700"><TenCT ten={l.leafTen} /></span>
                            {l.mucDo != null && <span className={`shrink-0 rounded px-1.5 text-[10px] font-bold text-white ${['bg-emerald-500','bg-lime-500','bg-amber-500','bg-orange-500','bg-rose-500'][l.mucDo - 1] ?? 'bg-slate-400'}`}>{l.mucDo}</span>}
                          </label>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            ))}
        </div>
        <div className="flex justify-end gap-2 border-t border-slate-200 px-6 py-3">
          <button onClick={onClose} className="rounded-md px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100">Huỷ</button>
          <button onClick={confirm} className="rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-500">Dùng {sel.size} dạng</button>
        </div>
      </div>
    </div>
  )
}

// Cây quan hệ bên trái: Buổi → Dạng → BTVN. Click = nhảy tới thẻ.
function StructureTree({ buois, ten, onJump }: { buois: BuoiUI[]; ten: string; onJump: (pid: string) => void }) {
  const item = 'block w-full truncate rounded px-2 py-1 text-left text-[13px] hover:bg-slate-100'
  return (
    <div>
      <div className="mb-2 truncate px-1 text-[13px] font-bold text-slate-700">📄 {ten || 'Giáo trình'}</div>
      {buois.length === 0 && <div className="px-2 py-3 text-[12px] italic text-slate-400">Chưa có buổi.</div>}
      {buois.map((b) => (
        <div key={b.marker.id} className="mb-1">
          <button onClick={() => onJump(b.marker.id)} className={`${item} font-semibold text-indigo-700`}>🗓️ {b.marker.tieu_de}</button>
          <div className="ml-2 border-l border-slate-100 pl-1">
            {b.dangs.map((d) => <button key={d.id} onClick={() => onJump(d.id)} title={`Mã dạng ${d.ref_ma}`} className={`${item} text-slate-600`}>Dạng {d.ref_ma}: <TenCT ten={d.dang?.ten_dang ?? d.ref_ma} /> <span className="text-slate-300">({d.caus.length})</span></button>)}
            {b.dangs.length > 0 && <div className="px-2 py-1 text-[12px] text-orange-500">📝 BTVN ({Object.values(b.btvnByMa).reduce((s, p) => s + p.caus.length, 0)} câu)</div>}
          </div>
        </div>
      ))}
    </div>
  )
}

// TRÍCH XUẤT cấp GIÁO TRÌNH: chọn LỚP → hiện 10 buổi + TRẠNG THÁI đã gán (ngày nào) cho lớp đó → gán buổi chưa gán.
// ⭐ Panel này cần TOÀN BỘ buổi của master (gán buổi bất kỳ, không chỉ buổi đang lọc ở Builder) — tự nạp
// riêng `getTaiLieuFull(masterId)` (full, không onlyBuoiId) lúc mở, KHÔNG ăn theo `full` đã lọc của Builder.
// Đây là hành động HIẾM (mở khi cần gán, không phải mỗi lần gõ phím) nên trả giá load nặng ở đây là chấp nhận được.
function TrichPanel({ masterId, khoi, nhanh, onClose }: { masterId: string; khoi: string; nhanh?: string | null; onClose: () => void }) {
  const [buois, setBuois] = useState<BuoiUI[]>([])
  useEffect(() => { getTaiLieuFull(masterId).then((f) => setBuois(groupBuois(f.phans))).catch(() => { }) }, [masterId])
  const [lops, setLops] = useState<Lop[]>([])
  const [lopId, setLopId] = useState<string | null>(null)
  const [state, setState] = useState<Record<string, TrichState>>({})
  const [boLop, setBoLop] = useState<BuoiLop[]>([])   // BỘ GIÁO TRÌNH RIÊNG CỦA LỚP (số buổi của lớp)
  const [tkbDates, setTkbDates] = useState<string[]>([])  // ngày CÓ trong TKB của lớp (tăng dần) — để suy ngày gán mặc định
  const [loading, setLoading] = useState(false)
  useEffect(() => { listLop().then(setLops).catch(() => { }) }, [])
  const lop = lops.find((l) => l.id === lopId)
  async function loadState(id: string) {
    setLoading(true)
    const today = homNayVN()
    try {
      const [st, bo, tkb] = await Promise.all([
        listTrichXuat(masterId, id), listGiaoTrinhLop(id),
        ngayBuoiHopLeCuaLop(id, congNgay(today, -60), congNgay(today, 90)).catch(() => [] as { ngay: string }[]),
      ])
      setState(st); setBoLop(bo); setTkbDates(tkb.map((o) => o.ngay))
    }
    finally { setLoading(false) }
  }
  useEffect(() => { if (lopId) loadState(lopId); else { setState({}); setBoLop([]) } }, [lopId]) // eslint-disable-line

  // Gán = CHỈ tạo GT (Thùy 07-22: BTVN hoãn sang OnTapConfirmScreen — tự nó lo saveOnTapConfig +
  // trichXuatBuoi(btvn:true) + appendOnTapToBtvnDoc lúc bấm Xác nhận, xem BuoiTrichRow).
  async function gan(buoiId: string, tenBuoi: string, ngay: string, gt: boolean) {
    if (!lop) return
    const created = await trichXuatBuoi(masterId, buoiId, { lopId: lop.id, ngay, khoi, tenLop: lop.ten_lop, tenBuoi, giaoTrinh: gt, btvn: false })
    // ⭐ 07-12: doc VẬN HÀNH (giao_trinh_buoi) trích xong là ĐỦ NỘI DUNG ngay — enqueue link luôn.
    created.forEach((d) => useStore.getState().enqueueLinkGen(d.id, d.loai))
    // ⭐ 07-24: gán vào GIỮA lịch làm các buổi sau của lớp dồn số → đánh số lại cả lớp, doc nào đổi
    // tiêu đề buổi (in ra giấy) thì làm mới link PDF. Dùng Map để không enqueue trùng doc vừa tạo.
    const doi = new Map((await renumberBuoiLop(lop.id)).map((d) => [d.id, d]))
    created.forEach((d) => doi.delete(d.id))
    doi.forEach((d) => useStore.getState().enqueueLinkGen(d.id, d.loai))
    await loadState(lop.id)
  }

  // Đánh số lại TAY — cho bộ giáo trình lớp đã gán TỪ TRƯỚC (còn mang số buổi của master). Gán/xoá buổi
  // mới thì tự chạy rồi, nút này chỉ để dọn dữ liệu cũ mà không cần gán thêm gì.
  async function danhSoLai() {
    if (!lop) return
    if (!confirm(`Đánh số lại ${boLop.length} buổi của lớp ${lop.ten_lop} theo thứ tự NGÀY HỌC?\n\nTên file + tiêu đề buổi in trên phiếu sẽ mang số của LỚP (buổi 1, 2, 3…) thay cho số buổi của giáo trình gốc. Nội dung câu hỏi KHÔNG đổi.`)) return
    setLoading(true)
    try {
      for (const d of await renumberBuoiLop(lop.id)) useStore.getState().enqueueLinkGen(d.id, d.loai)
    } finally { setLoading(false) }
    await loadState(lop.id)
  }

  // Buổi gốc (master) ↔ buổi của lớp: doc lớp giữ nguon_buoi = id mốc buổi bên master.
  const soBuoiMaster = new Map(buois.map((b, i) => [b.marker.id, i + 1]))
  const sttLopCua = (markerId: string) => boLop.find((b) => b.nguon_buoi === markerId)?.stt

  // ⭐ Ngày gán MẶC ĐỊNH = buổi học GẦN NHẤT CHƯA GÁN — chỉ 1 ngày, mọi dòng chưa-gán hiện CÙNG ngày đó.
  // Thùy 07-31 (chốt lại sau khi thử cả 2 hướng): MỖI LẦN GÁN CHỈ 1 BUỔI → đừng dự đoán 2–3 buổi tiếp,
  // đừng cấp mỗi dòng một ngày tăng dần (rối). Luôn chỉ "buổi tới". Gán xong 1 buổi → reload: ngày đó vào
  // "đã gán", ngày mặc định TỰ lùi sang buổi trống kế tiếp — hệ tự xử lý, GV không cần chọn ngày trước.
  // Ưu tiên buổi TỪ HÔM NAY trở đi; lớp hết buổi tương lai trống thì lùi về buổi trống gần nhất ĐÃ QUA
  // (KHÔNG để dòng nào mất ngày — chính là lỗi khiến bản f714f4c bị revert, nay đã sửa). "Đã gán" tính theo
  // BỘ GIÁO TRÌNH LỚP (mọi giáo trình, không riêng master này) để không cấp trùng ngày đã có buổi.
  const daGan = new Set(boLop.map((b) => b.ngay))
  const ngayTrong = tkbDates.filter((d) => !daGan.has(d))   // tăng dần, gồm CẢ quá khứ
  const today = homNayVN()
  const ngayMacDinh = ngayTrong.find((d) => d >= today) ?? ngayTrong[ngayTrong.length - 1] ?? ''
  const defNgayByMarker = new Map<string, string>()
  for (const b of buois) {
    if (state[b.marker.id]?.ngay) continue        // buổi này đã gán → không cần ngày mặc định
    if (ngayMacDinh) defNgayByMarker.set(b.marker.id, ngayMacDinh)
  }

  return (
    <div className="fixed inset-0 z-[70] bg-slate-900/50 backdrop-blur-sm" onClick={onClose}>
      <div className="absolute inset-x-[8%] inset-y-10 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-slate-200 px-6 py-3">
          <h3 className="text-base font-semibold text-slate-900">Gán giáo trình cho lớp</h3>
          <div className="w-56"><SearchSelect value={lopId} onChange={setLopId} placeholder="chọn lớp…"
            options={lops.filter((l) => !khoi || l.khoi === khoi).map((l) => ({ id: l.id, label: l.ten_lop, sub: `${l.mon}${l.khoi ? ' · K' + l.khoi : ''}` }))} /></div>
          <button onClick={onClose} className="ml-auto flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100">✕</button>
        </div>
        {!lop ? <p className="p-8 text-center text-sm text-slate-400">Chọn lớp để xem bộ giáo trình riêng của lớp + gán tiếp buổi mới.</p>
          : loading ? <p className="p-8 text-sm text-slate-400">Đang tải trạng thái…</p>
          : (
            <div className="grid min-h-0 flex-1 grid-cols-[1fr_340px] grid-rows-[minmax(0,1fr)] overflow-hidden">
              <div className="min-h-0 overflow-auto p-5">
                <p className="mb-2 text-[12px] text-slate-400">Mỗi buổi của giáo trình gốc → gán cho 1 ngày của lớp <b>{lop.ten_lop}</b>. Lớp học buổi nào là <b>tự chọn</b> — không cần gán đủ, không cần đúng thứ tự. BTVN (kèm ôn tập) làm ở bước riêng sau khi gán, có xem trước.</p>
                <div className="space-y-2">
                  {buois.map((b, i) => <BuoiTrichRow key={b.marker.id} no={i + 1} sttLop={sttLopCua(b.marker.id)} lopId={lopId} tenLop={lop.ten_lop} masterId={masterId} khoi={khoi} mon={lop.mon} nhanh={nhanh} buoi={b} st={state[b.marker.id]} defaultNgay={defNgayByMarker.get(b.marker.id)}
                    onGan={(ngay, gt) => gan(b.marker.id, b.marker.tieu_de || `Buổi ${i + 1}`, ngay, gt)}
                    onBtvnConfirmed={() => loadState(lop.id)} />)}
                </div>
              </div>
              <BoGiaoTrinhLop tenLop={lop.ten_lop} bo={boLop} soBuoiMaster={soBuoiMaster} onDanhSoLai={danhSoLai} />
            </div>
          )}
      </div>
    </div>
  )
}

// ── BỘ GIÁO TRÌNH RIÊNG CỦA LỚP ────────────────────────────────────────────────────────────────
// Các buổi lớp đã được gán, đánh số THEO LỚP (1,2,3… theo ngày học) — buổi thứ 7 của lớp có thể là
// buổi 10 của giáo trình gốc, nhưng với lớp nó là "Buổi 7". Cột "gốc" chỉ để đối chiếu khi soạn.
function BoGiaoTrinhLop({ tenLop, bo, soBuoiMaster, onDanhSoLai }: { tenLop: string; bo: BuoiLop[]; soBuoiMaster: Map<string, number>; onDanhSoLai: () => void }) {
  return (
    <aside className="min-h-0 overflow-auto border-l border-slate-200 bg-slate-50/60 p-4">
      <div className="mb-1 flex items-center gap-2">
        <span className="text-[13px] font-bold text-slate-800">📚 Giáo trình riêng của {tenLop}</span>
        {bo.length > 0 && <button onClick={onDanhSoLai} title="Đánh số lại các buổi đã gán theo thứ tự ngày học của lớp (dùng cho buổi gán từ trước, còn mang số của giáo trình gốc)" className="ml-auto shrink-0 rounded-md border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:border-indigo-400 hover:text-indigo-600">↻ Đánh số lại</button>}
      </div>
      <p className="mb-3 text-[11px] text-slate-400">Số buổi ở đây là số <b>của lớp</b> (theo ngày học), không phải số buổi của giáo trình gốc.</p>
      {bo.length === 0
        ? <div className="rounded-lg border border-dashed border-slate-300 p-4 text-center text-[12px] italic text-slate-400">Lớp chưa được gán buổi nào.</div>
        : (
          <ol className="space-y-1.5">
            {bo.map((b) => {
              const goc = b.nguon_buoi ? soBuoiMaster.get(b.nguon_buoi) : undefined
              return (
                <li key={b.ngay} className="rounded-lg border border-slate-200 bg-white px-2.5 py-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">{b.stt}</span>
                    <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium text-slate-800" title={b.tieu_de}>{b.tieu_de}</span>
                    <span className="shrink-0 text-[11px] text-slate-400">{b.ngay.split('-').reverse().join('/')}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 pl-8">
                    <span className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${b.gt ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}>GT</span>
                    <span className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${b.btvn ? 'bg-orange-50 text-orange-600' : 'bg-slate-100 text-slate-400'}`}>BTVN</span>
                    <span className="ml-auto text-[10px] text-slate-400">{goc ? `từ buổi ${goc} của giáo trình gốc` : 'nguồn khác'}</span>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
    </aside>
  )
}

// ⭐ 07-22 (Thùy nắn UX): gán buổi CHỈ tạo GT — BTVN hoãn sang màn "Ôn tập + Preview" riêng (OnTapConfirmScreen),
// người dùng soi trước rồi mới bấm Xác nhận mới CHÍNH THỨC tạo BTVN vào Kho. Không còn checkbox BTVN /
// OnTapEditor nhúng ở đây nữa — trạng thái "đã có GT, chưa có BTVN" tự nhiên derive từ `st` (listTrichXuat),
// không cần nhớ "có định làm BTVN không" ở đâu cả — bấm "+ BTVN / Ôn tập" lúc nào cũng được, kể cả về sau.
function BuoiTrichRow({ no, sttLop, lopId, tenLop, masterId, khoi, mon, nhanh, buoi, st, defaultNgay, onGan, onBtvnConfirmed }: {
  no: number; sttLop?: number; lopId: string | null; tenLop: string; masterId: string; khoi: string; mon: string; nhanh?: string | null; buoi: BuoiUI; st?: TrichState; defaultNgay?: string
  onGan: (ngay: string, gt: boolean) => Promise<void>
  onBtvnConfirmed: () => void
}) {
  // Mặc định = buổi TKB gần nhất chưa gán (panel tính, truyền xuống). CHƯA chọn tay thì bám theo default;
  // đã chọn tay (touched) thì giữ lựa chọn người dùng, không bị default đè khi panel reload.
  const [ngay, setNgay] = useState(defaultNgay ?? '')
  const [touched, setTouched] = useState(false)
  const [busy, setBusy] = useState(false)
  const [doiNgay, setDoiNgay] = useState(false)   // mở dropdown chọn ngày khác (hiếm — bù/nhảy buổi)
  const [onTapOpen, setOnTapOpen] = useState(false)
  useEffect(() => { if (!touched) setNgay(defaultNgay ?? '') }, [defaultNgay, touched])
  const pickNgay = (v: string) => { setTouched(true); setNgay(v) }
  const ganNgay = st?.ngay ? st.ngay.split('-').reverse().join('/') : null
  // Tên hiển thị khi đã gán = tên THEO SỐ CỦA LỚP (đúng cái in ra phiếu), không phải số buổi của master.
  const tenBuoi = sttLop ? tieuDeBuoiLop(buoi.marker.tieu_de, sttLop) : (buoi.marker.tieu_de || `Buổi ${no}`)
  async function go() {
    if (!ngay) return
    setBusy(true)
    try { await onGan(ngay, true) } finally { setBusy(false) }
  }
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-2.5">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="w-6 shrink-0 text-center text-[13px] font-bold text-indigo-600">{no}</span>
        <div className="min-w-[120px] flex-1">
          <div className="text-[13px] font-semibold text-slate-800">{buoi.marker.tieu_de || `Buổi ${no}`}</div>
          <div className="text-[11px] text-slate-400">{buoi.dangs.length} dạng</div>
        </div>
        {ganNgay ? (
          <div className="flex flex-wrap items-center gap-2">
            {/* Số của LỚP — buổi này là buổi thứ mấy trong lịch học của lớp (khác số buổi bên trái = số của giáo trình gốc). */}
            {sttLop && <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[12px] font-semibold text-indigo-700" title={`Với lớp ${tenLop}, đây là buổi thứ ${sttLop}`}>→ Buổi {sttLop} của lớp</span>}
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[12px] font-medium text-emerald-700">✓ Đã gán · {ganNgay}</span>
            <span className="text-[11px] text-slate-400">{st?.hasGT ? 'GT' : ''}{st?.hasGT && st?.hasBTVN ? ' + ' : ''}{st?.hasBTVN ? 'BTVN' : ''}</span>
            {st?.hasGT && !st?.hasBTVN && (
              <button onClick={() => setOnTapOpen(true)} className="rounded-md bg-violet-600 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-violet-500">+ BTVN / Ôn tập</button>
            )}
            <button onClick={go} disabled={busy || !ngay} title="Gán lại sang ngày khác (tạo bản mới)" className="rounded-md border border-slate-200 px-2 py-1 text-[11px] text-slate-500 hover:border-indigo-300">Gán lại</button>
            <BuoiNgaySelect lopId={lopId} value={ngay} onChange={pickNgay} className="h-7 rounded border border-slate-300 px-1.5 text-[12px]" />
          </div>
        ) : (
          // Un-gán: KHÔNG bày cả list ngày. Hiện thẳng ngày mặc định = buổi gần nhất chưa gán (BTVN làm
          // vào/ gần ngày học). Cần nhảy buổi (bù/ lệch thứ tự) mới bấm "đổi ngày" mở dropdown.
          <div className="flex flex-wrap items-center gap-2">
            {ngay ? (
              <span className="rounded-full bg-violet-50 px-2.5 py-1 text-[12px] font-medium text-violet-700" title="Buổi TKB gần nhất chưa gán — bấm “đổi ngày” nếu muốn ngày khác">
                Gán vào <b>{thuCuaNgay(ngay)} · {ddmmVN(ngay)}</b>
              </span>
            ) : (
              <span className="text-[12px] text-slate-400">{doiNgay ? 'Chọn ngày…' : 'Lớp chưa có buổi trống trong lịch'}</span>
            )}
            <button onClick={() => setDoiNgay((v) => !v)} className="text-[11px] text-slate-400 underline decoration-dotted underline-offset-2 hover:text-indigo-600">đổi ngày</button>
            {doiNgay && <BuoiNgaySelect lopId={lopId} value={ngay} onChange={pickNgay} className="h-7 rounded border border-slate-300 px-1.5 text-[12px]" />}
            <button onClick={go} disabled={busy || !ngay} className="rounded-md bg-violet-600 px-3 py-1 text-[12px] font-medium text-white hover:bg-violet-500 disabled:opacity-40">{busy ? '…' : 'Gán'}</button>
          </div>
        )}
      </div>
      {onTapOpen && lopId && st?.ngay && (
        <OnTapConfirmScreen
          masterId={masterId} buoiId={buoi.marker.id} tenBuoi={tenBuoi} lopId={lopId} tenLop={tenLop} ngay={st.ngay} khoi={khoi} mon={mon} nhanh={nhanh}
          regularBtvn={Object.values(buoi.btvnByMa)}
          onClose={() => setOnTapOpen(false)}
          onConfirmed={() => { setOnTapOpen(false); onBtvnConfirmed() }}
        />
      )}
    </div>
  )
}
