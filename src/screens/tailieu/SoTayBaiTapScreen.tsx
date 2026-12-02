// ═══════════ SỔ TAY BÀI TẬP — lá Làm tài liệu › Sổ tay bài tập (Thùy 02/12, spec-builder §7b) ═══════════
// Sổ tay = tuyển các bài hay + cách giải để học sinh nhìn lại. Bài vào sổ bằng nút 📓 trên thẻ câu (Kho đề thi · kho bài tập · mọi
// builder — `components/SoTayDay`), hoặc "+ Thêm câu có sẵn trong kho" ngay trong màn soạn.
// Màn này chỉ là DANH SÁCH; soạn + in dùng lại màn đề thi (`DeThiSoan` chế độ sổ tay: Mục → bài, lời giải mở sẵn, nguồn bài, cấu hình in).
// Số bài / mục đếm ở DB (fn_so_tay_ds); client gọi + hiển thị.
import { useEffect, useRef, useState } from 'react'
import { useMonScope } from '../../hooks/useMonScope'
import { MON_DE_THI } from '../../lib/dethi'
import { KHOI_OPTIONS, DEFAULT_KHOI } from '../../lib/kho/api'
import { listSoTay, taoSoTay, type SoTayDong } from '../../lib/sotayBaiTap'
import { nhoBen } from '../../lib/nho'
import { inp } from '../kho/ui'
import { DeThiSoan } from './KhoDeThi'

const NHO = nhoBen('so-tay-bai-tap', { mon: null as string | null, khoi: null as string | null, mo: null as string | null, scrollTop: 0, rows: null as SoTayDong[] | null, rowsCua: '' },
  { luu: ['mon', 'khoi'], trongNgay: ['scrollTop'] })
const ngayVN = (s: string) => new Date(s).toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })

export default function SoTayBaiTapScreen() {
  const { allowedMons: monScope, isAll } = useMonScope()
  const allowedMons = isAll ? MON_DE_THI : MON_DE_THI.filter((m) => monScope.includes(m))
  const [mon, setMon] = useState(NHO.mon && allowedMons.includes(NHO.mon) ? NHO.mon : allowedMons[0] ?? MON_DE_THI[0])
  useEffect(() => { if (allowedMons.length && !allowedMons.includes(mon)) setMon(allowedMons[0]) }, [allowedMons.join(',')]) // eslint-disable-line
  const [khoi, setKhoi] = useState<string | null>(NHO.khoi)
  const khoa = `${mon}|${khoi ?? ''}`
  const [rows, setRows] = useState<SoTayDong[] | null>(NHO.rowsCua === khoa ? NHO.rows : null)
  const [loi, setLoi] = useState<string | null>(null)
  const [openId, setOpenId] = useState<string | null>(NHO.mo)
  const [tao, setTao] = useState(false)
  const cuon = useRef<HTMLDivElement>(null)

  // Đổi NGỮ CẢNH (môn / khối) ⇒ tải lại; cùng ngữ cảnh mà đã có danh sách ⇒ dùng lại, chỉ làm mới NỀN (không xoá danh sách).
  const tai = (nen: boolean) => {
    if (!nen) { setRows(null); setLoi(null) }
    listSoTay({ mon, khoi }).then((r) => { setRows(r.so_tay); NHO.rows = r.so_tay; NHO.rowsCua = khoa }).catch((e) => { if (!nen) setLoi(e.message ?? String(e)) })
  }
  useEffect(() => {
    NHO.mon = mon; NHO.khoi = khoi
    tai(NHO.rowsCua === khoa && !!NHO.rows)
    requestAnimationFrame(() => { if (cuon.current) cuon.current.scrollTop = NHO.scrollTop })
  }, [mon, khoi]) // eslint-disable-line

  const mo = (id: string | null) => { setOpenId(id); NHO.mo = id }
  if (openId) return <DeThiSoan id={openId} onClose={() => { mo(null); tai(true); requestAnimationFrame(() => { if (cuon.current) cuon.current.scrollTop = NHO.scrollTop }) }} />

  const chip = (on: boolean) => `rounded-lg px-2.5 py-1 text-[13px] font-medium ${on ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`
  return (
    <div className="flex h-full flex-col bg-[#fafafb]">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white px-6 py-2.5">
        <span className="text-sm font-semibold text-slate-900">📓 Sổ tay bài tập</span>
        {allowedMons.length > 1 && (
          <div className="flex gap-0.5 rounded-lg bg-slate-100 p-0.5">
            {allowedMons.map((m) => <button key={m} onClick={() => setMon(m)} className={`rounded-md px-3 py-1 text-[13px] font-medium ${mon === m ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}>{m}</button>)}
          </div>
        )}
        <div className="flex flex-wrap items-center gap-1">
          <button onClick={() => setKhoi(null)} className={chip(khoi == null)}>Mọi khối</button>
          {KHOI_OPTIONS.map((k) => <button key={k} onClick={() => setKhoi(k)} className={chip(khoi === k)}>{k}</button>)}
        </div>
        <button onClick={() => setTao(true)} className="ml-auto whitespace-nowrap rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-500">+ Sổ tay mới</button>
      </div>

      <div ref={cuon} onScroll={(e) => { NHO.scrollTop = (e.target as HTMLDivElement).scrollTop }} className="min-h-0 flex-1 overflow-auto p-6">
        <div className="mx-auto max-w-[980px]">
          <p className="mb-4 text-[12.5px] text-slate-500">
            Đọc đề ở <b>Kho đề thi</b> hoặc bài trong <b>kho bài tập</b>, gặp bài hay thì bấm <b>📓</b> cạnh mã câu để đẩy vào sổ tay. Sổ tay chỉ trỏ về kho: sửa đề / lời giải ở kho là sổ tay đổi theo.
          </p>
          {loi ? <p className="text-sm text-rose-600">Lỗi: {loi}</p>
            : !rows ? <p className="text-sm text-slate-400">Đang tải…</p>
            : rows.length === 0 ? (
              <div className="rounded-xl border-2 border-dashed border-slate-300 bg-white p-10 text-center text-[13px] text-slate-500">
                Chưa có sổ tay nào cho {mon}{khoi ? ` khối ${khoi}` : ''}. Bấm <b>+ Sổ tay mới</b>, hoặc bấm 📓 trên một câu bất kì rồi chọn “+ Sổ tay mới”.
              </div>
            ) : (
              <div className="space-y-2">
                {rows.map((r) => (
                  <button key={r.id} onClick={() => mo(r.id)} className="block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm hover:border-indigo-300">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="min-w-0 flex-1 truncate text-[14.5px] font-semibold text-slate-900">{r.ten}</span>
                      <span className="rounded bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-700">Khối {r.khoi}</span>
                      <span className="rounded bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">{r.so_bai} câu</span>
                      <span className="text-[11px] text-slate-400">sửa {ngayVN(r.updated_at)}</span>
                    </div>
                    {r.muc.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {r.muc.map((m) => <span key={m.id} className="rounded bg-slate-100 px-2 py-0.5 text-[11.5px] text-slate-600">{m.tieu_de || 'Mục'} · {m.so_bai}</span>)}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}
        </div>
      </div>
      {tao && <TaoSoTay mon={mon} khoiMacDinh={khoi} onClose={() => setTao(false)} onCreated={(id) => { setTao(false); mo(id) }} />}
    </div>
  )
}

function TaoSoTay({ mon, khoiMacDinh, onClose, onCreated }: { mon: string; khoiMacDinh: string | null; onClose: () => void; onCreated: (id: string) => void }) {
  const [ten, setTen] = useState('')
  const [khoi, setKhoi] = useState<string>(khoiMacDinh ?? DEFAULT_KHOI)
  const [busy, setBusy] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  async function tao() {
    if (!ten.trim()) return
    setBusy(true); setLoi(null)
    try { onCreated(await taoSoTay(ten.trim(), mon, khoi)) } catch (e) { setLoi((e as Error).message) } finally { setBusy(false) }
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4" onClick={onClose}>
      <div className="w-[460px] max-w-full rounded-2xl bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <p className="text-[15px] font-semibold text-slate-900">Sổ tay mới — {mon}</p>
        <label className="mt-3 block text-[12px] font-medium text-slate-600">Tên sổ tay</label>
        <input autoFocus value={ten} onChange={(e) => setTen(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') void tao() }} className={`${inp} mt-1 w-full`} placeholder="Ví dụ: Sổ tay Hình 8 — bài hay giữa kì 1" />
        <label className="mt-3 block text-[12px] font-medium text-slate-600">Khối</label>
        <div className="mt-1 flex flex-wrap gap-1.5">{KHOI_OPTIONS.map((k) => <button key={k} onClick={() => setKhoi(k)} className={`rounded-lg px-2.5 py-1 text-[13px] font-medium ${khoi === k ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}`}>{k}</button>)}</div>
        {loi && <p className="mt-2 text-[12.5px] text-rose-700">{loi}</p>}
        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-lg border border-slate-300 px-3 py-1.5 text-[13px] text-slate-600">Huỷ</button>
          <button disabled={!ten.trim() || busy} onClick={tao} className="rounded-lg bg-indigo-600 px-4 py-1.5 text-[13px] font-medium text-white disabled:opacity-40">{busy ? 'Đang tạo…' : 'Tạo'}</button>
        </div>
      </div>
    </div>
  )
}
