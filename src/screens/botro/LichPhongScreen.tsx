// Bổ trợ › Lịch phòng (Thùy 24/09, spec-xep-bo-tro-chung.md §4) = "ĐANG DIỄN RA" của CẢ 3 loại bổ trợ + nơi xếp chung theo ĐƠN VỊ.
// 2 khu: (1) LỊCH TRỰC BỔ TRỢ KHỐI — ca trực cố định (trước/sau giờ học), mở ngày thì DB tự gắn buổi đã xếp bằng form riêng vào ca khớp
// người + giờ (mig 202609241600) · (2) LỊCH RIÊNG — ca tạo tay + buổi xếp riêng không khớp ca trực nào (nhúng TheoDoiCaBoTroTab).
// Màu theo loại (nền nhạt): Yếu đỏ · Đuổi xanh da trời · Bù cam. Ngày: 3 ô (qua · nay · mai quanh ngày chọn) + mũi tên + chọn thẳng.
// Máy chỉ CHẶN (đơn vị, 3 em/TA, Đuổi ≥60', phòng ≤2 ca) — không tự xếp. Mọi mutation vá tại chỗ (CLAUDE.md §2), không reload list.
import { batPoll } from '../../lib/poll'
import { useEffect, useMemo, useState } from 'react'
import { tuKiemBoTro, type LoiHienThi } from '../../lib/ca_bo_tro'
import { NHAN_TEN, NHAN_CLS } from '../../lib/lichRanh'
import { SoTheoDoiLichRanh } from '../../components/LichRanh'
import { caCuaNgay, tomTatNgay, ungVienCa, xepVaoCa, goKhoiCa, huyCa, taoCaTay, LOAI_TEN, type CaBoTro, type HsTrongCa, type NgayTomTat, type UngVien, type UngVienCa, type LoaiBoTro } from '../../lib/ca_bo_tro'
import { caTheoDoi, xuLyCaHetHan, kiemCaHS, type CaTheoDoi, type EmKhongVaoDuocCa } from '../../lib/botro_yeu_ca'
import { homNayVN, congNgay, ddmmVN, thuCuaNgay } from '../../lib/tuan'
import { listNhanSu, type NhanSu } from '../../lib/nhansu'
import { MON_LIST } from '../../lib/mon'
import { useMonChon } from '../../hooks/useMonScope'
import { listPhong, type Phong } from '../../lib/phong'
import SearchSelect from '../../components/SearchSelect'
import TheoDoiCaBoTroTab, { TT, trangThai } from '../danhgia/TheoDoiCaBoTroTab'
import MucUuTienCase, { type DoiMucUuTien } from './MucUuTienCase'
import HuyKhongXep from './HuyKhongXep'

const hhmm = (t: string | null | undefined) => (t ? String(t).slice(0, 5) : '')
const KHUNG_GIO = Array.from({ length: (22 - 6) * 2 + 1 }, (_, i) => `${String(6 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`)
// Thùy 24/09: màu nhận diện CHỈ ở tag loại — ô nhỏ tô đặc, chữ trắng (Yếu đỏ · Đuổi xanh da trời · Bù cam). Dòng nền trắng, không tô cả dòng (rối mắt).
const LOAI_CLS: Record<LoaiBoTro, string> = { yeu: 'bg-rose-600 text-white', duoi: 'bg-sky-600 text-white', bu: 'bg-orange-500 text-white', hinh: 'bg-violet-600 text-white' }
const LOAI_ROW: Record<LoaiBoTro, string> = { yeu: 'bg-white border-slate-300', duoi: 'bg-white border-slate-300', bu: 'bg-white border-slate-300', hinh: 'bg-white border-slate-300' } // viền xám rõ (Thùy: không viền nhìn không đẹp)
const POLL_MS = 15000
// Nhớ ngày + môn đang xem khi rời màn (CLAUDE.md §2 "rời màn rồi quay lại = đúng chỗ cũ").
const NHO: { ngay: string | null; mon: string; khu: 'truc' | 'rieng' } = { ngay: null, mon: '', khu: 'truc' }

export default function LichPhongScreen() {
  const homNay = homNayVN()
  const [ngay, setNgay] = useState<string>(NHO.ngay ?? homNay)
  const [tomTat, setTomTat] = useState<NgayTomTat[]>([])
  const [cas, setCas] = useState<CaBoTro[]>([])
  const [live, setLive] = useState<Map<string, CaTheoDoi>>(new Map()) // buoi_id → trạng thái sống của ca yếu
  const [now, setNow] = useState(Date.now())
  const [loading, setLoading] = useState(true)
  const [loi, setLoi] = useState<string | null>(null)
  const [monF, setMonF] = useState(NHO.mon)
  // Thùy 24/09: 2 khu là thanh toggle, 1 click chuyển qua lại
  const [khu, setKhuState] = useState<'truc' | 'rieng'>(NHO.khu)
  const setKhu = (k: 'truc' | 'rieng') => { NHO.khu = k; setKhuState(k) }
  const [hienHuy, setHienHuy] = useState(false)
  const [moCaId, setMoCaId] = useState<string | null>(null)
  const [taoMoi, setTaoMoi] = useState(false)
  const [nss, setNss] = useState<NhanSu[]>([])
  const [phongs, setPhongs] = useState<Phong[]>([])
  const [emLoi, setEmLoi] = useState<EmKhongVaoDuocCa[]>([])

  const taiTomTat = (d: string) => tomTatNgay(congNgay(d, -1), congNgay(d, 1)).then(setTomTat).catch(() => {})
  const taiLive = (d: string) => caTheoDoi(d).then((r) => { setLive(new Map(r.map((x) => [x.buoi_id, x]))); setNow(Date.now()) }).catch(() => {})
  const taiNgay = (d: string) => { setLoading(true); setLoi(null); caCuaNgay(d).then(setCas).catch((e: any) => setLoi(e?.message ?? String(e))).finally(() => setLoading(false)) }
  useEffect(() => { listNhanSu().then((l) => setNss(l.filter((n) => n.trang_thai === 'dang_lam'))).catch(() => {}); listPhong(true).then(setPhongs).catch(() => {}) }, [])
  useEffect(() => { NHO.ngay = ngay; taiNgay(ngay); taiTomTat(ngay); taiLive(ngay) }, [ngay])
  useEffect(() => { NHO.mon = monF }, [monF])
  useEffect(() => { xuLyCaHetHan().then((n) => { if (n > 0) { taiNgay(NHO.ngay ?? homNay); taiLive(NHO.ngay ?? homNay) } }).catch(() => {}) }, []) // eslint-disable-line -- 26/10 ca quá 14 ngày tự đóng
  useEffect(() => { kiemCaHS().then(setEmLoi).catch(() => {}) }, []) // 29/10 tự kiểm: em nào sẽ KHÔNG vào được ca trên app HS
  useEffect(() => batPoll(() => taiLive(NHO.ngay ?? homNay), POLL_MS), [])

  const mons = useMemo(() => [...new Set(cas.map((c) => c.mon))].sort(), [cas])
  const hien = useMemo(() => cas.filter((c) => (!monF || c.mon === monF) && (hienHuy || c.trang_thai === 'mo')), [cas, monF, hienHuy])
  const caTruc = hien.filter((c) => c.lich_truc_id)
  const caRieng = hien.filter((c) => !c.lich_truc_id)
  const anBuoiIds = useMemo(() => new Set(cas.flatMap((c) => c.hs.map((h) => h.buoi_hoc_id))), [cas]) // đã hiện trong card ca ⇒ Lịch riêng ẩn
  const moCa = cas.find((c) => c.id === moCaId) ?? null
  const tenNs = (id: string | null) => (id ? nss.find((n) => n.id === id)?.ho_ten ?? null : null)

  // ── vá tại chỗ sau mutation ──
  // Vá ngay cho mượt, rồi nạp lại NGẦM (không blank list) để cờ đầy người/đầy đơn vị lấy đúng từ DB — không tự tính ở màn (§2.0).
  const vaCa = (id: string, fn: (c: CaBoTro) => CaBoTro) => { setCas((prev) => prev.map((c) => c.id === id ? fn(c) : c)); const d = NHO.ngay ?? ngay; caCuaNgay(d).then((r) => { if ((NHO.ngay ?? ngay) === d) setCas(r) }).catch(() => {}) }
  const capNhatTomTat = (d: string, dDung: number, dCho: number) => setTomTat((prev) => prev.map((t) => t.ngay === d ? { ...t, don_vi_dung: t.don_vi_dung + dDung, don_vi_cho: t.don_vi_cho + dCho } : t))

  async function xep(ca: CaBoTro, u: UngVien): Promise<boolean> {
    try {
      const r = await xepVaoCa(ca.id, u)
      const hs: HsTrongCa = { bhh_id: r.bhh_id, buoi_hoc_id: r.buoi_hoc_id, loai: u.loai, hoc_sinh_id: u.hoc_sinh_id, ho_ten: u.ho_ten, ma_hs: u.ma_hs, khoi: u.khoi, lop: u.lop, don_vi: r.don_vi, xac_nhan_ph_at: new Date().toISOString(), diem_danh: null, nguoi_day_tg: r.nguoi_day_tg, nguoi_day_ten: tenNs(r.nguoi_day_tg), chi_tiet: u.chi_tiet }
      // Thùy 24/09: Lộc chốt với PH rồi mới điền ⇒ xếp = đã chốt ⇒ trừ đơn vị ngay (bỏ bước "chờ PH / Xác nhận").
      vaCa(ca.id, (c) => ({ ...c, hs: [...c.hs, hs], don_vi_dung: c.don_vi_dung + r.don_vi, so_hs_xn: c.so_hs_xn + 1, suc_nguoi: c.suc_nguoi + (u.trong_so ?? 1) }))
      capNhatTomTat(ca.ngay, r.don_vi, 0)
      return true
    } catch (e: any) { setLoi(e?.message ?? String(e)); return false }
  }
  async function go(ca: CaBoTro, h: HsTrongCa) {
    if (!confirm(`Gỡ ${h.ho_ten} (${LOAI_TEN[h.loai]} · ${h.don_vi} đv) khỏi ca ${hhmm(ca.gio_bat_dau)}? ${h.loai === 'yeu' ? 'Em quay lại Cần xếp, chờ xếp lại (hoạt động bổ trợ vẫn mở).' : 'Em quay lại hàng chờ.'}`)) return
    setLoi(null)
    try {
      await goKhoiCa(h.bhh_id, 'OPS gỡ ở Lịch phòng')
      const xn = !!h.xac_nhan_ph_at
      vaCa(ca.id, (c) => ({ ...c, hs: c.hs.filter((x) => x.bhh_id !== h.bhh_id), don_vi_dung: c.don_vi_dung - (xn ? h.don_vi : 0), don_vi_cho: c.don_vi_cho - (xn ? 0 : h.don_vi), so_hs_xn: c.so_hs_xn - (xn ? 1 : 0), so_hs_cho: c.so_hs_cho - (xn ? 0 : 1) }))
      capNhatTomTat(ca.ngay, xn ? -h.don_vi : 0, xn ? 0 : -h.don_vi)
    } catch (e: any) { setLoi(e?.message ?? String(e)) }
  }
  async function huy(ca: CaBoTro) {
    const ly = prompt(`Huỷ ca ${hhmm(ca.gio_bat_dau)}–${hhmm(ca.gio_ket_thuc)} · ${ca.nhan_su_ten ?? '?'}? ${ca.hs.length} em đã xếp sẽ quay lại hàng chờ${ca.hs.some((x) => x.loai === 'yeu') ? ' — em Yếu về Cần xếp, chờ xếp lại' : ''}.\nLý do:`, 'TA nghỉ')
    if (ly === null) return
    setLoi(null)
    try {
      await huyCa(ca.id, ly || 'OPS huỷ')
      vaCa(ca.id, (c) => ({ ...c, trang_thai: 'huy', ly_do_huy: ly || 'OPS huỷ', hs: [], don_vi_dung: 0, don_vi_cho: 0, so_hs_xn: 0, so_hs_cho: 0 }))
      capNhatTomTat(ca.ngay, -ca.don_vi_dung, -ca.don_vi_cho)
      if (moCaId === ca.id) setMoCaId(null)
    } catch (e: any) { setLoi(e?.message ?? String(e)) }
  }

  const nhanNgay = (d: string) => d === homNay ? 'Hôm nay' : d === congNgay(homNay, -1) ? 'Hôm qua' : d === congNgay(homNay, 1) ? 'Ngày mai' : thuCuaNgay(d)
  const theCa = (c: CaBoTro) => <CaCard key={c.id} c={c} live={live} now={now} onMo={() => setMoCaId(c.id)} onGo={(h) => go(c, h)} onHuy={() => huy(c)} />
  return (
    <section className="min-h-0 overflow-auto bg-[#f5f5f7] p-8">
      <div className="mx-auto max-w-[1100px]">
        <header className="mb-4 flex flex-wrap items-center gap-3">
          <div className="min-w-0 flex-1">
            <h1 className="text-[22px] font-bold text-slate-800">Lịch phòng · đang diễn ra</h1>
            <p className="mt-1 text-[12.5px] text-slate-500">Mọi bổ trợ trong ngày. Bấm "+ Xếp" trên ca trực để xếp em (Đuổi → Bù → Yếu). 1 đv = 30' × 1 TA · Đuổi 4 · Bù 4 · Yếu L2 4 · Yếu L1 1 · Hình như Yếu · tối đa 3 em/TA. Ca đầy khi đủ người HOẶC đủ đơn vị.</p>
          </div>
          {/* Ngày: 3 ô quanh ngày chọn + mũi tên + chọn thẳng (Thùy 24/09: gọn, tiết kiệm chỗ) */}
          <div className="flex items-center gap-1 rounded-2xl bg-white p-1.5 ring-1 ring-slate-200">
            <button onClick={() => setNgay(congNgay(ngay, -1))} title="Lùi 1 ngày" className="h-9 w-8 rounded-lg text-[16px] text-slate-500 hover:bg-slate-100">‹</button>
            {[congNgay(ngay, -1), ngay, congNgay(ngay, 1)].map((d) => { const t = tomTat.find((x) => x.ngay === d); const on = d === ngay; return (
              <button key={d} onClick={() => setNgay(d)} className={`min-w-[92px] rounded-xl px-2.5 py-1 text-center ${on ? 'bg-indigo-50 ring-1 ring-indigo-200' : 'hover:bg-slate-50'}`}>
                <div className={`text-[12.5px] font-bold ${on ? 'text-indigo-700' : 'text-slate-700'}`}>{nhanNgay(d)} · {ddmmVN(d)}</div>
                <div className="text-[11px] text-slate-400">{t ? `${t.so_ca} ca · ${t.don_vi_dung}${t.don_vi_cho ? `+${t.don_vi_cho}` : ''}/${t.don_vi} đv` : '…'}</div>
              </button>) })}
            <button onClick={() => setNgay(congNgay(ngay, 1))} title="Tới 1 ngày" className="h-9 w-8 rounded-lg text-[16px] text-slate-500 hover:bg-slate-100">›</button>
            <input type="date" value={ngay} onChange={(e) => e.target.value && setNgay(e.target.value)} title="Chọn ngày" className="ml-1 w-[34px] cursor-pointer rounded-lg border border-slate-200 px-1 py-1.5 text-[12px] text-transparent [color-scheme:light] focus:w-[130px] focus:text-slate-700" />
            {ngay !== homNay && <button onClick={() => setNgay(homNay)} className="ml-1 rounded-lg px-2 py-1 text-[12px] font-semibold text-indigo-600 hover:bg-indigo-50">Hôm nay</button>}
          </div>
        </header>

        <div className="mb-3 flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 text-[13px] font-semibold shadow-sm">
            <button onClick={() => setKhu('truc')} className={`rounded-lg px-3.5 py-1.5 ${khu === 'truc' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>📅 Lịch trực khối <span className={khu === 'truc' ? 'opacity-80' : 'text-slate-400'}>{caTruc.length}</span></button>
            <button onClick={() => setKhu('rieng')} className={`rounded-lg px-3.5 py-1.5 ${khu === 'rieng' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>🗂 Lịch riêng</button>
          </div>
          {mons.length > 1 && <select value={monF} onChange={(e) => setMonF(e.target.value)} className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[13px]"><option value="">Tất cả môn</option>{mons.map((m) => <option key={m} value={m}>{m}</option>)}</select>}
          <span className="flex items-center gap-2 text-[11.5px] text-slate-500">
            {(['yeu', 'hinh', 'duoi', 'bu'] as const).map((k) => <span key={k} className={`rounded-full px-2 py-0.5 font-bold ${LOAI_CLS[k]}`}>{LOAI_TEN[k]}</span>)}
          </span>
          <label className="ml-auto flex items-center gap-1.5 text-[12px] text-slate-500"><input type="checkbox" checked={hienHuy} onChange={(e) => setHienHuy(e.target.checked)} /> hiện ca đã huỷ</label>
          <button onClick={() => { taiNgay(ngay); taiTomTat(ngay); taiLive(ngay) }} title="Tải lại" className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[12px] text-slate-500 hover:bg-slate-100">↻</button>
        </div>
        {emLoi.length > 0 && (
          <div className="mb-3 rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-[12.5px] text-rose-800">
            <b>⚠ {emLoi.length} em sẽ KHÔNG vào được ca trên app HS</b> (ca dựng lỗi ở hệ thống — báo kỹ thuật ngay): {emLoi.slice(0, 6).map((e) => `${e.ho_ten} ${e.ma_hs} (${ddmmVN(e.ngay)} ${String(e.gio_bat_dau ?? '').slice(0, 5)})`).join(' · ')}{emLoi.length > 6 ? ` · +${emLoi.length - 6}` : ''}
            <div className="mt-0.5 text-[11.5px] text-rose-700/80">Lỗi: {emLoi[0].loi}</div>
          </div>
        )}
        {loi && <p className="mb-3 rounded-xl bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">{loi}</p>}
        <TuKiemHienThi />
        <SoTheoDoiLichRanh />

        {/* ── Khu 1: Lịch trực bổ trợ khối ── */}
        {khu === 'truc' && <>
        <p className="mb-2 text-[12px] text-slate-400">Ca trực cố định, trước/sau giờ học · {caTruc.length} ca</p>
        {loading ? <div className="mb-6 rounded-2xl bg-white p-6 text-center text-[13px] text-slate-400 ring-1 ring-slate-200">Đang tải…</div>
          : caTruc.length === 0 ? <div className="mb-6 rounded-2xl bg-white p-6 text-center text-[13px] text-slate-400 ring-1 ring-slate-200">{thuCuaNgay(ngay)} {ddmmVN(ngay)} không có ca trực nào{monF ? ` (${monF})` : ''} — thêm ở tab Lịch trực.</div>
          : <div className="mb-6 grid gap-3 md:grid-cols-2">{caTruc.map(theCa)}</div>}
        </>}

        {/* ── Khu 2: Lịch riêng ── */}
        {khu === 'rieng' && <>
        <div className="mb-2 flex flex-wrap items-baseline gap-2">
          <span className="text-[12px] text-slate-400">Ca ngoài lịch trực + buổi xếp riêng không khớp ca trực nào</span>
          <button onClick={() => setTaoMoi((v) => !v)} className="ml-auto rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[12.5px] font-semibold text-slate-700 hover:bg-slate-50">+ Ca ngoài lịch trực</button>
        </div>
        {taoMoi && <TaoCaForm ngay={ngay} nss={nss} phongs={phongs} mons={mons} onXong={(id) => { setTaoMoi(false); taiNgay(ngay); taiTomTat(ngay); setMoCaId(id) }} onDong={() => setTaoMoi(false)} />}
        {caRieng.length > 0 && <div className="mb-3 grid gap-3 md:grid-cols-2">{caRieng.map(theCa)}</div>}
        <TheoDoiCaBoTroTab monF={monF} khoiF="" ngay={ngay} anBuoiIds={anBuoiIds} />
        </>}
      </div>
      {moCa && moCa.trang_thai === 'mo' && <UngVienModal ca={moCa} onDong={() => setMoCaId(null)} onXep={(u) => xep(moCa, u)} />}
    </section>
  )
}

function ThanhDonVi({ c }: { c: Pick<CaBoTro, 'don_vi' | 'don_vi_dung' | 'don_vi_cho'> }) {
  const lo = c.don_vi_dung > c.don_vi
  const pDung = Math.min(100, (100 * c.don_vi_dung) / Math.max(1, c.don_vi)), pCho = Math.min(100 - pDung, (100 * c.don_vi_cho) / Math.max(1, c.don_vi))
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-2 flex-1 overflow-hidden rounded-full bg-slate-100"><div className={lo ? 'bg-rose-500' : 'bg-indigo-600'} style={{ width: `${pDung}%` }} /><div className="bg-indigo-200" style={{ width: `${pCho}%` }} /></div>
      <b className={`whitespace-nowrap text-[12.5px] ${lo ? 'text-rose-600' : 'text-slate-700'}`}>{c.don_vi_dung}{c.don_vi_cho ? <span className="text-slate-400">+{c.don_vi_cho}</span> : null}/{c.don_vi} đv{lo ? ' · LỐ' : ''}</b>
    </div>
  )
}

const soDep = (x: number) => String(Math.round(x * 100) / 100).replace('.', ',') // 2,5 · 0,75 (dấu phẩy thập phân)
function CaCard({ c, live, now, onMo, onGo, onHuy }: { c: CaBoTro; live: Map<string, CaTheoDoi>; now: number; onMo: () => void; onGo: (h: HsTrongCa) => void; onHuy: () => void }) {
  const con = c.don_vi - c.don_vi_dung
  // Thùy 09/10: chỗ người = SUẤT theo trọng số lớp (S 0,5 · A 0,75 · B/C 1), 3 suất/TA — toàn lớp S thì 6 em.
  const cho = c.toi_da_hs - c.suc_nguoi // suất còn lại
  const huy = c.trang_thai === 'huy'
  const day = c.day_nguoi || c.day_don_vi
  // Thùy 24/09: ca đầy khi (1) đủ người 3 em/TA hoặc (2) đủ đơn vị — chạm cái nào báo cái đó
  const goiY = con < 0 ? `LỐ ${-con} đv — ca xếp theo đường cũ vượt sức, cân nhắc gỡ bớt` : day ? `ĐẦY — ${[c.day_nguoi && `đủ ${c.toi_da_hs} suất`, c.day_don_vi && 'đủ đơn vị'].filter(Boolean).join(' · ')}` : con < 4 ? `còn ${con} đv · ${soDep(cho)} suất — chỉ vừa Yếu L1` : `còn ${con} đv · ${soDep(cho)} suất — vừa ${c.phut >= 60 ? 'Đuổi / ' : ''}Bù / L2 / L1`
  return (
    <div className={`rounded-2xl bg-white p-4 ring-1 ${huy ? 'opacity-60 ring-slate-300' : con < 0 ? 'ring-rose-400' : day ? 'ring-emerald-400' : 'ring-slate-300'}`}>
      <div className="flex items-start gap-2">
        <div>
          <h3 className="text-[14px] font-bold text-slate-800">{hhmm(c.gio_bat_dau)}–{hhmm(c.gio_ket_thuc)}{c.phong ? ` · ${c.phong}` : ''}{c.khoi ? ` · Khối ${c.khoi}` : ''} <span className="font-normal text-slate-400">· {c.mon}</span></h3>
          <div className="mt-0.5 text-[12px] text-slate-500">Trực: <b className="text-slate-700">{c.nhan_su_ten ?? 'chưa phân'}</b>{c.so_ta === 2 ? <> + <b className="text-slate-700">{c.nhan_su_2_ten ?? '?'}</b></> : null} · {c.so_ta} TA · {c.don_vi} đơn vị{c.lich_truc_id ? '' : ' · ngoài lịch trực'}</div>
        </div>
        {huy ? <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500">ĐÃ HUỶ{c.ly_do_huy ? ` · ${c.ly_do_huy}` : ''}</span>
          : <div className="ml-auto flex shrink-0 gap-1.5"><button onClick={onMo} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-[12px] font-bold text-white hover:bg-indigo-700">+ Xếp</button><button onClick={onHuy} title="Huỷ ca (TA nghỉ…)" className="rounded-lg border border-slate-200 px-2 py-1.5 text-[12px] text-slate-400 hover:text-rose-600">Huỷ</button></div>}
      </div>
      {!huy && <div className="mt-2.5 flex items-center gap-2"><div className="flex-1"><ThanhDonVi c={c} /></div><b title="Suất theo bậc lớp: S 0,5 · A 0,75 · B/C 1 — 3 suất/TA" className={`whitespace-nowrap text-[12.5px] ${c.suc_nguoi > c.toi_da_hs ? 'text-rose-600' : c.day_nguoi ? 'text-emerald-700' : 'text-slate-700'}`}>{c.so_hs_xn} em · {soDep(c.suc_nguoi)}/{c.toi_da_hs} suất{c.suc_nguoi > c.toi_da_hs ? ' · LỐ' : ''}</b>{day && con >= 0 && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700">ĐẦY</span>}</div>}
      {c.hs.map((h) => {
        const lv = h.loai === 'yeu' ? live.get(h.buoi_hoc_id) : undefined
        const tt = lv ? trangThai(lv, now) : null
        return (
          <div key={h.bhh_id} className={`mt-1.5 flex flex-wrap items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[12.5px] ${LOAI_ROW[h.loai]}`}>
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${LOAI_CLS[h.loai]}`}>{LOAI_TEN[h.loai]} · {h.don_vi}</span>
            <span className="font-semibold text-slate-800">{h.ho_ten}</span><span className="text-slate-500">{h.lop ?? ''} · {h.chi_tiet}{h.nguoi_day_ten ? ` · dạy: ${h.nguoi_day_ten}` : ''}</span>
            {lv && tt && tt !== 'chua_dd' && <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${TT[tt].cls}`} title="Số CÂU luyện em làm đúng / số câu đã làm trong ca (không phải số dạng)">{TT[tt].ten}{lv.so_cau > 0 ? ` · đúng ${lv.so_dung}/${lv.so_cau} câu` : ''}</span>}
            {h.diem_danh ? <span className="ml-auto rounded-full bg-white/70 px-2 py-0.5 text-[11px] font-bold text-slate-600">{h.diem_danh === 'co_mat' ? 'có mặt' : 'vắng'}</span> : <span className="ml-auto" />}
            {!h.diem_danh && <button onClick={() => onGo(h)} title="Gỡ khỏi ca" className="text-slate-400 hover:text-rose-600">✕</button>}
          </div>
        )
      })}
      {!huy && <div className={`mt-2 text-[11.5px] ${con < 0 ? 'font-semibold text-rose-600' : day ? 'font-semibold text-emerald-700' : 'text-slate-400'}`}>{goiY}{c.phong ? ` · ${c.phong}: ${c.phong_so_ca}/2 ca${c.phong_so_ca >= 2 ? ' — phòng đầy' : ''}` : ''}</div>}
    </div>
  )
}

function UngVienModal({ ca, onDong, onXep }: { ca: CaBoTro; onDong: () => void; onXep: (u: UngVien) => Promise<boolean> }) {
  const [data, setData] = useState<UngVienCa | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [tab, setTab] = useState<LoaiBoTro>('duoi')
  const [busy, setBusy] = useState<string | null>(null)
  const daXep = new Set(ca.hs.map((h) => `${h.loai}|${h.hoc_sinh_id}`))
  useEffect(() => { ungVienCa(ca.id).then((d) => { setData(d); if (!d.duoi.length) setTab(d.bu.length ? 'bu' : d.yeu.length || !d.hinh.length ? 'yeu' : 'hinh') }).catch((e: any) => setLoi(e?.message ?? String(e))) }, [ca.id])
  const list = data ? data[tab].filter((u) => !daXep.has(`${u.loai}|${u.hoc_sinh_id}`)) : []
  const con = ca.don_vi - ca.don_vi_dung
  // Thùy 29/09: sửa mức/ưu tiên em Yếu ngay trong hàng chờ (control chung) — hạ L0 ⇒ rời hàng chờ; đổi ưu tiên ⇒ sắp lại
  function vaMuc(u: UngVien, kq: DoiMucUuTien) {
    setData((d) => d && { ...d, yeu: kq.dongCase ? d.yeu.filter((x) => x.ref_id !== u.ref_id)
      : d.yeu.map((x) => x.ref_id === u.ref_id ? { ...x, level: kq.level, uu_tien: kq.uuTien, don_vi: kq.level <= 1 ? 1 : kq.level === 2 ? 2 : 4 }   /* vá tại chỗ, cùng bảng với _ca_bo_tro_don_vi */ : x).sort((a, b) => (b.uu_tien ?? 2) - (a.uu_tien ?? 2)) })
  }
  async function xep(u: UngVien) { setBusy(u.ref_id); const ok = await onXep(u); setBusy(null); if (!ok) setLoi('Không xếp được — xem lỗi ở màn chính.') }
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/50 p-4" onClick={onDong}>
      <div className="flex max-h-[88vh] w-[780px] max-w-full flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="border-b border-slate-200 px-5 py-3">
          <div className="flex items-center gap-2"><h2 className="text-[15px] font-bold text-slate-900">{hhmm(ca.gio_bat_dau)}–{hhmm(ca.gio_ket_thuc)}{ca.phong ? ` · ${ca.phong}` : ''}{ca.khoi ? ` · Khối ${ca.khoi}` : ''} · {ca.mon} — {ca.nhan_su_ten ?? '?'}{ca.so_ta === 2 ? ` + ${ca.nhan_su_2_ten ?? '?'}` : ''}</h2><button onClick={onDong} className="ml-auto h-8 w-8 rounded-md text-slate-400 hover:bg-slate-100">✕</button></div>
          <div className="mt-2"><ThanhDonVi c={ca} /></div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {(['duoi', 'bu', 'yeu', 'hinh'] as const).map((k) => <button key={k} onClick={() => setTab(k)} className={`rounded-full px-3 py-1 text-[12px] font-bold ${tab === k ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'}`}>{LOAI_TEN[k]} {data ? `(${data[k].length})` : ''}</button>)}
            <span className="ml-auto text-[11.5px] text-slate-400">Ưu tiên: Đuổi → Bù → Yếu → Hình · trong tab: em rảnh giờ này lên trước, rồi cao → thấp · còn {con} đv · {soDep(data?.ca.cho_hs ?? 3 * ca.so_ta - ca.so_hs_xn)} suất (S 0,5 · A 0,75 · B/C 1)</span>
          </div>
        </div>
        <div className="overflow-auto px-5 py-3">
          {loi && <p className="mb-2 rounded-xl bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">{loi}</p>}
          {!data ? <p className="text-[13px] text-slate-400">Đang tải hàng chờ…</p>
            : list.length === 0 ? <p className="text-[13px] text-slate-400">Không còn em nào chờ {LOAI_TEN[tab]}{ca.khoi ? ` khối ${ca.khoi}` : ''} · {ca.mon}.</p>
            : list.map((u) => (
              <div key={u.ref_id} className={`mb-2 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 ${u.ranh === 'ban' ? 'bg-slate-50' : ''}`}>
                <div className={`min-w-0 flex-1 ${u.ranh === 'ban' ? 'opacity-60' : ''}`}>
                  <div className="flex flex-wrap items-center gap-1.5 text-[13.5px] font-semibold text-slate-800">
                    {/* Lịch rảnh của em so với giờ ca này (§3.8) — em bận hiện mờ + lý do, vẫn xếp được nếu phụ huynh đã đồng ý */}
                    {u.ranh && <span title={u.ranh_ly_do ?? ''} className={`whitespace-nowrap rounded-full border px-2 py-px text-[10.5px] font-semibold ${NHAN_CLS[u.ranh]}`}>{NHAN_TEN[u.ranh]}{u.ranh_ly_do ? ` · ${u.ranh_ly_do}` : ''}</span>}
                    <span>{u.ho_ten} <span className="font-normal text-slate-400">· {u.lop ?? '?'}{u.khoi ? ` · K${u.khoi}` : ''}</span></span>
                    {u.ta_dang_truc && <span className="rounded-full bg-green-600 px-2 py-0.5 text-[10.5px] font-bold text-white">Cùng lớp</span>}
                    {u.da_tung_bo_tro && <span className="rounded-full bg-purple-600 px-2 py-0.5 text-[10.5px] font-bold text-white">Đã từng bổ trợ</span>}
                  </div>
                  <div className="text-[12px] text-slate-500">{u.chi_tiet}{u.ta_lop_ten ? ` · TA lớp: ${u.ta_lop_ten}${u.ta_dang_truc ? ' (đang trực ✓)' : ''}` : ''}{u.da_xep_ngay_khac ? ' · đã có buổi ngày khác' : ''}</div>
                </div>
                {u.loai === 'yeu' && <MucUuTienCase caseId={u.ref_id} hoTen={u.ho_ten} level={u.level ?? 1} uuTien={((u.uu_tien ?? 2) as 1 | 2 | 3)} onDoi={(kq) => vaMuc(u, kq)} />}
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${LOAI_CLS[u.loai]}`}>{LOAI_TEN[u.loai]}{u.level ? ` L${u.level}` : ''} · {u.don_vi}</span>
                {u.ranh === 'ban' ? <span className="rounded-lg border border-rose-200 bg-rose-50 px-2 py-1 text-[11.5px] text-rose-700" title="Em bận giờ này — lịch của em đã đổi thì sửa ở Hồ sơ học tập › Lịch rảnh">em bận giờ này</span>
                  : u.vua ? <button disabled={busy === u.ref_id} onClick={() => xep(u)} className="rounded-lg bg-indigo-600 px-3 py-1 text-[12px] font-bold text-white hover:bg-indigo-700 disabled:opacity-50">{busy === u.ref_id ? '…' : '+ Xếp'}</button>
                  : <span className="rounded-lg border border-slate-200 px-2 py-1 text-[11.5px] text-slate-400" title={u.ly_do_khong_vua ?? ''}>{u.ly_do_khong_vua ?? 'không vừa'}</span>}
                {/* Thùy 02/12: không xếp được (HS bận…) ⇒ huỷ hoạt động bổ trợ (đóng, có lý do — 03/12), em rời hàng chờ. `da_xep_ngay_khac` = đã có buổi ⇒ gỡ ở ca đó. */}
                {u.loai === 'yeu' && !u.da_xep_ngay_khac && <HuyKhongXep caseId={u.ref_id} hoTen={u.ho_ten} onXong={() => setData((d) => d && { ...d, yeu: d.yeu.filter((x) => x.ref_id !== u.ref_id) })} />}
              </div>
            ))}
          <p className="mt-2 text-[11.5px] text-slate-400">Chốt lịch với phụ huynh xong rồi mới bấm "+ Xếp" — xếp là trừ đơn vị ngay, chiếm chỗ.</p>
        </div>
      </div>
    </div>
  )
}

function TaoCaForm({ ngay, nss, phongs, mons, onXong, onDong }: { ngay: string; nss: NhanSu[]; phongs: Phong[]; mons: string[]; onXong: (id: string) => void; onDong: () => void }) {
  const [gio, setGio] = useState('17:00'), [gioKt, setGioKt] = useState('18:00')
  const monChon = useMonChon(MON_LIST, mons[0]), mon = monChon.mon, setMon = monChon.setMon   // 16/11: môn theo quyền, không mặc định 'Toán'
  const [khoi, setKhoi] = useState(''), [phong, setPhong] = useState<string | null>(null)
  const [soTa, setSoTa] = useState<1 | 2>(1), [ns, setNs] = useState<string | null>(null), [ns2, setNs2] = useState<string | null>(null)
  const [busy, setBusy] = useState(false), [loi, setLoi] = useState<string | null>(null)
  const sel = 'w-full rounded-lg border border-slate-300 px-2 py-1.5 text-[13px]'
  const nsOpts = nss.map((n) => ({ id: n.id, label: n.ho_ten, sub: n.ma_ns }))
  async function luu() {
    if (!ns) { setLoi('Chọn người trực'); return }
    if (gioKt <= gio) { setLoi('Giờ kết thúc phải sau giờ bắt đầu'); return }
    setBusy(true); setLoi(null)
    try { onXong(await taoCaTay({ ngay, gio_bat_dau: gio, gio_ket_thuc: gioKt, mon, khoi: khoi || null, phong, so_ta: soTa, nhan_su_id: ns, nhan_su_2_id: soTa === 2 ? ns2 : null })) }
    catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(false) }
  }
  return (
    <div className="mb-3 rounded-2xl bg-white p-4 ring-1 ring-indigo-200">
      <h2 className="mb-2 text-[13px] font-bold uppercase tracking-wide text-slate-500">Ca ngoài lịch trực · {thuCuaNgay(ngay)} {ddmmVN(ngay)}</h2>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <div><label className="mb-1 block text-[11px] text-slate-500">Bắt đầu</label><select value={gio} onChange={(e) => setGio(e.target.value)} className={sel}>{KHUNG_GIO.map((g) => <option key={g}>{g}</option>)}</select></div>
        <div><label className="mb-1 block text-[11px] text-slate-500">Kết thúc</label><select value={gioKt} onChange={(e) => setGioKt(e.target.value)} className={sel}>{KHUNG_GIO.filter((g) => g > gio).map((g) => <option key={g}>{g}</option>)}</select></div>
        <div><label className="mb-1 block text-[11px] text-slate-500">Môn</label><select value={mon} onChange={(e) => setMon(e.target.value)} className={sel}>{monChon.mons.map((m) => <option key={m}>{m}</option>)}</select></div>
        <div><label className="mb-1 block text-[11px] text-slate-500">Khối (trống = mọi khối)</label><input value={khoi} onChange={(e) => setKhoi(e.target.value)} placeholder="vd 7" className={sel} /></div>
        <div><label className="mb-1 block text-[11px] text-slate-500">Phòng</label><SearchSelect value={phong} onChange={setPhong} options={phongs.map((p) => ({ id: p.ma_phong, label: p.ten_phong }))} placeholder="Chọn phòng…" /></div>
        <div><label className="mb-1 block text-[11px] text-slate-500">Số TA</label><select value={soTa} onChange={(e) => setSoTa(Number(e.target.value) as 1 | 2)} className={sel}><option value={1}>1 TA</option><option value={2}>2 TA</option></select></div>
        <div><label className="mb-1 block text-[11px] text-slate-500">Người trực{soTa === 2 ? ' 1' : ''}</label><SearchSelect value={ns} onChange={setNs} options={nsOpts} placeholder="Chọn người…" /></div>
        {soTa === 2 && <div><label className="mb-1 block text-[11px] text-slate-500">Người trực 2</label><SearchSelect value={ns2} onChange={setNs2} options={nsOpts} placeholder="Chọn người…" /></div>}
      </div>
      {loi && <p className="mt-2 text-[12px] text-rose-600">{loi}</p>}
      <div className="mt-3 flex gap-2"><button onClick={luu} disabled={busy} className="rounded-lg bg-indigo-600 px-4 py-1.5 text-[13px] font-semibold text-white disabled:opacity-60">{busy ? 'Đang lưu…' : 'Tạo ca'}</button><button onClick={onDong} className="rounded-lg border border-slate-200 px-3 py-1.5 text-[13px] text-slate-600">Thôi</button></div>
    </div>
  )
}

// ── TỰ KIỂM HIỂN THỊ (Thùy 30/09) — hôm nay → +7 ngày: hệ đóng vai TA đứng ca + từng HS, gọi đúng hàm app đang gọi (fn_bo_tro_tu_kiem).
// Xanh = mọi ca đều hiện đúng người. Đỏ = liệt kê ca + lý do để OPS sửa TRƯỚC giờ ca (gán TA, cấp tài khoản/quyền…). Tự chạy khi mở màn.
function TuKiemHienThi() {
  const [kq, setKq] = useState<{ so_ca: number; loi: LoiHienThi[] } | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [dang, setDang] = useState(false)
  const chay = () => { setDang(true); setLoi(null); tuKiemBoTro(congNgay(homNayVN(), 7)).then(setKq).catch((e: any) => setLoi(e?.message ?? String(e))).finally(() => setDang(false)) }
  useEffect(chay, [])
  if (loi) return <p className="mb-3 rounded-xl bg-rose-50 px-3 py-2 text-[12.5px] font-semibold text-rose-700 ring-1 ring-rose-200">⚠ Tự kiểm hiển thị lỗi: {loi}</p>
  if (!kq) return <p className="mb-3 text-[12px] text-slate-400">Đang tự kiểm: ca bổ trợ có hiện trên app TA/HS không…</p>
  const TEN: Record<LoiHienThi['loai'], string> = { bo_tro_yeu: 'Yếu', bu: 'Bù', bo_tro_duoi: 'Đuổi', bo_tro_hinh: 'Hình' }
  return (
    <div className={`mb-3 rounded-xl px-3 py-2 text-[12.5px] ring-1 ${kq.loi.length ? 'bg-rose-50 text-rose-800 ring-rose-300' : 'bg-emerald-50 text-emerald-800 ring-emerald-200'}`}>
      <div className="flex items-center gap-2">
        <b>{kq.loi.length ? `⚠ ${kq.loi.length}/${kq.so_ca} ca KHÔNG hiện đúng trên app` : `✓ ${kq.so_ca} ca bổ trợ (hôm nay → 7 ngày tới) đều hiện đúng trên app TA + app HS`}</b>
        <button onClick={chay} disabled={dang} className="ml-auto rounded-lg border border-current/20 bg-white/70 px-2 py-0.5 text-[11.5px] disabled:opacity-50">{dang ? 'Đang kiểm…' : 'Kiểm lại'}</button>
      </div>
      {kq.loi.map((x) => (
        <div key={x.buoi_id} className="mt-1.5 rounded-lg bg-white px-2.5 py-1.5 text-slate-700 ring-1 ring-rose-200">
          <b>{TEN[x.loai]} · {ddmmVN(x.ngay)} {x.gio ?? ''}</b> · TA {x.ta ?? '—'} · {x.hs.join(', ')}
          <ul className="ml-4 list-disc text-rose-700">{x.loi.map((l, i) => <li key={i}>{l}</li>)}</ul>
        </div>
      ))}
    </div>
  )
}
