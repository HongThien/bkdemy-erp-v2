// BUỔI BỔ TRỢ CỦA LỚP — lớp luyện đề (spec-luyen-de.md §7; mig 202612042140).
//   Mỗi lớp một khung hằng tuần (thứ · giờ · phòng · người đứng), TỰ NGUYỆN: em không đến không vắng / không bù / không báo PH.
//   Không mở ca, không khoá bài — người đứng chỉ nhìn nhóm đang treo của từng em và tick em nào có đến.
//   Khung KHÔNG nằm trong thoi_khoa_bieu (không sinh ET / điểm danh) nhưng có trên Lịch phòng ⇒ trùng phòng được kiểm.
//   Dùng ở thẻ lớp của tab "Bài tập bổ trợ" (BaiTapBoTroTab). Đổi khung / tick ⇒ trả kết quả cho cha vá tại chỗ (không tải lại cả màn).
//   Danh mục phòng + nhân sự chỉ tải khi mở hộp đặt lịch; danh sách em chỉ tải khi mở hộp tick.
import { useEffect, useState } from 'react'
import {
  luuLichBoTroLop, dongLichBoTroLop, buoiBoTroLop, tickBoTroLop, mauNgayTreo, TEN_THU,
  type LichBoTroLop, type TrungPhong, type BuoiBoTroLop,
} from '../../lib/baiTapBoTro'
import { listPhong, type Phong } from '../../lib/phong'
import { listNhanSu, type NhanSu } from '../../lib/nhansu'
import { congNgay, ddmmVN, homNayVN } from '../../lib/tuan'
import { TenCT } from '../kho/ui'

const O = 'h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-[13px] text-slate-700 outline-none focus:border-indigo-400 disabled:bg-slate-50 disabled:text-slate-400'
const NHAN = 'mb-1 block text-[11.5px] font-medium text-slate-500'
const CHU_NGAY = { xam: 'text-slate-400', vang: 'text-amber-700', do: 'text-rose-700' } as const
const gioCua = (t: string) => new Date(t).toLocaleTimeString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit' })

function Hop({ tieuDe, onDong, children, rong }: { tieuDe: string; onDong: () => void; children: React.ReactNode; rong?: boolean }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onDong() }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [onDong])
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-auto bg-slate-900/30 p-6" onMouseDown={(e) => { if (e.target === e.currentTarget) onDong() }}>
      <div className={`mt-10 w-full ${rong ? 'max-w-3xl' : 'max-w-lg'} rounded-2xl bg-white shadow-xl`}>
        <div className="flex items-center border-b border-slate-100 px-5 py-3">
          <b className="text-[15px] font-semibold text-slate-800">{tieuDe}</b>
          <button onClick={onDong} className="ml-auto rounded-lg px-2 py-1 text-slate-400 hover:bg-slate-100">✕</button>
        </div>
        <div className="px-5 py-4">{children}</div>
      </div>
    </div>
  )
}

// Dòng trên thẻ lớp: khung hiện tại + nút đặt / sửa / tick
export default function BuoiBoTroLop({ lop, lich, onDoi, onMoHoSo }: {
  lop: { lop_id: string; ten_lop: string; mon: string }; lich: LichBoTroLop | null
  onDoi: (lich: LichBoTroLop | null) => void; onMoHoSo?: (hs: string, mon: string) => void
}) {
  const [mo, setMo] = useState<'lich' | 'tick' | null>(null)
  return (
    <div className="mt-2 border-t border-slate-100 pt-2 text-[12.5px] text-slate-600">
      {lich ? (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>Buổi bổ trợ: <b className="font-semibold text-slate-800">{TEN_THU[lich.thu]} · {lich.gio_bat_dau}–{lich.gio_ket_thuc}</b>{lich.phong ? ` · ${lich.phong}` : ''}{lich.nguoi_ten ? ` · ${lich.nguoi_ten}` : <span className="text-amber-700"> · chưa có người đứng</span>}</span>
          <span className="ml-auto flex gap-1.5">
            <button onClick={() => setMo('lich')} className="rounded-md px-2 py-0.5 text-slate-500 hover:bg-slate-100">✎</button>
            {lich.ngay_gan && (
              <button onClick={() => setMo('tick')} className="rounded-md bg-indigo-50 px-2 py-0.5 font-medium text-indigo-700 hover:bg-indigo-100">
                Có đến {ddmmVN(lich.ngay_gan)}: {lich.so_den_gan ?? 0} em
              </button>
            )}
            {!lich.ngay_gan && <span className="text-slate-400">buổi đầu {ddmmVN(lich.ngay_ke)}</span>}
          </span>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <span className="text-slate-400">Chưa đặt buổi bổ trợ hằng tuần.</span>
          <button onClick={() => setMo('lich')} className="ml-auto rounded-md bg-indigo-50 px-2 py-0.5 font-medium text-indigo-700 hover:bg-indigo-100">Đặt lịch</button>
        </div>
      )}
      {mo === 'lich' && <HopLich lop={lop} lich={lich} onDong={() => setMo(null)} onXong={(l) => { onDoi(l); setMo(null) }} />}
      {mo === 'tick' && lich?.ngay_gan && (
        <HopTick lop={lop} lich={lich} onDong={() => setMo(null)} onMoHoSo={onMoHoSo}
          onSoDen={(ngay, n) => { if (ngay === lich.ngay_gan) onDoi({ ...lich, so_den_gan: n }) }} />
      )}
    </div>
  )
}

function HopLich({ lop, lich, onDong, onXong }: {
  lop: { lop_id: string; ten_lop: string }; lich: LichBoTroLop | null; onDong: () => void; onXong: (l: LichBoTroLop | null) => void
}) {
  const [thu, setThu] = useState(lich?.thu ?? 2)
  const [bd, setBd] = useState(lich?.gio_bat_dau ?? '18:00')
  const [kt, setKt] = useState(lich?.gio_ket_thuc ?? '19:30')
  const [phong, setPhong] = useState(lich?.phong ?? '')
  const [nguoi, setNguoi] = useState(lich?.nguoi_dung ?? '')
  const [ghiChu, setGhiChu] = useState(lich?.ghi_chu ?? '')
  const [dsPhong, setDsPhong] = useState<Phong[]>([])
  const [dsNguoi, setDsNguoi] = useState<NhanSu[]>([])
  const [trung, setTrung] = useState<TrungPhong[] | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [dang, setDang] = useState(false)
  const [hoiKetThuc, setHoiKetThuc] = useState(false)
  useEffect(() => {
    listPhong().then(setDsPhong).catch(() => {})
    listNhanSu().then((x) => setDsNguoi(x.filter((n) => n.trang_thai === 'dang_lam'))).catch(() => {})
  }, [])
  const sua = !!lich

  const luu = async (chapNhan: boolean) => {
    setDang(true); setLoi(null)
    try {
      const r = await luuLichBoTroLop({ id: lich?.id ?? null, lop: lop.lop_id, thu, gioBd: bd, gioKt: kt, phong: phong || null, nguoi: nguoi || null, ghiChu, chapNhan })
      if (!r.ok) { setTrung(r.trung); return }
      onXong(r.lich ?? null)
    } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setDang(false) }
  }
  const ketThuc = async () => {
    if (!lich) return
    setDang(true); setLoi(null)
    try { await dongLichBoTroLop(lich.id); onXong(null) } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setDang(false) }
  }
  const chan = (trung ?? []).some((t) => t.muc === 'chan')

  return (
    <Hop tieuDe={`Buổi bổ trợ hằng tuần · ${lop.ten_lop}`} onDong={onDong}>
      <p className="mb-3 text-[12.5px] leading-relaxed text-slate-500">
        Tự nguyện: em không đến không tính vắng, không sinh bù, không báo phụ huynh. Không ET / BTVN / đánh giá, không mở ca. Người đứng chỉ hỗ trợ và tick em nào có đến.
      </p>
      <div className="grid grid-cols-3 gap-3">
        <label><span className={NHAN}>Thứ</span>
          <select value={thu} disabled={sua} onChange={(e) => { setThu(+e.target.value); setTrung(null) }} className={O}>
            {[2, 3, 4, 5, 6, 7, 8].map((t) => <option key={t} value={t}>{TEN_THU[t]}</option>)}
          </select>
        </label>
        <label><span className={NHAN}>Bắt đầu</span><input type="time" value={bd} disabled={sua} onChange={(e) => { setBd(e.target.value); setTrung(null) }} className={O} /></label>
        <label><span className={NHAN}>Kết thúc</span><input type="time" value={kt} disabled={sua} onChange={(e) => { setKt(e.target.value); setTrung(null) }} className={O} /></label>
        <label><span className={NHAN}>Phòng</span>
          <select value={phong} onChange={(e) => { setPhong(e.target.value); setTrung(null) }} className={O}>
            <option value="">— chưa chọn —</option>
            {phong && !dsPhong.some((p) => p.ma_phong === phong) && <option value={phong}>{phong}</option>}
            {dsPhong.map((p) => <option key={p.id} value={p.ma_phong}>{p.ma_phong}{p.ten_phong && p.ten_phong !== p.ma_phong ? ` · ${p.ten_phong}` : ''}</option>)}
          </select>
        </label>
        <label className="col-span-2"><span className={NHAN}>Người đứng buổi</span>
          <select value={nguoi} onChange={(e) => setNguoi(e.target.value)} className={O}>
            <option value="">— chưa phân —</option>
            {nguoi && !dsNguoi.some((n) => n.id === nguoi) && <option value={nguoi}>{lich?.nguoi_ten ?? '…'}</option>}
            {dsNguoi.map((n) => <option key={n.id} value={n.id}>{n.ho_ten}</option>)}
          </select>
        </label>
        <label className="col-span-3"><span className={NHAN}>Ghi chú</span><input value={ghiChu} onChange={(e) => setGhiChu(e.target.value)} className={O} /></label>
      </div>
      {sua && <p className="mt-2 text-[11.5px] text-slate-400">Đổi thứ / giờ: Kết thúc khung này (buổi hôm nay vẫn còn) rồi đặt khung mới — khung mới bắt đầu từ ngày mai.</p>}

      {trung && trung.length > 0 && (
        <div className={`mt-3 rounded-xl px-3 py-2 text-[12.5px] ${chan ? 'bg-rose-50 text-rose-800' : 'bg-amber-50 text-amber-800'}`}>
          <b className="font-semibold">{chan ? 'Trùng phòng — không lưu được:' : 'Trùng phòng với buổi bổ trợ khác:'}</b>
          <ul className="mt-1 space-y-0.5">
            {trung.map((t, i) => <li key={i}>{t.tieu_de} · {t.gio_bat_dau}–{t.gio_ket_thuc}{t.phu_trach ? ` · ${t.phu_trach}` : ''} · {t.ngay.map(ddmmVN).join(', ')}</li>)}
          </ul>
        </div>
      )}
      {loi && <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">{loi}</p>}

      <div className="mt-4 flex items-center gap-2">
        {sua && !hoiKetThuc && <button onClick={() => setHoiKetThuc(true)} disabled={dang} className="rounded-lg px-3 py-2 text-[13px] text-rose-600 hover:bg-rose-50">Kết thúc khung…</button>}
        {sua && hoiKetThuc && (
          <span className="flex items-center gap-2 text-[12.5px] text-slate-600">
            Kết thúc sau hôm nay?
            <button onClick={ketThuc} disabled={dang} className="rounded-lg bg-rose-600 px-3 py-1.5 font-medium text-white hover:bg-rose-700">Kết thúc</button>
            <button onClick={() => setHoiKetThuc(false)} className="rounded-lg px-2 py-1.5 hover:bg-slate-100">Thôi</button>
          </span>
        )}
        <span className="ml-auto flex gap-2">
          <button onClick={onDong} className="rounded-lg px-3 py-2 text-[13px] text-slate-600 hover:bg-slate-100">Đóng</button>
          {trung && trung.length > 0 && !chan
            ? <button onClick={() => luu(true)} disabled={dang} className="rounded-lg bg-amber-600 px-4 py-2 text-[13px] font-medium text-white hover:bg-amber-700">Vẫn lưu</button>
            : <button onClick={() => luu(false)} disabled={dang || chan} className="rounded-lg bg-indigo-600 px-4 py-2 text-[13px] font-medium text-white hover:bg-indigo-700 disabled:opacity-50">{dang ? 'Đang lưu…' : 'Lưu'}</button>}
        </span>
      </div>
    </Hop>
  )
}

function HopTick({ lop, lich, onDong, onSoDen, onMoHoSo }: {
  lop: { lop_id: string; ten_lop: string; mon: string }; lich: LichBoTroLop; onDong: () => void
  onSoDen: (ngay: string, n: number) => void; onMoHoSo?: (hs: string, mon: string) => void
}) {
  const [ngay, setNgay] = useState(lich.ngay_gan as string)
  const [b, setB] = useState<BuoiBoTroLop | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [dangGhi, setDangGhi] = useState<string | null>(null)
  useEffect(() => {
    let song = true
    setLoi(null)   // đổi ngày = đổi ngữ cảnh ⇒ đọc lại; giữ danh sách cũ (mờ) tới khi có danh sách mới
    buoiBoTroLop(lich.id, ngay).then((x) => { if (song) setB(x) }).catch((e) => { if (song) setLoi(e?.message ?? String(e)) })
    return () => { song = false }
  }, [lich.id, ngay])
  const hn = homNayVN()
  const truoc = congNgay(ngay, -7)
  const sau = congNgay(ngay, 7)

  const tick = async (hs: string, coDen: boolean) => {
    setDangGhi(hs); setLoi(null)
    try {
      const r = await tickBoTroLop(lich.id, ngay, hs, coDen)
      setB((p) => p && { ...p, so_den: r.so_den, hs: p.hs.map((h) => h.hoc_sinh_id === hs ? { ...h, co_den: r.co_den, tick_at: r.tick_at, tick_ten: r.co_den ? 'bạn' : null } : h) })
      onSoDen(ngay, r.so_den)
    } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setDangGhi(null) }
  }

  return (
    <Hop tieuDe={`Có đến buổi bổ trợ · ${lop.ten_lop}`} onDong={onDong} rong>
      <div className="mb-3 flex items-center gap-2 text-[13px]">
        <button onClick={() => setNgay(truoc)} disabled={truoc < lich.hieu_luc_tu} className="rounded-lg border border-slate-200 px-2.5 py-1 hover:bg-slate-50 disabled:opacity-40">‹</button>
        <b className="font-semibold text-slate-800">{TEN_THU[lich.thu]} {ddmmVN(ngay)} · {lich.gio_bat_dau}–{lich.gio_ket_thuc}</b>
        <button onClick={() => setNgay(sau)} disabled={sau > hn} className="rounded-lg border border-slate-200 px-2.5 py-1 hover:bg-slate-50 disabled:opacity-40">›</button>
        {b && <span className="ml-auto text-slate-500"><b className="font-semibold text-slate-800">{b.so_den}</b> em có đến</span>}
      </div>
      <p className="mb-2 text-[12px] text-slate-400">Tick em nào có đến (tự nguyện — em không đến không tính vắng). Bên cạnh là nhóm đang treo để biết hỗ trợ gì; nhóm chỉ rời khi em nộp test trên app.</p>
      {loi && <p className="mb-2 rounded-xl bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">{loi}</p>}
      {!b ? (!loi && <p className="text-[13px] text-slate-400">Đang đọc…</p>) : (
        <div className={`max-h-[60vh] overflow-auto rounded-xl border border-slate-100 ${b.ngay !== ngay ? 'opacity-60' : ''}`}>
          {b.hs.map((h) => (
            <label key={h.hoc_sinh_id} className="flex cursor-pointer items-start gap-3 border-b border-slate-50 px-3 py-2 last:border-0 hover:bg-slate-50">
              <input type="checkbox" checked={h.co_den} disabled={!b.sua_duoc || dangGhi === h.hoc_sinh_id} onChange={(e) => tick(h.hoc_sinh_id, e.target.checked)} className="mt-1 h-4 w-4 accent-indigo-600" />
              <span className="min-w-[150px]">
                {onMoHoSo
                  ? <button type="button" onClick={(e) => { e.preventDefault(); onMoHoSo(h.hoc_sinh_id, lop.mon) }} className="text-left text-[13px] font-medium text-indigo-700 hover:underline">{h.ho_ten}</button>
                  : <span className="text-[13px] font-medium text-slate-800">{h.ho_ten}</span>}
                {h.co_den && h.tick_at && <small className="block text-[11px] text-slate-400">{h.tick_ten ?? ''} · {gioCua(h.tick_at)}</small>}
              </span>
              <span className="flex flex-1 flex-wrap gap-1">
                {h.so_treo === 0 ? <span className="text-[12px] text-slate-300">không treo nhóm nào</span> : h.nhom.map((n, i) => (
                  <span key={i} className="rounded-md bg-slate-50 px-1.5 py-0.5 text-[12px] text-slate-700"><TenCT ten={n.ten} /> <span className={`text-[11px] font-semibold ${CHU_NGAY[mauNgayTreo(n.ngay)]}`}>{n.ngay}n</span></span>
                ))}
              </span>
            </label>
          ))}
        </div>
      )}
    </Hop>
  )
}
