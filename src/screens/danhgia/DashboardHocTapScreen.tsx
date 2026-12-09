// Dashboard học tập (leaf `db_hoctap`) — DỰNG LẠI 23/10 (Thùy: "hủy toàn bộ chức năng cũ"; luồng duyệt level / mở case cũ
// bỏ khỏi lá này, hàm + bảng DB cũ giữ nguyên). Bảng giống MT - Khảo sát: Tên · Lớp · mỗi Chuyên đề / Nhóm bài BẢN ĐỒ MỚI
// 1 cột, % = TB ≤5 LẦN gần nhất (1 lần = 1 bài làm; Thùy 10/11 thay 10 câu) trong 2–4 tuần. Bấm ô ⇒ CỬA SỔ NỔI lịch sử ô đó (kéo thả, mở nhiều cái cùng lúc).
// Kênh song song với mastery (công thức khác có chủ ý — xem mig 202610231524). Mọi con số từ DB (§2.0); client chỉ lọc lớp,
// sắp cột đang bấm, định dạng.
import { Fragment, useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import { bangDashboardHocTap, lichSuO, oDashboardHocTap, TEN_KENH, type BangDB, type CapDB, type HSDB, type LichSuO, type ODashboard } from '../../lib/dashboardHocTap'
import { NHAN_TT } from '../../lib/boTroTk'
import BoTroPopup from '../phongtk/BoTroPopup'
import { TenCT } from '../kho/ui'

// Dùng trong PHÒNG TRƯỞNG KHỐI (Thùy 10/11): chỉ các ô (môn, khối) trong phạm vi · cột Bổ trợ · bấm tên ⇒ Hồ sơ học tập.
// dau: khối đặt ĐẦU thanh lọc (vd thanh 4 mục của Chất lượng) — Thùy 10/11: dồn hết thanh đầu về 1 dòng
export type DashboardPhong = { o: { mon: string; khoi: string }[]; onMoHoSo?: (hsId: string, mon: string) => void; dau?: ReactNode }

// Lọc theo cột Bổ trợ (Thùy 23/11): mức L1–L4 của em hiện tại, hoặc em chưa có bổ trợ — chỉ lọc dòng đang tải, không tính lại số
type LocBt = 'tat_ca' | 1 | 2 | 3 | 4 | 'chua'
const LOC_BT: [LocBt, string, string][] = [['tat_ca', 'Tất cả', 'Mọi em'], [1, 'L1', 'L1 · sau giờ'], [2, 'L2', 'L2 · ca khối, TA dạy'], [3, 'L3', 'L3 · ca khối, giáo viên dạy'], [4, 'L4', 'L4 · chuẩn bị kỹ + đổi giáo viên'], ['chua', 'Chưa', 'Em chưa có đề xuất / ca bổ trợ nào']]
type Cua = { id: string; hs: HSDB; cap: CapDB; ma: string; tenCot: string; x: number; y: number; z: number; data?: LichSuO; loi?: string; dangThem?: boolean }

// Rời tab quay lại = đúng chỗ cũ, kể cả các cửa sổ đang mở (CLAUDE §React).
// mon KHÔNG có mặc định gõ cứng (Thùy 16/11: nhân sự KHTN mở ra thấy Toán): môn đầu = ô đầu tiên trong QUYỀN MÔN của người đăng nhập
// (DB: fn_dbht_o ← fn_mon_cua_toi); môn nhớ từ trước mà không còn trong quyền (đổi tài khoản không F5) thì bỏ, kể cả bảng đã nhớ.
const NHO: {
  o: ODashboard[] | null; mon: string; khoi: string | null; soTuan: number; cap: CapDB; lopId: string | null; sap: { cot: string; tang: boolean }; locBt: LocBt
  bang: BangDB | null; khoaBang: string; cua: Cua[]; zMax: number; tapTrung: boolean; tab: 'bang' | 'mtt'
} = { o: null, mon: '', khoi: null, soTuan: 4, cap: 'chuyen_de', lopId: null, sap: { cot: 'lop', tang: true }, locBt: 'tat_ca', bang: null, khoaBang: '', cua: [], zMax: 60, tapTrung: false, tab: 'bang' }

const TEN_CAP: Record<CapDB, string> = { chu_de: 'chủ đề', chuyen_de: 'chuyên đề', nhom: 'nhóm bài' }
const mauPct = (p: number | undefined) => p == null ? 'text-slate-300'
  : p >= 80 ? 'bg-emerald-100 text-emerald-800' : p >= 50 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-700'
const so = (v: number) => Number(v).toLocaleString('vi-VN', { maximumFractionDigits: 2 })
const thO = 'border-b border-slate-200 px-1.5 py-1 text-center font-semibold'
const tdO = 'border-b border-slate-100 px-1.5 py-1'
const ngayVN = (d: string | null) => d ? d.split('-').reverse().slice(0, 2).join('/') : ''
const gioVN = (t: string) => new Date(t).toLocaleTimeString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit' })

export default function DashboardHocTapScreen({ phong }: { phong?: DashboardPhong } = {}) {
  const [oLa, setOLa] = useState<ODashboard[] | null>(NHO.o)   // lá ở sảnh: ô theo quyền môn (DB); trong phòng dùng phong.o
  const [mons, setMons] = useState<string[]>([])
  const [khois, setKhois] = useState<string[]>([])
  const [mon, setMon] = useState(NHO.mon)
  const [khoi, setKhoi] = useState<string | null>(NHO.khoi)
  const [soTuan] = useState(NHO.soTuan)   // 10/11: ô = mastery theo lần, không lọc tuần nữa — giữ tham số cho chữ ký hàm DB
  const [cap, setCap] = useState<CapDB>(NHO.cap)
  const [lopId, setLopId] = useState<string | null>(NHO.lopId)
  const [locBt, setLocBtS] = useState<LocBt>(NHO.locBt)
  const setLocBt = (v: LocBt) => { NHO.locBt = v; setLocBtS(v) }
  const [sap, setSap] = useState(NHO.sap)
  const [bang, setBang] = useState<BangDB | null>(NHO.bang)
  const [dangTai, setDangTai] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  const [cua, setCua] = useState<Cua[]>(NHO.cua)
  const [lamMoi, setLamMoi] = useState(0)
  const [boTro, setBoTro] = useState<HSDB | null>(null)
  const moBt = (h: HSDB) => (phong?.onMoHoSo ? phong.onMoHoSo(h.id, mon) : setBoTro(h))   // có lá Hồ sơ ⇒ chốt ở Hồ sơ; không thì popup cũ
  // 11/11 (Thùy): chế độ TẬP TRUNG — chỉ hiện cột có ít nhất 1 ô YẾU trong danh sách đang xem (lọc hiển thị, không tính lại số)
  const [tapTrung, setTapTrung] = useState(NHO.tapTrung)
  useEffect(() => { NHO.tapTrung = tapTrung }, [tapTrung])
  // 13/11 (spec-muc-tieu-tuan §9.3): tab "Mục tiêu tuần" — cùng thanh môn/khối; mở tab nào thì gọi dữ liệu tab đó (§2.0)
  const [tab] = useState<'bang' | 'mtt'>('bang')   // 17/11 tối: chỉ còn Bảng học tập (Mục tiêu tuần ra Phòng làm việc)
  useEffect(() => { NHO.tab = tab }, [tab])
  const goc = useRef<HTMLDivElement>(null)
  // App có thể bọc trong khung `zoom` (cỡ chữ) ⇒ toạ độ fixed bên trong bị nhân theo; quy toạ độ chuột về đơn vị của khung.
  const tiLe = () => { const el = goc.current; return el && el.offsetWidth ? el.getBoundingClientRect().width / el.offsetWidth : 1 }
  useEffect(() => { Object.assign(NHO, { mon, khoi, soTuan, cap, lopId, sap, bang, cua }) }, [mon, khoi, soTuan, cap, lopId, sap, bang, cua])

  // Ô (môn × khối) được xem: phòng ⇒ ô trong phạm vi của ghế (cha truyền) · lá ở sảnh ⇒ DB trả theo quyền môn (một lượt, nhớ tới F5)
  useEffect(() => {
    if (phong || NHO.o) return
    let alive = true
    oDashboardHocTap().then((d) => { if (alive) { NHO.o = d; setOLa(d) } }).catch((e) => alive && setLoi('Không tải được danh sách môn: ' + (e?.message ?? e)))
    return () => { alive = false }
  }, [phong])
  const cacO = phong ? phong.o : oLa
  // môn / khối trên thanh lọc = đúng các ô được xem; môn đang chọn không thuộc danh sách ⇒ về môn đầu của danh sách (không có môn "mặc định")
  useEffect(() => {
    if (!cacO) return
    const ms = [...new Set(cacO.map((x) => x.mon))]
    if (phong) ms.sort((a, b) => a.localeCompare(b, 'vi'))   // lá ở sảnh giữ thứ tự DB (môn nhiều lớp nhất trước)
    setMons(ms)
    if (!ms.includes(mon)) {
      NHO.bang = null; NHO.khoaBang = ''; setBang(null); setCua([]); setLopId(null); setKhois([]); setKhoi(null)
      setMon(ms[0] ?? '')
      return
    }
    const ks = [...new Set(cacO.filter((x) => x.mon === mon).map((x) => x.khoi))].sort((a, b) => a.localeCompare(b, 'vi', { numeric: true }))
    setKhois(ks)
    if (!khoi || !ks.includes(khoi)) setKhoi(phong ? (ks[0] ?? null) : (ks.find((k) => k === '6') ?? ks[0] ?? null))
  }, [mon, phong, oLa]) // eslint-disable-line react-hooks/exhaustive-deps
  const monHopLe = mons.includes(mon)   // chỉ gọi / hiện dữ liệu khi môn đang chọn nằm trong các ô được xem

  // Đổi ngữ cảnh (môn/khối/tuần/cấp) ⇒ tải lại bảng; quay lại tab cùng ngữ cảnh ⇒ dùng bảng đã nhớ
  useEffect(() => {
    if (!khoi || !monHopLe || tab !== 'bang') return
    const khoa = [mon, khoi, soTuan, cap].join('|')
    if (lamMoi === 0 && NHO.bang && NHO.khoaBang === khoa) return
    let alive = true
    setLoi(null); setDangTai(true)
    if (NHO.khoaBang !== khoa) setBang(null)
    bangDashboardHocTap(mon, khoi, soTuan, cap)
      .then((b) => { if (alive) { NHO.khoaBang = khoa; setBang(b) } })
      .catch((e) => alive && setLoi('Không tải được bảng: ' + (e?.message ?? e)))
      .finally(() => alive && setDangTai(false))
    return () => { alive = false }
  }, [mon, khoi, soTuan, cap, lamMoi, tab, monHopLe])

  const lops = bang ? [...new Map(bang.hs.map((h) => [h.lop_id, h.lop])).entries()].sort((a, b) => a[1].localeCompare(b[1], 'vi', { numeric: true })) : []
  const locMuc = phong ? locBt : 'tat_ca'   // cột Bổ trợ chỉ có trong Phòng ⇒ bộ lọc cũng chỉ áp ở đó
  const hien = (bang?.hs ?? []).filter((h) => (!lopId || h.lop_id === lopId) && (locMuc === 'tat_ca' || (locMuc === 'chua' ? !h.bt : h.bt?.muc === locMuc)))
  const giaTri = (h: HSDB, cot: string): number | string | null => cot === 'ten' ? h.ten : cot === 'lop' ? h.lop : cot === 'ny' ? (h.nhom_yeu ?? null) : (h.o[cot]?.p ?? null)
  const sapXep = [...hien].sort((a, b) => {
    const x = giaTri(a, sap.cot), y = giaTri(b, sap.cot)
    if (x == null && y == null) return a.ten.localeCompare(b.ten, 'vi')
    if (x == null) return 1
    if (y == null) return -1
    const s = typeof x === 'string' ? x.localeCompare(String(y), 'vi', { numeric: true }) : (x as number) - (y as number)
    return (sap.tang ? s : -s) || a.ten.localeCompare(b.ten, 'vi')
  })
  const cotHien = !bang ? [] : tapTrung ? bang.cot.filter((c) => hien.some((h) => h.o[c.ma]?.muc === 'yeu')) : bang.cot
  const bamCot = (cot: string) => setSap((s) => s.cot === cot ? { cot, tang: !s.tang } : { cot, tang: cot === 'ten' || cot === 'lop' })
  // sau khi lưu 1 em ⇒ vá đúng dòng đó tại chỗ (CLAUDE §React: không tải lại cả bảng)
  const vaBt = (hsId: string, bt: HSDB['bt']) => setBang((b) => b && ({ ...b, hs: b.hs.map((h) => h.id === hsId ? { ...h, bt } : h) }))
  const muiTen = (cot: string) => sap.cot === cot ? (sap.tang ? ' ▲' : ' ▼') : ''
  const th = 'sticky top-0 z-10 cursor-pointer select-none border-b border-slate-200 bg-slate-50 px-2 py-2 text-[11px] font-semibold text-slate-600 hover:bg-slate-100'

  // ── cửa sổ nổi ──
  const lenTren = (id: string) => setCua((cs) => cs.map((c) => c.id === id ? { ...c, z: ++NHO.zMax } : c))
  const dong = (id: string) => setCua((cs) => cs.filter((c) => c.id !== id))
  const doi = (id: string, va: Partial<Cua>) => setCua((cs) => cs.map((c) => c.id === id ? { ...c, ...va } : c))
  const moCua = (h: HSDB, ma: string, tenCot: string, ev: MouseEvent) => {
    const id = [h.id, cap, ma, soTuan].join('|')
    if (cua.some((c) => c.id === id)) { lenTren(id); return }
    const z = tiLe(), W = 540
    const x = Math.max(8, Math.min(ev.clientX / z + 12, window.innerWidth / z - W - 8))
    const y = Math.max(8, Math.min(ev.clientY / z - 40, window.innerHeight / z - 420))
    setCua((cs) => [...cs, { id, hs: h, cap, ma, tenCot, x, y, z: ++NHO.zMax }])
    lichSuO(h.id, mon, cap, ma)
      .then((d) => doi(id, { data: d }))
      .catch((e) => doi(id, { loi: String(e?.message ?? e) }))
  }
  // "Xem thêm": lùi thêm 1 tháng — giữ bảng cũ tới khi có bảng mới (không trắng cửa sổ)
  const xemThem = (c: Cua) => {
    if (!c.data || c.dangThem) return
    doi(c.id, { dangThem: true })
    lichSuO(c.hs.id, mon, c.cap, c.ma, c.data.so_ngay + 30)
      .then((d) => doi(c.id, { data: d, dangThem: false }))
      .catch((e) => doi(c.id, { loi: String(e?.message ?? e), dangThem: false }))
  }

  const nut = (on: boolean) => `h-8 px-2.5 text-[12.5px] font-semibold ${on ? 'bg-slate-800 text-white' : 'bg-white text-slate-500 hover:text-slate-800'}`
  return (
    <div ref={goc} className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {phong?.dau}
        {mons.length > 1 ? (
          <select value={mon} onChange={(e) => { setMon(e.target.value); setLopId(null) }} className="h-8 rounded border border-slate-300 bg-white px-2 text-[13px] font-semibold text-slate-800">
            {mons.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        ) : <span className="px-1 text-[13px] font-semibold text-slate-700">{monHopLe ? mon : ''}</span>}
        <select value={khoi ?? ''} onChange={(e) => { setKhoi(e.target.value || null); setLopId(null) }} className="h-8 rounded border border-slate-300 bg-white px-2 text-[13px] text-slate-800">
          {khois.length === 0 && <option value="">Chưa có lớp</option>}
          {khois.map((k) => <option key={k} value={k}>Khối {k}</option>)}
        </select>
        {tab === 'bang' && <><div className="flex overflow-hidden rounded-md ring-1 ring-slate-200">
          {([['chu_de', 'Chủ đề'], ['chuyen_de', 'Chuyên đề'], ['nhom', 'Nhóm bài']] as [CapDB, string][]).map(([v, l]) => (
            <button key={v} onClick={() => { setCap(v); if (sap.cot !== 'ten' && sap.cot !== 'lop') setSap({ cot: 'lop', tang: true }) }} className={nut(cap === v)}>{l}</button>
          ))}
        </div>
        <div className="flex overflow-hidden rounded-md ring-1 ring-slate-200" title="Tập trung: chỉ hiện các cột có ô yếu">
          <button onClick={() => setTapTrung(false)} className={nut(!tapTrung)}>Thường</button>
          <button onClick={() => setTapTrung(true)} className={nut(tapTrung)}>🎯 Tập trung</button>
        </div>
        {lops.length > 1 && (
          <select value={lopId ?? ''} onChange={(e) => setLopId(e.target.value || null)} className="h-8 rounded border border-slate-300 bg-white px-2 text-[13px] text-slate-800">
            <option value="">Cả khối</option>
            {lops.map(([id, ten]) => <option key={id} value={id}>Lớp {ten}</option>)}
          </select>
        )}
        {phong && (
          <div className="flex items-center overflow-hidden rounded-md ring-1 ring-slate-200" title="Lọc theo cột Bổ trợ">
            <span className="bg-slate-50 px-2 text-[11.5px] font-semibold leading-8 text-slate-500">Bổ trợ</span>
            {LOC_BT.map(([v, nhan, giai]) => <button key={String(v)} onClick={() => setLocBt(v)} title={giai} className={nut(locBt === v)}>{nhan}</button>)}
          </div>
        )}</>}
        <button onClick={() => setLamMoi((x) => x + 1)} title="Đọc lại" className="h-8 rounded-md px-2 text-[14px] text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50">↻</button>
        {cua.length > 0 && <button onClick={() => setCua([])} className="ml-auto h-7 rounded-md px-3 text-[12px] font-semibold text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50">Đóng {cua.length} cửa sổ</button>}
      </div>
      {cacO && mons.length === 0 ? <div className="rounded-xl border border-dashed border-slate-200 py-16 text-center text-sm text-slate-500">{phong ? 'Ghế của bạn chưa có khối nào trong phạm vi.' : 'Tài khoản của bạn chưa được phân môn nào có lớp đang học — nhờ quản trị phân môn ở màn Nhân sự.'}</div>
      : !monHopLe ? (loi ? <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[13px] text-rose-700">{loi}</div> : <p className="text-sm text-slate-500">Đang tải…</p>)
      : <>   {/* 17/11 tối: Mục tiêu tuần tách khỏi Dashboard — đồ vật 🎯 riêng trong Phòng làm việc (MucTieuTuanPhong) */}
      {loi && <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[13px] text-rose-700">{loi}</div>}
      {!bang ? (dangTai ? <p className="text-sm text-slate-500">Đang tính bảng…</p> : null)
        : bang.ngoai_quyen ? <div className="rounded-xl border border-dashed border-slate-200 py-16 text-center text-sm text-slate-500">Môn {mon} không thuộc quyền môn của tài khoản này.</div>
        : bang.co_do === false ? <div className="rounded-xl border border-dashed border-slate-200 py-16 text-center text-sm text-slate-500">Môn {mon} chưa đo theo bản đồ kiến thức mới — bảng sẽ có số khi môn này có bản đồ mới và có lần đo (ET · MT · BTVN).</div>
        : bang.cot.length === 0 ? <div className="rounded-xl border border-dashed border-slate-200 py-16 text-center text-sm text-slate-500">Khối này chưa có lần đo nào theo bản đồ mới.</div>
        : (
          <>
            {tapTrung && cotHien.length === 0 && <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[13px] text-emerald-700">Không có {TEN_CAP[cap]} nào có ô yếu trong danh sách đang xem.</div>}
            <div className={`max-h-[calc(100vh-230px)] overflow-auto rounded-xl border border-slate-200 bg-white ${dangTai ? 'opacity-60' : ''}`}>
              <table className="min-w-full border-separate border-spacing-0 text-[12.5px]">
                <thead>
                  <tr>
                    <th onClick={() => bamCot('ten')} className={`${th} sticky left-0 z-20 w-[170px] min-w-[170px] max-w-[170px] text-left`}>Tên{muiTen('ten')}</th>
                    <th onClick={() => bamCot('ny')} title="Số NHÓM bài đang yếu (mastery 5 lần gần nhất) · số nhỏ = số DẠNG yếu" className={`${th} sticky left-[170px] z-20 whitespace-nowrap text-center shadow-[2px_0_0_0_#e2e8f0]`}>Nhóm yếu{muiTen('ny')}</th>
                    <th onClick={() => bamCot('lop')} className={`${th} text-left`}>Lớp{muiTen('lop')}</th>
                    {cotHien.map((c) => (
                      <th key={c.ma} onClick={() => bamCot(c.ma)} title={c.cha ? `${c.cha} › ${c.ten}` : c.ten} className={`${th} w-[92px] min-w-[92px] align-bottom`}>
                        {c.cha && <div className="mb-0.5 line-clamp-1 text-center text-[10px] font-normal text-slate-400">{c.cha}</div>}
                        <div className="line-clamp-3 text-center leading-tight"><TenCT ten={c.ten} />{muiTen(c.ma)}</div>
                      </th>
                    ))}
                    {phong && <th className={`${th} sticky right-0 z-20 cursor-default whitespace-nowrap text-center`}>Bổ trợ</th>}
                  </tr>
                </thead>
                <tbody>
                  {sapXep.map((h) => (
                    <tr key={h.id} className="hover:bg-indigo-50/30">
                      <td className="sticky left-0 z-[5] w-[170px] min-w-[170px] max-w-[170px] truncate border-b border-slate-100 bg-white px-2 py-1 font-medium text-slate-800" title={h.ten}>
                        {phong?.onMoHoSo ? <button onClick={() => phong.onMoHoSo!(h.id, mon)} title="Mở hồ sơ học tập" className="text-left hover:text-indigo-700 hover:underline">{h.ten}</button> : h.ten}
                        {h.bao_dong && <span title={`Báo động ${h.bao_dong.so} lần trong 30 ngày — gần nhất: ${h.bao_dong.ghi_chu}`} className="ml-1 cursor-help">🚨</span>}
                      </td>
                      <td className="sticky left-[170px] z-[5] whitespace-nowrap border-b border-slate-100 bg-white px-2 py-1 text-center tabular-nums shadow-[2px_0_0_0_#e2e8f0]">
                        {h.nhom_yeu == null ? <span className="text-slate-300">—</span> : <span className={`font-bold ${h.nhom_yeu > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>{h.nhom_yeu}</span>}
                        {h.dang_yeu != null && <span className="ml-1 text-[10.5px] text-slate-400" title="Số dạng yếu">· {h.dang_yeu} dạng</span>}
                      </td>
                      <td className="border-b border-slate-100 px-2 py-1 text-slate-600">{h.lop}</td>
                      {cotHien.map((c) => {
                        const o = h.o[c.ma]
                        const mo = cua.some((w) => w.id === [h.id, cap, c.ma, soTuan].join('|'))
                        return (
                          <td key={c.ma} className="border-b border-slate-100 px-1 py-0.5 text-center">
                            {o == null ? <span className="text-slate-300">—</span> : (
                              <button onClick={(e) => moCua(h, c.ma, c.cha ? `${c.cha} › ${c.ten}` : c.ten, e)} title={`Trung bình ${Math.min(o.n, 5)} lần gần nhất (đã đo ${o.n} lần) · ${o.muc === 'dat' ? 'đạt' : o.muc === 'yeu' ? 'yếu' : 'cần luyện'}${o.tin === 'thap' ? ' · độ tin thấp' : ''} · bấm xem từng lần`}
                                className={`w-full rounded px-1 py-0.5 font-semibold tabular-nums hover:ring-2 hover:ring-indigo-300 ${mauPct(o.p)} ${mo ? 'ring-2 ring-indigo-500' : ''}`}>
                                {o.p}%<span className="ml-1 text-[10.5px] font-normal opacity-60">·{o.n}</span><XuHuong d={o.d} dk={o.dk} />
                              </button>
                            )}
                          </td>
                        )
                      })}
                      {phong && (
                        <td className="sticky right-0 z-[5] border-b border-slate-100 bg-white px-1.5 py-0.5 text-center">
                          {/* 03/12 — bổ trợ theo NGÀY (spec-bo-tro §0b): chốt ở Hồ sơ học tập, hiệu lực ngay ⇒ nút này mở hồ sơ của em; không còn Nháp → Gửi → Duyệt từ đây */}
                          {!h.bt ? <button onClick={() => moBt(h)} title="Mở Hồ sơ học tập của em để review và chốt bổ trợ (hiệu lực ngay)" className="whitespace-nowrap rounded-md bg-indigo-600 px-2.5 py-1 text-[11.5px] font-bold text-white shadow-sm hover:bg-indigo-700">{phong.onMoHoSo ? 'Hồ sơ ▸' : 'Bổ trợ'}</button>
                            : <OBoTro bt={h.bt} onMo={() => moBt(h)} />}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-400">
              {sapXep.length !== bang.hs.length ? `đang hiện ${sapXep.length} / ` : ''}{bang.hs.length} HS · {bang.cot.length} {TEN_CAP[cap]}{tapTrung ? ` · 🎯 Tập trung: đang hiện ${cotHien.length} cột có ô yếu` : ''}{bang.tinh_at ? ` · số tính lúc ${gioVN(bang.tinh_at)}` : ''}. Ô = MASTERY THEO LẦN (Thùy 10/11): trung bình tối đa 5 lần làm bài gần nhất TRONG 30 NGÀY của em ở {TEN_CAP[cap]} đó (Hình–Học 3 lần) — 30 ngày không có lần nào thì ô trống; 1 lần = 1 bài làm, % lần = trung bình các câu của bài thuộc ô; mọi lần ngang nhau.
              Số nhỏ sau % (·1, ·7…) = số lần đã đo trong 30 ngày; ·1 nghĩa là % chỉ dựa trên đúng một bài làm. Kênh: ET · BTVN · MT / khảo sát · các bài test (bổ trợ, bù, đuổi, đề thi) · phiếu bổ trợ giấy. Không tính tự luyện (mọi khối) và các bài luyện.{TEN_CAP[cap]} theo bản đồ mới; Hình–Học: bài học = chuyên đề = nhóm bài; Hình–Luyện: cột "Mô hình · …" = mô hình gốc, tính như nhóm (3 lần). Nhóm yếu = số nhóm bài đang yếu. Số đọc từ bảng chụp mastery (tự làm mới 5 phút/lần khi có điểm mới).
            </p>
          </>
        )}
      </>}
      {boTro && <BoTroPopup hs={{ id: boTro.id, ten: boTro.ten, lop: boTro.lop }} mon={mon} onDong={() => setBoTro(null)}
        onXong={(kq) => { vaBt(boTro.id, { id: kq.id, tt: kq.tt, muc: kq.muc }); setBoTro(null) }} />}
      {cua.map((c) => <CuaSoO key={c.id} c={c} onDong={() => dong(c.id)} onLen={() => lenTren(c.id)} onDoi={(x, y) => doi(c.id, { x, y })} tiLe={tiLe} onXemThem={() => xemThem(c)} />)}
    </div>
  )
}

// Ô Bổ trợ của một em (Thùy 18/11): MỨC L1–L4 + trạng thái hiện tại — nháp / chờ trưởng bộ môn / bị trả lại / chờ bổ trợ (đã có ca ngày nào) / đã xong tuần này.
// Case ca khối (L2–L4) đang mở thì không đề xuất chồng; L1 đang mở hoặc đã xong vẫn bấm được để đề xuất tiếp (đổi mức đi lại đường đề xuất + duyệt).
function OBoTro({ bt, onMo }: { bt: NonNullable<HSDB['bt']>; onMo: () => void }) {
  const khoa = bt.tt === 'dang_bo_tro' && bt.muc !== 1
  const nhan = bt.tt === 'dang_bo_tro' ? (bt.ca_ngay ? `Có ca ${ngayVN(bt.ca_ngay)}` : bt.muc === 1 ? 'Chờ ca sau giờ' : 'Chờ xếp ca') : bt.tt === 'xong' ? 'Đã xong ✓' : NHAN_TT[bt.tt].t
  const giai = bt.tt === 'dang_bo_tro' ? (bt.ca_ngay ? 'Đã duyệt, đã xếp ca — chờ tới ca' : bt.muc === 1 ? 'Đã duyệt L1 — em ở hàng chờ bổ trợ sau giờ, TA chưa tạo ca' : 'Đã duyệt, chưa có ca nào được xếp') : bt.tt === 'xong' ? 'Đã bổ trợ xong trong tuần này' : NHAN_TT[bt.tt].t
  return (
    <button onClick={() => !khoa && onMo()} title={`${bt.muc ? `Mức L${bt.muc} · ` : ''}${giai}${khoa ? '' : ' · bấm để xem / đề xuất'}`}
      className={`whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-semibold ${NHAN_TT[bt.tt].cls} ${khoa ? 'cursor-default' : ''}`}>
      {bt.muc ? <b className="mr-1">L{bt.muc}</b> : null}{nhan}
    </button>
  )
}

// Mũi tên xu hướng trong ô: % hiện tại so với đầu kỳ (mờ + nghiêng khi mốc là lượt đầu trong cửa sổ — em chưa đo trước đó).
function XuHuong({ d, dk }: { d: number | null; dk: boolean }) {
  if (d == null) return null
  const cls = d > 0 ? 'text-emerald-700' : d < 0 ? 'text-rose-700' : 'text-slate-400'
  return <span className={`ml-1 text-[10.5px] font-bold ${cls} ${dk ? '' : 'italic opacity-60'}`}>{d > 0 ? `▲${d}` : d < 0 ? `▼${-d}` : '='}</span>
}

// ── Cửa sổ nổi: lịch sử 1 ô ──
function CuaSoO({ c, onDong, onLen, onDoi, tiLe, onXemThem }: { c: Cua; onDong: () => void; onLen: () => void; onDoi: (x: number, y: number) => void; tiLe: () => number; onXemThem: () => void }) {
  const keo = useRef<{ dx: number; dy: number; z: number } | null>(null)
  const [moLuot, setMoLuot] = useState<number | null>(null)
  const batDauKeo = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return
    const z = tiLe()
    keo.current = { dx: e.clientX / z - c.x, dy: e.clientY / z - c.y, z }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    onLen()
  }
  const dangKeo = (e: PointerEvent) => {
    if (!keo.current) return
    const { dx, dy, z } = keo.current
    const x = Math.max(-300, Math.min(e.clientX / z - dx, window.innerWidth / z - 80))
    const y = Math.max(0, Math.min(e.clientY / z - dy, window.innerHeight / z - 40))
    onDoi(x, y)
  }
  const d = c.data
  return (
    <div onPointerDown={onLen} style={{ left: c.x, top: c.y, zIndex: c.z }}
      className="fixed flex max-h-[70vh] w-[540px] flex-col overflow-hidden rounded-xl border border-slate-300 bg-white shadow-2xl">
      <div onPointerDown={batDauKeo} onPointerMove={dangKeo} onPointerUp={() => { keo.current = null }}
        className="flex cursor-move select-none items-start gap-2 bg-slate-800 px-3 py-2 text-white">
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13px] font-semibold">{c.hs.ten} · {c.hs.lop}</div>
          <div className="truncate text-[11px] text-slate-300" title={c.tenCot}>{c.tenCot}</div>
        </div>
        <button onClick={onDong} className="h-6 w-6 shrink-0 rounded text-[16px] leading-none text-slate-300 hover:bg-white/10 hover:text-white">×</button>
      </div>
      <div className="flex-1 overflow-auto px-3 py-2 text-[12.5px]">
        {c.loi ? <p className="text-rose-600">Không tải được: {c.loi}</p>
          : !d ? <p className="text-slate-500">Đang tải…</p>
          : (
            <>
              {d.co_cu && (
                <button onClick={onXemThem} disabled={c.dangThem}
                  className="mb-1.5 w-full rounded-md border border-dashed border-slate-300 py-1 text-[11.5px] font-semibold text-indigo-600 hover:bg-indigo-50 disabled:text-slate-400">
                  {c.dangThem ? 'Đang tải…' : `↑ Xem thêm 1 tháng trước (đang hiện từ ${ngayVN(d.tu)})`}
                </button>
              )}
              {d.luot.length === 0 && !d.dau_ky ? <p className="text-slate-500">{d.so_ngay}{' '}ngày gần nhất không có lần nào — ô để trống (chưa đo).</p> : (
                <table className="w-full border-separate border-spacing-0 text-[12px]">
                  <thead>
                    <tr className="text-[10.5px] uppercase tracking-wide text-slate-500">
                      <th className={thO + ' text-left'}>Ngày</th>
                      <th className={thO + ' text-left'}>Hoạt động</th>
                      <th className={thO}>Đúng</th>
                      <th className={thO}>% lần</th>
                      <th className={thO} title="% của lượt so với % tích luỹ ngay trước lượt (lượt đầu: so với đầu kỳ)">Tăng / giảm</th>
                      <th className={thO} title="Hiện tại tính trên bao nhiêu lần gần nhất (tối đa 5)">Số lần tính</th>
                      <th className={thO}>Hiện tại</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.dau_ky && <tr className="bg-slate-50 text-slate-500">
                      <td className={tdO + ' font-mono'}>&lt; {ngayVN(d.tu)}</td>
                      <td className={tdO + ' font-semibold'}>Đầu kỳ</td>
                      <td className={tdO} /><td className={tdO} /><td className={tdO} />
                      <td className={tdO + ' text-center'}>{d.dau_ky ? `${d.dau_ky.n} lần` : ''}</td>
                      <td className={tdO + ' text-center'}>{d.dau_ky ? <span className={`rounded px-1.5 font-semibold ${mauPct(d.dau_ky.p)}`}>{d.dau_ky.p}%</span> : <span className="text-slate-400">chưa đo</span>}</td>
                    </tr>}
                    {d.luot.map((l, i) => (
                      <Fragment key={i}>
                        <tr onClick={() => setMoLuot(moLuot === i ? null : i)} className="cursor-pointer hover:bg-indigo-50/40">
                          <td className={tdO + ' font-mono text-slate-500'}>{ngayVN(l.ngay)}</td>
                          <td className={tdO + ' font-semibold text-slate-700'}>{moLuot === i ? '▾ ' : '▸ '}{TEN_KENH[l.kenh] ?? l.kenh}</td>
                          <td className={tdO + ' text-center tabular-nums'}>{so(l.dung)}/{l.tong}</td>
                          <td className={tdO + ' text-center tabular-nums text-slate-600'}>{l.p_luot}%</td>
                          <td className={`${tdO} text-center font-semibold tabular-nums ${l.delta == null || l.delta === 0 ? 'text-slate-400' : l.delta > 0 ? 'text-emerald-600' : 'text-rose-600'}`}
                            title={l.delta == null ? '' : `Lượt này ${l.p_luot}% so với ${l.p_truoc}% ${i === 0 ? 'đầu kỳ' : 'tích luỹ trước đó'}`}>
                            {l.delta == null ? '' : l.delta > 0 ? `▲${l.delta}` : l.delta < 0 ? `▼${-l.delta}` : '='}
                          </td>
                          <td className={tdO + ' text-center tabular-nums'}>{l.so_lan5} lần</td>
                          <td className={tdO + ' text-center'}><span className={`rounded px-1.5 font-semibold tabular-nums ${mauPct(l.p)}`}>{l.p}%</span></td>
                        </tr>
                        {moLuot === i && (
                          <tr><td colSpan={7} className="border-b border-slate-100 bg-slate-50/70 px-2 py-1">
                            <ul className="text-[11.5px]">
                              {l.cau.map((q, k) => (
                                <li key={k} className="flex items-start gap-2 py-0.5">
                                  <span className={`w-6 shrink-0 text-center font-bold ${q.g >= 1 ? 'text-emerald-600' : q.g <= 0 ? 'text-rose-600' : 'text-amber-600'}`}>{q.g >= 1 ? 'Đ' : q.g <= 0 ? 'S' : so(q.g)}</span>
                                  <span className="min-w-0 flex-1 text-slate-600">{q.dang}</span>
                                  <span className="shrink-0 font-mono text-[10.5px] text-slate-400">{q.ma_cau ?? ''}</span>
                                </li>
                              ))}
                            </ul>
                          </td></tr>
                        )}
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              )}
              <p className="mt-2 text-[11px] text-slate-400">Tăng / giảm = % lần này so với "hiện tại" ngay trước. Hiện tại (từng dòng) = trung bình tối đa 5 lần gần nhất trong 30 ngày tính tới ngày đó; ô trên bảng = tính tới hôm nay. Bấm dòng để xem từng câu.</p>
            </>
          )}
      </div>
    </div>
  )
}
