// KHO TÀI LIỆU › tab "Bổ trợ (L1–L4)" (Thùy 14/12): phiếu của các CA BỔ TRỢ xếp ca — xem theo NGÀY, in lại được.
// Phiếu của ca không nằm ở `tai_lieu` mà là bài sinh cho từng em trong ca (bai_test có in_giay_at) ⇒ đọc bằng đúng hàm màn theo dõi ca
// đang dùng (fn_btyeu_ca_theo_doi — đã lọc quyền môn ở DB) và in bằng đúng bộ in của ca giấy (TrangIn), không dựng bản thứ hai.
// CHỈ ĐỌC + IN LẠI: sinh phiếu mới / nhập kết quả vẫn làm ở màn ca (Danh sách bổ trợ · app trợ giảng).
import { useEffect, useState } from 'react'
import { caTheoDoi, inLayBaiGiay, type CaTheoDoi, type BaiInGiay } from '../../lib/botro_yeu_ca'
import { homNayVN, congNgay, ddmmVN, thuCuaNgay } from '../../lib/tuan'
import { TrangIn } from '../ta/PhieuGiayYeuTA'

const hhmm = (t: string | null) => (t ? String(t).slice(0, 5) : '')
const CHE_DO: Record<string, { ten: string; cls: string }> = {
  app: { ten: '📱 app', cls: 'border-sky-200 bg-sky-50 text-sky-700' },
  giay: { ten: '📄 giấy', cls: 'border-amber-200 bg-amber-50 text-amber-800' },
}

// mon: undefined = mọi môn (theo quyền, DB tự lọc) · string = đúng môn đang chọn · string[] = các môn được phân.
export default function KhoBoTroCa({ mon, q }: { mon?: string | string[]; q: string }) {
  const [ngay, setNgay] = useState(homNayVN())
  const [rows, setRows] = useState<CaTheoDoi[]>([])
  const [loading, setLoading] = useState(true)
  const [loi, setLoi] = useState<string | null>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [inBai, setInBai] = useState<BaiInGiay | null>(null)

  useEffect(() => {
    let alive = true
    setLoading(true); setRows([]); setLoi(null)   // đổi ngày = đổi ngữ cảnh ⇒ reset là đúng
    caTheoDoi(ngay).then((r) => { if (alive) setRows(r) }).catch((e: any) => { if (alive) setLoi(e?.message ?? String(e)) }).finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [ngay])

  async function inPhieu(id: string) {
    setBusy(id); setLoi(null)
    try { setInBai(await inLayBaiGiay(id)) } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(null) }
  }

  const tu = q.trim().toLowerCase()
  const hien = rows.filter((c) => (!mon || (Array.isArray(mon) ? mon.includes(c.mon) : c.mon === mon))
    && (!tu || c.ho_ten.toLowerCase().includes(tu) || (c.ma_hs ?? '').toLowerCase().includes(tu)))
  const nut = 'h-7 rounded-md border border-slate-200 bg-white px-2.5 text-[13px] text-slate-600 hover:border-indigo-300'

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button onClick={() => setNgay(congNgay(ngay, -1))} className={nut}>←</button>
        <input type="date" value={ngay} onChange={(e) => e.target.value && setNgay(e.target.value)} className="h-7 rounded-md border border-slate-200 bg-white px-2 text-[13px] outline-none focus:border-indigo-400" />
        <button onClick={() => setNgay(congNgay(ngay, 1))} className={nut}>→</button>
        {ngay !== homNayVN() && <button onClick={() => setNgay(homNayVN())} className={nut}>Hôm nay</button>}
        <span className="text-[13px] font-semibold text-slate-700">{thuCuaNgay(ngay)} {ddmmVN(ngay)}{ngay === homNayVN() ? ' · hôm nay' : ''}</span>
        <span className="ml-auto text-[12px] text-slate-400">Chỉ xem và in lại — sinh phiếu mới / nhập kết quả làm ở màn ca.</span>
      </div>
      {loi && <p className="mb-3 rounded-lg bg-rose-50 px-3 py-2 text-[13px] text-rose-700">{loi}</p>}
      {loading ? <p className="text-sm text-slate-400">Đang tải…</p>
        : hien.length === 0 ? <div className="rounded-xl border border-dashed border-slate-200 py-14 text-center text-sm text-slate-400">{rows.length ? 'Không có em nào khớp.' : `Ngày ${ddmmVN(ngay)} không có ca bổ trợ nào.`}</div>
        : (
          <div className="rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-[13px]">
              <thead className="text-left text-[11px] uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="sticky top-0 z-10 bg-slate-50 px-4 py-2.5">Học sinh</th>
                  <th className="sticky top-0 z-10 bg-slate-50 px-3">Khối</th>
                  <th className="sticky top-0 z-10 bg-slate-50 px-3">Môn</th>
                  <th className="sticky top-0 z-10 bg-slate-50 px-3">Ca</th>
                  <th className="sticky top-0 z-10 bg-slate-50 px-3">Người dạy</th>
                  <th className="sticky top-0 z-10 bg-slate-50 px-3">Cách làm</th>
                  <th className="sticky top-0 z-10 bg-slate-50 px-3 text-right">Phiếu giấy</th>
                </tr>
              </thead>
              <tbody>
                {hien.map((c) => (
                  <tr key={c.buoi_hoc_hs_id} className="border-t border-slate-100 hover:bg-slate-50/60">
                    <td className="px-4 py-2 font-medium text-slate-800">{c.ho_ten}{c.ma_hs && <span className="ml-1.5 text-[12px] font-normal text-slate-400">{c.ma_hs}</span>}</td>
                    <td className="whitespace-nowrap px-3 text-slate-500">{c.khoi || '—'}</td>
                    <td className="whitespace-nowrap px-3 text-slate-500">{c.mon}</td>
                    <td className="whitespace-nowrap px-3 text-slate-500">{hhmm(c.gio_bat_dau)}{c.gio_ket_thuc ? `–${hhmm(c.gio_ket_thuc)}` : ''}{c.phong ? ` · ${c.phong}` : ''}</td>
                    <td className="whitespace-nowrap px-3 text-slate-500">{c.nguoi_ten ?? '—'}</td>
                    <td className="whitespace-nowrap px-3">
                      {c.che_do && CHE_DO[c.che_do]
                        ? <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${CHE_DO[c.che_do].cls}`}>{CHE_DO[c.che_do].ten}</span>
                        : <span className="text-[12px] text-slate-300">chưa chọn</span>}
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex flex-wrap justify-end gap-1.5">
                        {c.bai_giay.length === 0
                          ? <span className="px-1 text-[12px] text-slate-300">{c.che_do === 'app' ? 'làm trên app — không có phiếu' : 'chưa in phiếu nào'}</span>
                          : c.bai_giay.map((g) => (
                            <button key={g.bai_test_id} onClick={() => inPhieu(g.bai_test_id)} disabled={busy === g.bai_test_id}
                              className={`shrink-0 rounded-md px-2.5 py-1 text-[12px] font-medium disabled:opacity-40 ${g.loai === 'bo_tro_test' ? 'border border-indigo-300 text-indigo-700 hover:bg-indigo-50' : 'bg-indigo-600 text-white hover:bg-indigo-500'}`}>
                              {busy === g.bai_test_id ? '…' : `🖨 ${g.loai === 'bo_tro_test' ? 'Test' : 'Luyện'} · ${g.so_cau} câu`}
                            </button>
                          ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      {inBai && <TrangIn bai={inBai} onDong={() => setInBai(null)} />}
    </div>
  )
}
