// TAG TRÊN THẺ CÂU (Thùy 05/12, spec-kho-cau-hoi.md §17 — mockup docs/mockup-tag-chuyen-kho.html): dùng chung cho 3 popup của một dạng
// (📚 Kho câu · 🎯 Kho Test · 🏫 Kho trên lớp). ⭐ Standard · 🔁 Giải lại · 🖼 Vẽ lại hình. Mọi người thấy DẤU; NÚT chỉ hiện khi DB nói
// `duoc_sua` (trưởng khối đúng khối trở lên — DB kiểm lại lúc ghi). Ghi xong: hỏi lại dấu các mã đang hiện (một lượt), không tải lại danh sách.
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { dauTag, ganStandard, canLamLai, daXemBanSua, chuyenKho3, type DauTag, type KhoHoiTag, type KhoTag, type KetQuaTag, type LoaiLamLai, type DichKho, type KetQuaChuyen } from '../../lib/kho/tagCau'

const loiChu = (e: unknown) => (e instanceof Error ? e.message : typeof e === 'object' && e && 'message' in e ? String((e as { message: unknown }).message) : String(e))
const ngay = (s: string) => { const d = new Date(s); return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` }
const TEN: Record<LoaiLamLai, { nut: string; cho: string; xong: string }> = {
  giai_lai: { nut: '🔁 Giải lại', cho: '🔁 Chờ Claude giải lại', xong: 'Claude đã giải lại' },
  ve_lai: { nut: '🖼 Vẽ lại', cho: '🖼 Chờ Claude vẽ lại hình', xong: 'Claude đã vẽ lại hình' },
}

/** Dấu tag của các mã đang hiện: hỏi DB một lượt cho mã chưa hỏi. `ghi` chạy một lệnh ghi rồi hỏi lại dấu của mọi mã đang hiện
 *  (⭐ đổi cả họ gốc–bản sao, 🔁 / 🖼 của bài nhiều ý đổi mọi ý). Lỗi từng câu (DB từ chối riêng) trả về dạng chữ. */
export function useTagCau(kho: KhoHoiTag | null, ma: string[]) {
  const [dau, setDau] = useState<Map<string, DauTag>>(new Map())
  const daHoi = useRef<Set<string>>(new Set())
  useEffect(() => { daHoi.current = new Set(); setDau(new Map()) }, [kho])
  const khoa = ma.join('|')
  useEffect(() => {
    if (!kho) return
    const thieu = ma.filter((m) => !daHoi.current.has(m)).slice(0, 500)
    if (!thieu.length) return
    thieu.forEach((m) => daHoi.current.add(m))
    dauTag(kho, thieu).then((m) => setDau((p) => { const n = new Map(p); m.forEach((v, k) => n.set(k, v)); return n })).catch(() => { /* dấu chỉ để xem — lỗi thì thôi */ })
  }, [kho, khoa]) // eslint-disable-line react-hooks/exhaustive-deps
  const maRef = useRef(ma); maRef.current = ma
  const ghi = useCallback(async (viec: () => Promise<KetQuaTag>): Promise<string | null> => {
    const kq = await viec()
    if (kho) {
      const ds = maRef.current.slice(0, 500)
      const m = await dauTag(kho, ds)
      setDau((p) => { const n = new Map(p); ds.forEach((k) => n.delete(k)); m.forEach((v, k) => n.set(k, v)); return n })
    }
    return kq.loi.length ? kq.loi.map((x) => `${x.ma}: ${x.loi}`).join(' · ') : null
  }, [kho])
  return {
    dau,
    standard: (khoThat: KhoTag, ds: string[], bat: boolean) => ghi(() => ganStandard(khoThat, ds, bat)),
    lamLai: (khoThat: KhoTag, ds: string[], loai: LoaiLamLai, bat: boolean, ghiChu?: string) => ghi(() => canLamLai(khoThat, ds, loai, bat, ghiChu)),
    daXem: (khoThat: KhoTag, ds: string[]) => ghi(() => daXemBanSua(khoThat, ds)),
  }
}
export type TagCauApi = ReturnType<typeof useTagCau>

const PILL = 'inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10.5px] font-semibold'
const MAU_ST = 'border-yellow-300 bg-yellow-50 text-yellow-800'
const MAU_GL = 'border-orange-200 bg-orange-50 text-orange-700'
const MAU_VL = 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700'

/** Dấu (mọi người thấy): ⭐ Standard · 🔁 chờ giải lại · 🖼 chờ vẽ lại. */
export function DauTagCau({ d }: { d: DauTag | undefined }) {
  if (!d) return null
  const gl = !!d.giai_lai?.cho.length, vl = !!d.ve_lai?.cho.length
  if (!d.standard && !gl && !vl) return null
  return (<>
    {d.standard && <span className={`${PILL} ${MAU_ST}`} title="Standard — câu rất hay, dùng trước (cả họ gốc–bản sao)">⭐ Standard</span>}
    {gl && <span className={`${PILL} ${MAU_GL}`} title="Đang chờ Claude giải lại — câu vẫn dùng bình thường">🔁 chờ giải lại</span>}
    {vl && <span className={`${PILL} ${MAU_VL}`} title="Đang chờ Claude vẽ lại hình — câu vẫn dùng bình thường">🖼 chờ vẽ lại</span>}
  </>)
}

/** Ô ghi chú trước khi gửi Claude (không bắt buộc). */
function HopGhiChu({ loai, ma, tren, onGui, onHuy }: { loai: LoaiLamLai; ma: string; tren?: boolean; onGui: (ghiChu: string) => Promise<void>; onHuy: () => void }) {
  const [gc, setGc] = useState('')
  const [dang, setDang] = useState(false)
  const gl = loai === 'giai_lai'
  return (
    <div onClick={(e) => e.stopPropagation()} className={`absolute right-0 z-20 w-80 rounded-xl border border-slate-200 bg-white p-3 text-left text-[12.5px] text-slate-800 shadow-xl ${tren ? 'bottom-9' : 'top-6'}`}>
      <b>{gl ? '🔁 Nhờ Claude giải lại' : '🖼 Nhờ Claude vẽ lại hình'}</b> <code className="text-[11px] text-slate-400">{ma}</code>
      <div className="my-1 text-[11.5px] text-slate-500">{gl ? 'Claude giải lại TOÀN BỘ lời giải theo luật giải bài của khối. Ghi rõ sai ý chỗ nào thì giải trúng hơn.' : 'Vẽ lại bằng code, đúng dữ kiện đề.'}</div>
      <textarea autoFocus value={gc} onChange={(e) => setGc(e.target.value)} maxLength={500}
        placeholder={`Ghi chú (không bắt buộc)${gl ? ' — vd: phải dùng HĐT, chưa học định lý…' : ' — vd: hình méo, thiếu kí hiệu góc vuông…'}`}
        className="h-16 w-full resize-y rounded-lg border border-slate-200 px-2 py-1.5 text-[12.5px] outline-none focus:border-indigo-300" />
      <div className="mt-2 flex justify-end gap-1.5">
        <button type="button" onClick={onHuy} className="rounded-lg border border-slate-200 px-3 py-1 text-[12px] text-slate-600 hover:bg-slate-50">Huỷ</button>
        <button type="button" disabled={dang} onClick={() => { setDang(true); void onGui(gc).finally(() => setDang(false)) }}
          className={`rounded-lg px-3 py-1 text-[12px] font-semibold text-white disabled:opacity-50 ${gl ? 'bg-orange-600 hover:bg-orange-700' : 'bg-fuchsia-700 hover:bg-fuchsia-800'}`}>{dang ? 'Đang gửi…' : 'Gửi Claude'}</button>
      </div>
    </div>
  )
}

/** Nút gắn tag trên thẻ câu — chỉ khi `duoc_sua`. ⭐ chỉ ở câu gốc (bản sao hưởng theo); 🔁 / 🖼 ở mọi câu (`lamLai` = kho có 2 nút này). */
export function NutTagCau({ d, ma, laGoc = true, lamLai = true, veLai = true, api, onLoi, onTb, onChuyen }: {
  d: DauTag | undefined; ma: string; laGoc?: boolean; lamLai?: boolean; api: TagCauApi; onLoi: (s: string) => void; onTb: (s: string) => void
  veLai?: boolean          // false = câu không có hình ⇒ ẩn 🖼 (màn đề ở Kho đề thi)
  onChuyen?: () => void   // ⇄ Chuyển kho (§17.4) — chỉ truyền ở đơn vị chuyển được (câu gốc / đầu thẻ bài Hình)
}) {
  const [mo, setMo] = useState<LoaiLamLai | null>(null)
  const [dang, setDang] = useState(false)
  if (!d?.duoc_sua) return null
  const chay = async (f: () => Promise<string | null>, tb: string) => {
    setDang(true)
    try { const l = await f(); if (l) onLoi(l); else onTb(tb) } catch (e) { onLoi(loiChu(e)) } finally { setDang(false) }
  }
  const nut = 'whitespace-nowrap rounded border px-1.5 py-0.5 text-[11px] font-medium disabled:cursor-not-allowed disabled:opacity-40'
  const cho = (l: LoaiLamLai) => !!d[l]?.cho.length
  return (
    <span className="inline-flex items-center gap-1">
      <span className="mx-0.5 h-4 w-px bg-slate-200" />
      {laGoc && <button type="button" disabled={dang || (!d.standard && !!d.loi)}
        title={d.standard ? 'Gỡ Standard' : d.loi ? `Chưa gắn được: ${d.loi}` : 'Gắn Standard — câu rất hay, dùng trước (cả họ gốc–bản sao)'}
        onClick={() => void chay(() => api.standard(d.kho, [ma], !d.standard), d.standard ? `Đã gỡ ⭐ Standard ở ${ma}` : `Đã gắn ⭐ Standard cho ${ma} (kèm bản sao)`)}
        className={`${nut} border-yellow-300 text-yellow-800 hover:bg-yellow-50 ${d.standard ? 'bg-yellow-50 font-bold' : 'bg-white'}`}>{d.standard ? '⭐ Standard' : '☆ Standard'}</button>}
      {lamLai && d.giai_lai && (['giai_lai', 've_lai'] as const).filter((l) => l !== 've_lai' || veLai || !!d.ve_lai?.cho.length).map((l) => (
        <span key={l} className="relative">
          <button type="button" disabled={dang || cho(l)} title={cho(l) ? 'Đang chờ Claude — gỡ ở hộp bên dưới' : l === 'giai_lai' ? 'Nhờ Claude giải lại toàn bộ lời giải' : 'Nhờ Claude vẽ lại hình bằng code'}
            onClick={(e) => { e.stopPropagation(); setMo(mo === l ? null : l) }}
            className={`${nut} ${l === 'giai_lai' ? 'border-orange-200 text-orange-700 hover:bg-orange-50' : 'border-fuchsia-200 text-fuchsia-700 hover:bg-fuchsia-50'} ${cho(l) ? (l === 'giai_lai' ? 'bg-orange-50 font-bold' : 'bg-fuchsia-50 font-bold') : 'bg-white'}`}>{TEN[l].nut}</button>
          {mo === l && <HopGhiChu loai={l} ma={ma} onHuy={() => setMo(null)}
            onGui={(gc) => chay(() => api.lamLai(d.kho, [ma], l, true, gc), `Đã gửi ${ma} vào hàng ✎ Cần sửa — câu vẫn dùng trong lúc chờ`).then(() => setMo(null))} />}
        </span>
      ))}
      {onChuyen && <button type="button" disabled={dang} onClick={(e) => { e.stopPropagation(); onChuyen() }} title="Chuyển sang Kho trên lớp / Kho bài tập / Kho Test"
        className={`${nut} border-indigo-200 bg-white text-indigo-700 hover:bg-indigo-50`}>⇄ Chuyển kho</button>}
    </span>
  )
}

/** Hộp dưới đầu thẻ: chờ (cam / tím, ✕ Gỡ) · Claude đã xử lý (xanh — ↶ Gắn lại · ✓ Đã xem). Ai cũng thấy; nút chỉ khi `duoc_sua`. */
export function HopTagCau({ d, ma, api, onLoi, onTb }: { d: DauTag | undefined; ma: string; api: TagCauApi; onLoi: (s: string) => void; onTb: (s: string) => void }) {
  const [ganLai, setGanLai] = useState<LoaiLamLai | null>(null)
  const [dang, setDang] = useState(false)
  if (!d || !d.giai_lai || !d.ve_lai) return null
  const chay = async (f: () => Promise<string | null>, tb: string) => {
    setDang(true)
    try { const l = await f(); if (l) onLoi(l); else onTb(tb) } catch (e) { onLoi(loiChu(e)) } finally { setDang(false) }
  }
  const nut = 'whitespace-nowrap rounded border border-black/10 bg-white/70 px-1.5 py-0.5 text-[11px] font-medium hover:bg-white disabled:opacity-40'
  const hop: ReactNode[] = []
  for (const l of ['giai_lai', 've_lai'] as const) {
    const t = d[l]!
    if (t.cho.length) {
      const c = t.cho[t.cho.length - 1]
      hop.push(
        <div key={'cho' + l} className={`flex flex-wrap items-start gap-2 rounded-lg border px-2.5 py-1.5 text-[12px] ${l === 'giai_lai' ? 'border-orange-200 bg-orange-50 text-orange-900' : 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-900'}`}>
          <span><b>{TEN[l].cho}</b> <small className="opacity-75">· {c.nguoi_ten ?? '—'} · {ngay(c.at)}{t.cho.length > 1 ? ` · ${t.cho.length} ý` : ''}</small>
            {c.ghi_chu && <><br />“{c.ghi_chu}”</>}</span>
          {d.duoc_sua && <span className="ml-auto"><button type="button" disabled={dang} title="Bấm nhầm — gỡ (ghi 'người gỡ tag')"
            onClick={() => void chay(() => api.lamLai(d.kho, [ma], l, false), `Đã gỡ ${TEN[l].nut} ở ${ma}`)} className={nut}>✕ Gỡ</button></span>}
        </div>)
    }
  }
  const xong = [...(d.giai_lai.xong.map((x) => ({ ...x, l: 'giai_lai' as const }))), ...(d.ve_lai.xong.map((x) => ({ ...x, l: 've_lai' as const })))]
  if (xong.length) {
    const x = xong[xong.length - 1]
    const sua = x.ket_qua === 'da_sua'
    hop.push(
      <div key="xong" className={`flex flex-wrap items-start gap-2 rounded-lg border px-2.5 py-1.5 text-[12px] ${sua ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-slate-50 text-slate-700'}`}>
        <span>{sua ? '✓' : '—'} <b>{sua ? TEN[x.l].xong : `${x.boi === 'claude' ? 'Claude' : 'Người'} không sửa`}</b>{' '}
          <small className="opacity-75">· {ngay(x.xu_ly_at)}{sua ? ' · đang dùng bản mới' : ''}{xong.length > 1 ? ` · ${xong.length} lượt` : ''}</small><br />{x.xu_ly}</span>
        {d.duoc_sua && <span className="relative ml-auto flex gap-1">
          <button type="button" disabled={dang} onClick={(e) => { e.stopPropagation(); setGanLai(ganLai ? null : x.l) }} title="Chưa ưng — gửi lại Claude kèm ghi chú" className={nut}>↶ Gắn lại</button>
          <button type="button" disabled={dang} onClick={() => void chay(() => api.daXem(d.kho, [ma]), `Đã hậu kiểm ${ma}`)} title="Đã xem bản sửa — ẩn hộp này" className={nut}>✓ Đã xem</button>
          {ganLai && <HopGhiChu loai={ganLai} ma={ma} onHuy={() => setGanLai(null)}
            onGui={(gc) => chay(async () => { const l = await api.lamLai(d.kho, [ma], ganLai, true, gc); return l ?? api.daXem(d.kho, [ma]) }, `Đã gửi lại ${ma} cho Claude`).then(() => setGanLai(null))} />}
        </span>}
      </div>)
  }
  return hop.length ? <div className="mb-1.5 space-y-1">{hop}</div> : null
}

/** Thanh lọc Tag (chỉ popup có lọc ở DB): Tất cả · ⭐ Standard · n · 🔁 Chờ giải lại · n · 🖼 Chờ vẽ lại · n. */
export type TagLoc = '' | 'standard' | 'giai_lai' | 've_lai'
export function ThanhLocTag({ loc, dem, onLoc }: { loc: TagLoc; dem: { standard: number; giai_lai: number; ve_lai: number } | null; onLoc: (t: TagLoc) => void }) {
  const ds: [TagLoc, string][] = [['', 'Tất cả'], ['standard', '⭐ Standard'], ['giai_lai', '🔁 Chờ giải lại'], ['ve_lai', '🖼 Chờ vẽ lại']]
  return (
    <span className="flex flex-wrap items-center gap-1.5">
      <span className="text-[11.5px] font-semibold text-slate-500">Tag:</span>
      <span className="flex flex-wrap items-center gap-0.5 rounded-lg bg-slate-100 p-0.5">
        {ds.map(([t, nhan]) => (
          <button key={t || 'het'} type="button" onClick={() => onLoc(t)}
            className={`rounded-md px-2 py-0.5 text-[12px] font-medium ${loc === t ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
            {nhan}{t && dem ? ` · ${dem[t]}` : ''}</button>
        ))}
      </span>
    </span>
  )
}

/** Thanh chọn nhiều cho tag (dính đáy danh sách). `nhan` = nút "Gán / gỡ nhãn" của §14 khi popup có nhãn. */
export function ThanhChonTag({ so, soHien, lamLai, nhan, onTag, onChonHet, onBo, onXong, onChuyen }: {
  so: number; soHien: number; lamLai: boolean; nhan?: ReactNode; onChuyen?: () => void
  onTag: (viec: 'st_bat' | 'st_go' | LoaiLamLai, ghiChu?: string) => Promise<void>; onChonHet: () => void; onBo: () => void; onXong: () => void
}) {
  const [mo, setMo] = useState<LoaiLamLai | null>(null)
  const nut = 'rounded-md border border-slate-600 bg-slate-700 px-2.5 py-1 text-[12.5px] font-medium text-white hover:bg-slate-600 disabled:opacity-40'
  return (
    <div className="sticky bottom-0 z-10 flex flex-wrap items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2.5 text-white shadow-xl">
      <b className="text-[13px]">Đã chọn {so} câu</b><span className="text-[11.5px] text-slate-300">(câu gốc — bản sao đi theo ⭐)</span>
      <button type="button" disabled={!so} onClick={() => void onTag('st_bat')} className={nut}>⭐ Gắn Standard</button>
      <button type="button" disabled={!so} onClick={() => void onTag('st_go')} className={nut}>☆ Gỡ Standard</button>
      {lamLai && (['giai_lai', 've_lai'] as const).map((l) => (
        <span key={l} className="relative">
          <button type="button" disabled={!so} onClick={() => setMo(mo === l ? null : l)} className={nut}>{TEN[l].nut}</button>
          {mo === l && <HopGhiChu loai={l} ma={`${so} câu`} tren onHuy={() => setMo(null)} onGui={(gc) => onTag(l, gc).then(() => setMo(null))} />}
        </span>
      ))}
      {onChuyen && <button type="button" disabled={!so} onClick={onChuyen} className="rounded-md bg-white px-2.5 py-1 text-[12.5px] font-semibold text-indigo-700 hover:bg-indigo-50 disabled:opacity-40">⇄ Chuyển kho</button>}
      {nhan}
      <button type="button" onClick={onChonHet} className={nut}>Chọn hết {soHien} đang hiện</button>
      <button type="button" disabled={!so} onClick={onBo} className={nut}>Bỏ chọn</button>
      <button type="button" onClick={onXong} className={`${nut} ml-auto`}>Xong</button>
    </div>
  )
}

// ⇄ CHUYỂN KHO (§17.4, mockup docs/mockup-tag-chuyen-kho.html): một hộp — chọn kho đích (sang Trên lớp thì chọn vai), bấm Chuyển.
// DB làm tất (fn_kho_cau_chuyen_3kho); câu vướng bị từ chối RIÊNG kèm lý do, câu khác vẫn đi ⇒ có lỗi thì hộp ở lại hiện kết quả.
// `lo` = các nhóm (kho nguồn, mã) — popup 📚 thường chỉ một kho. `tu` = kho đang đứng (null = lô lẫn Bài tập / Test).
const KHO3: Record<DichKho, [string, string]> = { lop: ['🏫 Kho trên lớp', 'Giảng — không đo'], bai_tap: ['📚 Kho bài tập', 'Luyện — tới học sinh'], test: ['🎯 Kho Test', 'Chỉ để ra bài test'] }
export function HopChuyenKho({ lo, nhan, tu, coLop, onXong, onDong }: {
  lo: { kho: KhoTag; ma: string[] }[]; nhan: string; tu: DichKho | null; coLop: boolean
  onXong: (kq: KetQuaChuyen, dich: DichKho) => void; onDong: () => void
}) {
  const [dich, setDich] = useState<DichKho | null>(null)
  const [vai, setVai] = useState<'giang' | 'luyen'>('giang')
  const [dang, setDang] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  const [kq, setKq] = useState<KetQuaChuyen | null>(null)
  const so = lo.reduce((n, x) => n + x.ma.length, 0)   // số mục đang chọn (đếm items render — badge)
  const tuLop = tu === 'lop'
  const giai = (): ReactNode => {
    if (!dich) return 'Chọn kho đích.'
    if (tu !== 'lop' && dich !== 'lop') return dich === 'test'
      ? <><b>Giữ nguyên mã câu</b> — đánh dấu Kho Test (cả họ gốc–bản sao / cả bài). Câu rời kho luyện của học sinh.</>
      : <><b>Giữ nguyên mã câu</b> — bỏ dấu Kho Test, câu về lại kho luyện. Câu "từ bài test": bài test đó được lưu lại thì câu rơi lại.</>
    if (dich === 'lop') return <>Câu nhận <b>mã mới</b> ở Kho trên lớp, xếp cuối chuỗi; câu cũ vào kho rác (ghi "đã sang Kho trên lớp mã … — không khôi phục"). Dấu ⭐ đi theo.
      Bài nhiều ý Hình: <b>cả chuỗi</b> thành các câu liền nhau, đúng thứ tự ý.<br /><span className="text-slate-500">Chỉ làm được khi câu chưa dùng ở đâu, không có bản sao — vướng thì từ chối kèm lý do (khi đó dùng 📥 Chép từ kho luyện ở 🏫, câu cũ ở lại).</span></>
    return <>Câu nhận <b>mã mới</b> ở kho bài tập, gán dạng bài này, <b>bạn ký duyệt</b> ⇒ vào kho chuẩn ngay{dich === 'test' ? ' và có dấu ★ Kho Test (người chọn)' : ''}.
      Câu lớp cũ vào kho rác; giáo trình đã dùng câu này vẫn mở được.<br /><span className="text-slate-500">Cần đủ đáp án — thiếu thì sửa ở 🏫 trước. Câu tách từ bài nhiều ý Hình chưa chuyển ngược được.</span></>
  }
  const chay = async () => {
    if (!dich) return
    setDang(true); setLoi(null)
    const gop: KetQuaChuyen = { ok: [], loi: [] }
    try {
      for (const x of lo) {
        if (!x.ma.length) continue
        const r = await chuyenKho3(x.kho, x.ma, dich, dich === 'lop' ? vai : undefined)
        gop.ok.push(...r.ok); gop.loi.push(...r.loi)
      }
      onXong(gop, dich)
      if (gop.loi.length) setKq(gop); else onDong()
    } catch (e) { setLoi(loiChu(e)) } finally { setDang(false) }
  }
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/40 p-6 max-md:p-0" onClick={(e) => { e.stopPropagation(); if (!dang) onDong() }}>
      <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl max-md:h-dvh max-md:max-h-none max-md:rounded-none" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-2.5">
          <b className="text-[14px] text-slate-900">⇄ Chuyển kho</b><span className="truncate text-[12px] text-slate-400">{nhan}</span>
          <button type="button" onClick={onDong} disabled={dang} className="ml-auto rounded-md px-2 py-1 text-[13px] text-slate-500 hover:bg-slate-100">✕</button>
        </div>
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 text-[12.5px] text-slate-700">
          {kq ? (<>
            <div><b>Chuyển được {kq.ok.length} / {kq.ok.length + kq.loi.length}</b> — mục vướng bị từ chối riêng, mục khác vẫn đi:</div>
            <ol className="list-decimal space-y-1 pl-5">
              {kq.ok.map((x) => <li key={'o' + x.ma} className="text-emerald-700">{x.ma}{x.ma_moi.length ? <> → mã mới <code>{x.ma_moi.join(', ')}</code></> : ' — xong'}</li>)}
              {kq.loi.map((x) => <li key={'l' + x.ma} className="text-rose-700">{x.ma} — {x.loi}</li>)}
            </ol>
          </>) : (<>
            <div className="grid grid-cols-3 gap-2">
              {(['lop', 'bai_tap', 'test'] as const).map((k) => {
                const dangO = k === tu, khong = k === 'lop' && !coLop, tat = dangO || khong || (tuLop && k === 'lop')
                return (
                  <button key={k} type="button" disabled={tat} onClick={() => setDich(k)}
                    className={`rounded-lg border-2 px-2 py-2 text-left disabled:cursor-not-allowed ${dich === k ? 'border-indigo-500 bg-indigo-50' : tat ? 'border-slate-100 bg-slate-50 opacity-60' : 'border-slate-200 hover:border-indigo-300'}`}>
                    <div className="text-[13px] font-semibold text-slate-900">{KHO3[k][0]}</div>
                    <div className="text-[11px] text-slate-500">{dangO ? 'đang ở đây' : khong ? 'kho này chưa có' : KHO3[k][1]}</div>
                  </button>)
              })}
            </div>
            {dich === 'lop' && (
              <div className="flex flex-wrap items-center gap-3 rounded-lg bg-slate-50 px-3 py-2">Vào Kho trên lớp làm:
                {(['giang', 'luyen'] as const).map((v) => (
                  <label key={v} className="flex items-center gap-1"><input type="radio" checked={vai === v} onChange={() => setVai(v)} /> {v === 'giang' ? '📘 Bài giảng' : '✏ Luyện trên lớp'}</label>))}
                <span className="text-[11px] text-slate-400">— xếp cuối chuỗi, kéo lại thứ tự trong 🏫</span>
              </div>
            )}
            <div className="rounded-lg border border-slate-200 px-3 py-2 leading-relaxed">{giai()}</div>
            {loi && <div className="rounded bg-rose-50 px-3 py-2 text-rose-700">{loi}</div>}
          </>)}
        </div>
        <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-4 py-2.5">
          <span className="mr-auto text-[12px] text-slate-500">{so} mục</span>
          {kq ? <button type="button" onClick={onDong} className="rounded-md bg-slate-800 px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-slate-700">Đóng</button> : (<>
            <button type="button" onClick={onDong} disabled={dang} className="rounded-md border border-slate-300 px-3 py-1.5 text-[13px] text-slate-600 hover:bg-slate-50">Huỷ</button>
            <button type="button" onClick={() => void chay()} disabled={!dich || dang || !so} className="rounded-md bg-indigo-600 px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-indigo-700 disabled:opacity-40">{dang ? 'Đang chuyển…' : 'Chuyển'}</button>
          </>)}
        </div>
      </div>
    </div>
  )
}
