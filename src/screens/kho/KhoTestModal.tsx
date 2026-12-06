// KHO TEST của 1 nút bản đồ (Thùy 01/12 + 05/12, spec-kho-cau-hoi.md §16) — popup riêng như 🏫 Kho trên lớp / 📚 Kho câu.
// Dạng bài Đại · Hình giải tích (loai 'dang_bai') · bài học Hình–Học ('bai_hoc') · mô hình Hình–Luyện ('mo_hinh').
// Xem câu đang ở Kho Test (ai chọn / bài test nào làm câu rơi vào) · ★ Bỏ ra · 📥 Thêm từ kho bài tập. Quyền + điều kiện ở DB (fn_kho_test_gan):
// chỉ trưởng khối đúng khối trở lên thấy nút sửa. Sau mỗi lần ghi: tải lại NỀN danh sách của nút này, không xoá màn (CLAUDE.md §2 React).
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { MathText, LoiGiaiXem, DeY } from './ui'
import { getKhoCau, getKhoCauHinh, type KhoCauRow } from '../../lib/kho/banDoMoi'
import { khoCuaMoHinh, type ChuoiKho } from '../../lib/kho/hinhCay'
import { khoTestCuaNut, ganKhoTest, nguonTest, type CauTest, type KhoTestCuaNut, type NutTest } from '../../lib/kho/khoTest'
import { useTagCau, DauTagCau, NutTagCau, HopTagCau, HopChuyenKho } from './TagCau'

const NHAN_LOAI: Record<string, string> = { tu_luan: 'Tự luận', trac_nghiem: 'Trắc nghiệm', tra_loi_ngan: 'Trả lời ngắn', dung_sai: 'Đúng/Sai' }
const chip = (cls: string, t: string) => <span className={`rounded px-1.5 py-0.5 text-[10.5px] font-semibold ${cls}`}>{t}</span>

// Một ĐƠN VỊ hiện trên popup: Đại = họ gốc–bản sao (câu gốc + bản sao đang mang dấu) · Hình–Học = bài (các ý) · Hình–Luyện = bài kho.
type Khoi = { khoa: string; ds: CauTest[] }
function gom(cau: CauTest[], theo: 'goc' | 'don_vi'): Khoi[] {
  const m = new Map<string, CauTest[]>()
  for (const c of cau) { const k = c[theo]; const a = m.get(k); if (a) a.push(c); else m.set(k, [c]) }
  return [...m].map(([khoa, ds]) => ({ khoa, ds }))
}

export default function KhoTestModal({ loai, id, ten, onDong }: { loai: NutTest; id: string; ten: string; onDong: (doi: boolean) => void }) {
  const [kq, setKq] = useState<KhoTestCuaNut | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [tuChoi, setTuChoi] = useState<{ ma: string; loi: string }[]>([])
  const [dangLam, setDangLam] = useState(false)
  const [them, setThem] = useState(false)
  const [doi, setDoi] = useState(false)   // có ghi gì ⇒ báo cha tải lại số đếm
  const tai = () => khoTestCuaNut(loai, id).then(setKq).catch((e) => setLoi(e instanceof Error ? e.message : String(e)))
  useEffect(() => { setKq(null); setLoi(null); void tai() }, [loai, id]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape' && !them) onDong(doi) }
    window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f)
  }, [them, doi, onDong])

  // Ghi rồi tải lại NỀN (giữ danh sách cũ tới khi có danh sách mới): cho vào một họ thì bản sao cũng vào ⇒ server đổi thêm dòng khác.
  const gan = async (ma: string[], bat: boolean) => {
    if (!kq || !ma.length) return
    setDangLam(true); setLoi(null); setTuChoi([])
    try {
      const r = await ganKhoTest(kq.kho, ma, bat)
      setTuChoi(r.loi)
      if (r.ok.length) { setDoi(true); await tai() }
    } catch (e) { setLoi(e instanceof Error ? e.message : String(e)) } finally { setDangLam(false) }
  }
  const khoiHien = useMemo(() => (kq ? gom(kq.cau, kq.kho === 'hinh_hoc' || kq.kho === 'hinh_luyen' ? 'don_vi' : 'goc') : []), [kq])
  const daCo = useMemo(() => new Set((kq?.cau ?? []).filter((c) => c.chon_at).map((c) => c.goc)), [kq])   // họ / bài người đã chọn
  // TAG ⭐ / 🔁 / 🖼 (spec-kho-cau-hoi §17) trên mỗi đơn vị: Đại / HGT = câu gốc của họ · Hình–Học = bài (một ý đại diện) · Hình–Luyện = bài.
  // 🔁 / 🖼 cho riêng một bản sao làm ở 📚 Kho câu.
  const [tb, setTb] = useState<string | null>(null)
  const maTag = (k: Khoi) => (kq?.kho === 'dai' || kq?.kho === 'hgt' ? k.ds[0].goc : k.ds[0].ma_cau)
  const TC = useTagCau(!kq ? null : kq.kho === 'hinh_hoc' || kq.kho === 'hinh_luyen' ? kq.kho : 'toan', khoiHien.map(maTag))
  const baoTb = (x: string) => { setTb(x); setTimeout(() => setTb(null), 2500) }
  // ⇄ CHUYỂN KHO (§17.4) một đơn vị: về Kho bài tập (giữ mã) hoặc sang Kho trên lớp (mã mới — thường bị từ chối vì câu đã thi).
  // Xong: tải lại NỀN danh sách (bỏ ra một họ đổi nhiều dòng).
  const [ck, setCk] = useState<string | null>(null)

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/40 p-6 max-md:p-0" onClick={() => onDong(doi)}>
      <div className="flex h-full max-h-[95vh] w-full max-w-[95vw] flex-col overflow-hidden rounded-xl bg-slate-50 shadow-2xl max-md:max-h-none max-md:max-w-none max-md:rounded-none" onClick={(e) => e.stopPropagation()}>
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white px-4 py-2.5 max-md:gap-x-2 max-md:px-3">
          <span className="text-[14px] font-semibold text-amber-700">🎯 Kho Test</span>
          <span className="min-w-0 flex-1 truncate text-[13px] text-slate-600"><MathText>{ten}</MathText></span>
          {dangLam && <span className="text-[12px] text-slate-400">đang lưu…</span>}
          {/* đếm thẻ đang hiện (badge): Đại = họ câu (gốc + bản sao đã thi) · Hình = bài */}
          {kq && <span className="text-[12px] text-slate-500">{loai === 'dang_bai' ? <><b>{khoiHien.length}</b> họ câu · <b>{kq.cau.length}</b> câu</> : <><b>{khoiHien.length}</b> bài</>}</span>}
          <span className="text-[11.5px] text-slate-400 max-md:hidden">ET · MT lấy ở đây trước · câu ở đây không giao cho học sinh luyện</span>
          <button onClick={() => onDong(doi)} className="rounded-md px-2 py-1 text-[13px] text-slate-500 hover:bg-slate-100">✕</button>
        </div>
        {loi && <div className="border-b border-rose-200 bg-rose-50 px-4 py-2 text-[12.5px] text-rose-700">⚠ {loi}</div>}
        {tb && <div className="border-b border-emerald-200 bg-emerald-50 px-4 py-2 text-[12.5px] text-emerald-700">✓ {tb}</div>}
        {tuChoi.length > 0 && (
          <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-[12.5px] text-amber-800">
            <b>Không làm được {tuChoi.length} bài:</b> {tuChoi.map((x) => `${x.ma} — ${x.loi}`).join(' · ')}
            <button onClick={() => setTuChoi([])} className="ml-2 underline">ẩn</button>
          </div>
        )}
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 max-md:p-2.5">
          {!kq && !loi && <div className="text-[12.5px] text-slate-400">Đang tải…</div>}
          {kq && khoiHien.length === 0 && (
            <div className="py-10 text-center text-[13px] text-slate-400">
              Chưa có bài nào trong Kho Test.{kq.duoc_sua ? ' Bấm «📥 Thêm từ kho bài tập» để chọn bài tiêu biểu.' : ''}
              <div className="mt-1 text-[12px]">Câu đã nằm trong một bài test (ET · MT) cũng tự vào đây.</div>
            </div>
          )}
          {kq && khoiHien.map((k) => (
            <TheTest key={k.khoa} kho={kq.kho} ds={k.ds} sua={kq.duoc_sua && !dangLam}
              tag={<><DauTagCau d={TC.dau.get(maTag(k))} /><NutTagCau d={TC.dau.get(maTag(k))} ma={maTag(k)} api={TC} onLoi={setLoi} onTb={baoTb} onChuyen={() => setCk(maTag(k))} /></>}
              hop={<HopTagCau d={TC.dau.get(maTag(k))} ma={maTag(k)} api={TC} onLoi={setLoi} onTb={baoTb} />}
              onBo={(ma) => { if (window.confirm(`Bỏ ${ma} ra khỏi Kho Test?\n(Câu về lại kho bài tập; người chọn thì gỡ cả bản sao của câu gốc.)`)) void gan([ma], false) }} />
          ))}
        </div>
        {kq?.duoc_sua && (
          <div className="flex items-center gap-2 border-t border-slate-200 bg-white px-4 py-2.5">
            <span className="mr-auto text-[12px] text-slate-500">Người chọn: cả câu gốc và bản sao vào Kho Test (bản sao dành cho mã đề 2 · 3).</span>
            <button onClick={() => setThem(true)} disabled={dangLam} className="rounded-md bg-amber-500 px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-amber-600 disabled:opacity-40">📥 Thêm từ kho bài tập</button>
          </div>
        )}
      </div>
      {ck && kq && (
        <HopChuyenKho lo={[{ kho: kq.kho, ma: [ck] }]} nhan={ck} tu="test" coLop={kq.kho === 'dai' || kq.kho === 'hinh_hoc'} onDong={() => setCk(null)}
          onXong={(r, dich) => { if (r.ok.length) { setDoi(true); baoTb(`Đã chuyển ${ck} sang ${dich === 'lop' ? 'Kho trên lớp' : 'Kho bài tập'}`); void tai() } }} />
      )}
      {them && kq && (
        <ThemTuKho loai={loai} id={id} daCo={daCo} onHuy={() => setThem(false)}
          onThem={(ma) => { setThem(false); void gan(ma, true) }} />
      )}
    </div>
  )
}

// Một đơn vị Kho Test: Đại = câu gốc + bản sao (thụt vào) · Hình–Học = bài nhiều ý (lời dẫn + các ý) hoặc câu đơn · Hình–Luyện = bài + các ý.
function TheTest({ kho, ds, sua, tag, hop, onBo }: { kho: KhoTestCuaNut['kho']; ds: CauTest[]; sua: boolean; tag?: ReactNode; hop?: ReactNode; onBo: (ma: string) => void }) {
  const dau = ds[0]
  const nguon = [...new Set(ds.flatMap((c) => nguonTest(c)))]
  const nutBo = sua && <button onClick={() => onBo(dau.ma_cau)} className="rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11.5px] font-semibold text-amber-700 hover:bg-amber-100">★ Bỏ ra</button>
  const dauThe = (ma: string, phu?: string) => (<>
    <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
      <code className="text-[11px] text-slate-400">{ma}</code>
      {phu && <span className="text-[11.5px] text-slate-500">{phu}</span>}
      {nguon.map((n) => <span key={n} className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">★ {n}</span>)}
      {tag}
      <span className="ml-auto">{nutBo}</span>
    </div>
    {hop}
  </>)
  if (kho === 'hinh_luyen') return (
    <div className="rounded-xl border-l-4 border-amber-400 bg-white p-3.5 shadow-sm">
      {dauThe(dau.ma_cau, `${dau.y?.length ?? 0} ý · đã dùng ${dau.so_lan_dung} lần`)}
      <div className="flex gap-4 max-md:flex-col">
        {dau.anh_de && <img src={dau.anh_de} alt="" className="h-40 w-56 shrink-0 self-start rounded-lg border border-slate-200 object-contain max-md:w-full" />}
        <div className="min-w-0 flex-1 space-y-1.5 text-[13.5px] leading-relaxed">
          {dau.noi_dung && <div className="rounded-lg bg-teal-600 px-3 py-2 text-white"><MathText>{dau.noi_dung}</MathText></div>}
          {(dau.y ?? []).map((y, i) => (
            <div key={i} className="rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-1.5">
              <b className="mr-1.5 text-violet-700">{y.nhan})</b><MathText>{y.noi_dung ?? ''}</MathText>
              {(y.dap_an || y.loi_giai) && <LoiGiai dapAn={y.dap_an} loiGiai={y.loi_giai} anh={y.anh_loi_giai} />}
            </div>))}
        </div>
      </div>
    </div>
  )
  if (kho === 'hinh_hoc' && dau.bai_y) return (
    <div className="rounded-xl border-l-4 border-amber-400 bg-white p-3.5 shadow-sm">
      {dauThe(dau.bai_y, `bài nhiều ý · ${ds.length} ý`)}
      <div className="flex gap-4 max-md:flex-col">
        {dau.anh_de && <img src={dau.anh_de} alt="" className="h-40 w-56 shrink-0 self-start rounded-lg border border-slate-200 object-contain max-md:w-full" />}
        <div className="min-w-0 flex-1 space-y-1.5 text-[13.5px] leading-relaxed">
          {dau.loi_dan && <div className="rounded-lg bg-teal-600 px-3 py-2 text-white"><MathText>{dau.loi_dan}</MathText></div>}
          {ds.map((y) => (
            <div key={y.ma_cau} className="rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-1.5">
              <div className="flex gap-2"><b className="shrink-0 text-violet-700">{y.nhan_y})</b><div className="min-w-0 flex-1"><DeY daBiet={y.da_biet ?? null} cauHoi={y.cau_hoi_y ?? y.noi_dung ?? ''} /></div></div>
              {(y.dap_an || y.loi_giai) && <LoiGiai dapAn={y.dap_an} loiGiai={y.loi_giai} anh={y.anh_dap_an} />}
            </div>))}
        </div>
      </div>
    </div>
  )
  // Đại · Hình giải tích · câu đơn Hình–Học: câu gốc trước, bản sao thụt vào
  return (
    <div className="rounded-xl border-l-4 border-amber-400 bg-white p-3.5 shadow-sm">
      {dauThe(dau.goc, ds.length > 1 ? `${ds.filter((c) => !c.la_goc).length} bản sao đi theo` : undefined)}
      <div className="space-y-2">
        {ds.map((c) => (
          <div key={c.ma_cau} className={c.la_goc ? '' : 'ml-6 rounded-lg border border-dashed border-slate-300 p-2 max-md:ml-3'}>
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              {!c.la_goc && <code className="text-[11px] text-slate-400">{c.ma_cau}</code>}
              {chip('bg-slate-100 text-slate-600', NHAN_LOAI[c.loai_cau ?? ''] ?? c.loai_cau ?? '')}
              {!c.la_goc && chip('bg-slate-100 text-slate-500', 'bản sao')}
              {c.kho_chuan === false && chip('bg-amber-100 text-amber-700', 'chưa kho chuẩn')}
              <span className="text-[11px] text-slate-400">đã dùng {c.so_lan_dung} lần</span>
            </div>
            <div className="text-[13.5px] leading-relaxed text-slate-900"><MathText>{c.noi_dung ?? ''}</MathText></div>
            {c.anh_de && <img src={c.anh_de} alt="" className="mt-1.5 max-h-48 rounded border border-slate-200" />}
            {c.lua_chon && c.lua_chon.length > 0 && (
              <ul className="mt-1 grid grid-cols-1 gap-x-4 text-[13px] text-slate-700 sm:grid-cols-2">
                {c.lua_chon.map((o, i) => <li key={i}><b className="mr-1 text-slate-500">{'ABCD'[i]}.</b><MathText>{o}</MathText></li>)}
              </ul>
            )}
            {c.menh_de && c.menh_de.length > 0 && (
              <ul className="mt-1 text-[13px] text-slate-700">
                {c.menh_de.map((m, i) => <li key={i}><b className="mr-1 text-slate-500">{'abcd'[i]})</b><MathText>{m.noi_dung ?? ''}</MathText> <span className={m.dap_an === 'D' ? 'text-emerald-600' : 'text-rose-600'}>[{m.dap_an === 'D' ? 'Đ' : 'S'}]</span></li>)}
              </ul>
            )}
            {(c.dap_an || c.loi_giai) && <LoiGiai dapAn={c.dap_an} loiGiai={c.loi_giai} anh={c.anh_dap_an} />}
          </div>
        ))}
      </div>
    </div>
  )
}

function LoiGiai({ dapAn, loiGiai, anh }: { dapAn: string | null; loiGiai: string | null; anh: string | null }) {
  return (
    <div className="mt-1 text-[12.5px] text-slate-600">
      {dapAn && <div>Đáp án: <b className="text-emerald-700"><MathText>{dapAn}</MathText></b></div>}
      {(loiGiai || anh) && (
        <details>
          <summary className="cursor-pointer text-indigo-600">Lời giải</summary>
          {loiGiai && <LoiGiaiXem raw={loiGiai} className="mt-1 whitespace-pre-wrap leading-relaxed" />}
          {anh && <img src={anh} alt="" className="mt-1 max-h-48 rounded border border-slate-200" />}
        </details>
      )}
    </div>
  )
}

// 📥 Chọn bài từ kho bài tập (chỉ câu đã vào kho chuẩn — điều kiện thật ở DB). Đại / Hình–Học: chỉ câu GỐC (cả họ đi theo);
// bài nhiều ý Hình–Học tick một lần cho cả bài. Bài người đã chọn rồi thì hiện "đã ở Kho Test".
type MucChon = { ma: string; nhan: string; noiDung: string; anh: string | null; phu: string; luaChon?: string[] | null; dapAn?: string | null }
function ThemTuKho({ loai, id, daCo, onHuy, onThem }: { loai: NutTest; id: string; daCo: Set<string>; onHuy: () => void; onThem: (ma: string[]) => void }) {
  const [ds, setDs] = useState<MucChon[] | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [chon, setChon] = useState<string[]>([])
  useEffect(() => {
    const tuCau = (rows: KhoCauRow[]): MucChon[] => {
      const m = new Map<string, MucChon & { soY: number }>()
      for (const r of rows.filter((x) => x.la_goc)) {
        const ma = r.bai_y ?? r.ma_cau
        const cu = m.get(ma)
        if (cu) { cu.soY++; continue }
        m.set(ma, { ma, nhan: ma, noiDung: r.bai_y ? (r.loi_dan ?? r.noi_dung) : r.noi_dung, anh: r.anh_de, phu: NHAN_LOAI[r.loai_cau] ?? r.loai_cau, soY: r.bai_y ? 1 : 0,
          luaChon: r.bai_y ? null : r.lua_chon, dapAn: r.bai_y ? null : r.dap_an })
      }
      return [...m.values()].map(({ soY, ...x }) => (soY ? { ...x, phu: `bài nhiều ý · ${soY} ý` } : x))
    }
    const tuBai = (bs: ChuoiKho[]): MucChon[] => bs.map((b) => ({ ma: b.ma_bai, nhan: b.ma_bai, noiDung: b.de_bai ?? b.gia_thiet_chung ?? '', anh: b.anh_de, phu: `${b.y.length} ý` }))
    const p = loai === 'dang_bai' ? getKhoCau('dang_bai', id, 'kho_chuan', 200, 0).then(tuCau)
      : loai === 'bai_hoc' ? getKhoCauHinh('dang_bai', id, 'kho_chuan', 200, 0).then(tuCau)
      : khoCuaMoHinh(id).then(tuBai)
    p.then(setDs).catch((e) => setLoi(e instanceof Error ? e.message : String(e)))
  }, [loai, id])
  const bat = (m: string) => setChon((x) => (x.includes(m) ? x.filter((y) => y !== m) : [...x, m]))
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/40 p-6 max-md:p-0" onClick={(e) => { e.stopPropagation(); onHuy() }}>
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl max-md:h-dvh max-md:max-h-none max-md:rounded-none" onClick={(e) => e.stopPropagation()}>
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-4 py-2.5 max-md:px-3">
          <span className="text-[14px] font-semibold text-slate-900">📥 Thêm vào Kho Test</span>
          <span className="text-[12px] text-slate-400">Chọn bài tiêu biểu từ kho bài tập (chỉ câu đã vào kho chuẩn). Câu vào Kho Test thì rời kho luyện của học sinh.</span>
        </div>
        <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-4">
          {loi && <div className="rounded bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">{loi}</div>}
          {!ds && !loi && <div className="text-[12.5px] text-slate-400">Đang tải…</div>}
          {ds && ds.length === 0 && <div className="py-6 text-center text-[13px] text-slate-400">Kho bài tập chưa có bài nào đã vào kho chuẩn.</div>}
          {ds?.map((r) => {
            const co = daCo.has(r.ma)
            const on = chon.includes(r.ma)
            return (
              <label key={r.ma} className={`flex gap-2.5 rounded-lg border p-2.5 ${co ? 'cursor-default border-amber-200 bg-amber-50/50' : on ? 'cursor-pointer border-amber-400 bg-amber-50' : 'cursor-pointer border-slate-200 hover:border-amber-300'}`}>
                <input type="checkbox" checked={on || co} disabled={co} onChange={() => bat(r.ma)} className="mt-1" />
                <div className="min-w-0 flex-1">
                  <div className="mb-0.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                    <code className="text-slate-400">{r.nhan}</code>
                    <span className="rounded bg-slate-100 px-1.5 text-slate-600">{r.phu}</span>
                    {co && <span className="rounded-full border border-amber-200 bg-white px-1.5 font-semibold text-amber-700">★ đã ở Kho Test</span>}
                  </div>
                  <div className="text-[13px] leading-relaxed"><MathText>{r.noiDung}</MathText></div>
                  {r.anh && <img src={r.anh} alt="" className="mt-1 max-h-32 rounded border" />}
                  {/* trắc nghiệm: chọn bài tiêu biểu cần thấy cả 4 phương án + đáp án (soi trên màn thật 05/12) */}
                  {r.luaChon && r.luaChon.length > 0 && (
                    <ul className="mt-1 grid grid-cols-1 gap-x-4 text-[12.5px] text-slate-700 sm:grid-cols-2">
                      {r.luaChon.map((o, i) => <li key={i} className={r.dapAn === 'ABCD'[i] ? 'font-semibold text-emerald-700' : ''}><b className="mr-1 text-slate-500">{'ABCD'[i]}.</b><MathText>{o}</MathText></li>)}
                    </ul>
                  )}
                  {!r.luaChon?.length && r.dapAn && <div className="mt-1 text-[12px] text-slate-600">Đáp án: <b className="text-emerald-700"><MathText>{r.dapAn}</MathText></b></div>}
                </div>
              </label>
            )
          })}
        </div>
        <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-4 py-2.5">
          <span className="mr-auto text-[12px] text-slate-500">{chon.length ? `Cho ${chon.length} bài vào Kho Test` : 'Chọn bài muốn cho vào'}</span>
          <button onClick={onHuy} className="rounded-md border border-slate-300 px-3 py-1.5 text-[13px] text-slate-600 hover:bg-slate-50">Huỷ</button>
          <button onClick={() => onThem(chon)} disabled={!chon.length} className="rounded-md bg-amber-500 px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-amber-600 disabled:opacity-40">Cho vào Kho Test</button>
        </div>
      </div>
    </div>
  )
}
