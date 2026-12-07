// Lịch rảnh của học sinh — hai khối DÙNG CHUNG (spec-van-hanh-trung-tam.md §3.8, Thùy 07/12):
//   • <LichCuaEm>  — trong modal xếp Yếu · Bù · Đuổi: hệ đề xuất ca khối 14 ngày tới vừa em, người xếp bấm chọn thay vì gõ ngày giờ.
//   • <LichRanhHS> — lưới tuần T2→CN của một em (Hồ sơ học tập, và mở ngay trong modal xếp): 4 nguồn chồng lên nhau + sổ do người ghi.
// Nhãn, điều kiện "ca vừa em", thứ tự thắng đều tính ở DB (src/lib/lichRanh.ts). Ở đây chỉ vẽ + gọi hàm; sau mỗi lần ghi vá tại chỗ
// hoặc hỏi lại ĐÚNG em đó ở nền, không xoá trắng danh sách (CLAUDE §2 React).
import { useEffect, useRef, useState } from 'react'
import { ddmmVN, thuCuaNgay } from '../lib/tuan'
import {
  lichCuaEm, xepTheoLich, lichRanh, ghiLichRanh, dongLichRanh, nhanBuoiCoSan, theoDoiLichRanh, THU_NGAN, NGUON_TEN, NHAN_TEN, NHAN_CLS,
  type NhanBuoi, type TheoDoiLichRanh, type LichCuaEm as DuLieuLichCuaEm, type CaDeXuat, type KetQuaXep, type LoaiXep, type LichRanh, type DongLich, type LapLich, type KieuLich, type NguonLich,
} from '../lib/lichRanh'

const NUT = 'rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[12px] font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40'
const NUT_CHINH = 'rounded-lg bg-indigo-600 px-2.5 py-1 text-[12px] font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40'
const O_NHAP = 'rounded-lg border border-slate-300 bg-white px-2 py-1 text-[12.5px] outline-none focus:border-indigo-400'
const loiChu = (e: any) => e?.message ?? String(e)

// ══ LỊCH CỦA EM — đề xuất ca cho một em × môn × loại đang xếp ═══════════════════════════════════════════
// onXep: cha nhận kết quả vừa ghi để vá màn của mình. onGioKhac: mở form gõ tay của cha, điền sẵn ngày + giờ.
export function LichCuaEm({ hsId, mon, loai, refId, onXep, onGioKhac }: {
  hsId: string; mon: string; loai: LoaiXep; refId: string
  onXep: (kq: KetQuaXep, ca: CaDeXuat) => void
  onGioKhac?: (dien: { ngay: string; gio_bat_dau: string; gio_ket_thuc: string } | null) => void
}) {
  const [d, setD] = useState<DuLieuLichCuaEm | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [tin, setTin] = useState<string | null>(null)
  const [busy, setBusy] = useState<string | null>(null)       // khoá ca đang ghi
  const [hoiBan, setHoiBan] = useState<string | null>(null)   // ca đang mở lựa chọn "PH báo bận"
  const [moBiLoai, setMoBiLoai] = useState(false)
  const [moLuoi, setMoLuoi] = useState(false)
  const [phien, setPhien] = useState(0)                       // tăng ⇒ lưới (nếu đang mở) đọc lại ở nền
  const song = useRef(true)
  useEffect(() => { song.current = true; return () => { song.current = false } }, [])

  const khoa = `${hsId}|${mon}|${loai}|${refId}`
  const khoaRef = useRef(khoa); khoaRef.current = khoa
  // đổi em / ca đang xếp ⇒ reset rồi đọc; cùng em ⇒ napLai() đọc NỀN, giữ danh sách cũ tới khi có danh sách mới
  useEffect(() => {
    setD(null); setLoi(null); setTin(null); setHoiBan(null); setBusy(null)
    lichCuaEm(hsId, mon, loai, refId).then((x) => { if (song.current && khoaRef.current === khoa) setD(x) }).catch((e) => { if (song.current && khoaRef.current === khoa) setLoi(loiChu(e)) })
  }, [khoa]) // eslint-disable-line
  function napLai() {
    const k = khoa
    lichCuaEm(hsId, mon, loai, refId).then((x) => { if (song.current && khoaRef.current === k) setD(x) }).catch(() => { /* giữ danh sách cũ */ })
  }

  const kc = (c: CaDeXuat) => `${c.ca_id ?? c.lich_truc_id}|${c.ngay}|${c.gio_bat_dau}`
  async function xep(c: CaDeXuat) {
    if (busy) return
    setBusy(kc(c)); setLoi(null); setTin(null)
    try {
      const kq = await xepTheoLich(hsId, loai, refId, c)
      onXep(kq, c)
      if (!song.current) return
      setTin(`Đã xếp ${thuCuaNgay(c.ngay)} ${ddmmVN(c.ngay)} · ${c.gio_bat_dau}–${c.gio_ket_thuc}${c.phong ? ` · ${c.phong}` : ''}`)
      napLai()
    } catch (e) { if (song.current) setLoi(loiChu(e)) } finally { if (song.current) setBusy(null) }
  }
  async function baoBan(c: CaDeXuat, lap: LapLich) {
    if (busy) return
    setBusy(kc(c)); setLoi(null); setTin(null)
    try {
      await ghiLichRanh(hsId, { lap, thu: c.thu, ngay: c.ngay, gio_tu: c.gio_bat_dau, gio_den: c.gio_ket_thuc, kieu: 'ban', nguon: 'ph_khi_xep' })
      if (!song.current) return
      setHoiBan(null); setPhien((n) => n + 1)
      setTin(lap === 'hang_tuan' ? `Đã ghi: em bận ${THU_NGAN[c.thu]} ${c.gio_bat_dau}–${c.gio_ket_thuc} hằng tuần` : `Đã ghi: em bận ngày ${ddmmVN(c.ngay)} ${c.gio_bat_dau}–${c.gio_ket_thuc}`)
      napLai()
    } catch (e) { if (song.current) setLoi(loiChu(e)) } finally { if (song.current) setBusy(null) }
  }

  return (
    <div className="space-y-2">
      {loi && <p className="rounded-lg bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">{loi}</p>}
      {tin && <p className="rounded-lg bg-emerald-50 px-3 py-2 text-[12.5px] font-medium text-emerald-700">✓ {tin}</p>}
      {!d ? (!loi && <p className="text-[13px] text-slate-400">Đang lấy lịch của em…</p>) : (
        <>
          <p className="text-[12px] text-slate-500">
            Ca khối {mon}{d.can.khoi ? ` · khối ${d.can.khoi}` : ''} trong 14 ngày tới còn chỗ cho em (em cần {d.can.don_vi} đơn vị). Gọi phụ huynh, đồng ý ca nào thì bấm xếp ca đó.
          </p>
          {d.ca.length === 0 ? (
            <p className="rounded-lg border border-dashed border-slate-300 px-3 py-3 text-[13px] text-slate-500">
              Không có ca khối nào vừa em trong 14 ngày tới{d.het_cho > 0 ? ` (${d.het_cho} ca đã hết chỗ / không đủ đơn vị)` : ''}{d.bi_loai.length > 0 ? ` · ${d.bi_loai.length} ca em bận` : ''}.
              {onGioKhac && <> Xếp bằng <button onClick={() => onGioKhac(null)} className="font-semibold text-indigo-600 hover:underline">Giờ khác…</button></>}
            </p>
          ) : (
            <ul className="space-y-1.5">
              {d.ca.map((c) => {
                const k = kc(c), dang = busy === k
                return (
                  <li key={k} className="rounded-xl border border-slate-200 px-3 py-2">
                    {/* dòng 1: nhãn + ngày giờ + hai nút · dòng 2: phòng · người · chỗ còn · vì sao có nhãn này */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                      <span className={`whitespace-nowrap rounded-full border px-2 py-px text-[11px] font-semibold ${NHAN_CLS[c.nhan]}`}>{NHAN_TEN[c.nhan]}</span>
                      <span className="flex-1 whitespace-nowrap text-[13.5px] font-semibold tabular-nums text-slate-800">{THU_NGAN[c.thu]} {ddmmVN(c.ngay)} · {c.gio_bat_dau}–{c.gio_ket_thuc}</span>
                      <button disabled={!!busy} onClick={() => xep(c)} className={NUT_CHINH}>{dang ? 'Đang xếp…' : 'PH đồng ý — Xếp'}</button>
                      <button disabled={!!busy} onClick={() => setHoiBan(hoiBan === k ? null : k)} className={NUT}>PH báo bận ▾</button>
                    </div>
                    <div className="mt-1 text-[12px] text-slate-500">
                      {c.phong ?? 'chưa có phòng'} · {c.nguoi ?? 'chưa có người trực'} · còn {c.con}/{c.don_vi} đơn vị
                      {c.ly_do ? <span className="text-slate-400"> · {c.ly_do}</span> : null}
                      {!c.ca_id && <span className="text-slate-400" title="Ngày này chưa sinh ca — lấy từ Lịch khối. Bấm xếp thì hệ sinh ca rồi xếp."> · ca theo Lịch khối</span>}
                    </div>
                    {hoiBan === k && (
                      <div className="mt-2 flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2 text-[12px] text-slate-600">
                        <span>Em bận thế nào?</span>
                        <button disabled={!!busy} onClick={() => baoBan(c, 'hang_tuan')} className={NUT}>{THU_NGAN[c.thu]} {c.gio_bat_dau}–{c.gio_ket_thuc} <b>hằng tuần</b></button>
                        <button disabled={!!busy} onClick={() => baoBan(c, 'mot_ngay')} className={NUT}>Chỉ ngày <b>{ddmmVN(c.ngay)}</b></button>
                        <button onClick={() => setHoiBan(null)} className="px-1.5 text-slate-400 hover:text-slate-600">Thôi</button>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          )}

          {d.khung_ranh.length > 0 && onGioKhac && (
            <div className="rounded-xl bg-emerald-50/60 px-3 py-2">
              <div className="mb-1 text-[11.5px] font-semibold text-emerald-800">Em rảnh nhưng chưa có ca khối nào trong khung</div>
              <ul className="space-y-1">
                {d.khung_ranh.map((r) => (
                  <li key={`${r.id}|${r.ngay}`} className="flex flex-wrap items-center gap-2 text-[12.5px] text-slate-700">
                    <span className="tabular-nums">{thuCuaNgay(r.ngay)} {ddmmVN(r.ngay)} · {r.gio_tu}–{r.gio_den}</span>
                    <span className="text-[11.5px] text-slate-400">{NGUON_TEN[r.nguon]}{r.ghi_chu ? ` — ${r.ghi_chu}` : ''}</span>
                    <button onClick={() => onGioKhac({ ngay: r.ngay, gio_bat_dau: r.gio_tu, gio_ket_thuc: r.gio_den })} className={`${NUT} ml-auto`}>Xếp lịch riêng…</button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px]">
            {d.bi_loai.length > 0 && <button onClick={() => setMoBiLoai((v) => !v)} className="text-slate-500 hover:text-slate-700">{moBiLoai ? '▾' : '▸'} {d.bi_loai.length} ca không đề xuất vì em bận</button>}
            {d.ca.length > 0 && d.het_cho > 0 && <span className="text-slate-400">{d.het_cho} ca khác đã hết chỗ / không đủ đơn vị</span>}
            <button onClick={() => setMoLuoi((v) => !v)} className="ml-auto font-medium text-indigo-600 hover:underline">{moLuoi ? 'Ẩn lịch rảnh' : 'Xem / sửa lịch rảnh của em'}</button>
          </div>
          {moBiLoai && (
            <ul className="space-y-0.5 rounded-lg bg-slate-50 px-3 py-2 text-[12px] text-slate-500">
              {d.bi_loai.map((b) => <li key={`${b.ngay}|${b.gio_bat_dau}`}><span className="tabular-nums text-slate-600">⛔ {thuCuaNgay(b.ngay)} {ddmmVN(b.ngay)} · {b.gio_bat_dau}–{b.gio_ket_thuc}</span>{b.ly_do ? ` — ${b.ly_do}` : ''}</li>)}
            </ul>
          )}
          {moLuoi && <div className="rounded-xl border border-slate-200 p-3"><LichRanhHS hsId={hsId} phien={phien} onDoi={napLai} /></div>}
        </>
      )}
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
