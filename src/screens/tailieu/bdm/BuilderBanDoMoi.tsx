// BUILDER GIÁO TRÌNH THEO BẢN ĐỒ MỚI (spec-builder-ban-do-moi.md · CEO chốt 17/10).
// Buổi → NHÓM bài (chọn cả nhóm hoặc dạng bài lẻ từ nhiều nhóm) → DẠNG BÀI (lý thuyết · ví dụ · bài luyện) · BTVN theo NHÓM.
// Không còn chuyên đề trong thẻ buổi / bản in (A3). Khung giống builder cũ: thanh trên · cây trái · thẻ buổi · tự lưu.
// Mọi đặt buổi / gợi ý câu ở DB (fn_tl_bdm_*); sau mỗi thao tác VÁ đúng buổi/phần đó tại chỗ, không tải lại cả giáo trình.
// In / xem trước: PrintView chung (tự nhận ban_do='moi', in theo A3). Gán lớp + BTVN/ôn tập: GanLopBdm (riêng, không
// dùng TrichPanel/OnTapConfirmScreen của builder cũ).
import { useEffect, useMemo, useState } from 'react'
import { addBuoi, listBuoiTaiLieu, listTaiLieu, updatePhan, updateTaiLieu, fetchCausCuaTaiLieu, copyBuoiBdm, DEFAULT_BTVN_LINES, anhPhaiCua, type CauHinh, type TaiLieu } from '../../../lib/tailieu'
import { listLop, type Lop } from '../../../lib/nhansu'
import {
  noiDung, datBuoi, datCau, goiY, datCoPhan, xoaBuoi, cauCuaBuoi, loiDoc, SO_LUYEN_MAC_DINH, SO_BTVN_MAC_DINH, SO_LUI_MAC_DINH,
  btvnKhung, datCauLui, boPhanLui, luiGoiY, luiGoiYBuoi, type KhungBtvn, type KhungLui, type KhungO,
  type NoiDung, type NdBuoi, type NdNhom, type ChonBuoi, type NdVanBan,
} from '../../../lib/tailieuBdm'
import MucVanBan from './MucVanBan'
import { demViDu } from '../../../lib/lythuyetBlocks'
import { LOAI_CAU, khucY, deCuaY, type CauHoi } from '../../../lib/kho/api'
import type { CheDoHinh } from '../../../lib/kho/hinhGiaoTrinh'
import { MathText, DeY, Shell, Field, inp, TenCT } from '../../kho/ui'
import { AnhMmEditCtx } from '../anhMmCtx'
import { ColSel, MaCau, AnhXem, AnhMmCtl, CheDoHinhBtn, ApplyLinesAll, MAU_PRESET } from '../TaiLieuBuilder'
import BoChonNhom from './BoChonNhom'
import ChonCauBdm from './ChonCauBdm'
import PrintView from '../PrintView'
import GanLopBdm from './GanLopBdm'
import { useStore } from '../../../store/useStore'
import { bdmCuaMon, nhanhCayChon } from '../../../lib/kho/banDoMoi'
import { ngayBuoi, THU, ddmm, tuDate } from '../../../lib/giaoTrinhTuan'

const loaiLabel = (v: string) => LOAI_CAU.find((x) => x.value === v)?.label ?? v
const filterKey = (id: string) => `tlb_buoi_${id}`   // buổi đang soạn — tiện ích riêng mỗi máy (như builder cũ)
const chonCuaBuoi = (b: NdBuoi): ChonBuoi => b.nhom.map((n) => ({ nhom: n.id, dang_bai: n.dang_bai.map((d) => d.id) }))

// Phần đang mở popup chọn câu
type MoChonCau = { buoi: NdBuoi; nhom: NdNhom; phanId: string; caus: string[]; uuTien: string | null }

// laChuyenDe (Thùy 21/10): tài liệu CHUYÊN ĐỀ — cùng builder, KHÔNG đi với lớp (ẩn Gán lớp), đơn vị gọi là "Phần" thay "Buổi".
// Thùy 13/11: Trên lớp / BTVN là HAI CHẾ ĐỘ XEM chuyển qua lại (trước đây xen kẽ trong cùng thẻ nhóm ⇒ khó theo dõi tài liệu).
// Nhớ ở mức module: rời builder rồi quay lại vẫn đúng chế độ đang xem.
type CheXem = 'lop' | 'btvn'
let NHO_CHE_XEM: CheXem = 'lop'

export default function BuilderBanDoMoi({ id, onClose, laChuyenDe = false }: { id: string; onClose: () => void; laChuyenDe?: boolean }) {
  const NHAN = laChuyenDe ? 'Phần' : 'Buổi', nhan = NHAN.toLowerCase()
  const [nd, setNd] = useState<NoiDung | null>(null)
  const [cauMap, setCauMap] = useState<Map<string, CauHoi>>(new Map())
  const [ten, setTen] = useState('')
  const [ch, setCh] = useState<CauHinh>({})
  const [buoiList, setBuoiList] = useState<{ id: string; tieu_de: string | null; thu_tu: number }[]>([])
  const [filterBuoi, setFilterBuoi] = useState<string>('all')
  const [err, setErr] = useState<string | null>(null)
  const [bao, setBao] = useState<string | null>(null)      // lỗi thao tác (không chặn màn)
  const [saved, setSaved] = useState(false)
  const [boChon, setBoChon] = useState<NdBuoi | null>(null)
  const [chonCau, setChonCau] = useState<MoChonCau | null>(null)
  const [inAll, setInAll] = useState(false)                 // 🖨 Xem / Xuất PDF cả giáo trình
  const [xemBuoi, setXemBuoi] = useState<string | null>(null) // 👁 Xem nhanh bản in 1 buổi
  const [ganLop, setGanLop] = useState(false)                  // ⬇ Gán lớp (trích buổi → tài liệu của lớp)
  const [copyBuoi, setCopyBuoi] = useState(false)              // 📥 Copy buổi từ giáo trình lớp khác (Thùy 28/10)
  const [cheXem, setCheXemState] = useState<CheXem>(laChuyenDe ? 'lop' : NHO_CHE_XEM)
  const setCheXem = (v: CheXem) => { NHO_CHE_XEM = v; setCheXemState(v) }
  // BTVN 3 phần (Thùy 13/11): khung luyện lại của cả giáo trình — chỉ nạp khi đang ở chế độ BTVN, hỏi lại sau mỗi thao tác (1 RPC, không xoá màn).
  const [khung, setKhung] = useState<KhungBtvn | null>(null)
  const [chonLui, setChonLui] = useState<{ buoi: NdBuoi; lui: KhungLui; o: KhungO } | null>(null)
  const [tlLopId, setTlLopId] = useState<string | null>(null)  // lop_id của giáo trình (RPC noi_dung chưa trả; fetch riêng)
  // Giáo trình tuần (spec-giao-trinh-tuan, Thùy 16/11): buổi nào đã lên kế hoạch cho ca nào — cùng dòng với màn tuần ở Phòng trưởng khối.
  const [ngayKeHoach, setNgayKeHoach] = useState<Map<string, string>>(new Map())
  const markSaved = () => setSaved(true)
  useEffect(() => { if (!saved) return; const t = setTimeout(() => setSaved(false), 2000); return () => clearTimeout(t) }, [saved])

  const tl = nd ? { mon: nd.tai_lieu.mon, nhanh: nd.tai_lieu.nhanh, cau_hinh: ch } : null
  const monBdm = bdmCuaMon(nd?.tai_lieu.mon)   // registry môn (Toán · KHTN)
  const nhanhBdm = nhanhCayChon(nd?.tai_lieu.mon, nd?.tai_lieu.nhanh)   // nhánh bản đồ mới của tài liệu (chuyên đề HGT)
  const chiXem = !!nd?.tai_lieu.luu_tru_tu   // bản lưu trữ: chỉ xem (DB cũng chặn ghi)

  // Nạp nội dung câu còn thiếu (theo mã) — chỉ đọc, không tính gì.
  async function napCau(n: NoiDung | { buoi: NdBuoi[]; tai_lieu: NoiDung['tai_lieu'] }, san: Map<string, CauHoi>) {
    const can = [...new Set(n.buoi.flatMap(cauCuaBuoi))].filter((m) => !san.has(m))
    if (!can.length) return
    const rows = await fetchCausCuaTaiLieu({ mon: n.tai_lieu.mon, nhanh: n.tai_lieu.nhanh, cau_hinh: n.tai_lieu.cau_hinh as CauHinh }, can)
    setCauMap((m) => { const x = new Map(m); rows.forEach((c) => x.set(c.ma_cau, c)); return x })
  }
  async function tai(scope: string) {
    const n = await noiDung(id, scope === 'all' ? null : scope)
    setNd(n); setTen(n.tai_lieu.ten); setCh((n.tai_lieu.cau_hinh ?? {}) as CauHinh)
    await napCau(n, cauMap)
  }
  async function chonBuoiLoc(v: string) {
    setFilterBuoi(v)
    if (!laChuyenDe) try { localStorage.setItem(filterKey(id), v) } catch { /* private mode */ }
    await tai(v)
  }
  useEffect(() => {
    (async () => {
      try {
        const list = await listBuoiTaiLieu(id)
        setBuoiList(list)
        // RPC fn_tl_bdm_noi_dung chưa trả lop_id (mig 202610172312) — fetch riêng, nhẹ.
        const { supabase } = await import('../../../lib/supabase')
        const { data: tlRow } = await supabase.from('tai_lieu').select('lop_id').eq('id', id).single()
        setTlLopId(((tlRow as any)?.lop_id as string | null) ?? null)
        if (!laChuyenDe) ngayBuoi(id).then((ds) => setNgayKeHoach(new Map(ds.map((x) => [x.buoi_id, x.ngay])))).catch(() => { /* nhãn phụ — lỗi thì không hiện */ })
        let nho: string | null = null
        // Chuyên đề luôn mở "Tất cả" (Thùy 21/10: nhớ lọc 1 phần ⇒ tưởng thiếu câu); giáo trình nhớ buổi đang soạn như cũ.
        if (!laChuyenDe) try { nho = localStorage.getItem(filterKey(id)) } catch { /* ignore */ }
        const dau = laChuyenDe ? 'all' : nho && (nho === 'all' || list.some((b) => b.id === nho)) ? nho : (list.length ? list[list.length - 1].id : 'all')
        setFilterBuoi(dau)
        await tai(dau)
      } catch (e) { setErr(loiDoc(e)) }
    })()
  }, [id]) // eslint-disable-line

  // ── Vá tại chỗ ──
  function vaBuoi(b: NdBuoi) {
    setNd((p) => p ? { ...p, buoi: p.buoi.map((x) => x.id === b.id ? b : x) } : p)
    if (nd) napCau({ buoi: [b], tai_lieu: nd.tai_lieu }, cauMap)
    markSaved()
  }
  function vaCau(phanId: string, caus: string[]) {
    const sua = <T extends { phan_id: string; caus: string[] } | null>(k: T): T => (k && k.phan_id === phanId ? { ...k, caus } : k)
    setNd((p) => p ? {
      ...p, buoi: p.buoi.map((b) => ({
        ...b, chua_khop: sua(b.chua_khop),
        nhom: b.nhom.map((n) => ({ ...n, chua_phan: sua(n.chua_phan), btvn: sua(n.btvn), dang_bai: n.dang_bai.map((d) => d.phan_id === phanId ? { ...d, caus } : d) })),
      })),
    } : p)
    if (nd) napCau({ buoi: [{ id: '', tieu_de: null, thu_tu: 0, nhom: [], chua_khop: { phan_id: phanId, caus } }], tai_lieu: nd.tai_lieu }, cauMap)
    markSaved()
  }
  function vaCo(phanId: string, patch: { hien_lt?: boolean; hien_vi_du?: boolean }) {
    setNd((p) => p ? {
      ...p, buoi: p.buoi.map((b) => ({
        ...b, nhom: b.nhom.map((n) => ({ ...(n.phan_id === phanId ? { ...n, ...patch } : n), dang_bai: n.dang_bai.map((d) => d.phan_id === phanId ? { ...d, ...patch } : d) })),
      })),
    } : p)
  }
  // Mục văn bản của 1 Phần (chuyên đề): MucVanBan đã ghi DB, ở đây chỉ vá đúng Phần đó.
  const vaVanBan = (buoiId: string, ds: NdVanBan[]) => { setNd((p) => p ? { ...p, buoi: p.buoi.map((b) => b.id === buoiId ? { ...b, van_ban: ds } : b) } : p); markSaved() }
  const lam = async (f: () => Promise<void>) => { setBao(null); try { await f() } catch (e) { setBao(loiDoc(e)) } }

  // ── BTVN 3 phần: nạp khung + chép phần luyện lại vào nd (để né trùng khi gợi ý / chọn câu ở phần khác) ──
  async function napKhung() {
    const k = await btvnKhung(id)
    setKhung(k)
    setNd((p) => {
      if (!p) return p
      return {
        ...p, buoi: p.buoi.map((b) => {
          const kb = k.buoi[b.id]
          return kb ? {
            ...b, on_tap: [
              ...kb.lui.flatMap((l) => l.nhom.filter((o) => o.phan_id).map((o) => ({ phan_id: o.phan_id!, id: o.nhom, ten: o.ten, caus: o.caus, lui_bac: l.bac as number, lui_buoi: l.buoi as string | null }))),
              ...kb.le.map((e) => ({ phan_id: e.phan_id, id: e.nhom, ten: e.ten, caus: e.caus, lui_bac: 1, lui_buoi: null })),
            ],
          } : b
        }),
      }
    })
    // Nạp nội dung câu luyện lại để GV xem được đề (14/11: bản đầu lấy danh sách buổi từ trong updater của setNd — updater chạy SAU ⇒ danh sách rỗng, câu hiện "…").
    // Lấy thẳng từ khung: mọi câu luyện lại của giáo trình (ít), bối cảnh tài liệu từ nd đang có.
    const ms = Object.values(k.buoi).flatMap((kb) => [...kb.lui.flatMap((l) => l.nhom.flatMap((o) => o.caus)), ...kb.le.flatMap((e) => e.caus)])
    if (nd && ms.length) await napCau({ buoi: [{ id: '', tieu_de: null, thu_tu: 0, nhom: [], chua_khop: { phan_id: '', caus: ms } }], tai_lieu: nd.tai_lieu }, cauMap)
  }
  const coNd = !!nd
  useEffect(() => { if (cheXem === 'btvn' && !laChuyenDe && coNd) lam(napKhung) }, [cheXem, coNd, filterBuoi]) // eslint-disable-line
  const luiOp = (f: () => Promise<unknown>) => lam(async () => { await f(); await napKhung(); markSaved() })
  // Đổi chỗ câu luyện lại: vá khung NGAY, ghi nền; lỗi thì trả thứ tự cũ (spec-builder §2.1b)
  const vaLui = (bId: string, luiBuoi: string, nhom: string, caus: string[]) => setKhung((k) => k ? { ...k, buoi: { ...k.buoi, [bId]: { ...k.buoi[bId], lui: k.buoi[bId].lui.map((l) => l.buoi === luiBuoi ? { ...l, nhom: l.nhom.map((o) => o.nhom === nhom ? { ...o, caus } : o) } : l) } } } : k)
  const luiDoiNhanh = (bId: string, luiBuoi: string, nhom: string, caus: string[], cu: string[]) => { vaLui(bId, luiBuoi, nhom, caus); markSaved(); datCauLui(id, bId, luiBuoi, nhom, caus).catch((e) => { vaLui(bId, luiBuoi, nhom, cu); setBao(loiDoc(e)) }) }

  // ── Thao tác ──
  const datChon = (b: NdBuoi, chon: ChonBuoi) => lam(async () => { vaBuoi(await datBuoi(id, b.id, chon)); if (cheXem === 'btvn' && !laChuyenDe) await napKhung() })
  // Đổi chỗ: cập nhật màn NGAY, ghi DB nền; lỗi thì trả lại thứ tự cũ (không chờ RPC mới thấy đổi — Thùy 20/11 "hơi lag")
  const doiNhanh = (phanId: string, caus: string[], cu: string[]) => { vaCau(phanId, caus); datCau(phanId, caus).catch((e) => { vaCau(phanId, cu); setBao(loiDoc(e)) }) }
  const ghiCau = (phanId: string, caus: string[]) => lam(async () => { await datCau(phanId, caus); vaCau(phanId, caus) })
  const batCo = (phanId: string, patch: { hien_lt?: boolean; hien_vi_du?: boolean }) => lam(async () => {
    vaCo(phanId, patch); markSaved()
    try { await datCoPhan(phanId, patch) } catch (e) { vaCo(phanId, Object.fromEntries(Object.entries(patch).map(([k, v]) => [k, !v]))); throw e }
  })
  async function saveTen() { if (nd && ten.trim() && ten.trim() !== nd.tai_lieu.ten) await lam(async () => { await updateTaiLieu(id, { ten: ten.trim() }); setNd((p) => p ? { ...p, tai_lieu: { ...p.tai_lieu, ten: ten.trim() } } : p); markSaved() }) }
  const saveCh = (patch: Partial<CauHinh>) => lam(async () => { const next = { ...ch, ...patch }; setCh(next); await updateTaiLieu(id, { cau_hinh: next }); markSaved() })
  const onAnhMm = (maCau: string, v: { pct: number; mm: number } | null) => {
    const mm = { ...(ch.anhMmByCau ?? {}) }, pct = { ...(ch.anhPctByCau ?? {}) }
    if (v && v.mm > 0) { mm[maCau] = v.mm; pct[maCau] = v.pct } else { delete mm[maCau]; delete pct[maCau] }
    saveCh({ anhMmByCau: mm, anhPctByCau: pct })
  }
  const cauHinhCau = {
    lines: ch.btvnLinesByCau ?? {}, cols: ch.colByCau ?? {}, cheDo: ch.hinhCheDoByCau ?? {},
    onLine: (m: string, n: number) => saveCh({ btvnLinesByCau: { ...(ch.btvnLinesByCau ?? {}), [m]: n } }),
    onLineAll: (ms: string[], n: number) => { const x = { ...(ch.btvnLinesByCau ?? {}) }; ms.forEach((m) => { x[m] = n }); saveCh({ btvnLinesByCau: x }) },
    onCol: (m: string, n: number) => saveCh({ colByCau: { ...(ch.colByCau ?? {}), [m]: n } }),
    onCheDo: (m: string, v: CheDoHinh) => saveCh({ hinhCheDoByCau: { ...(ch.hinhCheDoByCau ?? {}), [m]: v } }),
  }
  async function themBuoi() {
    await lam(async () => {
      await addBuoi(id, NHAN)
      const list = await listBuoiTaiLieu(id); setBuoiList(list)
      await chonBuoiLoc(list.length ? list[list.length - 1].id : 'all'); markSaved()
    })
  }
  async function boBuoi(b: NdBuoi) {
    if (!confirm(`Xoá "${b.tieu_de ?? nhan}" (gồm mọi nhóm, dạng bài, BTVN và câu đã chọn của ${nhan})?`)) return
    await lam(async () => {
      await xoaBuoi(b.id)
      const list = await listBuoiTaiLieu(id); setBuoiList(list)
      await chonBuoiLoc(filterBuoi === b.id ? (list.length ? list[list.length - 1].id : 'all') : filterBuoi); markSaved()
    })
  }
  const doiTenBuoi = (b: NdBuoi, t: string) => lam(async () => {
    await updatePhan(b.id, { tieu_de: t })
    setNd((p) => p ? { ...p, buoi: p.buoi.map((x) => x.id === b.id ? { ...x, tieu_de: t } : x) } : p)
    setBuoiList((l) => l.map((x) => x.id === b.id ? { ...x, tieu_de: t } : x)); markSaved()
  })
  // Gợi ý lại câu cho 1 phần: né câu của các phần khác trong buổi.
  const goiYLai = (b: NdBuoi, n: NdNhom, phanId: string, dangBai: string[] | null, so: Record<string, number>, hienCo: string[]) => lam(async () => {
    const tru = cauCuaBuoi(b).filter((m) => !hienCo.includes(m))
    const ds = await goiY(n.id, dangBai, so, tru)
    await datCau(phanId, ds); vaCau(phanId, ds)
  })

  const jump = (pid: string) => document.getElementById('p-' + pid)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const sel = 'h-8 rounded-md border border-slate-300 bg-white px-2 text-[13px] outline-none focus:border-indigo-500'

  if (err) return <div className="p-8 text-sm text-rose-600">Lỗi: {err}</div>
  if (!nd || !tl) return <div className="p-8 text-sm text-slate-400">Đang tải…</div>

  return (
    <AnhMmEditCtx.Provider value={{ mm: ch.anhMmByCau ?? {}, pct: ch.anhPctByCau ?? {}, set: onAnhMm, baChe: false, phai: anhPhaiCua(ch, nd.tai_lieu.nhanh), setPhai: (m, v) => saveCh({ anhPhaiByCau: { ...(ch.anhPhaiByCau ?? {}), [m]: v } }) }}>
      <div className="flex h-full flex-col bg-[#fafafb]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-slate-200 bg-white px-5 py-2.5">
          {/* Như builder cũ: điểm "xong 1 lượt sửa" DUY NHẤT là lúc đóng ⇒ xếp hàng làm link PDF ở đây (không mỗi lần tự lưu). */}
          <button onClick={() => { if (!chiXem) useStore.getState().enqueueLinkGen(id, 'giao_trinh'); onClose() }} className="text-[13px] font-medium text-slate-400 hover:text-indigo-600">← Thư viện</button>
          <input value={ten} disabled={chiXem} onChange={(e) => setTen(e.target.value)} onBlur={saveTen} className={`${inp} h-9 min-w-[180px] max-w-[420px] flex-1 font-semibold`} placeholder={laChuyenDe ? 'Tên chuyên đề' : 'Tên giáo trình'} />
          <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700" title="Theo bản đồ kiến thức mới (nhóm bài · dạng bài)">🆕 {laChuyenDe ? 'Chuyên đề · ' : ''}Bản đồ mới</span>
          {chiXem && <span className="rounded bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">Bản lưu trữ · chỉ xem</span>}
          <span className="text-[12px] text-slate-400">Khối {nd.tai_lieu.khoi}</span>
          <label className="flex items-center gap-1.5 text-[12px] text-slate-500">
            {NHAN}
            <select value={filterBuoi} onChange={(e) => lam(() => chonBuoiLoc(e.target.value))} className={sel}>
              <option value="all">Tất cả ({buoiList.length})</option>
              {buoiList.map((b) => <option key={b.id} value={b.id}>{b.tieu_de || `${NHAN} ${b.thu_tu + 1}`}</option>)}
            </select>
          </label>
          {/* Thùy 16/11: nút tạo buổi lên THANH TRÊN (trước nằm cuối danh sách buổi, giáo trình dài phải cuộn hết mới thấy), tên "Tạo buổi mới" */}
          {!chiXem && <button onClick={themBuoi} className="shrink-0 whitespace-nowrap rounded-md border border-indigo-300 bg-indigo-50 px-3 py-1.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-100">＋ Tạo {nhan} mới</button>}
          {!chiXem && !laChuyenDe && tlLopId && (
            <button onClick={() => setCopyBuoi(true)} className="shrink-0 whitespace-nowrap rounded-md border border-violet-300 px-3 py-1.5 text-sm font-medium text-violet-700 hover:bg-violet-50" title={`Copy ${nhan} từ giáo trình lớp khác (cùng khối ${nd.tai_lieu.khoi}) — chép độc lập, sau này sửa riêng không ảnh hưởng`}>📥 Lấy {nhan} từ lớp khác</button>
          )}
          {!laChuyenDe && (
            <span className="flex shrink-0 gap-0.5 rounded-lg bg-slate-100 p-0.5" title="Chuyển giữa phần dạy TRÊN LỚP (lý thuyết · ví dụ · bài luyện) và phần BÀI TẬP VỀ NHÀ">
              <button onClick={() => setCheXem('lop')} className={`whitespace-nowrap rounded-md px-3 py-1 text-[12.5px] font-semibold ${cheXem === 'lop' ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>📘 Trên lớp</button>
              <button onClick={() => setCheXem('btvn')} className={`whitespace-nowrap rounded-md px-3 py-1 text-[12.5px] font-semibold ${cheXem === 'btvn' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>📝 BTVN</button>
            </span>
          )}
          <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition ${saved ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}>{saved ? '✓ Đã lưu' : '↻ Tự động lưu'}</span>
          {!chiXem && !laChuyenDe && <button onClick={() => setGanLop(true)} className="ml-auto whitespace-nowrap rounded-md border border-violet-300 px-3 py-1.5 text-sm font-medium text-violet-700 hover:bg-violet-50" title="Gán giáo trình cho 1 lớp → mỗi buổi thành giáo trình buổi + BTVN bám ngày học">⬇ Gán lớp</button>}
          {/* Lý thuyết TOÀN FILE (Thùy 21/10) — cùng cài `inLyThuyet` của builder cũ, PrintView đã đọc. Tắt ⇒ không in lý thuyết nào;
              bật ⇒ theo ô "Lý thuyết" của từng nhóm / dạng bài như cũ. */}
          <label className={`${chiXem || laChuyenDe ? 'ml-auto ' : ''}flex items-center gap-1.5 text-[12px] text-slate-500`} title="Tắt = in cả file KHÔNG kèm lý thuyết (ô Lý thuyết từng nhóm / dạng bài giữ nguyên, bật lại là theo từng ô)">Lý thuyết
            <select value={ch.inLyThuyet === false ? 'khong' : 'co'} disabled={chiXem} onChange={(e) => saveCh({ inLyThuyet: e.target.value === 'co' })} className={sel}>
              <option value="co">Theo từng nhóm / dạng</option><option value="khong">Không in cả file</option>
            </select>
          </label>
          {/* Ví dụ TOÀN FILE (Thùy 24/11) — cùng khuôn ô Lý thuyết; ô Ví dụ từng dạng bài giữ nguyên, bật lại là theo từng ô. */}
          <label className="flex items-center gap-1.5 text-[12px] text-slate-500" title="Tắt = in cả file KHÔNG kèm ví dụ (ô Ví dụ từng dạng bài giữ nguyên, bật lại là theo từng ô)">Ví dụ
            <select value={ch.inViDu === false ? 'khong' : 'co'} disabled={chiXem} onChange={(e) => saveCh({ inViDu: e.target.value === 'co' })} className={sel}>
              <option value="co">Theo từng dạng</option><option value="khong">Không in cả file</option>
            </select>
          </label>
          {/* 1 chạm: không in cả lý thuyết lẫn ví dụ (chỉ còn bài luyện). Đang tắt cả hai ⇒ bấm lại để bật cả hai. */}
          <button disabled={chiXem} onClick={() => { const tat = ch.inLyThuyet === false && ch.inViDu === false; void saveCh({ inLyThuyet: tat, inViDu: tat }) }}
            className={`whitespace-nowrap rounded-md border px-3 py-1.5 text-[12.5px] font-medium disabled:opacity-40 ${ch.inLyThuyet === false && ch.inViDu === false ? 'border-amber-400 bg-amber-50 text-amber-800' : 'border-slate-300 text-slate-600 hover:bg-slate-50'}`}
            title="Không in lý thuyết và ví dụ — chỉ in bài luyện. Bấm lại để in như cũ (theo từng nhóm / dạng).">{ch.inLyThuyet === false && ch.inViDu === false ? '✓ Chỉ in bài luyện' : '🚫 Ẩn lý thuyết + ví dụ'}</button>
          {/* Chuyên đề có mục kiến thức ⇒ cho học sinh đọc trong app HS › Sổ tay kiến thức (chỉ phần mục kiến thức; lớp ≤ lớp em). Tắt là ẩn ngay. */}
          {laChuyenDe && (
            <label className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[12.5px] text-slate-600" title="Bật: học sinh từ khối này trở lên thấy các MỤC KIẾN THỨC của chuyên đề trong app học sinh › Sổ tay kiến thức. Bài tập không hiện.">
              <input type="checkbox" checked={ch.hienHS === true} disabled={chiXem} onChange={(e) => saveCh({ hienHS: e.target.checked })} />📱 Hiện trên app học sinh
            </label>
          )}
          <button onClick={() => setInAll(true)} className={`whitespace-nowrap rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-500`}>🖨 Xem / Xuất PDF</button>
          {!chiXem && (
            <label className="flex items-center gap-1.5 text-[12px] text-slate-500">Màu
              <span className="flex gap-1">{MAU_PRESET.map(([c, n]) => (
                <button key={c} title={n} onClick={() => saveCh({ mau: c })} className={`h-6 w-6 rounded-full border-2 ${(ch.mau ?? '#E91E8C') === c ? 'border-slate-800' : 'border-white shadow'}`} style={{ background: c }} />
              ))}</span>
            </label>
          )}
        </div>
        {bao && (
          <div className="flex items-center gap-2 border-b border-rose-200 bg-rose-50 px-5 py-2 text-[13px] text-rose-700">
            <span>⚠ {bao}</span>
            <button onClick={() => setBao(null)} className="ml-auto text-rose-400 hover:text-rose-700">✕</button>
          </div>
        )}

        <div className="grid min-h-0 flex-1 grid-cols-[270px_1fr] overflow-hidden">
          <aside className="min-h-0 overflow-auto border-r border-slate-200 bg-white p-3">
            <CayTrai nd={nd} ten={ten} nhan={nhan} onJump={jump} />
          </aside>
          <div className="min-h-0 overflow-auto p-5">
            <div className="mx-auto max-w-[900px] space-y-4">
              {nd.buoi.length === 0 && <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-[13px] text-slate-400">Chưa có {nhan} nào. Bấm “＋ Tạo {nhan} mới” ở thanh trên để bắt đầu.</div>}
              {nd.buoi.map((b) => (
                <div key={b.id} className="rounded-xl border border-slate-200 bg-white">
                  <div id={`p-${b.id}`} className="scroll-mt-3 flex items-center gap-2 rounded-t-xl border-b border-slate-100 bg-indigo-50/50 px-4 py-2.5">
                    <span className="text-[14px]">🗓️</span>
                    <input defaultValue={b.tieu_de ?? ''} disabled={chiXem} onBlur={(e) => { const v = e.target.value.trim(); if (v && v !== b.tieu_de) doiTenBuoi(b, v) }}
                      className="w-[220px] rounded-md border border-transparent bg-transparent px-1.5 py-1 text-[15px] font-bold text-indigo-800 outline-none hover:border-slate-200 focus:border-indigo-400 focus:bg-white" />
                    <span className="text-[12px] text-slate-400">{(b.van_ban?.length ?? 0) > 0 ? `${b.van_ban!.length} mục kiến thức · ` : ''}{b.nhom.length} nhóm · {b.nhom.reduce((s, n) => s + n.dang_bai.length, 0)} dạng bài</span>
                    {ngayKeHoach.get(b.id) && <span title="Giáo trình tuần: buổi này đã lên kế hoạch cho ca của lớp ngày này (sửa nhóm / dạng ở đây là sửa luôn kế hoạch)" className="shrink-0 rounded-full bg-blue-100 px-2 py-0.5 text-[11.5px] font-semibold text-blue-700">📅 {THU[(tuDate(ngayKeHoach.get(b.id)!).getDay() + 6) % 7]} {ddmm(ngayKeHoach.get(b.id)!)}</span>}
                    <button onClick={() => setXemBuoi(b.id)} title={`Xem nhanh bản in CHỈ ${nhan} này`} className="ml-auto shrink-0 whitespace-nowrap rounded-md border border-indigo-200 bg-white px-2.5 py-1 text-[12px] font-medium text-indigo-600 hover:bg-indigo-50">👁 Xem {nhan}</button>
                    {!chiXem && <button onClick={() => setBoChon(b)} className="shrink-0 whitespace-nowrap rounded-md bg-indigo-600 px-2.5 py-1 text-[12px] font-medium text-white hover:bg-indigo-500">+ Chọn nhóm / dạng bài</button>}
                    {!chiXem && <button onClick={() => boBuoi(b)} title={`Xoá ${nhan}`} className="rounded border border-slate-200 px-1.5 py-1 text-[12px] text-slate-400 hover:border-rose-300 hover:text-rose-600">✕</button>}
                  </div>
                  <div className="space-y-4 p-4">
                    {/* Chuyên đề: MỤC KIẾN THỨC (văn bản) đứng trước các nhóm bài — Thùy 02/12, sổ tay kiến thức */}
                    {laChuyenDe && <MucVanBan buoiId={b.id} ds={b.van_ban ?? []} chiXem={chiXem} onDoi={(ds) => vaVanBan(b.id, ds)}
                      cauTruoc={nd.buoi.slice(0, nd.buoi.findIndex((x) => x.id === b.id)).reduce((s, x) => s + (x.van_ban ?? []).reduce((t, v) => t + demViDu(v.noi_dung), 0), 0)} />}
                    {b.nhom.length === 0 && !(laChuyenDe && (b.van_ban?.length ?? 0) > 0) && <div className="text-[12px] italic text-slate-400">Chưa có nhóm — bấm “+ Chọn nhóm / dạng bài”{laChuyenDe ? ', hoặc “＋ Thêm mục kiến thức” để soạn lý thuyết' : ''}.</div>}
                    {cheXem === 'btvn' && !laChuyenDe && b.nhom.length > 0 && <div className="text-[12px] font-bold uppercase tracking-wide text-orange-600">① Bài của buổi này</div>}
                    {b.nhom.map((n, i) => (
                      <NhomCard key={n.phan_id} n={n} chiXem={chiXem} cauMap={cauMap} cfg={cauHinhCau} laChuyenDe={laChuyenDe} cheXem={cheXem}
                        canUp={i > 0} canDown={i < b.nhom.length - 1}
                        onMove={(dir) => { const c = chonCuaBuoi(b); const j = i + dir; [c[i], c[j]] = [c[j], c[i]]; datChon(b, c) }}
                        onBoNhom={() => datChon(b, chonCuaBuoi(b).filter((x) => x.nhom !== n.id))}
                        onDoiDangBai={(ds) => datChon(b, chonCuaBuoi(b).map((x) => x.nhom === n.id ? { ...x, dang_bai: ds } : x))}
                        onCo={batCo}
                        onXoaCau={(phanId, caus, m) => ghiCau(phanId, caus.filter((x) => x !== m))}
                        onDoiCau={(phanId, caus, cu) => doiNhanh(phanId, caus, cu)}
                        onGoiY={(phanId, dangBai, so, hienCo) => goiYLai(b, n, phanId, dangBai, so, hienCo)}
                        onChonCau={(phanId, caus, uuTien) => setChonCau({ buoi: b, nhom: n, phanId, caus, uuTien })} />
                    ))}
                    {cheXem === 'btvn' && !laChuyenDe && (
                      <BtvnLui kb={khung?.buoi[b.id]} chiXem={chiXem} cauMap={cauMap} cfg={cauHinhCau}
                        onGoiYBuoi={() => luiOp(async () => { const n = await luiGoiYBuoi(id, b.id); if (!n) throw new Error('Không gợi ý được ô nào — các nhóm buổi trước đã hết câu chưa dùng trong giáo trình.') })}
                        onGoiY={(l, o, so) => luiOp(async () => { const ds = await luiGoiY(id, b.id, l.buoi, o.nhom, so); if (!ds.length) throw new Error('Nhóm này hết câu khác chưa dùng trong giáo trình.') })}
                        onXoa={(l, o, m) => luiOp(() => datCauLui(id, b.id, l.buoi, o.nhom, o.caus.filter((x) => x !== m)))}
                        onDoi={(l, o, ds) => luiDoiNhanh(b.id, l.buoi, o.nhom, ds, o.caus)}
                        onChon={(l, o) => setChonLui({ buoi: b, lui: l, o })}
                        onBoLe={(phanId) => luiOp(() => boPhanLui(phanId))} />
                    )}
                    {b.chua_khop && cheXem === 'lop' && (
                      <KhoiCau tieuDe="⚠ Câu chưa khớp bản đồ mới" mau="amber" caus={b.chua_khop.caus} cauMap={cauMap} cfg={cauHinhCau} chiXem={chiXem}
                        onXoa={(m) => ghiCau(b.chua_khop!.phan_id, b.chua_khop!.caus.filter((x) => x !== m))} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {boChon && (
          <BoChonNhom khoi={nd.tai_lieu.khoi} nhanh={nhanhBdm} daChon={chonCuaBuoi(boChon)} onClose={() => setBoChon(null)}
            onConfirm={async (c) => { vaBuoi(await datBuoi(id, boChon.id, c)); setBoChon(null) }} />
        )}
        {chonCau && (
          <ChonCauBdm hienTest={!!monBdm?.khoTest} tl={tl} nhomId={chonCau.nhom.id} uuTien={chonCau.uuTien} selected={chonCau.caus} coKhoLop={monBdm?.khoLop ?? false}
            macDinh={chonCau.nhom.btvn?.phan_id === chonCau.phanId ? 'luyen' : 'lop'}
            khoa={cauCuaBuoi(chonCau.buoi).filter((m) => !chonCau.caus.includes(m))}
            onClose={() => setChonCau(null)}
            onConfirm={async (ms) => { await datCau(chonCau.phanId, ms); vaCau(chonCau.phanId, ms); setChonCau(null) }} />
        )}
        {chonLui && (
          <ChonCauBdm hienTest={!!monBdm?.khoTest} tl={tl} nhomId={chonLui.o.nhom} uuTien={null} selected={chonLui.o.caus} coKhoLop={false} macDinh="luyen"
            khoa={[...(khung?.tru ?? []), ...cauCuaBuoi(chonLui.buoi)].filter((m) => !chonLui.o.caus.includes(m))}
            onClose={() => setChonLui(null)}
            onConfirm={async (ms) => { await datCauLui(id, chonLui.buoi.id, chonLui.lui.buoi, chonLui.o.nhom, ms); setChonLui(null); await napKhung(); markSaved() }} />
        )}
        {inAll && <PrintView id={id} onClose={() => setInAll(false)} />}
        {xemBuoi && <PrintView id={id} onlyBuoiId={xemBuoi} onClose={() => setXemBuoi(null)} />}
        {ganLop && <GanLopBdm masterId={id} khoi={nd.tai_lieu.khoi} tl={tl} onClose={() => setGanLop(false)} />}
        {copyBuoi && (
          <CopyBuoiModal tlId={id} tlLopId={tlLopId} khoi={nd.tai_lieu.khoi} mon={nd.tai_lieu.mon} nhanh={nd.tai_lieu.nhanh}
            onClose={() => setCopyBuoi(false)}
            onDone={async (r) => {
              setCopyBuoi(false); setBao(null)
              await lam(async () => {
                const list = await listBuoiTaiLieu(id); setBuoiList(list)
                await chonBuoiLoc(r.buoiMoiId); markSaved()
              })
            }} />
        )}
      </div>
    </AnhMmEditCtx.Provider>
  )
}

// ── Cấu hình in theo câu (dùng lại control của builder cũ, khoá theo mã câu) ──
export type CfgCau = {
  lines: Record<string, number>; cols: Record<string, number>; cheDo: Record<string, CheDoHinh>
  onLine: (m: string, n: number) => void; onLineAll: (ms: string[], n: number) => void
  onCol: (m: string, n: number) => void; onCheDo: (m: string, v: CheDoHinh) => void
}

// ── 1 NHÓM trong buổi: LT nhóm → dạng bài (LT · ví dụ · bài luyện) → chưa phân → BTVN nhóm ──
// Chuyên đề (Thùy 21/10): không phải giáo trình — KHÔNG có trên lớp / về nhà ⇒ ẩn khối BTVN, câu gọi chung "Bài tập".
function NhomCard({ n, chiXem, cauMap, cfg, laChuyenDe = false, cheXem, canUp, canDown, onMove, onBoNhom, onDoiDangBai, onCo, onXoaCau, onDoiCau, onGoiY, onChonCau }: {
  n: NdNhom; chiXem: boolean; cauMap: Map<string, CauHoi>; cfg: CfgCau; laChuyenDe?: boolean; cheXem: CheXem; canUp: boolean; canDown: boolean
  onMove: (dir: -1 | 1) => void; onBoNhom: () => void; onDoiDangBai: (ds: string[]) => void
  onCo: (phanId: string, patch: { hien_lt?: boolean; hien_vi_du?: boolean }) => void
  onXoaCau: (phanId: string, caus: string[], m: string) => void
  onDoiCau: (phanId: string, caus: string[], cu: string[]) => void
  onGoiY: (phanId: string, dangBai: string[] | null, so: Record<string, number>, hienCo: string[]) => void
  onChonCau: (phanId: string, caus: string[], uuTien: string | null) => void
}) {
  const ids = n.dang_bai.map((d) => d.id)
  const doiCho = (i: number, j: number) => { const x = [...ids]; [x[i], x[j]] = [x[j], x[i]]; onDoiDangBai(x) }
  const coLt = !!(n.ly_thuyet?.trim() || n.ly_thuyet_file_url)
  const BAI = laChuyenDe ? '📘 Bài tập' : '📘 Bài luyện'
  const xemBtvn = cheXem === 'btvn' && !laChuyenDe   // chế độ BTVN: chỉ khối BTVN của nhóm; Trên lớp: dạng bài + câu chưa phân
  return (
    <div id={`p-${n.phan_id}`} className={`scroll-mt-3 overflow-hidden rounded-xl border ${xemBtvn ? 'border-orange-200' : 'border-indigo-200'}`}>
      <div className={`flex items-center gap-2 px-3 py-2 text-white ${xemBtvn ? 'bg-orange-500' : 'bg-indigo-600'}`}>
        {!chiXem && (
          <span className="flex shrink-0 flex-col leading-none" title="Đổi thứ tự nhóm trong buổi">
            <button onClick={() => onMove(-1)} disabled={!canUp} className="text-[10px] text-white/70 hover:text-white disabled:opacity-25">▲</button>
            <button onClick={() => onMove(1)} disabled={!canDown} className="text-[10px] text-white/70 hover:text-white disabled:opacity-25">▼</button>
          </span>
        )}
        <span className="text-[14px] font-semibold">Nhóm {n.stt}: {n.ten != null ? <TenCT ten={n.ten} /> : <i className="font-normal opacity-80">(đã xoá khỏi bản đồ)</i>}</span>
        {xemBtvn && <span className="ml-auto shrink-0 text-[11px] text-white/90">{n.dang_bai.length} dạng bài · {n.btvn?.caus.length ?? 0} câu BTVN</span>}
        <label className={`${xemBtvn ? 'hidden' : 'ml-auto flex'} shrink-0 items-center gap-1.5 text-[11px] text-white/90`} title="In lý thuyết của nhóm">
          <input type="checkbox" disabled={chiXem} checked={n.hien_lt} onChange={(e) => onCo(n.phan_id, { hien_lt: e.target.checked })} /> Lý thuyết nhóm
        </label>
        <span className={`${xemBtvn ? 'hidden ' : ''}shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-medium ${coLt ? 'bg-white/20' : 'bg-amber-300 text-amber-900'}`}>{coLt ? 'có lý thuyết' : 'chưa có lý thuyết'}</span>
        {!chiXem && <button onClick={onBoNhom} title="Bỏ nhóm khỏi buổi" className="shrink-0 text-[12px] text-white/70 hover:text-white">✕</button>}
      </div>
      <div className="space-y-3 bg-white p-3">
        {!xemBtvn && n.dang_bai.map((d, i) => {
          const coLtD = !!(d.ly_thuyet?.trim() || d.ly_thuyet_file_url), coVd = !!(d.vi_du?.trim() || d.vi_du_file_url)
          return (
            <div key={d.phan_id} id={`p-${d.phan_id}`} className="scroll-mt-3 rounded-lg border border-slate-200">
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 px-3 py-2">
                {!chiXem && (
                  <span className="flex shrink-0 flex-col leading-none" title="Đổi thứ tự dạng bài">
                    <button onClick={() => doiCho(i, i - 1)} disabled={i === 0} className="text-[10px] text-slate-400 hover:text-indigo-600 disabled:opacity-25">▲</button>
                    <button onClick={() => doiCho(i, i + 1)} disabled={i === n.dang_bai.length - 1} className="text-[10px] text-slate-400 hover:text-indigo-600 disabled:opacity-25">▼</button>
                  </span>
                )}
                <span className="text-[13.5px] font-semibold text-pink-600">Dạng bài {n.stt}.{d.stt}: {d.ten != null ? <TenCT ten={d.ten} /> : <i className="font-normal text-slate-400">(đã xoá khỏi bản đồ)</i>}</span>
                <span className="ml-auto flex shrink-0 items-center gap-3 text-[11px] text-slate-500">
                  <label className="flex items-center gap-1" title={coLtD ? 'In lý thuyết dạng bài' : 'Dạng bài chưa có lý thuyết'}>
                    <input type="checkbox" disabled={chiXem} checked={d.hien_lt} onChange={(e) => onCo(d.phan_id, { hien_lt: e.target.checked })} />
                    <span className={coLtD ? '' : 'text-amber-600'}>Lý thuyết{coLtD ? '' : ' (trống)'}</span>
                  </label>
                  <label className="flex items-center gap-1" title={coVd ? 'In ví dụ' : 'Dạng bài chưa có ví dụ'}>
                    <input type="checkbox" disabled={chiXem} checked={d.hien_vi_du} onChange={(e) => onCo(d.phan_id, { hien_vi_du: e.target.checked })} />
                    <span className={coVd ? '' : 'text-amber-600'}>Ví dụ{coVd ? '' : ' (trống)'}</span>
                  </label>
                  {!chiXem && <button onClick={() => onDoiDangBai(ids.filter((x) => x !== d.id))} title="Bỏ dạng bài khỏi buổi" className="text-[12px] text-slate-400 hover:text-rose-600">✕</button>}
                </span>
              </div>
              <KhoiCau tieuDe={BAI} mau="sky" caus={d.caus} cauMap={cauMap} cfg={cfg} chiXem={chiXem} soMacDinh={SO_LUYEN_MAC_DINH}
                onXoa={(m) => onXoaCau(d.phan_id, d.caus, m)} onDoi={(ds) => onDoiCau(d.phan_id, ds, d.caus)}
                onGoiY={(so) => onGoiY(d.phan_id, [d.id], so, d.caus)}
                onChonCau={() => onChonCau(d.phan_id, d.caus, d.id)} />
            </div>
          )
        })}
        {!xemBtvn && n.chua_phan && (
          <div className="rounded-lg border border-slate-200">
            <KhoiCau tieuDe={n.dang_bai.length ? `${BAI} · câu chưa phân dạng bài` : `${BAI} (nhóm chưa chia dạng bài)`} mau="sky" caus={n.chua_phan.caus} cauMap={cauMap} cfg={cfg} chiXem={chiXem}
              soMacDinh={n.dang_bai.length ? undefined : { trac_nghiem: 3, tra_loi_ngan: 2, tu_luan: 1 }}
              onXoa={(m) => onXoaCau(n.chua_phan!.phan_id, n.chua_phan!.caus, m)} onDoi={(ds) => onDoiCau(n.chua_phan!.phan_id, ds, n.chua_phan!.caus)}
              onGoiY={n.dang_bai.length ? undefined : (so) => onGoiY(n.chua_phan!.phan_id, null, so, n.chua_phan!.caus)}
              onChonCau={() => onChonCau(n.chua_phan!.phan_id, n.chua_phan!.caus, null)} />
          </div>
        )}
        {xemBtvn && !n.btvn && <div className="text-[12px] italic text-slate-400">Nhóm này chưa có khối BTVN.</div>}
        {xemBtvn && n.btvn && (
          <div className="rounded-lg border border-orange-200 bg-orange-50/30">
            <KhoiCau tieuDe="📝 BTVN của nhóm" mau="orange" btvn caus={n.btvn.caus} cauMap={cauMap} cfg={cfg} chiXem={chiXem} soMacDinh={SO_BTVN_MAC_DINH}
              onXoa={(m) => onXoaCau(n.btvn!.phan_id, n.btvn!.caus, m)} onDoi={(ds) => onDoiCau(n.btvn!.phan_id, ds, n.btvn!.caus)}
              onGoiY={(so) => onGoiY(n.btvn!.phan_id, n.dang_bai.length ? ids : null, so, n.btvn!.caus)}
              onChonCau={() => onChonCau(n.btvn!.phan_id, n.btvn!.caus, null)} />
          </div>
        )}
      </div>
    </div>
  )
}

// ── BTVN 3 phần (Thùy 13/11): ② luyện lại BUỔI TRƯỚC · ③ luyện lại BUỔI TRƯỚC NỮA — bày sẵn nhóm của buổi đó, GV Gợi ý / Chọn câu ──
// Số câu mặc định 3 · 2 (cùng 5 câu của buổi này = 5–3–2) chỉ là gợi ý: GV đổi số từng loại rồi ↻ Gợi ý, hoặc ✎ Chọn câu.
function BtvnLui({ kb, chiXem, cauMap, cfg, onGoiYBuoi, onGoiY, onXoa, onDoi, onChon, onBoLe }: {
  kb: KhungBtvn['buoi'][string] | undefined; chiXem: boolean; cauMap: Map<string, CauHoi>; cfg: CfgCau
  onGoiYBuoi: () => void
  onGoiY: (l: KhungLui, o: KhungO, so: Record<string, number>) => void
  onXoa: (l: KhungLui, o: KhungO, m: string) => void
  onDoi: (l: KhungLui, o: KhungO, caus: string[]) => void
  onChon: (l: KhungLui, o: KhungO) => void
  onBoLe: (phanId: string) => void
}) {
  if (!kb) return <div className="text-[12px] italic text-slate-400">Đang tải phần luyện lại…</div>
  const conTrong = kb.lui.some((l) => l.nhom.some((o) => !o.caus.length))
  return (
    <>
      {kb.lui.length === 0 && kb.le.length === 0 && <div className="rounded-lg border border-dashed border-slate-300 p-3 text-center text-[12px] italic text-slate-400">Chưa có buổi nào đứng trước (trong giáo trình này lẫn các buổi lớp đã được gán) — buổi này không có phần luyện lại.</div>}
      {!chiXem && conTrong && (
        <button onClick={onGoiYBuoi} className="w-full rounded-lg border border-dashed border-amber-300 bg-amber-50/60 py-2 text-[12.5px] font-medium text-amber-800 hover:bg-amber-50" title="Điền các ô còn trống: 3 câu / nhóm của buổi trước · 2 câu / nhóm của buổi trước nữa">⚡ Gợi ý cả phần luyện lại (buổi trước 3 câu · buổi trước nữa 2 câu mỗi nhóm)</button>
      )}
      {kb.lui.map((l) => (
        <div key={l.buoi} className="overflow-hidden rounded-xl border border-amber-200">
          <div className="flex items-center gap-2 bg-amber-500 px-3 py-2 text-white">
            <span className="text-[14px] font-semibold">{l.bac === 1 ? '② Luyện lại buổi trước' : '③ Luyện lại buổi trước nữa'} · {l.tieu_de ?? 'Buổi'}{l.ngay ? ` (lớp học ${l.ngay.split('-').reverse().slice(0, 2).join('/')} · giáo trình khác)` : ''}</span>
            <span className="ml-auto shrink-0 text-[11px] text-white/90">{l.nhom.length} nhóm · {l.nhom.flatMap((o) => o.caus).length} câu</span>
          </div>
          <div className="space-y-3 bg-white p-3">
            {l.nhom.map((o) => (
              <div key={o.nhom} className="rounded-lg border border-amber-200 bg-amber-50/30">
                <KhoiCau tieuDe={`${o.ten ?? o.nhom}${o.dang_bai.length ? ` · ${o.dang_bai.length} dạng bài` : ''}`} mau="amber" btvn caus={o.caus} cauMap={cauMap} cfg={cfg} chiXem={chiXem} soMacDinh={SO_LUI_MAC_DINH[l.bac]}
                  onXoa={(m) => onXoa(l, o, m)} onDoi={(ds) => onDoi(l, o, ds)} onGoiY={(so) => onGoiY(l, o, so)} onChonCau={() => onChon(l, o)} />
              </div>
            ))}
          </div>
        </div>
      ))}
      {kb.le.length > 0 && (
        <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-3">
          <div className="mb-2 text-[12px] font-semibold text-rose-700">⚠ Phần luyện lại không còn khớp buổi trước (đổi thứ tự buổi / bỏ nhóm) — vẫn đang nằm trong phiếu BTVN của buổi này</div>
          <div className="space-y-2">
            {kb.le.map((e) => (
              <div key={e.phan_id} className="rounded-lg border border-rose-200 bg-white">
                <div className="flex items-center gap-2 px-3 pt-2 text-[12px]">
                  <span className="font-semibold text-slate-700"><TenCT ten={e.ten ?? e.nhom} /> · {e.caus.length} câu</span>
                  {!chiXem && <button onClick={() => onBoLe(e.phan_id)} className="ml-auto rounded-md border border-rose-300 px-2 py-0.5 font-medium text-rose-600 hover:bg-rose-50">Bỏ khỏi phiếu</button>}
                </div>
                <KhoiCau tieuDe="" mau="amber" gon caus={e.caus} cauMap={cauMap} cfg={cfg} chiXem onXoa={() => {}} />
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

// ── 1 khối câu (bài luyện / BTVN / chưa khớp): số lượng theo loại + Gợi ý + Chọn câu + danh sách câu ──
export function KhoiCau({ tieuDe, mau, caus, cauMap, cfg, chiXem, btvn, gon, soMacDinh, onXoa, onDoi, onGoiY, onChonCau }: {
  tieuDe: string; mau: 'sky' | 'orange' | 'amber'; caus: string[]; cauMap: Map<string, CauHoi>; cfg: CfgCau; chiXem: boolean; btvn?: boolean
  /** true = chỉ số lượng + Gợi ý + Chọn câu + ✕ (không cột/chế độ hình/mm ảnh — nơi dùng không lưu cấu hình in theo câu). */
  gon?: boolean
  soMacDinh?: Record<string, number>
  onXoa: (m: string) => void; onGoiY?: (so: Record<string, number>) => void; onChonCau?: () => void
  /** Đổi chỗ câu (Thùy 20/11): trả về danh sách mã câu theo thứ tự mới. Bài nhiều ý (khúc) di chuyển cả khối. */
  onDoi?: (caus: string[]) => void
}) {
  const [so, setSo] = useState<Record<string, number>>({ ...(soMacDinh ?? {}) })
  const mauChu = mau === 'sky' ? 'text-sky-700' : mau === 'orange' ? 'text-orange-600' : 'text-amber-700'
  // Khúc ý cùng bài Hình–Học (≥2 ý liền nhau) — chỉ khi đã nạp đủ câu, tính 1 lần cho cả danh sách
  const khuc = (() => {
    const dau = new Map<number, { cuoi: number; dan: string }>(), boQua = new Set<number>()
    const cs = caus.map((x) => cauMap.get(x))
    if (cs.every(Boolean)) for (let i = 0; i < cs.length; i++) {
      const k = khucY(cs as CauHoi[], i)
      if (k) { dau.set(i, k); for (let t = i + 1; t <= k.cuoi; t++) boQua.add(t); i = k.cuoi }
    }
    return { dau, boQua }
  })()
  // Đơn vị di chuyển = 1 câu lẻ hoặc cả khúc ý; ▲▼ đổi chỗ với đơn vị kề (giữ nguyên mã gốc, chỉ đổi thứ tự).
  const [keo, setKeo] = useState<number | null>(null)   // đơn vị đang kéo (chỉ số câu đầu), kéo thả dùng HTML5 thuần
  const [dich, setDich] = useState<number | null>(null)
  const chuyen = (tu: number, den: number) => {   // đưa đơn vị bắt đầu ở `tu` tới vị trí của đơn vị bắt đầu ở `den`
    if (!onDoi || tu === den) return
    const dv: [number, number][] = []
    for (let t = 0; t < caus.length; t++) { const k = khuc.dau.get(t); dv.push([t, k ? k.cuoi : t]); if (k) t = k.cuoi }
    const a = dv.findIndex(([d]) => d === tu), b = dv.findIndex(([d]) => d === den)
    if (a < 0 || b < 0) return
    const ds = dv.map(([d, c]) => caus.slice(d, c + 1))
    const [x] = ds.splice(a, 1); ds.splice(b, 0, x)
    onDoi(ds.flat())
  }
  const doiCho = (i: number, dir: -1 | 1) => {
    const dv: number[] = []
    for (let t = 0; t < caus.length; t++) { dv.push(t); const k = khuc.dau.get(t); if (k) t = k.cuoi }
    const a = dv.indexOf(i), b = a + dir
    if (a < 0 || b < 0 || b >= dv.length) return
    chuyen(i, dv[b])
  }
  // props kéo thả cho 1 hàng (đơn vị bắt đầu ở i)
  const keoProps = (i: number) => !chiXem && onDoi && caus.length > 1 ? {
    onDragOver: (e: React.DragEvent) => { if (keo !== null) { e.preventDefault(); setDich(i) } },
    onDrop: (e: React.DragEvent) => { e.preventDefault(); if (keo !== null) chuyen(keo, i); setKeo(null); setDich(null) },
  } : {}
  // Cả thẻ câu là chỗ nắm (Thùy 20/11): chỉ không kéo khi bấm vào ô nhập / nút / chọn (để gõ số dòng, bấm ✕ như cũ)
  const [san, setSan] = useState<number | null>(null)
  const taySetKeo = (i: number) => !chiXem && onDoi && caus.length > 1 ? {
    draggable: san === i,
    onMouseDown: (e: React.MouseEvent) => setSan((e.target as HTMLElement).closest('input,select,textarea,button,a,label') ? null : i),
    onDragStart: (e: React.DragEvent) => { setKeo(i); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(i)) },
    onDragEnd: () => { setKeo(null); setDich(null); setSan(null) },
  } : {}
  const nutDoi = (i: number, cuoi: number) => !chiXem && onDoi && caus.length > 1 && (
    <span className="flex shrink-0 items-center gap-0.5">
      <button onClick={() => doiCho(i, -1)} disabled={i === 0} title="Đưa lên" className="text-[11px] text-slate-400 hover:text-indigo-600 disabled:opacity-25">▲</button>
      <button onClick={() => doiCho(i, 1)} disabled={cuoi >= caus.length - 1} title="Đưa xuống" className="text-[11px] text-slate-400 hover:text-indigo-600 disabled:opacity-25">▼</button>
    </span>
  )
  return (
    <div className="p-3">
      <div className="flex flex-wrap items-center gap-2 text-[12px]">
        <span className={`font-semibold ${mauChu}`}>{typeof tieuDe === 'string' ? <TenCT ten={tieuDe} /> : tieuDe}</span>
        {!chiXem && onGoiY && LOAI_CAU.filter((l) => l.value !== 'dung_sai').map((l) => (
          <label key={l.value} className="flex items-center gap-1">{l.label}
            <input type="number" min={0} value={so[l.value] ?? 0} onChange={(e) => setSo((s) => ({ ...s, [l.value]: Math.max(0, +e.target.value || 0) }))} className="h-7 w-11 rounded border border-slate-300 px-1 text-center text-[12px]" />
          </label>
        ))}
        {!chiXem && onGoiY && <button onClick={() => onGoiY(so)} className="rounded-md bg-indigo-50 px-2.5 py-1 font-medium text-indigo-700 hover:bg-indigo-100">↻ Gợi ý</button>}
        {!chiXem && onChonCau && <button onClick={onChonCau} className="rounded-md border border-slate-300 px-2.5 py-1 font-medium text-slate-600 hover:border-indigo-400">✎ Chọn câu</button>}
        {!chiXem && btvn && caus.length > 0 && <ApplyLinesAll maCaus={caus} onApply={(n) => cfg.onLineAll(caus, n)} />}
      </div>
      {caus.length === 0
        ? <div className="mt-2 text-[12px] italic text-slate-400">Chưa có câu{onGoiY ? ' — bấm “Gợi ý” hoặc “Chọn câu”' : ''}.</div>
        : (
          <ol className="mt-2 space-y-1">
            {caus.map((m, i) => {
              const c = cauMap.get(m)
              // Hình–Học bài nhiều ý (Thùy 09/11 "builder cũng không nên tách, hiện 1 bài nhiều ý"): khúc ≥2 ý cùng bài liền nhau
              // ⇒ 1 khối (đầu bài + hình 1 lần, từng ý 1 dòng có dòng kẻ / ✕ riêng). Dữ liệu vẫn 1 ý = 1 câu.
              if (khuc.boQua.has(i)) return null   // ý sau trong khối — đã vẽ ở ý đầu
              const k = khuc.dau.get(i)
              if (c && k) {
                const ys = caus.slice(i, k.cuoi + 1).map((x) => cauMap.get(x)!)
                return (
                  <li key={m} {...keoProps(i)} {...taySetKeo(i)} className={`${caus.length > 1 && !chiXem && onDoi ? 'cursor-grab ' : ''}rounded-md border px-2.5 py-1.5 ${dich === i && keo !== null && keo !== i ? 'border-indigo-400 ring-1 ring-indigo-300' : btvn ? 'border-slate-100 bg-white/70' : 'border-slate-100 bg-slate-50/50'} ${keo === i ? 'opacity-40' : ''}`}>
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-bold text-slate-400">{i + 1}–{k.cuoi + 1}.</span>
                      <span className="font-mono text-[11px] font-semibold text-teal-700">{c.bai_y}</span>
                      <span className="text-[11px] text-slate-400">bài {ys.length} ý</span>
                      {nutDoi(i, k.cuoi)}
                      {/* Thùy 09/11: ô trống là của CẢ BÀI (1 khối dòng kẻ sau ý cuối) ⇒ 1 ô "dòng" cho bài, lưu ở ý đầu (`m`) */}
                      {!chiXem && btvn && (
                        <label className="flex shrink-0 items-center gap-1 text-[11px] text-slate-400" title="Số dòng kẻ để HS viết cả bài (in 1 khối sau ý cuối)">dòng cả bài
                          <input type="number" min={0} max={100} value={cfg.lines[m] ?? DEFAULT_BTVN_LINES} onChange={(e) => cfg.onLine(m, Math.max(0, Math.min(100, +e.target.value || 0)))} className="h-7 w-12 rounded border border-slate-300 px-1 text-center text-[12px]" />
                        </label>
                      )}
                      {!chiXem && !gon && c.anh_de && (
                        <span className="ml-auto flex items-center gap-2">
                          <CheDoHinhBtn cur={cfg.cheDo[m] ?? 'hien'} onChange={(v) => cfg.onCheDo(m, v)} />
                          <AnhMmCtl ma={m} url={c.anh_de} />
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 text-[13px] leading-relaxed text-slate-700"><MathText>{k.dan}</MathText></div>
                    {c.anh_de && <AnhXem ma={m} url={c.anh_de} cheDo={cfg.cheDo[m] ?? 'hien'} />}
                    <div className="mt-1.5 space-y-1">
                      {ys.map((y, t) => (
                        <div key={y.ma_cau} className="flex items-start gap-2 rounded border border-slate-100 bg-white px-2 py-1">
                          <span className="shrink-0 text-[12px] font-bold text-slate-400">{i + t + 1}.</span>
                          <b className="shrink-0 text-[13px] text-violet-700">{y.nhan_y})</b>
                          <div className="min-w-0 flex-1 text-[13px] leading-relaxed text-slate-700"><DeY daBiet={y.da_biet} cauHoi={y.cau_hoi_y ?? deCuaY(y)} /></div>
                          <MaCau ma={y.ma_cau} rac={!!y.xoa_at} />
                          {!chiXem && (
                            <span className="flex shrink-0 items-center gap-2">
                              <button onClick={() => onXoa(y.ma_cau)} title="Bỏ ý này" className="shrink-0 text-[12px] text-slate-400 hover:text-rose-600">✕</button>
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </li>
                )
              }
              return (
                <li key={m} {...keoProps(i)} {...taySetKeo(i)} className={`${caus.length > 1 && !chiXem && onDoi ? 'cursor-grab ' : ''}rounded-md border px-2.5 py-1.5 ${dich === i && keo !== null && keo !== i ? 'border-indigo-400 ring-1 ring-indigo-300' : btvn ? 'border-slate-100 bg-white/70' : 'border-slate-100 bg-slate-50/50'} ${keo === i ? 'opacity-40' : ''}`}>
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-bold text-slate-400">{i + 1}.</span>
                    <MaCau ma={m} rac={!!c?.xoa_at} />
                    {c && <span className="shrink-0 rounded bg-slate-100 px-1.5 text-[10px] font-medium text-slate-500">{loaiLabel(c.loai_cau)}</span>}
                    {!chiXem && (
                      <span className="ml-auto flex flex-wrap items-center justify-end gap-2">
                        {btvn && (
                          <label className="flex shrink-0 items-center gap-1 text-[11px] text-slate-400" title="Số dòng kẻ để HS viết bài này">dòng
                            <input type="number" min={0} max={100} value={cfg.lines[m] ?? DEFAULT_BTVN_LINES} onChange={(e) => cfg.onLine(m, Math.max(0, Math.min(100, +e.target.value || 0)))} className="h-7 w-12 rounded border border-slate-300 px-1 text-center text-[12px]" />
                          </label>
                        )}
                        {!gon && <ColSel value={cfg.cols[m] ?? 1} onChange={(n) => cfg.onCol(m, n)} />}
                        {!gon && c?.anh_de && <CheDoHinhBtn cur={cfg.cheDo[m] ?? 'hien'} onChange={(v) => cfg.onCheDo(m, v)} />}
                        {!gon && c?.anh_de && <AnhMmCtl ma={m} url={c.anh_de} />}
                        {nutDoi(i, i)}
                        <button onClick={() => onXoa(m)} className="shrink-0 text-[12px] text-slate-400 hover:text-rose-600">✕</button>
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 text-[13px] leading-relaxed text-slate-700">{c ? <MathText>{c.noi_dung}</MathText> : <span className="text-slate-300">…</span>}</div>
                  {c?.anh_de && <AnhXem ma={m} url={c.anh_de} cheDo={cfg.cheDo[m] ?? 'hien'} />}
                </li>
              )
            })}
          </ol>
        )}
    </div>
  )
}

// Cây trái: Buổi → Nhóm → Dạng bài (số câu luyện). Bấm = nhảy tới thẻ.
function CayTrai({ nd, ten, nhan, onJump }: { nd: NoiDung; ten: string; nhan: string; onJump: (pid: string) => void }) {
  const item = 'block w-full truncate rounded px-2 py-1 text-left text-[13px] hover:bg-slate-100'
  return (
    <div>
      <div className="mb-2 truncate px-1 text-[13px] font-bold text-slate-700">📄 {ten || 'Giáo trình'}</div>
      {nd.buoi.length === 0 && <div className="px-2 py-3 text-[12px] italic text-slate-400">Chưa có {nhan}.</div>}
      {nd.buoi.map((b) => (
        <div key={b.id} className="mb-1">
          <button onClick={() => onJump(b.id)} className={`${item} font-semibold text-indigo-700`}>🗓️ {b.tieu_de}</button>
          <div className="ml-2 border-l border-slate-100 pl-1">
            {(b.van_ban ?? []).map((v) => (
              <button key={v.phan_id} onClick={() => onJump(v.phan_id)} className={`${item} text-[12.5px] text-teal-700`}>📝 {v.tieu_de}</button>
            ))}
            {b.nhom.map((n) => (
              <div key={n.phan_id}>
                <button onClick={() => onJump(n.phan_id)} className={`${item} font-medium text-slate-700`}>Nhóm {n.stt}: <TenCT ten={n.ten ?? '—'} /></button>
                <div className="ml-2 border-l border-slate-100 pl-1">
                  {n.dang_bai.map((d) => (
                    <button key={d.phan_id} onClick={() => onJump(d.phan_id)} className={`${item} text-[12px] text-slate-500`}>
                      {n.stt}.{d.stt} <TenCT ten={d.ten ?? '—'} /> <span className="text-slate-300">({d.caus.length})</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

// ⭐ Thùy 28/10: Copy 1 buổi từ giáo trình LỚP KHÁC (cùng khối + môn + nhánh) sang giáo trình đang mở.
// Flow: chọn lớp → chọn giáo trình của lớp đó → chọn 1 buổi → "📥 Copy vào cuối". Chép ĐỘC LẬP (câu + cấu hình).
// 09/12: BTVN lấy đủ 3 phần — ô luyện lại của buổi nguồn gắn theo NHÓM vào 2 buổi trước của giáo trình đích (mig 202612091531, spec-builder §3.2).
// 16/11: dùng chung cho builder giáo trình Hình (ChuyenDeHinhBuilder) — cùng khuôn buổi → phần → câu/bài, cùng hàm fn_tl_bdm_copy_buoi.
//   tlLopId bỏ trống ⇒ tự lấy lớp của giáo trình đang mở từ chính danh sách giáo trình (không thêm lượt gọi).
export function CopyBuoiModal({ tlId, tlLopId, khoi, mon, nhanh, moTa, onClose, onDone }: {
  tlId: string; tlLopId?: string | null; khoi: string; mon: string; nhanh: string | null; moTa?: string
  onClose: () => void; onDone: (r: { buoiMoiId: string; soPhan: number; soCau: number }) => void
}) {
  const [lopAll, setLopAll] = useState<Lop[]>([])
  const [lopId, setLopId] = useState<string | null>(null)
  const [gtAll, setGtAll] = useState<TaiLieu[] | null>(null)
  const [gtId, setGtId] = useState<string | null>(null)
  const [buois, setBuois] = useState<{ id: string; tieu_de: string | null; thu_tu: number }[]>([])
  const [buoiId, setBuoiId] = useState<string | null>(null)
  const [tenMoi, setTenMoi] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  // Lớp cùng khối+môn đang học + giáo trình bản đồ mới cùng nhánh (không phải phase 0) — tải MỘT lần lúc mở.
  useEffect(() => {
    listLop(khoi).then((ls) => setLopAll(ls.filter((l) => l.mon === mon && l.trang_thai === 'dang_hoc').sort((a, b) => a.ten_lop.localeCompare(b.ten_lop))))
      .catch((e) => setErr(e.message ?? String(e)))
    listTaiLieu(khoi, 'giao_trinh', mon, nhanh ?? undefined, { banDo: 'moi', limit: 100 })
      .then(setGtAll).catch((e) => setErr(e.message ?? String(e)))
  }, [khoi, mon, nhanh])
  // Lớp của giáo trình đang mở — loại khỏi danh sách (không copy từ chính mình).
  const lopCuaToi = tlLopId ?? gtAll?.find((t) => t.id === tlId)?.lop_id ?? null
  const lops = useMemo(() => lopAll.filter((l) => l.id !== lopCuaToi), [lopAll, lopCuaToi])
  const gts = useMemo(() => (lopId ? (gtAll ?? []).filter((t) => t.lop_id === lopId && t.id !== tlId) : []), [gtAll, lopId, tlId])
  useEffect(() => { setGtId(null) }, [lopId])
  // Buổi của GT đã chọn
  useEffect(() => {
    if (!gtId) { setBuois([]); setBuoiId(null); return }
    listBuoiTaiLieu(gtId).then(setBuois).catch((e) => setErr(e.message ?? String(e)))
  }, [gtId])
  const buoiChon = useMemo(() => buois.find((b) => b.id === buoiId) ?? null, [buois, buoiId])
  async function copy() {
    if (!buoiId) return
    setBusy(true); setErr(null)
    try {
      const r = await copyBuoiBdm(buoiId, tlId, tenMoi.trim() || null)
      onDone(r)
    } catch (e: any) { setErr(e.message ?? String(e)); setBusy(false) }
  }
  return (
    <Shell title={`📥 Lấy buổi từ giáo trình lớp khác · Khối ${khoi}`} onClose={onClose}>
      <Field label="1. Lớp nguồn">
        {lops.length === 0 ? <div className="text-[12px] italic text-slate-400">Không có lớp khác đang học cùng khối {khoi}.</div>
          : <select value={lopId ?? ''} onChange={(e) => setLopId(e.target.value || null)} className={inp}>
            <option value="">— Chọn lớp —</option>
            {lops.map((l) => <option key={l.id} value={l.id}>{l.ten_lop}{l.bac ? ` · bậc ${l.bac}` : ''}</option>)}
          </select>}
      </Field>
      {lopId && (
        <Field label="2. Giáo trình của lớp">
          {!gtAll ? <div className="text-[12px] italic text-slate-400">Đang tải…</div>
            : gts.length === 0 ? <div className="text-[12px] italic text-slate-400">Lớp này chưa có giáo trình bản đồ mới (cùng nhánh).</div>
            : <select value={gtId ?? ''} onChange={(e) => setGtId(e.target.value || null)} className={inp}>
              <option value="">— Chọn giáo trình —</option>
              {gts.map((t) => <option key={t.id} value={t.id}>{t.ten}</option>)}
            </select>}
        </Field>
      )}
      {gtId && (
        <Field label="3. Buổi để copy">
          {buois.length === 0 ? <div className="text-[12px] italic text-slate-400">Giáo trình này chưa có buổi nào.</div>
            : <select value={buoiId ?? ''} onChange={(e) => setBuoiId(e.target.value || null)} className={inp}>
              <option value="">— Chọn buổi —</option>
              {buois.map((b) => <option key={b.id} value={b.id}>{b.tieu_de || `Buổi ${b.thu_tu + 1}`}</option>)}
            </select>}
        </Field>
      )}
      {buoiChon && (
        <Field label="4. Tên buổi mới (bỏ trống = giữ nguyên)">
          <input value={tenMoi} onChange={(e) => setTenMoi(e.target.value)} placeholder={buoiChon.tieu_de || `Buổi ${buoiChon.thu_tu + 1}`} className={inp} />
        </Field>
      )}
      {err && <p className="mb-2 text-xs text-rose-600">{err}</p>}
      <div className="mb-3 text-[11px] text-slate-400">Chép <b>ĐỘC LẬP</b>: {moTa ?? 'toàn bộ nhóm/dạng bài/BTVN/câu + cấu hình in của câu'}. Sau khi copy, 2 lớp sửa riêng không ảnh hưởng nhau.
        {!moTa && <> <b>BTVN lấy đủ 3 phần</b>: câu luyện lại buổi trước · buổi trước nữa của lớp nguồn được chép vào ô của nhóm đó ở 2 buổi trước của giáo trình này; nhóm nào 2 buổi trước của lớp này không học thì ô để trống (bấm Gợi ý ở chế độ 📝 BTVN).</>}</div>
      <div className="flex justify-end gap-2">
        <button onClick={onClose} className="rounded-md px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100">Huỷ</button>
        <button onClick={copy} disabled={!buoiId || busy} className="rounded-md bg-violet-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-violet-500 disabled:opacity-40">{busy ? 'Đang copy…' : '📥 Copy vào cuối'}</button>
      </div>
    </Shell>
  )
}
