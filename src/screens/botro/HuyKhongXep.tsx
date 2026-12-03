// Thùy 02/12: "trong việc xếp bổ trợ yếu cần có nút huỷ — khi HS bận không đi học được". Nút cho em CHƯA xếp (Cần xếp / hàng chờ
// Lịch phòng): chọn lý do ⇒ case đóng ⇒ hoạt động bổ trợ đóng kiểu Huỷ (03/12, spec-bo-tro §0b.3 — chỉ Huỷ tay mới đóng), KHÔNG ghi "hết yếu". Em đã xếp thì huỷ ở buổi / ✕ ở Lịch phòng.
// Dùng chung 2 màn (XepLichBoTroYeuScreen · LichPhongScreen) — 1 nguồn: fn_btyeu_huy_khong_xep.
import { useState } from 'react'
import { huyKhongXep } from '../../lib/botro_yeu'

const LY_DO = ['HS bận, không đi được', 'PH không đồng ý', 'Không liên lạc được PH', 'Không còn ca phù hợp']

export default function HuyKhongXep({ caseId, hoTen, onXong }: { caseId: string; hoTen: string; onXong: (ghiChu: string) => void }) {
  const [mo, setMo] = useState(false)
  const [chon, setChon] = useState(LY_DO[0])
  const [khac, setKhac] = useState('')
  const [busy, setBusy] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  const chan = (e: { stopPropagation: () => void }) => e.stopPropagation() // nằm trong card bấm mở popup
  const lyDo = chon === '' ? khac.trim() : chon

  async function huy() {
    if (!lyDo) { setLoi('Ghi lý do'); return }
    setBusy(true); setLoi(null)
    try { const r = await huyKhongXep(caseId, lyDo); setMo(false); onXong(r.ghi_chu_dong) }
    catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(false) }
  }

  if (!mo) return (
    <button type="button" onClick={(e) => { chan(e); setMo(true) }} title="Không xếp được (HS bận, PH không đồng ý…) — huỷ hoạt động bổ trợ này"
      className="shrink-0 rounded-lg border border-slate-200 px-2 py-1 text-[12px] text-slate-400 hover:border-rose-300 hover:text-rose-600">Huỷ — không xếp được</button>
  )
  return (
    <div onClick={chan} onKeyDown={chan} className="w-full cursor-default rounded-xl bg-rose-50 p-2.5 text-[12.5px] ring-1 ring-rose-200">
      <div className="font-semibold text-rose-800">Huỷ hoạt động bổ trợ của {hoTen} — không xếp được</div>
      <div className="mt-0.5 text-[11.5px] text-rose-700/80">Hoạt động này đóng, em rời Cần xếp. Em còn yếu thì trưởng khối chốt lại ở Hồ sơ học tập.</div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {LY_DO.map((l) => <button key={l} type="button" onClick={() => setChon(l)} className={`rounded-full px-2.5 py-1 text-[12px] font-medium ${chon === l ? 'bg-rose-600 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'}`}>{l}</button>)}
        <button type="button" onClick={() => setChon('')} className={`rounded-full px-2.5 py-1 text-[12px] font-medium ${chon === '' ? 'bg-rose-600 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'}`}>Khác…</button>
      </div>
      {chon === '' && <input autoFocus value={khac} onChange={(e) => setKhac(e.target.value)} placeholder="Lý do…" className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[12.5px] outline-none focus:border-rose-400" />}
      {loi && <p className="mt-1.5 text-[12px] font-semibold text-rose-700">⛔ {loi}</p>}
      <div className="mt-2 flex gap-2">
        <button type="button" onClick={huy} disabled={busy || !lyDo} className="rounded-lg bg-rose-600 px-3 py-1 text-[12px] font-bold text-white hover:bg-rose-700 disabled:opacity-50">{busy ? '…' : 'Huỷ hoạt động'}</button>
        <button type="button" onClick={() => { setMo(false); setLoi(null) }} disabled={busy} className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-[12px] text-slate-600">Thôi</button>
      </div>
    </div>
  )
}
