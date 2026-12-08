// Lịch rảnh của học sinh — hai khối DÙNG CHUNG (spec-van-hanh-trung-tam.md §3.8, Thùy 07/12):
//   • <LichCuaEm>  — trong modal xếp Yếu · Bù · Đuổi: thời khoá biểu hai tuần của em, mỗi ca một thẻ 3 phần Em · Khối · Phòng (§3.8.11); ca cả 3 xanh là đề xuất.
//   • <LichRanhHS> — lưới tuần T2→CN của một em (Hồ sơ học tập, và mở ngay trong modal xếp): 4 nguồn chồng lên nhau + sổ do người ghi.
// Nhãn, điều kiện "ca vừa em", thứ tự thắng đều tính ở DB (src/lib/lichRanh.ts). Ở đây chỉ vẽ + gọi hàm; sau mỗi lần ghi vá tại chỗ
// hoặc hỏi lại ĐÚNG em đó ở nền, không xoá trắng danh sách (CLAUDE §2 React).
import { useEffect, useRef, useState } from 'react'
import { ddmmVN } from '../lib/tuan'
import {
  lichCuaEm, xepTheoLich, lichRanh, ghiLichRanh, dongLichRanh, nhanBuoiCoSan, theoDoiLichRanh, THU_NGAN, NGUON_TEN, NHAN_TEN, NHAN_CLS,
  type NhanBuoi, type TheoDoiLichRanh, type LichCuaEm as DuLieuLichCuaEm, type TheLich, type DongCoDinh, type KetQuaXep, type LoaiXep, type LichRanh, type DongLich, type LapLich, type KieuLich, type NguonLich,
} from '../lib/lichRanh'

const NUT = 'rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[12px] font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40'
const NUT_CHINH = 'rounded-lg bg-indigo-600 px-2.5 py-1 text-[12px] font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40'
const O_NHAP = 'rounded-lg border border-slate-300 bg-white px-2 py-1 text-[12.5px] outline-none focus:border-indigo-400'
const loiChu = (e: any) => e?.message ?? String(e)

// ══ LỊCH CỦA EM — thời khoá biểu hai tuần; mỗi ca một thẻ 3 phần Em · Khối · Phòng (spec §3.8.11, Thùy 08/12) ══════════
// Màu từng phần, ca nào là đề xuất (cả 3 xanh), thứ tự đề xuất, phòng nào còn trống: DB tính (fn_hs_lich_cua_em). Ở đây chỉ vẽ + gọi hàm.
// onXep: cha nhận kết quả vừa ghi để vá màn của mình. onGioKhac: mở form gõ tay của cha, điền sẵn ngày + giờ (+ phòng nếu đã chọn).
const BUOI_TEN = ['Sáng', 'Chiều', 'Tối']
const buoiCua = (gio: string) => (gio < '12:00' ? 0 : gio < '17:00' ? 1 : 2)
type Mau = 'xanh' | 'xnhat' | 'do' | 'xam'
const MAU_CLS: Record<Mau, string> = {
  xanh: 'bg-emerald-300 text-emerald-950',
  xnhat: 'bg-emerald-100 text-emerald-800',
  do: 'bg-rose-300 text-rose-950',
  xam: 'bg-slate-200 text-slate-600',
}
type Phan = { mau: Mau; dau: string; ten: string; vi: string }
function baPhan(t: TheLich, mon: string, khoi: string | null): [Phan, Phan, Phan] {
  const soLan = t.nhan === 'hay' ? /đi (\d+) lần/.exec(t.ly_do ?? '')?.[1] : null
  const em: Phan = t.nhan === 'chac' ? { mau: 'xanh', dau: '✓', ten: 'Chắc rảnh', vi: t.ly_do ?? '' }
    : t.nhan === 'hay' ? { mau: 'xnhat', dau: soLan ? `${soLan}×` : '✓', ten: 'Hay đi giờ này', vi: t.ly_do ?? '' }
    : t.nhan === 'ban' ? { mau: 'do', dau: '✕', ten: 'Bận', vi: t.ly_do ?? '' }
    : { mau: 'xam', dau: '?', ten: 'Chưa biết', vi: t.ly_do || 'Chưa ai ghi lịch của em giờ này' }
  const kh: Phan = t.loai === 'rieng' ? { mau: 'do', dau: '✕', ten: 'Không có ca khối', vi: t.khoi_ly_do ?? '' }
    : t.khoi_ok ? { mau: 'xanh', dau: '✓', ten: 'Có ca, còn chỗ', vi: `Ca ${mon}${khoi ? ` khối ${khoi}` : ''} · ${t.nguoi ?? 'chưa có người trực'} trực · còn ${t.con}/${t.don_vi} đơn vị, em cần ${t.can}${t.ca_id ? '' : ' · ca theo Lịch khối, bấm xếp thì hệ sinh ca'}` }
    : { mau: 'do', dau: '✕', ten: 'Ca không nhận được em', vi: t.khoi_ly_do ?? '' }
  const ph: Phan = t.loai === 'ca'
    ? (t.phong_ok ? { mau: 'xanh', dau: '✓', ten: t.phong ?? 'Có phòng', vi: 'Phòng của ca khối' } : { mau: 'do', dau: '✕', ten: 'Chưa có phòng', vi: 'Ca này chưa được gán phòng' })
    : (t.phong_ok ? { mau: 'xanh', dau: '✓', ten: 'Có phòng trống', vi: `${t.phong_trong.length} phòng còn trống hẳn ít nhất ${Math.min(60, t.phut)} phút trong khung` } : { mau: 'do', dau: '✕', ten: 'Hết phòng', vi: 'Không phòng nào trống hẳn đủ lâu trong khung này' })
  return [em, kh, ph]
}
const PHAN_TEN = ['Em', 'Khối', 'Phòng']
const CO_DINH_CLS: Record<DongCoDinh['loai'], string> = {
  hoc: 'bg-slate-200 text-slate-600',
  ban: 'border border-dashed border-rose-300 bg-rose-50 text-rose-700',
  da_xep: 'border border-indigo-200 bg-indigo-50 text-indigo-700',
}
const CO_DINH_CHU: Record<DongCoDinh['loai'], string> = { hoc: 'học', ban: 'bận ·', da_xep: 'đã xếp' }

export function LichCuaEm({ hsId, mon, loai, refId, onXep, onGioKhac }: {
  hsId: string; mon: string; loai: LoaiXep; refId: string
  onXep: (kq: KetQuaXep, ca: TheLich) => void
  onGioKhac?: (dien: { ngay: string; gio_bat_dau: string; gio_ket_thuc: string; phong?: string } | null) => void
}) {
  const [d, setD] = useState<DuLieuLichCuaEm | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [tin, setTin] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [chon, setChon] = useState<string | null>(null)       // khoá thẻ đang chọn — không chọn sẵn thay người
  const [hoiBan, setHoiBan] = useState(false)
  const [trang, setTrang] = useState(0)                       // 0 = tuần này · 1 = tuần sau
  const [moLuoi, setMoLuoi] = useState(false)
  const [phien, setPhien] = useState(0)                       // tăng ⇒ lưới lịch rảnh (nếu đang mở) đọc lại ở nền
  const song = useRef(true)
  useEffect(() => { song.current = true; return () => { song.current = false } }, [])

  const khoa = `${hsId}|${mon}|${loai}|${refId}`
  const khoaRef = useRef(khoa); khoaRef.current = khoa
  // đổi em / ca đang xếp ⇒ reset rồi đọc; cùng em ⇒ napLai() đọc NỀN, giữ lịch cũ tới khi có lịch mới
  useEffect(() => {
    setD(null); setLoi(null); setTin(null); setHoiBan(false); setBusy(false); setChon(null); setTrang(0)
    lichCuaEm(hsId, mon, loai, refId).then((x) => { if (song.current && khoaRef.current === khoa) setD(x) }).catch((e) => { if (song.current && khoaRef.current === khoa) setLoi(loiChu(e)) })
  }, [khoa]) // eslint-disable-line
  function napLai() {
    const k = khoa
    lichCuaEm(hsId, mon, loai, refId).then((x) => { if (song.current && khoaRef.current === k) setD(x) }).catch(() => { /* giữ lịch cũ */ })
  }

  const kt = (t: TheLich) => `${t.loai}|${t.ca_id ?? t.lich_truc_id ?? t.ranh_id}|${t.ngay}|${t.gio_bat_dau}`
  const tenThe = (t: TheLich) => `${THU_NGAN[t.thu]} ${ddmmVN(t.ngay)} · ${t.gio_bat_dau}–${t.gio_ket_thuc}`
  async function xep(t: TheLich) {
    if (busy) return
    setBusy(true); setLoi(null); setTin(null)
    try {
      const kq = await xepTheoLich(hsId, loai, refId, t)
      onXep(kq, t)
      if (!song.current) return
      setTin(`Đã xếp ${tenThe(t)}${t.phong ? ` · ${t.phong}` : ''}`); setChon(null); setHoiBan(false)
      napLai()
    } catch (e) { if (song.current) setLoi(loiChu(e)) } finally { if (song.current) setBusy(false) }
  }
  async function baoBan(t: TheLich, lap: LapLich) {
    if (busy) return
    setBusy(true); setLoi(null); setTin(null)
    try {
      await ghiLichRanh(hsId, { lap, thu: t.thu, ngay: t.ngay, gio_tu: t.gio_bat_dau, gio_den: t.gio_ket_thuc, kieu: 'ban', nguon: 'ph_khi_xep' })
      if (!song.current) return
      setHoiBan(false); setPhien((n) => n + 1)
      setTin(lap === 'hang_tuan' ? `Đã ghi: em bận ${THU_NGAN[t.thu]} ${t.gio_bat_dau}–${t.gio_ket_thuc} hằng tuần` : `Đã ghi: em bận ngày ${ddmmVN(t.ngay)} ${t.gio_bat_dau}–${t.gio_ket_thuc}`)
      napLai()
    } catch (e) { if (song.current) setLoi(loiChu(e)) } finally { if (song.current) setBusy(false) }
  }

  if (!d) return loi ? <p className="rounded-lg bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">{loi}</p> : <p className="text-[13px] text-slate-400">Đang lấy lịch của em…</p>

  const tChon = chon ? d.the.find((t) => kt(t) === chon) ?? null : null
  function chonThe(t: TheLich) {
    setChon(kt(t)); setHoiBan(false); setTin(null); setLoi(null)
    const i = d!.ngay.findIndex((n) => n.ngay === t.ngay)
    if (i >= 0) setTrang(i < 7 ? 0 : 1)
  }
  const ngayTrang = d.ngay.slice(trang * 7, trang * 7 + 7)
  const tenTuan = (i: number) => `${i === 0 ? 'Tuần này' : 'Tuần sau'} · ${ddmmVN(d.ngay[i * 7].ngay).slice(0, 2)}–${ddmmVN(d.ngay[i * 7 + 6].ngay)}`
  const oCua = (ngay: string, b: number): { gio: string; the?: TheLich; cd?: DongCoDinh }[] => [
    ...d.co_dinh.filter((c) => c.ngay === ngay && buoiCua(c.gio_tu) === b).map((c) => ({ gio: c.gio_tu, cd: c })),
    ...d.the.filter((t) => t.ngay === ngay && buoiCua(t.gio_bat_dau) === b).map((t) => ({ gio: t.gio_bat_dau, the: t })),
  ].sort((x, y) => x.gio.localeCompare(y.gio))
  const dsDeXuat = d.the.filter((t) => t.de_xuat).sort((a, b) => a.hang - b.hang)
  const dsNenGoi = d.the.filter((t) => t.nen_goi).sort((a, b) => a.hang - b.hang)
  const dong2 = (t: TheLich) => t.loai === 'rieng' ? 'Em rảnh · không có ca khối' : `${t.phong ?? 'chưa phòng'} · ${t.khoi_ok ? `còn ${t.con}/${t.don_vi} đv` : t.khoi_ly_do}`
  const dongDs = (t: TheLich) => (
    <button key={kt(t)} onClick={() => chonThe(t)} className={`block w-full rounded-lg border px-2.5 py-1.5 text-left ${chon === kt(t) ? 'border-slate-700' : 'border-slate-200 hover:border-slate-400'}`}>
      <span className="flex items-center gap-2">
        <span className="flex-1 whitespace-nowrap text-[12.5px] font-semibold tabular-nums text-slate-800">{tenThe(t)}</span>
        <span className="flex gap-0.5">{baPhan(t, mon, d.can.khoi).map((p, i) => <i key={i} className={`h-2 w-5 rounded-sm ${MAU_CLS[p.mau]}`} />)}</span>
      </span>
      <span className="block truncate text-[11.5px] text-slate-500">{dong2(t)} · {t.nhan === 'chac' ? 'chắc rảnh' : t.nhan === 'hay' ? 'hay đi' : t.di_1_lan ? 'đã đi 1 lần' : 'chưa biết'}</span>
    </button>
  )

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-[12.5px]">
          {[0, 1].map((i) => <button key={i} onClick={() => setTrang(i)} className={`whitespace-nowrap rounded-md px-3 py-1 font-medium ${trang === i ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}>{tenTuan(i)}</button>)}
        </div>
        <span className="min-w-0 flex-1 text-[12px] text-slate-500">Ca khối {mon}{d.can.khoi ? ` khối ${d.can.khoi}` : ''} · em cần {d.can.don_vi} đơn vị. Mỗi thẻ là một ca, chia 3 phần Em · Khối · Phòng — bấm thẻ để xem vì sao và xếp.</span>
        <button onClick={() => setMoLuoi((v) => !v)} className="text-[12px] font-medium text-indigo-600 hover:underline">{moLuoi ? 'Ẩn lịch rảnh' : 'Xem / sửa lịch rảnh của em'}</button>
      </div>
      {loi && <p className="rounded-lg bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">{loi}</p>}
      {tin && <p className="rounded-lg bg-emerald-50 px-3 py-2 text-[12.5px] font-medium text-emerald-700">✓ {tin}</p>}

      <div className="grid items-start gap-3 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* THỜI KHOÁ BIỂU — mỗi cột một ngày */}
        <div className="min-w-0">
          <div className="overflow-x-auto">
            <div className="grid min-w-[720px] grid-cols-[34px_repeat(7,minmax(0,1fr))] gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
              <div className="bg-slate-50" />
              {ngayTrang.map((n) => (
                <div key={n.ngay} className={`px-1 py-1.5 text-center text-[12px] font-semibold ${n.hom_nay ? 'bg-indigo-50 text-indigo-700' : n.qua ? 'bg-slate-50 text-slate-400' : 'bg-white text-slate-700'}`}>
                  {THU_NGAN[n.thu]}{n.hom_nay ? ' · hôm nay' : ''}<div className="text-[11px] font-normal opacity-70">{ddmmVN(n.ngay)}</div>
                </div>
              ))}
              {BUOI_TEN.map((ten, b) => [
                <div key={ten} className="flex items-center justify-center bg-slate-50 text-[10.5px] font-semibold uppercase tracking-wide text-slate-400 [writing-mode:vertical-rl] rotate-180">{ten}</div>,
                ...ngayTrang.map((n) => (
                  <div key={`${ten}|${n.ngay}`} className={`min-h-[70px] px-1 pb-0.5 pt-1.5 ${n.qua ? 'bg-slate-50' : 'bg-white'}`}>
                    {oCua(n.ngay, b).map((o, i) => o.cd ? (
                      <div key={i} title={`${o.cd.gio_tu}–${o.cd.gio_den} ${CO_DINH_CHU[o.cd.loai]} ${o.cd.chu}`} className={`mb-1.5 rounded-md px-1.5 py-0.5 text-[10.5px] leading-snug ${CO_DINH_CLS[o.cd.loai]}`}>
                        <span className="font-semibold tabular-nums">{o.cd.gio_tu}–{o.cd.gio_den}</span> {CO_DINH_CHU[o.cd.loai]} {o.cd.chu}
                      </div>
                    ) : o.the ? (
                      <button key={i} onClick={() => chonThe(o.the!)}
                        className={`mb-1.5 block w-full rounded-lg border bg-white px-1.5 py-1 text-left ${chon === kt(o.the) ? 'border-slate-800 ring-1 ring-slate-800' : o.the.de_xuat ? 'border-indigo-500 ring-1 ring-indigo-500' : 'border-slate-200 hover:border-slate-400'}`}>
                        <span className="flex items-center justify-between whitespace-nowrap text-[11.5px] font-semibold tabular-nums text-slate-800">{o.the.gio_bat_dau}–{o.the.gio_ket_thuc}{o.the.de_xuat && <span className="text-[11px] text-indigo-600">★</span>}</span>
                        <span className="my-1 grid grid-cols-3 gap-0.5 overflow-hidden rounded-md">
                          {baPhan(o.the, mon, d.can.khoi).map((p, j) => (
                            <span key={j} title={`${PHAN_TEN[j]}: ${p.ten}${p.vi ? ` — ${p.vi}` : ''}`} className={`overflow-hidden whitespace-nowrap py-0.5 text-center text-[9.5px] leading-tight ${MAU_CLS[p.mau]}`}>{PHAN_TEN[j]}<b className="block text-[11.5px] font-semibold">{p.dau}</b></span>
                          ))}
                        </span>
                        <span className="block truncate text-[10.5px] text-slate-500">{dong2(o.the)}</span>
                      </button>
                    ) : null)}
                  </div>
                )),
              ])}
            </div>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
            <span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-emerald-300 align-middle" />Được</span>
            <span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-emerald-100 align-middle" />Em hay đi giờ này (chưa ai xác nhận)</span>
            <span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-slate-200 align-middle" />Chưa biết — gọi hỏi phụ huynh</span>
            <span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-rose-300 align-middle" />Không được</span>
            <span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-slate-400 align-middle" />Em học trên lớp</span>
            <span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm border border-dashed border-rose-300 bg-rose-50 align-middle" />Em bận (đã ghi)</span>
            <span>★ viền tím = hệ đề xuất</span>
          </div>
          {d.the.length === 0 && (
            <p className="mt-2 rounded-lg border border-dashed border-slate-300 px-3 py-2.5 text-[12.5px] text-slate-500">
              Từ hôm nay đến hết tuần sau không có ca khối {mon}{d.can.khoi ? ` khối ${d.can.khoi}` : ''} nào, và em chưa có khung rảnh nào trong sổ.
              {onGioKhac && <> Xếp bằng <button onClick={() => onGioKhac(null)} className="font-semibold text-indigo-600 hover:underline">Giờ khác…</button></>}
            </p>
          )}
        </div>

        {/* CỘT PHẢI — ca đang chọn · hệ đề xuất · nên gọi hỏi */}
        <div className="space-y-2.5">
          <div className="rounded-xl border border-slate-200 px-3 py-2.5">
            {!tChon ? (
              <>
                <div className="text-[13px] font-semibold text-slate-800">Ca đang chọn</div>
                <p className="mt-1 text-[12.5px] text-slate-400">Bấm một ca trên lịch, hoặc một đề xuất bên dưới, để xem vì sao và xếp.</p>
              </>
            ) : (() => {
              const t = tChon, ph = baPhan(t, mon, d.can.khoi)
              return (
                <>
                  <div className="text-[13px] font-semibold tabular-nums text-slate-800">{tenThe(t)}{t.de_xuat && <span className="ml-1.5 text-[11.5px] font-normal text-indigo-600">★ hệ đề xuất</span>}</div>
                  <div className="mb-2.5 mt-2 grid grid-cols-[50px_minmax(0,1fr)] gap-x-2 gap-y-1.5 text-[12.5px]">
                    {ph.map((p, i) => [
                      <span key={`n${i}`} className={`self-start rounded-md py-0.5 text-center text-[11px] font-semibold ${MAU_CLS[p.mau]}`}>{PHAN_TEN[i]}</span>,
                      <span key={`t${i}`} className="min-w-0 text-slate-700">{p.ten}{p.vi && <span className="block text-[11.5px] text-slate-400">{p.vi}</span>}</span>,
                    ])}
                  </div>
                  {t.nhan === 'ban' ? (
                    <p className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-[12.5px] text-rose-700">Em bận giờ này — không xếp được. Lịch của em đã đổi thì sửa ở "Xem / sửa lịch rảnh của em".</p>
                  ) : t.loai === 'ca' && !t.khoi_ok ? (
                    <p className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-[12.5px] text-rose-700">Ca này không nhận được em ({t.khoi_ly_do}) — chọn ca khác.</p>
                  ) : t.loai === 'rieng' ? (
                    <>
                      <p className="mb-2 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[12.5px] text-amber-700">
                        {t.phong_ok ? 'Không có ca khối giờ này ⇒ xếp lịch riêng. Phụ huynh đồng ý thì bấm phòng muốn dùng, form xếp mở sẵn ngày, giờ, phòng.' : 'Em rảnh nhưng không có ca khối và không phòng nào trống hẳn — nên chọn khung khác.'}
                      </p>
                      {onGioKhac && (
                        <div className="flex flex-wrap gap-1.5">
                          {t.phong_trong.map((p) => (
                            <button key={p.phong} disabled={busy} onClick={() => onGioKhac({ ngay: t.ngay, gio_bat_dau: p.tu, gio_ket_thuc: p.den, phong: p.phong })} className={NUT}><b>{p.phong}</b> · {p.tu}–{p.den}</button>
                          ))}
                          <button disabled={busy} onClick={() => onGioKhac({ ngay: t.ngay, gio_bat_dau: t.gio_bat_dau, gio_ket_thuc: t.gio_ket_thuc })} className={NUT}>{t.phong_ok ? 'Chọn phòng sau…' : 'Vẫn mở form xếp riêng…'}</button>
                          <button disabled={busy} onClick={() => setHoiBan((v) => !v)} className={NUT}>PH báo bận ▾</button>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      {!t.phong_ok && <p className="mb-2 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[12.5px] text-amber-700">Ca chưa có phòng — vẫn xếp được, phải gán phòng cho ca ở Lịch khối trước giờ học.</p>}
                      {t.nhan === 'chua' && <p className="mb-2 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[12.5px] text-amber-700">Chưa biết em có rảnh không — gọi phụ huynh hỏi rồi bấm.</p>}
                      <div className="flex flex-wrap gap-1.5">
                        <button disabled={busy} onClick={() => xep(t)} className={NUT_CHINH}>{busy ? 'Đang ghi…' : 'PH đồng ý — Xếp'}</button>
                        <button disabled={busy} onClick={() => setHoiBan((v) => !v)} className={NUT}>PH báo bận ▾</button>
                      </div>
                    </>
                  )}
                  {hoiBan && t.nhan !== 'ban' && (
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2 text-[12px] text-slate-600">
                      <span className="w-full">Em bận thế nào?</span>
                      <button disabled={busy} onClick={() => baoBan(t, 'hang_tuan')} className={NUT}>{THU_NGAN[t.thu]} {t.gio_bat_dau}–{t.gio_ket_thuc} <b>hằng tuần</b></button>
                      <button disabled={busy} onClick={() => baoBan(t, 'mot_ngay')} className={NUT}>Chỉ ngày <b>{ddmmVN(t.ngay)}</b></button>
                      <button onClick={() => setHoiBan(false)} className="px-1.5 text-slate-400 hover:text-slate-600">Thôi</button>
                    </div>
                  )}
                </>
              )
            })()}
          </div>

          <div className="rounded-xl border border-slate-200 px-3 py-2.5">
            <div className="mb-1.5 text-[13px] font-semibold text-slate-800">★ Hệ đề xuất <span className="text-[11.5px] font-normal text-slate-400">cả 3 đều xanh · đến hết tuần sau</span></div>
            {dsDeXuat.length === 0
              ? <p className="text-[12.5px] text-slate-400">Chưa có ca nào đủ 3 xanh{dsNenGoi.length > 0 ? ' — xem các ca nên gọi hỏi bên dưới.' : '.'}</p>
              : <div className="space-y-1.5">{dsDeXuat.slice(0, 6).map(dongDs)}{dsDeXuat.length > 6 && <p className="text-[11.5px] text-slate-400">… và {dsDeXuat.length - 6} ca nữa trên lịch (thẻ viền tím).</p>}</div>}
          </div>

          {dsNenGoi.length > 0 && (
            <div className="rounded-xl border border-slate-200 px-3 py-2.5">
              <div className="mb-1.5 text-[13px] font-semibold text-slate-800">Nên gọi hỏi phụ huynh <span className="text-[11.5px] font-normal text-slate-400">Khối + Phòng xanh, Em chưa biết</span></div>
              <div className="space-y-1.5">{dsNenGoi.slice(0, 5).map(dongDs)}{dsNenGoi.length > 5 && <p className="text-[11.5px] text-slate-400">… và {dsNenGoi.length - 5} ca nữa trên lịch (phần Em màu xám).</p>}</div>
            </div>
          )}
        </div>
      </div>

      {moLuoi && <div className="rounded-xl border border-slate-200 p-3"><LichRanhHS hsId={hsId} phien={phien} onDoi={napLai} /></div>}
    </div>
  )
}

// ══ LỊCH RẢNH CỦA MỘT EM — lưới tuần + sổ ═══════════════════════════════════════════════════════════════
const GIO_DAU = 7, GIO_CUOI = 22, CAO_GIO = 20 // lưới 07:00 → 22:00, 20px / giờ
const phutCua = (g: string) => { const [h, m] = g.split(':').map(Number); return h * 60 + m }
const viTri = (tu: string, den: string) => {
  const a = Math.max(phutCua(tu), GIO_DAU * 60), b = Math.min(phutCua(den), GIO_CUOI * 60)
  return b > a ? { top: ((a - GIO_DAU * 60) / 60) * CAO_GIO, height: Math.max(6, ((b - a) / 60) * CAO_GIO) } : null
}
const THU_DS = [2, 3, 4, 5, 6, 7, 8]
type Lop = 'ls1' | 'ls2' | 'ranh' | 'tkb' | 'ban'
const LOP_CLS: Record<Lop, string> = {
  ls1: 'border border-dashed border-lime-400 bg-lime-50 text-lime-700',
  ls2: 'bg-lime-300 text-lime-900',
  ranh: 'bg-emerald-500 text-white',
  tkb: 'bg-slate-500 text-white',
  ban: 'bg-rose-500 text-white',
}

export function LichRanhHS({ hsId, phien = 0, onDoi }: { hsId: string; phien?: number; onDoi?: () => void }) {
  const [d, setD] = useState<LichRanh | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [tin, setTin] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [hoiDong, setHoiDong] = useState<string | null>(null)
  // form thêm khung — KHÔNG chọn sẵn rảnh / bận, nguồn (người ghi phải tự chọn)
  const [lap, setLap] = useState<LapLich>('hang_tuan')
  const [thu, setThu] = useState<number | null>(null)
  const [ngay, setNgay] = useState('')
  const [tu, setTu] = useState('')
  const [den, setDen] = useState('')
  const [kieu, setKieu] = useState<KieuLich | ''>('')
  const [nguon, setNguon] = useState<NguonLich | ''>('')
  const [ghiChu, setGhiChu] = useState('')
  const hsRef = useRef(hsId); hsRef.current = hsId
  const formRef = useRef<HTMLDivElement>(null)
  // Bấm ô trống của một cột thứ ⇒ điền sẵn thứ + giờ (làm tròn 30 phút, khung 1 tiếng) vào hàng nhập; rảnh / bận + ai báo vẫn do người chọn.
  function bamO(thuCot: number, e: React.MouseEvent<HTMLDivElement>) {
    if (e.target !== e.currentTarget) return // bấm vào khối đã có thì thôi
    const y = e.clientY - e.currentTarget.getBoundingClientRect().top
    const p = Math.min(GIO_CUOI * 60 - 60, GIO_DAU * 60 + Math.floor((y / CAO_GIO) * 2) * 30)
    const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
    setLap('hang_tuan'); setThu(thuCot); setTu(hhmm(p)); setDen(hhmm(p + 60)); setLoi(null); setTin(null)
    formRef.current?.scrollIntoView({ block: 'nearest' })
  }

  useEffect(() => {
    setD(null); setLoi(null); setTin(null); setHoiDong(null)
    setThu(null); setNgay(''); setTu(''); setDen(''); setKieu(''); setNguon(''); setGhiChu('')
    lichRanh(hsId).then((x) => { if (hsRef.current === hsId) setD(x) }).catch((e) => { if (hsRef.current === hsId) setLoi(loiChu(e)) })
  }, [hsId])
  // nơi khác vừa ghi sổ của em này (nút "PH báo bận") ⇒ đọc lại ở nền, không xoá lưới
  useEffect(() => { if (phien > 0) lichRanh(hsId).then((x) => { if (hsRef.current === hsId) setD(x) }).catch(() => {}) }, [phien]) // eslint-disable-line

  const du = !!tu && !!den && !!kieu && !!nguon && (lap === 'hang_tuan' ? thu != null : !!ngay)
  async function ghi() {
    if (!du || busy || !kieu || !nguon) return
    setBusy(true); setLoi(null); setTin(null)
    try {
      const r = await ghiLichRanh(hsId, { lap, thu, ngay, gio_tu: tu, gio_den: den, kieu, nguon, ghi_chu: ghiChu })
      if (hsRef.current !== hsId) return
      setD((x) => x && (r.trung || x.so.some((s) => s.id === r.id) ? x : { ...x, so: [...x.so, r] }))
      setTin(r.trung ? 'Khung này đã có trong sổ — không ghi thêm dòng' : `Đã ghi ${kieu === 'ranh' ? 'rảnh' : 'bận'} ${lap === 'hang_tuan' ? THU_NGAN[thu!] : ddmmVN(ngay)} ${tu}–${den}`)
      setTu(''); setDen(''); setGhiChu('')
      onDoi?.()
    } catch (e) { setLoi(loiChu(e)) } finally { setBusy(false) }
  }
  async function dong(r: DongLich) {
    if (busy) return
    setBusy(true); setLoi(null); setTin(null)
    try {
      await dongLichRanh(r.id)
      if (hsRef.current !== hsId) return
      setD((x) => x && { ...x, so: x.so.filter((s) => s.id !== r.id) })
      setHoiDong(null); setTin('Đã đóng dòng (hết hiệu lực từ hôm nay, vẫn giữ trong lịch sử)')
      onDoi?.()
    } catch (e) { setLoi(loiChu(e)) } finally { setBusy(false) }
  }

  if (!d) return loi ? <p className="rounded-lg bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">{loi}</p> : <p className="text-[13px] text-slate-400">Đang lấy lịch rảnh…</p>

  const khoi = (thuCot: number): { lop: Lop; tu: string; den: string; chu: string; title: string }[] => [
    ...d.lich_su.filter((l) => l.thu === thuCot).map((l) => ({ lop: (l.nhan === 'hay' ? 'ls2' : 'ls1') as Lop, tu: l.gio_tu, den: l.gio_den, chu: `${l.so_co_mat}×`, title: `Đã đi bổ trợ ${l.so_co_mat} lần trong 8 tuần (${l.gio_tu}–${l.gio_den})${l.so_vang ? ` · vắng ${l.so_vang}` : ''}${l.lan_cuoi ? ` · gần nhất ${ddmmVN(l.lan_cuoi)}` : ''}` })),
    ...d.so.filter((s) => s.lap === 'hang_tuan' && s.thu === thuCot && s.kieu === 'ranh').map((s) => ({ lop: 'ranh' as Lop, tu: s.gio_tu, den: s.gio_den, chu: 'rảnh', title: `Rảnh ${s.gio_tu}–${s.gio_den} · ${NGUON_TEN[s.nguon]}${s.ghi_chu ? ` — ${s.ghi_chu}` : ''}` })),
    ...d.tkb.filter((k) => k.thu === thuCot).map((k) => ({ lop: 'tkb' as Lop, tu: k.gio_tu, den: k.gio_den, chu: k.lop, title: `Học ${k.lop} (${k.mon}) ${k.gio_tu}–${k.gio_den}` })),
    ...d.so.filter((s) => s.lap === 'hang_tuan' && s.thu === thuCot && s.kieu === 'ban').map((s) => ({ lop: 'ban' as Lop, tu: s.gio_tu, den: s.gio_den, chu: 'bận', title: `Bận ${s.gio_tu}–${s.gio_den} · ${NGUON_TEN[s.nguon]}${s.ghi_chu ? ` — ${s.ghi_chu}` : ''}` })),
  ]
  const gioDs = Array.from({ length: GIO_CUOI - GIO_DAU + 1 }, (_, i) => GIO_DAU + i)

  return (
    <div className="space-y-3">
      {/* LƯỚI TUẦN */}
      <div className="flex text-[10.5px]">
        <div className="relative w-7 shrink-0" style={{ height: (GIO_CUOI - GIO_DAU) * CAO_GIO, marginTop: 20 }}>
          {gioDs.filter((g) => g % 2 === 1).map((g) => <span key={g} className="absolute right-1 -translate-y-1/2 tabular-nums text-slate-400" style={{ top: (g - GIO_DAU) * CAO_GIO }}>{g}h</span>)}
        </div>
        <div className="grid min-w-0 flex-1 grid-cols-7 gap-px">
          {THU_DS.map((t) => (
            <div key={t} className="min-w-0">
              <div className="h-5 text-center text-[11px] font-semibold text-slate-500">{THU_NGAN[t]}</div>
              <div onClick={(e) => bamO(t, e)} title="Bấm ô trống để thêm khung giờ này" className="relative cursor-cell rounded bg-slate-50 hover:bg-indigo-50/60" style={{ height: (GIO_CUOI - GIO_DAU) * CAO_GIO, backgroundImage: 'linear-gradient(to bottom, rgba(148,163,184,.25) 1px, transparent 1px)', backgroundSize: `100% ${CAO_GIO * 2}px` }}>
                {khoi(t).map((b, i) => {
                  const v = viTri(b.tu, b.den)
                  return v && <div key={i} title={b.title} className={`absolute inset-x-0.5 cursor-default overflow-hidden rounded px-0.5 text-center text-[9.5px] font-semibold leading-tight ${LOP_CLS[b.lop]}`} style={v}>{v.height >= 14 ? b.chu : ''}</div>
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
        <span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-slate-500 align-middle" />Lớp học (bận)</span>
        <span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-rose-500 align-middle" />Bận — đã ghi</span>
        <span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-emerald-500 align-middle" />Rảnh — đã ghi</span>
        <span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-lime-300 align-middle" />Hay đi (≥ 2 lần / 8 tuần)</span>
        <span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm border border-dashed border-lime-400 bg-lime-50 align-middle" />Đi 1 lần</span>
        <span className="text-slate-400">Ô trống = chưa biết — bấm vào để thêm</span>
      </div>

      {/* SỔ — các dòng người đã ghi còn hiệu lực */}
      {d.so.length > 0 && (
        <ul className="space-y-1">
          {d.so.map((s) => (
            <li key={s.id} className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12.5px]">
              <span className={`whitespace-nowrap rounded-full border px-2 py-px text-[11px] font-semibold ${s.kieu === 'ranh' ? NHAN_CLS.chac : NHAN_CLS.ban}`}>{s.kieu === 'ranh' ? 'Rảnh' : 'Bận'}</span>
              <span className="tabular-nums font-medium text-slate-700">{s.lap === 'hang_tuan' ? `${THU_NGAN[s.thu!]} hằng tuần` : `Ngày ${ddmmVN(s.ngay!)}`} · {s.gio_tu}–{s.gio_den}</span>
              <span className="min-w-0 flex-1 truncate text-[11.5px] text-slate-400" title={s.ghi_chu}>{NGUON_TEN[s.nguon]}{s.nguoi ? ` · ${s.nguoi} ghi` : ''}{s.ghi_chu ? ` — ${s.ghi_chu}` : ''}</span>
              {hoiDong === s.id ? (
                <span className="flex items-center gap-1 text-[12px]">
                  <span className="text-slate-500">Hết hiệu lực?</span>
                  <button disabled={busy} onClick={() => dong(s)} className="rounded bg-slate-700 px-2 py-0.5 font-semibold text-white hover:bg-slate-800 disabled:opacity-50">Đóng</button>
                  <button onClick={() => setHoiDong(null)} className="rounded px-1.5 py-0.5 text-slate-500 hover:bg-slate-100">Thôi</button>
                </span>
              ) : <button onClick={() => setHoiDong(s.id)} title="Lịch của em đã đổi — đóng dòng này (không xoá, vẫn giữ lịch sử)" className="text-[12px] text-slate-400 hover:text-rose-600">Đóng</button>}
            </li>
          ))}
        </ul>
      )}

      {/* THÊM KHUNG */}
      <div ref={formRef} className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-50 px-2.5 py-2">
        <select value={lap} onChange={(e) => setLap(e.target.value as LapLich)} className={O_NHAP}>
          <option value="hang_tuan">Hằng tuần</option><option value="mot_ngay">Một ngày</option>
        </select>
        {lap === 'hang_tuan'
          ? <select value={thu ?? ''} onChange={(e) => setThu(e.target.value ? Number(e.target.value) : null)} className={O_NHAP}><option value="">— thứ —</option>{THU_DS.map((t) => <option key={t} value={t}>{THU_NGAN[t]}</option>)}</select>
          : <input type="date" value={ngay} onChange={(e) => setNgay(e.target.value)} className={O_NHAP} />}
        <input type="time" value={tu} onChange={(e) => setTu(e.target.value)} className={`${O_NHAP} w-[92px]`} aria-label="Từ giờ" />
        <span className="text-slate-400">–</span>
        <input type="time" value={den} onChange={(e) => setDen(e.target.value)} className={`${O_NHAP} w-[92px]`} aria-label="Đến giờ" />
        <select value={kieu} onChange={(e) => setKieu(e.target.value as KieuLich | '')} className={O_NHAP}><option value="">— rảnh / bận —</option><option value="ranh">Rảnh</option><option value="ban">Bận</option></select>
        <select value={nguon} onChange={(e) => setNguon(e.target.value as NguonLich | '')} className={O_NHAP}><option value="">— ai báo —</option><option value="phu_huynh">{NGUON_TEN.phu_huynh}</option><option value="hoc_sinh">{NGUON_TEN.hoc_sinh}</option><option value="nhan_su">{NGUON_TEN.nhan_su}</option></select>
        <input value={ghiChu} onChange={(e) => setGhiChu(e.target.value)} maxLength={300} placeholder="Ghi chú (học thêm Anh, đi bơi…)" className={`${O_NHAP} min-w-[120px] flex-1`} />
        <button disabled={!du || busy} onClick={ghi} className={NUT_CHINH}>{busy ? '…' : '+ Ghi khung'}</button>
      </div>
      {loi && <p className="rounded-lg bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">{loi}</p>}
      {tin && <p className="text-[12px] font-medium text-emerald-700">✓ {tin}</p>}
      <p className="text-[11px] text-slate-400">
        Chưa biết thì để trống, đừng đoán. Lịch của em đổi ⇒ đóng dòng cũ rồi ghi dòng mới.
        {d.tinh_luc ? ` Phần "hay đi" lấy từ điểm danh ca bổ trợ 8 tuần, tính lúc ${new Date(d.tinh_luc).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })}.` : ''}
      </p>
    </div>
  )
}

// ══ NHÃN cho tab "Chọn buổi có sẵn" (Bù · Đuổi) ═══════════════════════════════════════════════════════════
// Hook: mở tab mới gọi (bat = true), một lượt cho cả danh sách buổi đang hiện. Buổi chưa đủ giờ ⇒ không có nhãn.
export function useNhanBuoi(hsId: string, buoiIds: string[], bat: boolean): Record<string, NhanBuoi> {
  const [m, setM] = useState<Record<string, NhanBuoi>>({})
  const khoa = bat ? `${hsId}|${buoiIds.join(',')}` : ''
  useEffect(() => {
    if (!khoa || !buoiIds.length) { setM({}); return }
    let song = true
    nhanBuoiCoSan(hsId, buoiIds).then((x) => { if (song) setM(x) }).catch(() => { if (song) setM({}) }) // không lấy được nhãn thì vẫn chọn buổi như cũ
    return () => { song = false }
  }, [khoa]) // eslint-disable-line
  return m
}
export function NhanBuoiTag({ n }: { n: NhanBuoi | undefined }) {
  if (!n) return null
  return <span title={n.ly_do} className={`whitespace-nowrap rounded-full border px-2 py-px text-[11px] font-semibold ${NHAN_CLS[n.nhan]}`}>{NHAN_TEN[n.nhan]}{n.ly_do ? ` · ${n.ly_do}` : ''}</span>
}

// ══ SỐ THEO DÕI — "xếp theo lịch của em" có được dùng không, có đáng tin không (bấm mới gọi DB) ════════════════
export function SoTheoDoiLichRanh() {
  const [mo, setMo] = useState(false)
  const [d, setD] = useState<TheoDoiLichRanh | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  function bam() {
    const moi = !mo
    setMo(moi)
    if (moi) { setLoi(null); theoDoiLichRanh(30).then(setD).catch((e) => setLoi(loiChu(e))) } // mở lại ⇒ đọc lại ở nền, giữ số cũ tới khi có số mới
  }
  const tong = d ? d.xep.de_xuat + d.xep.lich_phong + d.xep.go_tay : 0
  return (
    <div className="mb-3 rounded-xl bg-white px-3 py-2 text-[12.5px] text-slate-600 ring-1 ring-slate-200">
      <button onClick={bam} className="font-semibold text-slate-700 hover:text-indigo-600">{mo ? '▾' : '▸'} 📅 Xếp theo lịch của em — số 30 ngày</button>
      {mo && (loi ? <p className="mt-1 text-rose-600">{loi}</p> : !d ? <p className="mt-1 text-slate-400">Đang lấy số…</p> : (
        <div className="mt-1.5 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
          <div><b className="text-slate-800">{tong}</b> lượt xếp bổ trợ: từ đề xuất <b className="text-indigo-700">{d.xep.de_xuat}</b> · từ Lịch phòng {d.xep.lich_phong} · gõ tay {d.xep.go_tay}</div>
          <div>Sổ lịch rảnh: <b className="text-slate-800">{d.so.dong}</b> dòng / {d.so.em} em{d.so.theo_nguon.length ? ` (${d.so.theo_nguon.map((g) => `${NGUON_TEN[g.nguon]} · ${g.kieu === 'ranh' ? 'rảnh' : 'bận'} ${g.n}`).join(' · ')})` : ' — chưa ai ghi'}</div>
          <div>Lịch sử điểm danh 8 tuần: {d.lich_su.em_co_khung} em có khung đã đi · {d.lich_su.em_hay_di} em "hay đi" (≥ 2 lần)</div>
          <div>Vắng sau khi xếp từ đề xuất: {d.theo_nhan.length ? d.theo_nhan.map((n) => `${NHAN_TEN[n.nhan]} ${n.vang}/${n.da_diem_danh} buổi đã điểm danh`).join(' · ') : 'chưa có lượt nào'}</div>
        </div>
      ))}
    </div>
  )
}
