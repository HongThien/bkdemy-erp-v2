// KHO TÀI LIỆU › tab "Bài tập bổ trợ cá nhân" › "Giao theo nhóm" (Thùy 14/12: "Cái này cũng vào Kho tài liệu chung").
// Mỗi dòng = MỘT LẦN GIAO bài tập bổ trợ cho một em (Hồ sơ học tập → "Giao bài tập bổ trợ"), kèm các nhóm của lần đó:
//   📱 đang treo trên app · 📄 chỉ phát phiếu giấy · ✓ em đã nộp test · huỷ. Đọc fn_bt_phieu_kho (đã lọc quyền môn ở DB), mặc định 14 ngày gần nhất.
// In / in lại phiếu giấy: dùng đúng trang in của bài tập bổ trợ (PhieuBaiTapIn) — nhóm đã rời vì test / huỷ thì không in nữa.
// CHỈ XEM + IN: giao mới làm ở Hồ sơ học tập. Phiếu giấy không có đường nhập kết quả.
import { useEffect, useState } from 'react'
import { phieuKho, type GiaoKho } from '../../lib/baiTapBoTro'
import { homNayVN, congNgay, ddmmVN, ngayCuaTs } from '../../lib/tuan'
import PhieuBaiTapIn from '../botro/PhieuBaiTapIn'
import { TenCT } from '../kho/ui'

const TT: Record<GiaoKho['nhom'][number]['tt'], { ten: string; cls: string }> = {
  treo: { ten: '📱 app', cls: 'border-sky-200 bg-sky-50 text-sky-700' },
  giay: { ten: '📄 giấy', cls: 'border-amber-200 bg-amber-50 text-amber-800' },
  test: { ten: '✓ đã test', cls: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
  huy: { ten: 'đã huỷ', cls: 'border-slate-200 bg-slate-50 text-slate-500' },
}
const gioCua = (t: string) => new Date(t).toLocaleTimeString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit' })

// mon: undefined = mọi môn (theo quyền, DB tự lọc) · string = đúng môn đang chọn · string[] = các môn được phân.
export default function KhoBaiTapGiao({ mon, q }: { mon?: string | string[]; q: string }) {
  const [den, setDen] = useState(homNayVN())
  const [tu, setTu] = useState(congNgay(homNayVN(), -13))
  const [rows, setRows] = useState<GiaoKho[]>([])
  const [loading, setLoading] = useState(true)
  const [loi, setLoi] = useState<string | null>(null)
  const [inNhom, setInNhom] = useState<string[] | null>(null)
  const monKhoa = mon === undefined ? '' : Array.isArray(mon) ? mon.join(',') : mon

  useEffect(() => {
    let alive = true
    setLoading(true); setRows([]); setLoi(null)   // đổi khoảng ngày / môn = đổi ngữ cảnh ⇒ reset là đúng
    phieuKho({ mon: mon === undefined ? null : Array.isArray(mon) ? mon : [mon], tu, den })
      .then((r) => { if (alive) setRows(r.giao) }).catch((e: any) => { if (alive) setLoi(e?.message ?? String(e)) }).finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [tu, den, monKhoa])   // eslint-disable-line react-hooks/exhaustive-deps

  const tim = q.trim().toLowerCase()
  const hien = rows.filter((g) => !tim || g.hs.ho_ten.toLowerCase().includes(tim) || (g.hs.ma_hs ?? '').toLowerCase().includes(tim))
  const o = 'h-7 rounded-md border border-slate-200 bg-white px-2 text-[13px] outline-none focus:border-indigo-400'

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="text-[13px] text-slate-500">Giao từ</span>
        <input type="date" value={tu} max={den} onChange={(e) => e.target.value && setTu(e.target.value)} className={o} />
        <span className="text-[13px] text-slate-500">đến</span>
        <input type="date" value={den} min={tu} onChange={(e) => e.target.value && setDen(e.target.value)} className={o} />
        <span className="ml-auto text-[12px] text-slate-400">Chỉ xem và in phiếu — giao mới ở Hồ sơ học tập. Phiếu giấy không nhập Đúng / Sai.</span>
      </div>
      {loi && <p className="mb-3 rounded-lg bg-rose-50 px-3 py-2 text-[13px] text-rose-700">{loi}</p>}
      {loading ? <p className="text-sm text-slate-400">Đang tải…</p>
        : hien.length === 0 ? <div className="rounded-xl border border-dashed border-slate-200 py-14 text-center text-sm text-slate-400">{rows.length ? 'Không có em nào khớp.' : `Từ ${ddmmVN(tu)} đến ${ddmmVN(den)} chưa có lần giao bài tập bổ trợ nào.`}</div>
        : (
          <div className="rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-[13px]">
              <thead className="text-left text-[11px] uppercase tracking-wide text-slate-400">
                <tr>
                  {['Ngày giao', 'Học sinh', 'Lớp', 'Môn', 'Người giao', 'Các nhóm'].map((t) => <th key={t} className="sticky top-0 z-10 bg-slate-50 px-3 py-2.5 first:pl-4">{t}</th>)}
                  <th className="sticky top-0 z-10 bg-slate-50 px-3 text-right">Phiếu giấy</th>
                </tr>
              </thead>
              <tbody>
                {hien.map((g) => {
                  const inDuoc = g.nhom.filter((n) => n.tt === 'treo' || n.tt === 'giay').map((n) => n.id)
                  return (
                    <tr key={g.ket_luan_id} className="border-t border-slate-100 align-top hover:bg-slate-50/60">
                      <td className="whitespace-nowrap py-2 pl-4 pr-3 text-slate-500">{ddmmVN(ngayCuaTs(Date.parse(g.giao_at)))} <span className="text-[11.5px] text-slate-400">{gioCua(g.giao_at)}</span></td>
                      <td className="px-3 py-2 font-medium text-slate-800">{g.hs.ho_ten}{g.hs.ma_hs && <span className="ml-1.5 text-[12px] font-normal text-slate-400">{g.hs.ma_hs}</span>}</td>
                      <td className="whitespace-nowrap px-3 py-2 text-slate-500">{g.ten_lop ?? '—'}</td>
                      <td className="whitespace-nowrap px-3 py-2 text-slate-500">{g.mon}</td>
                      <td className="whitespace-nowrap px-3 py-2 text-slate-500">{g.nguoi_ten ?? '—'}</td>
                      <td className="px-3 py-2">
                        <div className="flex flex-wrap gap-1">
                          {g.nhom.map((n) => (
                            <span key={n.id} className={`rounded-full border px-2 py-0.5 text-[11.5px] ${TT[n.tt].cls}`}>
                              <TenCT ten={n.ten} /> <span className="font-semibold">· {TT[n.tt].ten}</span>{n.lan > 1 ? ` · nhắc lần ${n.lan}` : ''}
                            </span>
                          ))}
                        </div>
                        {g.ghi_chu && <div className="mt-1 text-[12px] text-slate-400">{g.ghi_chu}</div>}
                      </td>
                      <td className="px-3 py-2 text-right">
                        {inDuoc.length === 0 ? <span className="text-[12px] text-slate-300">nhóm đã rời</span>
                          : <button onClick={() => setInNhom(inDuoc)} className="shrink-0 whitespace-nowrap rounded-md bg-indigo-600 px-2.5 py-1 text-[12px] font-medium text-white hover:bg-indigo-500">🖨 In phiếu{inDuoc.length > 1 ? ` · ${inDuoc.length} nhóm` : ''}</button>}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      {inNhom && <PhieuBaiTapIn nhom={inNhom} onDong={() => setInNhom(null)} />}
    </div>
  )
}
