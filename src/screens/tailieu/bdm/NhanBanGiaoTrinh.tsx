// ⧉ Nhân bản giáo trình sang lớp khác (Thùy 06/12 — 11B1 tách khỏi 11B2: "đáng lẽ phải có tính năng nhân bản giáo trình").
// Một lượt gọi xem (fn_tl_nhan_ban_xem) + một RPC ghi một giao dịch (fn_tl_nhan_ban_giao_trinh, mig 202612061153):
//   · lớp đích chưa có giáo trình cùng nhánh ⇒ tạo "Giáo trình <lớp>"; đã có ⇒ chép buổi VÀO giáo trình đó (1 lớp × 1 nhánh = 1 giáo trình).
//   · "Học chung trước khi tách lớp" ⇒ buổi đặt TRƯỚC các buổi đang có + đánh dấu học chung (buổi kế tiếp không đề xuất dạy lại).
//   · chép ĐỘC LẬP (cùng bộ chép của "📥 Lấy buổi từ lớp khác") + phần luyện lại khi buổi nó trỏ tới cũng được chép.
// Chọn buổi theo ngày chỉ là lọc theo lựa chọn UI trên danh sách đang hiện (ngày lấy từ DB).
import { useEffect, useMemo, useState } from 'react'
import { nhanBanXem, nhanBanGiaoTrinh, type NhanBanXem, type NhanBanKetQua } from '../../../lib/tailieu'
import { Shell, Field, inp } from '../../kho/ui'

function ddmm(iso: string | null): string {
  if (!iso) return ''
  const [, m, d] = iso.split('-')
  return `${d}/${m}`
}

export default function NhanBanGiaoTrinh({ nguonId, nhanhTen, onClose, onMo }: {
  nguonId: string
  nhanhTen: string | null   // nhãn nhánh do màn danh sách đưa (một chỗ suy nhãn)
  onClose: (daNhanBan: boolean) => void
  onMo: (taiLieuId: string, nhanh: string | null) => void
}) {
  const [xem, setXem] = useState<NhanBanXem | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const [lopId, setLopId] = useState<string>('')
  const [chon, setChon] = useState<Set<string>>(new Set())
  const [hocChung, setHocChung] = useState(false)
  const [moTa, setMoTa] = useState('')
  const [truocNgay, setTruocNgay] = useState('')
  const [busy, setBusy] = useState(false)
  const [kq, setKq] = useState<NhanBanKetQua | null>(null)

  useEffect(() => {
    nhanBanXem(nguonId).then((x) => { setXem(x); setChon(new Set(x.buoi.map((b) => b.id))) }).catch((e) => setErr(e.message ?? String(e)))
  }, [nguonId])

  const lop = useMemo(() => xem?.lop.find((l) => l.id === lopId) ?? null, [xem, lopId])
  const tenLopNguon = xem?.nguon.ten_lop ?? 'lớp nguồn'

  function chonTruocNgay(d: string) {
    setTruocNgay(d)
    if (!xem || !d) return
    setChon(new Set(xem.buoi.filter((b) => b.ngay && b.ngay < d).map((b) => b.id)))
  }
  function bat(id: string) {
    setChon((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n })
  }
  async function nhanBan() {
    if (!xem || !lopId || chon.size === 0) return
    setBusy(true); setErr(null)
    try {
      const tatCa = chon.size === xem.buoi.length
      setKq(await nhanBanGiaoTrinh(nguonId, lopId, tatCa ? null : xem.buoi.filter((b) => chon.has(b.id)).map((b) => b.id), hocChung, moTa))
    } catch (e: any) { setErr(e.message ?? String(e)) }
    setBusy(false)
  }

  if (kq) return (
    <Shell title="⧉ Đã nhân bản" onClose={() => onClose(true)}>
      <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13.5px] text-emerald-800">
        {kq.tao_moi ? <>Đã tạo <b>{kq.ten}</b></> : <>Đã chép vào <b>{kq.ten}</b></>}: <b>{kq.so_buoi}</b> buổi · <b>{kq.so_cau}</b> câu
        {kq.hoc_chung && <> · đánh dấu 👥 học chung{!kq.tao_moi && ', đặt trước các buổi đang có'}</>}.
      </div>
      <div className="flex justify-end gap-2">
        <button onClick={() => onClose(true)} className="rounded-md px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100">Đóng</button>
        <button onClick={() => onMo(kq.tai_lieu_id, kq.nhanh)} className="rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-500">Mở giáo trình</button>
      </div>
    </Shell>
  )

  return (
    <Shell title={`⧉ Nhân bản ${xem ? `«${xem.nguon.ten}»` : 'giáo trình'} sang lớp khác`} onClose={() => onClose(false)}>
      {!xem ? <p className="mb-3 text-sm text-slate-400">{err ? <span className="text-rose-600">{err}</span> : 'Đang tải…'}</p> : (<>
        <div className="mb-4 text-[12px] text-slate-500">
          Nguồn: lớp <b className="text-slate-700">{tenLopNguon}</b> · khối {xem.nguon.khoi} · {xem.nguon.mon}{nhanhTen ? ` · ${nhanhTen}` : ''} · {xem.buoi.length} buổi
        </div>

        <Field label="1. Lớp đích (cùng khối, cùng môn)">
          {xem.lop.length === 0 ? <div className="text-[12px] italic text-slate-400">Không có lớp khác đang học cùng khối {xem.nguon.khoi}.</div>
            : <select value={lopId} onChange={(e) => setLopId(e.target.value)} className={inp}>
              <option value="">— Chọn lớp —</option>
              {xem.lop.map((l) => <option key={l.id} value={l.id}>{l.ten_lop}{l.bac ? ` · bậc ${l.bac}` : ''}{l.gt_id ? ` — đã có «${l.gt_ten}»` : ''}</option>)}
            </select>}
        </Field>
        {lop && (lop.gt_id
          ? <div className="-mt-1 mb-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-[12.5px] text-amber-800">
              Lớp {lop.ten_lop} đã có <b>«{lop.gt_ten}»</b> ({lop.gt_so_buoi ?? 0} buổi) cùng nhánh ⇒ các buổi chọn bên dưới được chép <b>VÀO</b> giáo trình đó
              ({hocChung ? 'đặt TRƯỚC các buổi đang có' : 'thêm vào cuối'}), không tạo giáo trình thứ hai.
            </div>
          : <div className="-mt-1 mb-3">
              <div className="mb-1.5 text-[12.5px] text-slate-600">Tạo mới: <b>Giáo trình {lop.ten_lop}{moTa.trim() ? ` · ${moTa.trim()}` : ''}</b>{nhanhTen && <span className="ml-1 rounded bg-slate-100 px-1.5 py-0.5 text-[10.5px] font-semibold text-slate-600">{nhanhTen}</span>}</div>
              <input value={moTa} onChange={(e) => setMoTa(e.target.value)} className={inp} placeholder="Mô tả thêm (tuỳ chọn) — để trống nếu lớp chỉ có 1 giáo trình mỗi nhánh" />
            </div>)}

        <label className={`mb-4 flex cursor-pointer items-start gap-2 rounded-md border px-3 py-2 text-[13px] ${hocChung ? 'border-indigo-300 bg-indigo-50 text-indigo-900' : 'border-slate-200 text-slate-700'}`}>
          <input type="checkbox" className="mt-0.5" checked={hocChung} onChange={(e) => setHocChung(e.target.checked)} />
          <span><b>👥 Học chung trước khi tách lớp</b>
            <span className="block text-[11.5px] text-slate-500">Lớp đích đã học các buổi này cùng lớp {tenLopNguon}: đặt trước các buổi đang có, và "buổi kế tiếp" không đề xuất dạy lại.</span></span>
        </label>

        {/* không dùng <Field> (là <label>): bấm chữ trong label sẽ kích nút đầu tiên */}
        <div className="mb-2">
          <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wider text-slate-600">2. Buổi chép ({chon.size}/{xem.buoi.length})</span>
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-slate-600">
            <button type="button" onClick={() => { setTruocNgay(''); setChon(new Set(xem.buoi.map((b) => b.id))) }} className="rounded border border-slate-200 px-2 py-0.5 hover:border-indigo-300">Chọn hết</button>
            <button type="button" onClick={() => { setTruocNgay(''); setChon(new Set()) }} className="rounded border border-slate-200 px-2 py-0.5 hover:border-indigo-300">Bỏ hết</button>
            <span className="ml-2">Chỉ buổi {tenLopNguon} dạy trước ngày</span>
            <input type="date" value={truocNgay} onChange={(e) => chonTruocNgay(e.target.value)} className="h-7 rounded-md border border-slate-300 px-1.5 text-[12px]" />
          </div>
        </div>
        <div className="mb-4 max-h-[38vh] overflow-y-auto rounded-md border border-slate-200">
          {xem.buoi.length === 0 ? <div className="px-3 py-3 text-[12px] italic text-slate-400">Giáo trình này chưa có buổi nào.</div>
            : xem.buoi.map((b) => (
              <label key={b.id} className={`flex cursor-pointer items-center gap-2 border-b border-slate-100 px-3 py-1.5 text-[13px] last:border-b-0 ${chon.has(b.id) ? 'bg-white text-slate-800' : 'bg-slate-50 text-slate-400'}`}>
                <input type="checkbox" checked={chon.has(b.id)} onChange={() => bat(b.id)} />
                <span className="min-w-0 flex-1 truncate">{b.tieu_de || `Buổi ${b.stt}`}</span>
                {b.hoc_chung && <span className="shrink-0 rounded bg-indigo-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-indigo-700">👥 học chung</span>}
                <span className="w-16 shrink-0 text-right text-[11.5px] text-slate-500">{b.ngay ? `📅 ${ddmm(b.ngay)}` : 'chưa dạy'}</span>
                <span className="w-14 shrink-0 text-right text-[11.5px] text-slate-400">{b.so_cau} câu</span>
              </label>
            ))}
        </div>

        {err && <p className="mb-2 text-xs text-rose-600">{err}</p>}
        <div className="mb-3 text-[11px] text-slate-400">Chép <b>ĐỘC LẬP</b>: nhóm / dạng bài / BTVN / luyện lại (khi buổi được luyện lại cũng được chép) / câu + cấu hình in của câu. Sau khi nhân bản, hai lớp sửa riêng không ảnh hưởng nhau. Bài đã gán, ET, kết quả chấm của lớp nguồn không chép.</div>
        <div className="flex justify-end gap-2">
          <button onClick={() => onClose(false)} className="rounded-md px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100">Huỷ</button>
          <button onClick={nhanBan} disabled={!lopId || chon.size === 0 || busy} className="rounded-md bg-violet-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-violet-500 disabled:opacity-40">{busy ? 'Đang nhân bản…' : `⧉ Nhân bản ${chon.size} buổi`}</button>
        </div>
      </>)}
    </Shell>
  )
}
