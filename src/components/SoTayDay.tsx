// Đẩy CÂU vào SỔ TAY BÀI TẬP — dùng chung mọi nơi nhân sự nhìn thấy câu (Thùy 02/12; spec-builder §7b, mig 202612021546).
// Cùng khuôn với nút 🚩 (BaoSaiCau): <NutSoTay maCau="…" /> hoặc moSoTay(maCau, { tuDe, onXong }); MỘT <SoTayHost /> gắn ở TopBar vẽ hộp.
// Hộp mở mới gọi DB (một lượt: môn của câu + sổ tay của môn đó + câu đã nằm trong sổ nào) — không tải trước cho từng thẻ câu.
// Bài nhiều ý: đẩy một ý là cả bài đi theo (DB lo). Nhớ sổ tay + mục chọn lần cuối theo MÔN trên máy này.
// Câu khối nào chỉ thấy sổ tay khối đó, sổ tay mới khoá đúng khối câu (Thùy 11/12, mig 202612111531 — DB cũng chặn lệch khối).
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { listSoTay, taoSoTay, dayVaoSoTay, type SoTayDong } from '../lib/sotayBaiTap'
import { KHOI_OPTIONS, DEFAULT_KHOI } from '../lib/kho/api'
import { nhoBen } from '../lib/nho'

export type SoTayOpts = {
  tuDe?: string | null                                // đề đang đọc — bài nhiều ý của đề đi cả bài
  khoi?: string | null                                // khối gợi ý khi tạo sổ tay mới
  onXong?: (kq: { soTayId: string; ten: string; them: string[] }) => void
}
type Yeu = { maCau: string; opts: SoTayOpts }
const NHO = nhoBen('so-tay-day', { cuoi: {} as Record<string, { soTay: string; muc: string | null }> }, { luu: ['cuoi'] })
const MUC_MOI = '__moi__'

let mo: ((y: Yeu) => void) | null = null
export function moSoTay(maCau: string, opts: SoTayOpts = {}) {
  if (mo) mo({ maCau, opts })
  else alert('Hộp sổ tay chưa sẵn sàng — tải lại trang rồi thử lại.')
}

export function NutSoTay({ maCau, opts, da, className }: { maCau: string; opts?: SoTayOpts; da?: string[]; className?: string }) {
  const co = !!da?.length
  return (
    <button type="button" title={co ? `Đã có trong sổ tay: ${da!.join(' · ')} — bấm để đẩy vào sổ tay khác` : 'Đẩy bài này vào Sổ tay bài tập'}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); moSoTay(maCau, opts) }}
      className={className ?? `no-print shrink-0 rounded px-1 text-[12px] leading-none hover:bg-amber-50 ${co ? '' : 'opacity-40 grayscale hover:opacity-100 hover:grayscale-0'}`}>
      📓
    </button>
  )
}

export default function SoTayHost() {
  const [y, setY] = useState<Yeu | null>(null)
  const [mon, setMon] = useState('')
  const [ds, setDs] = useState<SoTayDong[] | null>(null)
  const [chon, setChon] = useState<string | null>(null)      // id sổ tay, hoặc MUC_MOI = tạo sổ mới
  const [muc, setMuc] = useState<string | null>(null)        // id mục, MUC_MOI = mục mới, null = mục cuối
  const [tenMuc, setTenMuc] = useState('')
  const [tenSo, setTenSo] = useState('')
  const [khoi, setKhoi] = useState<string>(DEFAULT_KHOI)
  const [khoiCau, setKhoiCau] = useState<string | null>(null)   // khối của câu (DB suy) — có thì khoá khối sổ tay mới
  const [ban, setBan] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  const [xong, setXong] = useState<string | null>(null)

  useEffect(() => {
    mo = (yeu) => {
      setY(yeu); setDs(null); setLoi(null); setXong(null); setBan(false); setTenMuc(''); setTenSo(''); setMon(''); setKhoiCau(null)
      setKhoi(yeu.opts.khoi && (KHOI_OPTIONS as readonly string[]).includes(yeu.opts.khoi) ? yeu.opts.khoi : DEFAULT_KHOI)
      listSoTay({ maCau: yeu.maCau }).then((r) => {
        setMon(r.mon); setDs(r.so_tay); setKhoiCau(r.khoi)
        if (r.khoi) setKhoi(r.khoi)
        const cu = NHO.cuoi[r.mon]
        const s = r.so_tay.find((x) => x.id === cu?.soTay && !x.da_co) ?? r.so_tay.find((x) => !x.da_co) ?? null
        setChon(s ? s.id : r.so_tay.length ? null : MUC_MOI)
        setMuc(s && cu?.soTay === s.id && s.muc.some((m) => m.id === cu.muc) ? cu.muc : null)
      }).catch((e) => setLoi((e as Error).message))
    }
    return () => { mo = null }
  }, [])

  if (!y) return null
  const dong = () => { if (!ban) setY(null) }
  const so = ds?.find((x) => x.id === chon) ?? null
  const taoMoi = chon === MUC_MOI
  const duoc = !ban && !!ds && (taoMoi ? tenSo.trim().length > 0 : !!so && !so.da_co) && (muc !== MUC_MOI || tenMuc.trim().length > 0)

  async function day() {
    if (!y || !duoc) return
    setBan(true); setLoi(null)
    try {
      const id = taoMoi ? await taoSoTay(tenSo.trim(), mon, khoiCau ?? khoi) : so!.id
      const ten = taoMoi ? tenSo.trim() : so!.ten
      const r = await dayVaoSoTay(id, [y.maCau], { phanId: !taoMoi && muc && muc !== MUC_MOI ? muc : null, mucMoi: muc === MUC_MOI ? tenMuc.trim() : null, tuDe: y.opts.tuDe ?? null })
      if (r.loi.length) throw new Error(r.loi.map((l) => l.loi).join('; '))
      if (!r.them.length) throw new Error('Bài này đã có trong sổ tay đó.')
      NHO.cuoi = { ...NHO.cuoi, [mon]: { soTay: id, muc: r.phan_id } }
      setXong(`Đã đẩy vào “${ten}”${r.them.length > 1 ? ` — cả bài ${r.them.length} ý` : ''}.`)
      y.opts.onXong?.({ soTayId: id, ten, them: r.them })
      setTimeout(() => setY(null), 1300)
    } catch (e) { setLoi((e as Error).message) } finally { setBan(false) }
  }

  const nut = (on: boolean) => `rounded-lg px-2.5 py-1 text-[12.5px] font-medium ${on ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`
  return createPortal(
    <div className="fixed inset-0 z-[96] flex items-end justify-center bg-slate-900/40 p-4 sm:items-center" onClick={dong}>
      <div className="flex max-h-[86vh] w-[520px] max-w-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-2 flex items-center gap-2">
          <span className="text-[15px] font-semibold text-slate-900">📓 Đẩy vào Sổ tay bài tập</span>
          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">{y.maCau}</span>
          {mon && <span className="rounded bg-violet-50 px-1.5 py-0.5 text-[11px] font-medium text-violet-700">{mon}{khoiCau ? ` · Khối ${khoiCau}` : ''}</span>}
          <button onClick={dong} className="ml-auto text-slate-400 hover:text-slate-600">✕</button>
        </div>
        {xong ? <div className="py-6 text-center text-[14px] font-medium text-emerald-600">✓ {xong}</div>
          : !ds ? <div className="py-6 text-center text-[13px] text-slate-400">{loi ? <span className="text-rose-700">{loi}</span> : 'Đang tải sổ tay…'}</div>
          : (
            <>
              <div className="min-h-0 flex-1 space-y-1 overflow-auto">
                {ds.length === 0 && khoiCau && <div className="px-1 py-2 text-[12.5px] text-slate-500">Chưa có sổ tay {mon} khối {khoiCau} — tạo sổ tay mới bên dưới.</div>}
                {ds.map((s) => (
                  <button key={s.id} disabled={s.da_co} onClick={() => { setChon(s.id); setMuc(null) }}
                    className={`flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left text-[13px] ${chon === s.id ? 'border-amber-400 bg-amber-50' : 'border-slate-200 hover:border-amber-300'} ${s.da_co ? 'opacity-60' : ''}`}>
                    <span className="min-w-0 flex-1 truncate font-medium text-slate-800">{s.ten}</span>
                    <span className="shrink-0 text-[11px] text-slate-400">Khối {s.khoi} · {s.so_bai} bài</span>
                    {s.da_co && <span className="shrink-0 rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700">✓ đã có</span>}
                  </button>
                ))}
                <button onClick={() => { setChon(MUC_MOI); setMuc(null) }}
                  className={`w-full rounded-lg border-2 border-dashed px-3 py-2 text-left text-[13px] font-medium ${taoMoi ? 'border-amber-400 bg-amber-50 text-amber-800' : 'border-slate-300 text-slate-500 hover:border-amber-300'}`}>
                  + Sổ tay mới
                </button>
              </div>

              {taoMoi && (
                <div className="mt-3 rounded-lg bg-slate-50 p-2.5">
                  <input autoFocus value={tenSo} onChange={(e) => setTenSo(e.target.value)} maxLength={200} placeholder="Tên sổ tay (ví dụ: Sổ tay Hình 8 — bài hay giữa kì)"
                    className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-[13px] outline-none focus:border-amber-400" />
                  <div className="mt-2 flex flex-wrap items-center gap-1.5"><span className="text-[12px] text-slate-500">Khối</span>
                    {khoiCau
                      ? <span className="rounded-lg bg-amber-500 px-2.5 py-1 text-[12.5px] font-medium text-white" title="Câu thuộc khối này — sổ tay mới cùng khối">{khoiCau}</span>
                      : KHOI_OPTIONS.map((k) => <button key={k} onClick={() => setKhoi(k)} className={nut(khoi === k)}>{k}</button>)}
                  </div>
                </div>
              )}
              {(so || taoMoi) && (
                <div className="mt-3 rounded-lg bg-slate-50 p-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[12px] text-slate-500">Mục</span>
                    {!taoMoi && so!.muc.map((m, i) => (
                      <button key={m.id} onClick={() => setMuc(m.id)} title={`${m.so_bai} bài`}
                        className={nut(muc === m.id || (muc == null && i === so!.muc.length - 1))}>{m.tieu_de || 'Mục'}</button>
                    ))}
                    {(taoMoi || so!.muc.length === 0) && muc !== MUC_MOI && <span className="rounded-lg bg-amber-500 px-2.5 py-1 text-[12.5px] font-medium text-white">Bài tập</span>}
                    <button onClick={() => setMuc(muc === MUC_MOI ? null : MUC_MOI)} className={nut(muc === MUC_MOI)}>+ Mục mới</button>
                  </div>
                  {muc === MUC_MOI && (
                    <input autoFocus={!taoMoi} value={tenMuc} onChange={(e) => setTenMuc(e.target.value)} maxLength={200} placeholder="Tên mục (ví dụ: Đường trung bình)"
                      className="mt-2 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-[13px] outline-none focus:border-amber-400" />
                  )}
                </div>
              )}

              {loi && <p className="mt-2 text-[12.5px] text-rose-700">{loi}</p>}
              <div className="mt-3 flex items-center gap-2">
                <span className="text-[11.5px] text-slate-400">Bài nhiều ý: đẩy một ý là cả bài đi theo. Sổ tay chỉ trỏ về kho — sửa ở kho là sổ tay đổi theo.</span>
                <button onClick={day} disabled={!duoc}
                  className="ml-auto whitespace-nowrap rounded-md bg-amber-500 px-4 py-1.5 text-[13px] font-medium text-white hover:bg-amber-400 disabled:opacity-40">
                  {ban ? 'Đang đẩy…' : 'Đẩy vào sổ tay'}
                </button>
              </div>
            </>
          )}
      </div>
    </div>,
    document.body,
  )
}
