// BÀI TẬP BỔ TRỢ — NHÓM ĐANG TREO theo lớp (spec-luyen-de.md; mig 202612042141 fn_bt_nhom_treo_lop).
// Thùy 14/12: bài tập bổ trợ = giao THÊM cho mọi em (không còn "lớp luyện đề") ⇒ lớp hiện ở đây = lớp CÓ bài tập bổ trợ
//   (đang treo, hoặc giao / rời trong tuần — mig 202612141750). Dòng "buổi bổ trợ của lớp" chỉ hiện ở lớp đã có khung; đặt khung mới chờ luật ca cố định.
// Thùy 04/12: "Nhiệm vụ của TA là phải giảm số nhóm bài đang treo."
//   Dùng 2 nơi: tab "Bài tập bổ trợ" ở Danh sách bổ trợ (môn trong phạm vi xem) · lá "Bài tập bổ trợ" của trợ giảng (cuaToi: lớp mình phụ trách).
//   Số theo lớp: đang treo · đầu tuần (suy từ sổ: đang treo lúc 00:00 thứ Hai) · gỡ trong tuần (em test xong) · mới giao · treo lâu nhất.
//   Bảng TỪNG EM (em treo nhiều nhất ở trên) và bảng THEO NHÓM (nhóm nhiều em treo ⇒ nên giảng chung ở buổi bổ trợ của lớp).
//   Mỗi thẻ lớp có dòng BUỔI BỔ TRỢ CỦA LỚP (BuoiBoTroLop): đặt khung hằng tuần + tick em có đến (tự nguyện, spec §7).
//   14/12 (bước 3): mỗi em có nút 🖨 In phiếu (các nhóm đang treo của em — lô chưa làm kế tiếp, giấy không chấm). Nhóm chỉ phát phiếu giấy không vào các số ở đây.
//   Màu số ngày treo chỉ để nhìn (< 5 xám · 5–8 vàng · ≥ 9 đỏ). Mọi số do DB trả — màn chỉ hiện. Đọc một lần lúc mở; ↻ để đọc lại (không polling).
import { useEffect, useState } from 'react'
import { nhomTreoLop, mauNgayTreo, CLS_NGAY_TREO, type NhomTreoLop } from '../../lib/baiTapBoTro'
import { MON_CO_KHO } from '../../lib/mon'
import { useMonChon } from '../../hooks/useMonScope'
import { ddmmVN, ngayCuaTs } from '../../lib/tuan'
import BuoiBoTroLop from './BuoiBoTroLop'
import PhieuBaiTapIn from './PhieuBaiTapIn'
import { TenCT } from '../kho/ui'

const O_LOC = 'h-9 rounded-lg border border-slate-200 bg-white px-3 text-[13px] font-medium text-slate-700 outline-none focus:border-indigo-400 disabled:opacity-100'
const TH = 'border-b border-slate-200 px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-400'
const TD = 'border-b border-slate-100 px-3 py-2.5 align-top'
const gioCua = (t: string) => new Date(t).toLocaleTimeString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit' })
const CHU_NGAY = { xam: 'text-slate-400', vang: 'text-amber-700', do: 'text-rose-700' } as const
const Ngay = ({ n }: { n: number }) => <span className={`rounded-full px-1.5 py-px text-[11.5px] font-semibold tabular-nums ${CLS_NGAY_TREO[mauNgayTreo(n)]}`}>{n} ngày</span>

export default function BaiTapBoTroTab({ cuaToi = false, onMoHoSo }: { cuaToi?: boolean; onMoHoSo?: (hs: string, mon: string) => void }) {
  const monChon = useMonChon(MON_CO_KHO, null)
  const mon = cuaToi ? null : monChon.mon
  const [lop, setLop] = useState('')
  const [d, setD] = useState<NhomTreoLop | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [dangTai, setDangTai] = useState(false)
  const [luot, setLuot] = useState(0)
  const [inNhom, setInNhom] = useState<string[] | null>(null)   // id các nhóm đang mở trang in phiếu giấy (14/12 bước 3)
  useEffect(() => { setLop('') }, [mon])
  useEffect(() => {
    if (!cuaToi && !mon) return
    let song = true
    setLoi(null); setDangTai(true)   // đổi ngữ cảnh ⇒ đọc lại; giữ bảng cũ (mờ) tới khi có bảng mới
    nhomTreoLop({ mon, lop: lop || null, cuaToi }).then((x) => { if (song) setD(x) })
      .catch((e) => { if (song) setLoi(e?.message ?? String(e)) }).finally(() => { if (song) setDangTai(false) })
    return () => { song = false }
  }, [mon, lop, cuaToi, luot])

  return (
    <div className={`min-h-0 flex-1 overflow-auto px-8 py-4 transition-opacity ${dangTai && d ? 'opacity-60' : ''}`}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {!cuaToi && (
          <select value={mon ?? ''} disabled={monChon.mons.length <= 1} onChange={(e) => monChon.setMon(e.target.value)} className={O_LOC}>
            {monChon.mons.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        )}
        <select value={lop} onChange={(e) => setLop(e.target.value)} className={O_LOC}>
          <option value="">{cuaToi ? 'Mọi lớp của tôi có bài tập' : 'Mọi lớp có bài tập'}</option>
          {(d?.lop ?? []).map((l) => <option key={l.lop_id} value={l.lop_id}>{l.ten_lop}</option>)}
        </select>
        <button onClick={() => setLuot((v) => v + 1)} title="Đọc lại" className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-[13px] text-slate-600 hover:bg-slate-50">↻</button>
        {d && <span className="text-[12px] text-slate-400">số tính lúc {gioCua(d.tinh_at)} · tuần từ {ddmmVN(d.tuan_tu)}</span>}
      </div>
      {loi && <p className="mb-3 rounded-xl bg-rose-50 px-4 py-2 text-[13px] text-rose-700">Không đọc được: {loi}</p>}
      {!d ? (!loi && <p className="text-[13px] text-slate-400">Đang đọc…</p>) : d.lop.length === 0 ? (
        <p className="rounded-2xl bg-white px-4 py-6 text-center text-[13px] text-slate-400 shadow-sm">{cuaToi ? 'Các lớp bạn phụ trách chưa có em nào được giao bài tập bổ trợ.' : 'Môn này chưa có em nào được giao bài tập bổ trợ. Trưởng khối giao ở Hồ sơ học tập của từng em (nút “Giao bài tập bổ trợ”).'}</p>
      ) : <>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {d.lop.map((l) => (
            <div key={l.lop_id} className="rounded-2xl bg-white px-4 py-3 shadow-sm">
              <div className="flex items-baseline gap-2">
                <b className="text-[15px] font-semibold text-slate-800">{l.ten_lop}</b>
                <span className="text-[12px] text-slate-400">{l.mon}</span>
                {l.lau_nhat != null && <span className="ml-auto text-[12px] text-slate-500">lâu nhất <Ngay n={l.lau_nhat} /></span>}
              </div>
              <div className="mt-1 flex items-end gap-4">
                <div><small className="block text-[11.5px] text-slate-500">Đang treo</small><b className="text-[28px] font-semibold leading-none text-slate-900">{l.dang_treo}</b></div>
                <div className="pb-0.5 text-[12.5px] leading-relaxed text-slate-600">
                  đầu tuần <b className="font-semibold">{l.dau_tuan}</b> · gỡ <b className="font-semibold text-emerald-700">{l.go_tuan}</b> · mới giao <b className="font-semibold">{l.moi_tuan}</b>{l.huy_tuan ? ` · huỷ ${l.huy_tuan}` : ''}
                </div>
              </div>
              {l.lich && <BuoiBoTroLop lop={l} lich={l.lich} onMoHoSo={onMoHoSo}
                onDoi={(lich) => setD((p) => p && { ...p, lop: p.lop.map((x) => x.lop_id === l.lop_id ? { ...x, lich } : x) })} />}
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
            <div className="px-4 pb-1 pt-3 text-[14px] font-semibold text-slate-800">Từng em <span className="text-[12px] font-normal text-slate-400">· treo nhiều nhất ở trên{onMoHoSo ? ' · bấm tên mở Hồ sơ' : ''}</span></div>
            <table className="w-full min-w-[800px] border-collapse text-[13px] text-slate-700">
              <thead><tr>{['Em', 'Lớp', 'Treo', 'Lâu nhất', 'Các nhóm', 'Luyện gần nhất', 'Gỡ tuần này', 'Phiếu giấy'].map((t) => <th key={t} className={TH}>{t}</th>)}</tr></thead>
              <tbody>
                {d.em.length === 0 ? <tr><td colSpan={8} className="px-3 py-6 text-center text-slate-400">Không em nào đang treo nhóm.</td></tr> : d.em.map((e) => (
                  <tr key={`${e.hoc_sinh_id}|${e.mon}`}>
                    <td className={TD}>
                      {onMoHoSo ? <button onClick={() => onMoHoSo(e.hoc_sinh_id, e.mon)} className="text-left font-medium text-indigo-700 hover:underline">{e.ho_ten}</button> : <span className="font-medium text-slate-800">{e.ho_ten}</span>}
                      {e.ma_hs && <small className="block text-[11px] text-slate-400">{e.ma_hs}</small>}
                    </td>
                    <td className={TD}>{e.ten_lop}</td>
                    <td className={`${TD} font-semibold`}>{e.so_treo}</td>
                    <td className={TD}><Ngay n={e.lau_nhat} /></td>
                    <td className={TD}>
                      <div className="flex flex-wrap gap-1">
                        {e.nhom.map((n) => <span key={n.id} className="rounded-md bg-slate-50 px-1.5 py-0.5 text-[12px] text-slate-700"><TenCT ten={n.ten} /> <span className={`text-[11px] font-semibold ${CHU_NGAY[mauNgayTreo(n.ngay)]}`}>{n.ngay}n</span>{n.lan > 1 ? <span className="text-[11px] text-indigo-600"> ×{n.lan}</span> : null}</span>)}
                      </div>
                    </td>
                    <td className={`${TD} text-[12.5px] text-slate-500`}>{e.luyen_gan_nhat ? ddmmVN(ngayCuaTs(Date.parse(e.luyen_gan_nhat))) : <span className="text-slate-300">chưa luyện</span>}</td>
                    <td className={TD}>{e.go_tuan || <span className="text-slate-300">—</span>}</td>
                    <td className={TD}><button onClick={() => setInNhom(e.nhom.map((n) => n.id))} title="In phiếu bài tập của em (các nhóm đang treo) — giấy để em làm, không nhập Đúng / Sai" className="whitespace-nowrap rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[12px] font-medium text-slate-600 hover:border-indigo-300">🖨 In</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
            <div className="px-4 pb-1 pt-3 text-[14px] font-semibold text-slate-800">Theo nhóm <span className="text-[12px] font-normal text-slate-400">· nhiều em treo ⇒ nên giảng chung ở buổi bổ trợ của lớp</span></div>
            <table className="w-full border-collapse text-[13px] text-slate-700">
              <thead><tr>{['Nhóm', 'Số em', 'Lâu nhất', 'Lớp'].map((t) => <th key={t} className={TH}>{t}</th>)}</tr></thead>
              <tbody>
                {d.nhom.length === 0 ? <tr><td colSpan={4} className="px-3 py-6 text-center text-slate-400">—</td></tr> : d.nhom.map((n) => (
                  <tr key={`${n.mon}|${n.ma}`}>
                    <td className={`${TD} font-medium text-slate-800`}><TenCT ten={n.ten} /></td>
                    <td className={`${TD} font-semibold`}>{n.so_em}</td>
                    <td className={TD}><Ngay n={n.lau_nhat} /></td>
                    <td className={`${TD} text-[12.5px] text-slate-500`}>{n.lop.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-2 text-[11.5px] leading-relaxed text-slate-400">
          Nhóm chỉ rời danh sách khi em nộp bài test của nhóm (hoặc trưởng khối huỷ). “Đầu tuần” = nhóm đang treo lúc 00:00 thứ Hai, đọc từ sổ (ngày giao · ngày rời không đổi được).
          Màu số ngày chỉ để nhìn: dưới 5 ngày xám · 5–8 vàng · từ 9 ngày đỏ. Số nhóm treo chưa tính vào hiệu suất / lương.
          Phiếu giấy chỉ để em làm ở nhà (không nhập Đúng / Sai); nhóm chỉ phát phiếu giấy không nằm ở bảng này.
        </p>
      </>}
      {inNhom && <PhieuBaiTapIn nhom={inNhom} onDong={() => setInNhom(null)} />}
    </div>
  )
}
