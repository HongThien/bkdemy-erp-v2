// Màn "Xếp bổ trợ yếu" (bước 6 — PLAN-botro-yeu.md). Case đã chọn dạng (bước 4) hiện ở đây để OPS
// chốt ngày/giờ/phòng/người dạy với phụ huynh. Buổi = `buoi_hoc(loai='bo_tro_yeu')`, đối xứng buổi
// bù — "Việc của tôi" tự nhận qua `nguoi_day_tg` (getMyTasks, gami.ts), KHÔNG cần bảng viec riêng.
//
// ⭐ Thùy 09-02: bấm card = RA THẲNG FORM xếp (ngày · giờ · phòng · người), mặc định theo MỨC:
//   · Mức 1 (trước/sau giờ): ngày = buổi học THƯỜNG của lớp em (TKB), mặc định buổi tiếp theo; giờ =
//     ngay sau giờ tan (60'); phòng = phòng lớp; người = TA chính lớp. Không đúng thì người xếp sửa.
//   · Mức 2/3 (buổi riêng): mặc định giống ca bổ trợ yếu GẦN NHẤT em đã học; chưa có thì trống.
//     Mức 3 = ĐỔI NGƯỜI (GV cao cấp, PLAN §0 mục 4) nên KHÔNG kéo người của ca cũ (TA) sang.
// Phòng: danh mục thật `phong` + báo trùng qua `kiemTraTrungPhong` (dự án phòng học đã xong — thay
// mảng ROOMS tạm của PLAN §0 mục 9). Báo trùng = CẢNH BÁO, không chặn (OPS tự quyết với PH).
import { useEffect, useMemo, useState } from 'react'
import NhanPhan from '../../components/NhanPhan'
import { LichCuaEm } from '../../components/LichRanh'
import { ghiLichRanh, thuSoCuaNgay } from '../../lib/lichRanh'
import {
  listCaseChoXepLich, taoBuoiBoTroYeu, listBuoiCuaCase, goiYXepLichBoTroYeu,
  listLichTruc, themLichTruc, ketThucLichTruc, lichTrucCuaHS, goiYTheoLichTruc, caSapToi, khoaCa, caTrucConCho, deXuatDangMoi, themDangMayVaoCase, donCaKhongDienRa, buRetestTon, GIAI_DOAN_TEN, RETEST_BAT, KET_QUA_CASE_TEN, type DangMayDeXuat,
  type CaseChoXep, type BuoiBoTroYeuDaXep, type BuoiChoHoc, type GoiYXepLich, type LichTruc, type CaTrucDeXuat, type CaSapToi,
} from '../../lib/botro_yeu'
import { supabase } from '../../lib/supabase'
import { homNayVN } from '../../lib/tuan'
import { huyBuoi, updateBuoiMeta } from '../../lib/gami'
import { listNhanSu, type NhanSu } from '../../lib/nhansu'
import { listPhong, kiemTraTrungPhong, type Phong, type KhoiBanPhong } from '../../lib/phong'
import { ddmmVN, thuCuaNgay } from '../../lib/tuan'
import SearchSelect, { norm } from '../../components/SearchSelect'
import CapacityKhoiBar from '../../components/CapacityKhoiBar'
import MucUuTienCase, { MUC_TEN, MUC_CLS, type DoiMucUuTien } from '../botro/MucUuTienCase'
import HuyKhongXep from '../botro/HuyKhongXep'
import RetestTab from './RetestTab'

// Mức + ưu tiên: control DÙNG CHUNG mọi màn (Thùy 29/09 "sửa ở bất kỳ chỗ nào", 1 nguồn) — src/screens/botro/MucUuTienCase.tsx
const THOI_LUONG_MAC_DINH = 60 // phút — cùng mặc định với buổi bù (BoTroScreen `cong60`)

const hhmm = (t: string | null | undefined) => (t ? String(t).slice(0, 5) : '')
function congPhut(hhmmStr: string, phut: number): string {
  const [h, m] = hhmmStr.split(':').map(Number)
  const tong = h * 60 + m + phut
  return `${String(Math.floor(tong / 60) % 24).padStart(2, '0')}:${String(tong % 60).padStart(2, '0')}`
}
// Giờ gõ CHỮ (Thùy 09-03: picker giờ của trình duyệt khó chịu) — nhận "19:30" · "1930" · "19h30" · "7:30" → "HH:MM";
// sai định dạng → null (báo lỗi lúc xác nhận, không âm thầm lưu rác).
function chuanHoaGio(s: string): string | null {
  const t = s.trim().toLowerCase().replace(/h|g|\./g, ':').replace(/\s+/g, '')
  if (!t) return null
  const m = t.match(/^(\d{1,2}):?(\d{2})$/)
  if (!m) return null
  const h = Number(m[1]), mi = Number(m[2])
  if (h > 23 || mi > 59) return null
  return `${String(h).padStart(2, '0')}:${String(mi).padStart(2, '0')}`
}
// Thùy 09-09: khung giờ SẴN (bước 30', 06:00–22:00) thay vì gõ chữ — gõ "16h" rớt định dạng, người xếp
// tưởng không lưu. Giá trị lẻ từ DB (vd 16:45) vẫn hiện được: thêm vào đầu danh sách nếu thiếu.
const KHUNG_GIO = Array.from({ length: (22 - 6) * 2 + 1 }, (_, i) => `${String(6 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`)
const khungGioCo = (v: string) => (v && !KHUNG_GIO.includes(v) ? [v, ...KHUNG_GIO] : KHUNG_GIO)
const soNgayCach = (a: string, b: string) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000)

export default function XepLichBoTroYeuScreen() {
  const [items, setItems] = useState<CaseChoXep[]>([])
  const [muc, setMuc] = useState<Map<string, number>>(new Map()) // case → mức (19/12: theo CASE, không theo em — em có thể mở cả bổ trợ Đại và Hình ở hai mức khác nhau)
  const [loading, setLoading] = useState(true)
  const [moId, setMoId] = useState<string | null>(null)
  // Thùy 09-14: tab "Lịch trực" — OPS nhập lịch trực bổ trợ theo khối/lớp; form xếp đọc lịch này để tự đề xuất ca.
  // Thùy 09-16: tab "Ca bổ trợ" — ca sắp tới + số HS/sức chứa + nút tự ghép; filter môn/khối dùng chung 2 tab.
  // Thùy 23/09: tab theo CASE như màn Bù — Cần xếp · Đã xếp · Chờ retest · Hoàn thành (+ Đang diễn ra · Ca bổ trợ · Lịch trực).
  // Thùy 24/09: Yếu KHÔNG còn logic xếp riêng — tab "Lịch trực", "Ca bổ trợ" (tự ghép), "Đang diễn ra" đều sang lá Bổ trợ › Lịch phòng (chung 3 loại).
  const [tab, setTab] = useState<'can_xep' | 'da_xep' | 'cho_retest' | 'hoan_thanh' | 'retest'>('can_xep')
  const [q, setQ] = useState('') // Thùy 24/09: thanh tìm tên/mã như Bù/Đuổi
  const [vuaDon, setVuaDon] = useState<number>(0)
  const [loiNap, setLoiNap] = useState<string | null>(null) // Thùy 23/09 "xếp xong không chuyển tab": lỗi nạp lại phải HIỆN, không nuốt
  const [monF, setMonF] = useState('')
  const [khoiF, setKhoiF] = useState('')

  // Thùy 22/09: máy quét dạng yếu MỚI (đo sau khi mở case) của các em đang bổ trợ → ĐỀ XUẤT trên card, người bấm "Thêm" mới vào case.
  const [deXuat, setDeXuat] = useState<Map<string, DangMayDeXuat[]>>(new Map())
  const taiDeXuat = () => deXuatDangMoi().then((ds) => { const m = new Map<string, DangMayDeXuat[]>(); for (const d of ds) m.set(d.case_id, [...(m.get(d.case_id) ?? []), d]); setDeXuat(m) }).catch(() => {})
  async function themDangMay(c: CaseChoXep) {
    const ds = deXuat.get(c.id) ?? []
    if (!ds.length || !confirm(`Thêm ${ds.length} dạng yếu mới vào case của ${c.ho_ten}?\n${ds.map((d) => `• ${d.ten_dang} (${d.score.toFixed(2)}, ${d.n} lần đo)`).join('\n')}`)) return
    try {
      const n = await themDangMayVaoCase(c.id)
      setDeXuat((prev) => { const m = new Map(prev); m.delete(c.id); return m })
      setItems((prev) => prev.map((x) => x.id === c.id ? { ...x, soDang: x.soDang + n, soDangCanDay: x.soDangCanDay + n, soDangChuaDay: x.soDangChuaDay + n, soDangMay: x.soDangMay + n, giaiDoan: 'dang_bo_tro' } : x))
    } catch (e: any) { alert(e?.message ?? String(e)) }
  }
  const reload = () => {
    setLoading(true)
    taiDeXuat()
    // Mở màn = dọn ca đã xếp mà không diễn ra (qua ngày không điểm danh) ⇒ tự huỷ. Bổ trợ theo NGÀY (03/12, spec-bo-tro §0b): buổi huỷ thì case vẫn mở, em về Cần xếp "chờ xếp lại" — không còn "1 lần / em / tuần".
    donCaKhongDienRa().then((d) => setVuaDon(d.length)).catch(() => {}).then(() => (RETEST_BAT ? buRetestTon().catch(() => 0) : 0)).then(() => listCaseChoXepLich()).then((r) => {
      setItems(r)
      setMuc(new Map(r.map((c) => [c.id, c.level]))) // level đi kèm RPC — không gọi getLevels riêng nữa
    }).finally(() => setLoading(false))
  }
  useEffect(() => { reload() }, [])

  const mons = useMemo(() => [...new Set(items.map((c) => c.mon))].sort(), [items])
  const khois = useMemo(() => [...new Set(items.filter((c) => !monF || c.mon === monF).map((c) => c.khoi).filter(Boolean) as string[])].sort((a, b) => a.localeCompare(b, 'vi', { numeric: true })), [items, monF])
  const khopQ = (c: CaseChoXep) => !q.trim() || norm(c.ho_ten).includes(norm(q)) || (!!c.ma_hs && norm(c.ma_hs).includes(norm(q)))
  const loc = useMemo(() => items.filter((c) => (!monF || c.mon === monF) && (!khoiF || c.khoi === khoiF) && khopQ(c)), [items, monF, khoiF, q])
  const choXep = useMemo(() => loc.filter((c) => c.trangThai === 'dang_xu' && c.giaiDoan === 'dang_bo_tro' && !c.daXep), [loc])
  const daXep = useMemo(() => loc.filter((c) => c.trangThai === 'dang_xu' && c.giaiDoan === 'dang_bo_tro' && c.daXep), [loc])
  // Chờ retest: dạy hết dạng, chờ retest đạt — KHÔNG xếp lịch (retest sau ET buổi thường, TA lớp được báo). Retest xong hết ⇒ chờ đánh giá ca.
  // ⏸ Hold retest (Thùy 29/09, RETEST_BAT=false): ẩn tab Chờ retest + 📝 Retest. Bổ trợ yếu KẾT THÚC khi em hết dạng + TA đóng ca
  // (DB tự đóng case, ket_qua 'day_xong') ⇒ case chỉ còn Cần xếp · Đã xếp · Hoàn thành; "Chờ đánh giá" là việc học thuật — luồng khác.
  const choRetest = useMemo(() => loc.filter((c) => c.trangThai === 'dang_xu' && c.giaiDoan !== 'dang_bo_tro'), [loc])
  const hoanThanh = useMemo(() => loc.filter((c) => c.trangThai === 'hoan_thanh'), [loc])
  const TAB_TEN: Record<typeof tab, string> = { can_xep: `Cần xếp (${choXep.length})`, da_xep: `Đã xếp (${daXep.length})`, cho_retest: `Chờ retest (${choRetest.length})`, hoan_thanh: `Hoàn thành (${hoanThanh.length})`, retest: '📝 Retest' }
  const TABS = (['can_xep', 'da_xep', 'cho_retest', 'hoan_thanh', 'retest'] as const).filter((t) => RETEST_BAT || (t !== 'retest' && t !== 'cho_retest'))
  // Đổi ưu tiên = vá tại chỗ + sắp lại (ưu tiên cao trước, cùng ưu tiên thì case mở lâu hơn trước) — Thùy 20/09.
  const sapXep = (ds: CaseChoXep[]) => [...ds].sort((a, b) => b.uuTien - a.uuTien || a.created_at.localeCompare(b.created_at))
  // Thùy 28/09: đổi mức ngay trên card — em tự luyện hết yếu thì hạ L0 (đóng case, không phải xếp nữa); L1↔L2 đổi đơn vị buổi chờ.
  // Thùy 29/09: control dùng chung (MucUuTienCase) tự gọi DB + báo lỗi trần; ở đây chỉ VÁ tại chỗ + sắp lại theo ưu tiên.
  function vaMuc(c: CaseChoXep, kq: DoiMucUuTien) {
    setMuc((m) => { const n = new Map(m); n.set(c.id, kq.dongCase ? 0 : kq.level); return n })
    setItems((prev) => sapXep(prev.map((x) => x.id !== c.id ? x : kq.dongCase ? { ...x, level: 0, trangThai: 'hoan_thanh', giaiDoan: 'hoan_thanh', ketQua: 'bo', hoanThanhAt: new Date().toISOString(), daXep: false, buoiChoHoc: null } : { ...x, level: kq.level, uuTien: kq.uuTien })))
  }
  // Thùy 02/12: huỷ vì KHÔNG XẾP ĐƯỢC (HS bận…) — case đóng 'bo', mức giữ nguyên; vá tại chỗ ⇒ thẻ sang tab Hoàn thành.
  const vaHuy = (c: CaseChoXep) => setItems((prev) => prev.map((x) => x.id !== c.id ? x : { ...x, trangThai: 'hoan_thanh', giaiDoan: 'hoan_thanh', ketQua: 'bo', hoanThanhAt: new Date().toISOString(), daXep: false, buoiChoHoc: null }))
  // Xếp/sửa/huỷ trong modal: VÁ case tại chỗ NGAY (daXep + buoiChoHoc từ giá trị vừa lưu) ⇒ card nhảy tab tức thì, không phụ thuộc
  // lệnh nạp lại; rồi nạp lại để đồng bộ số liệu — lỗi nạp lại hiện banner đỏ (trước đây .catch(() => {}) nuốt im ⇒ "xếp xong vẫn ở Cần xếp").
  const vaSauXep = (caseId: string, b: BuoiChoHoc | null) => {
    setItems((prev) => prev.map((x) => x.id === caseId ? { ...x, daXep: !!b, buoiChoHoc: b } : x))
    setLoiNap(null)
    listCaseChoXepLich().then((r) => { setItems(r); setMuc(new Map(r.map((c) => [c.id, c.level]))) })
      .catch((e: any) => setLoiNap(`Đã lưu buổi nhưng nạp lại danh sách lỗi: ${e?.message ?? String(e)} — bấm ↻`))
  }
  const moCase = items.find((c) => c.id === moId) ?? null

  return (
    <section className="min-h-0 overflow-auto bg-[#f5f5f7] p-8">
      <div className="mx-auto max-w-[1000px]">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-[22px] font-bold text-slate-800">Xếp bổ trợ yếu</h1>
            <p className="mt-1 text-[13px] text-slate-500">{tab === 'can_xep' ? 'Hoạt động bổ trợ chưa có buổi chờ học — bấm vào để xếp ngày, giờ, phòng, người với phụ huynh. Không có hạn, không reset thứ Hai: em vắng hoặc ca bị huỷ thì quay lại đây chờ xếp lại; chỉ Huỷ (có lý do) mới đóng.' : tab === 'da_xep' ? 'Đã có buổi chờ học — qua ngày mà không điểm danh thì buổi tự huỷ, em quay lại Cần xếp chờ xếp lại.' : tab === 'cho_retest' ? 'Dạy hết dạng, chờ retest sau ET buổi thường (TA lớp được báo trên app TA). Retest đạt hết ⇒ Đánh giá ca ⇒ Hoàn thành.' : tab === 'hoan_thanh' ? `Case đã đóng vòng (lưu toàn bộ).${RETEST_BAT ? '' : ' Em hết dạng yếu + TA đóng ca cuối ⇒ tự vào đây.'} Yếu lại ⇒ vòng mới.` : tab === 'retest' ? 'Theo dõi bài retest tầng 2: chờ làm · quá hạn · đã nộp (đạt/trượt từng dạng). Không xếp lịch — TA lớp cho em làm sau ET; quá hạn thì dời ngày.' : 'Theo dõi bài retest tầng 2: chờ làm · quá hạn · đã nộp (đạt/trượt từng dạng). Không xếp lịch — TA lớp cho em làm sau ET; quá hạn thì dời ngày.'}</p>
          </div>
          {/* Thùy 24/09: filter giống Bù/Đuổi (chip khối + tìm tên) và nằm góc trên bên phải */}
          <div className="flex flex-wrap items-center justify-end gap-2">
            {mons.length > 1 && (
              <select value={monF} onChange={(e) => { setMonF(e.target.value); setKhoiF('') }} className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[13px] outline-none focus:border-indigo-400">
                <option value="">Tất cả môn</option>{mons.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            )}
            <span className="text-[12px] font-semibold uppercase tracking-wide text-slate-500">Khối</span>
            <span className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
              <button onClick={() => setKhoiF('')} className={`rounded-lg px-2.5 py-1 text-[13px] font-medium transition ${khoiF === '' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Tất cả</button>
              {khois.map((k) => <button key={k} onClick={() => setKhoiF(k)} className={`rounded-lg px-2.5 py-1 text-[13px] font-medium transition ${khoiF === k ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>{k}</button>)}
            </span>
            <div className="relative w-56">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="🔎 Tìm tên / mã HS…" className="h-9 w-full rounded-xl border border-slate-300 px-3 text-[13px] outline-none focus:border-indigo-400" />
              {q && <button onClick={() => setQ('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-[13px] text-slate-400 hover:text-slate-600">✕</button>}
            </div>
          </div>
        </header>
        <CapacityKhoiBar mon={monF || undefined} khoi={khoiF} onChon={setKhoiF} nap={items.length} />
        <div className="mb-4 inline-flex rounded-xl border border-slate-200 bg-white p-0.5 text-[13px] font-semibold">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-3 py-1.5 ${tab === t ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>{TAB_TEN[t]}</button>
          ))}
        </div>

        {loiNap && <p className="mb-3 rounded-xl bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">{loiNap}</p>}
        {tab === 'retest' ? <RetestTab monF={monF} khoiF={khoiF} /> : loading ? (
          <div className="rounded-2xl bg-white p-8 text-center text-[13px] text-slate-400 ring-1 ring-slate-200">Đang tải…</div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 text-center text-[13px] text-slate-400 ring-1 ring-slate-200">
            Chưa có case nào sẵn sàng — cần chọn dạng ở "Nội dung bổ trợ yếu" trước.
          </div>
        ) : (
          <div>
            {vuaDon > 0 && <p className="mb-3 rounded-xl bg-amber-50 px-3 py-2 text-[12px] text-amber-800 ring-1 ring-amber-200">⚠ Vừa tự huỷ {vuaDon} buổi đã xếp mà không diễn ra (qua ngày, không điểm danh) — các em đó quay lại Cần xếp, chờ xếp lại.</p>}
            {tab === 'can_xep' && (
              <div className="space-y-3">
                {choXep.map((c) => <CaseCard key={c.id} c={c} mucLv={muc.get(c.id) ?? 0} onMo={() => setMoId(c.id)} onDoiMuc={(kq) => vaMuc(c, kq)} deXuat={deXuat.get(c.id) ?? []} onThemMay={() => themDangMay(c)} onHuy={() => vaHuy(c)} />)}
                {choXep.length === 0 && <p className="text-[12px] text-slate-400">Không còn case nào cần xếp.</p>}
              </div>
            )}
            {tab === 'da_xep' && (
              <div className="space-y-3">
                {daXep.map((c) => <CaseCard key={c.id} c={c} mucLv={muc.get(c.id) ?? 0} onMo={() => setMoId(c.id)} onDoiMuc={(kq) => vaMuc(c, kq)} deXuat={deXuat.get(c.id) ?? []} onThemMay={() => themDangMay(c)} daXep />)}
                {daXep.length === 0 && <p className="text-[12px] text-slate-400">Chưa có case nào đã xếp.</p>}
              </div>
            )}
            {tab === 'cho_retest' && (
              <div className="space-y-3">
                {choRetest.map((c) => (
                  <div key={c.id} className="rounded-2xl bg-white p-4 ring-1 ring-violet-200">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[14px] font-semibold text-slate-800">{c.ho_ten} <span className="font-normal text-slate-400">· {c.mon}{c.khoi ? ` · Khối ${c.khoi}` : ''}</span></span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className={`rounded-full px-2 py-0.5 font-bold ${c.giaiDoan === 'hoan_thanh' ? 'bg-emerald-50 text-emerald-700' : 'bg-violet-50 text-violet-700'}`}>{GIAI_DOAN_TEN[c.giaiDoan]}</span>
                      <span className="text-slate-500">{c.soDangXong}/{c.soDang} dạng đã đạt{c.soDangChoRetest ? ` · ${c.soDangChoRetest} chờ retest` : ''} · đã học {c.soBuoiDaHoc} buổi</span>
                    </div>
                    {(deXuat.get(c.id) ?? []).length > 0 && (
                      <button onClick={() => themDangMay(c)} className="mt-1.5 rounded-md bg-violet-600 px-2 py-0.5 text-[11.5px] font-bold text-white hover:bg-violet-700">🤖 +{(deXuat.get(c.id) ?? []).length} dạng yếu mới — Thêm (về Cần xếp)</button>
                    )}
                    <div className="mt-1.5 text-[12px] text-slate-500">{c.giaiDoan === 'hoan_thanh' ? 'Retest xong hết — chờ đánh giá ca (màn Đánh giá ca bổ trợ).' : c.retestNgay ? `📝 Retest ${thuCuaNgay(c.retestNgay)} ${ddmmVN(c.retestNgay)} — sau ET buổi thường` : '📝 Retest sau ET buổi thường kế tiếp'}</div>
                  </div>
                ))}
                {choRetest.length === 0 && <p className="text-[12px] text-slate-400">Không có case nào chờ retest.</p>}
              </div>
            )}
            {tab === 'hoan_thanh' && (
              <div className="space-y-3">
                {hoanThanh.map((c) => (
                  <div key={c.id} className="rounded-2xl bg-white p-4 ring-1 ring-emerald-200">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[14px] font-semibold text-slate-800">{c.ho_ten} <span className="font-normal text-slate-400">· {c.mon}{c.khoi ? ` · Khối ${c.khoi}` : ''}</span></span>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">Hoàn thành{c.ketQua ? ` · ${KET_QUA_CASE_TEN[c.ketQua] ?? c.ketQua}` : ''}</span>
                    </div>
                    <div className="mt-1 text-[12px] text-slate-500">{c.ketQua === 'day_xong' ? `Đã dạy hết ${c.soDang} dạng` : `${c.soDangXong}/${c.soDang} dạng đạt`} · {c.soBuoiDaHoc} buổi · mở {ddmmVN(c.created_at.slice(0, 10))}{c.hoanThanhAt ? ` → đóng ${ddmmVN(c.hoanThanhAt.slice(0, 10))}` : ''}</div>
                  </div>
                ))}
                {hoanThanh.length === 0 && <p className="text-[12px] text-slate-400">Chưa có case nào hoàn thành.</p>}
              </div>
            )}
          </div>
        )}
      </div>
      {/* Xếp/sửa/huỷ xong = vá case tại chỗ NGAY rồi mới nạp lại đồng bộ (không blank list, không mất chỗ) — CLAUDE.md §2 React. */}
      {moCase && <XepModal c={moCase} mucLv={muc.get(moCase.id) ?? 0} onDong={() => setMoId(null)}
        onDoi={(b) => vaSauXep(moCase.id, b)} />}
    </section>
  )
}

function CaseCard({ c, mucLv, onMo, onDoiMuc, daXep, deXuat, onThemMay, onHuy }: { c: CaseChoXep; mucLv: number; onMo: () => void; onDoiMuc: (kq: DoiMucUuTien) => void; daXep?: boolean; deXuat: DangMayDeXuat[]; onThemMay: () => void; onHuy?: () => void }) {
  const b = c.buoiChoHoc
  return (
    <div role="button" tabIndex={0} onClick={onMo} onKeyDown={(e) => { if (e.key === 'Enter') onMo() }}
      className={`w-full cursor-pointer rounded-2xl bg-white p-4 text-left ring-1 transition hover:ring-indigo-300 ${daXep ? (b?.qua_ngay ? 'ring-amber-300' : 'ring-emerald-200') : 'ring-slate-200'}`}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-[14px] font-semibold text-slate-800">
            {c.ho_ten} <span className="font-normal text-slate-400">· {c.mon}{c.khoi ? ` · Khối ${c.khoi}` : ''}</span> <NhanPhan phan={c.phan} />
          </div>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700">{GIAI_DOAN_TEN[c.giaiDoan]}</span>
            {/* Thùy 28/09: chọn mức ngay trên card — L0 = hết yếu, dừng bổ trợ · 29/09: control chung mức + ưu tiên */}
            <MucUuTienCase caseId={c.id} hoTen={c.ho_ten} level={mucLv} uuTien={c.uuTien} dong={c.trangThai !== 'dang_xu'} onDoi={onDoiMuc} />
            <span className="text-[11px] text-slate-400">{c.soDangCanDay}/{c.soDang} dạng cần dạy{c.soDangXong ? ` · ${c.soDangXong} đã đạt` : ''}{c.soDangChoRetest ? ` · ${c.soDangChoRetest} ${RETEST_BAT ? 'chờ retest' : 'đã dạy'}` : ''}{c.soBuoiDaHoc > 0 ? ` · đã học ${c.soBuoiDaHoc} buổi` : ''}</span>
            {c.soDangBaoDong > 0 && <span className="rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-700 ring-1 ring-red-300">🚨 {c.soDangBaoDong} dạng báo động (GV/TA thêm)</span>}
            {c.soDangMay > 0 && <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-bold text-violet-700 ring-1 ring-violet-200">🤖 {c.soDangMay} dạng máy thêm</span>}
            {deXuat.length > 0 && (
              <button onClick={(e) => { e.stopPropagation(); onThemMay() }} title={deXuat.map((d) => `${d.ten_dang} (${d.score.toFixed(2)})`).join(' · ')}
                className="rounded-full bg-violet-600 px-2 py-0.5 text-[11px] font-bold text-white hover:bg-violet-700">🤖 +{deXuat.length} dạng yếu mới — Thêm?</button>
            )}
          </div>
          {c.soBuoiKhongDienRa > 0 && !b && (
            <div className="mt-1.5 inline-block rounded-md bg-rose-50 px-2 py-0.5 text-[11.5px] font-semibold text-rose-700 ring-1 ring-rose-200">
              ⚠ Ca {c.khongDienRaGanNhat ? ddmmVN(c.khongDienRaGanNhat) : ''} không diễn ra{c.soBuoiKhongDienRa > 1 ? ` · ${c.soBuoiKhongDienRa} lần` : ''} — xếp lại
            </div>
          )}
          {b && (
            <div className="mt-1.5 text-[12px] font-medium text-emerald-700">
              {b.qua_ngay ? (b.diem_danh === 'co_mat' ? <span className="font-bold text-rose-600">⚠ Học {soNgayCach(b.ngay, homNayVN())} ngày trước, TA CHƯA ĐÓNG CA — nhắc TA hoàn tất: </span> : <span className="text-amber-700">⚠ Quá ngày chưa học: </span>) : 'Đã xếp · chưa bổ trợ: '}
              {thuCuaNgay(b.ngay)} {ddmmVN(b.ngay)}{b.gio_bat_dau ? ` · ${hhmm(b.gio_bat_dau)}` : ''}{b.phong ? ` · ${b.phong}` : ''}{b.nguoi_ten ? ` · ${b.nguoi_ten}` : ''}
            </div>
          )}
          {c.soDangMoiSauXep > 0 && (
            <div className="mt-1 inline-block rounded-md bg-violet-50 px-2 py-0.5 text-[11.5px] font-semibold text-violet-700 ring-1 ring-violet-200">
              ＋{c.soDangMoiSauXep} dạng mới (đợt duyệt mới) — học chung trong buổi đã xếp, KHÔNG xếp lại
            </div>
          )}
          {/* Thùy 02/12: không xếp được (HS bận…) ⇒ huỷ hoạt động bổ trợ (đóng, có lý do — 03/12 không còn "lượt tuần"). Chỉ thẻ CHƯA xếp — đã xếp thì huỷ ở buổi / Lịch phòng. */}
          {!daXep && onHuy && c.trangThai === 'dang_xu' && <div className="mt-2"><HuyKhongXep caseId={c.id} hoTen={c.ho_ten} onXong={onHuy} /></div>}
        </div>
        {daXep && <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[12px] font-semibold text-emerald-700">Đã xếp</span>}
      </div>
    </div>
  )
}

const NGAY_KHAC = '__khac__'

function XepModal({ c, mucLv, onDong, onDoi }: { c: CaseChoXep; mucLv: number; onDong: () => void; onDoi: (b: BuoiChoHoc | null) => void }) {
  const muc1 = mucLv <= 1 // L0 không có case; phòng thủ coi như mức 1
  const [buois, setBuois] = useState<BuoiBoTroYeuDaXep[]>([])
  const [goiY, setGoiY] = useState<GoiYXepLich | null>(null)
  const [caTruc, setCaTruc] = useState<(CaTrucDeXuat & { soHs: number })[]>([]) // ca trực cụ thể còn chỗ, đã xếp ưu tiên — Thùy 09-14/16
  const [trucKey, setTrucKey] = useState<string>(NGAY_KHAC) // `${slotId}|${ngay}` hoặc NGAY_KHAC
  const [loading, setLoading] = useState(true)
  const [nss, setNss] = useState<NhanSu[]>([])
  const [phongs, setPhongs] = useState<Phong[]>([])

  // form
  const [slotKey, setSlotKey] = useState<string>(NGAY_KHAC) // mức 1: `${lop_id}|${ngay}` hoặc NGAY_KHAC
  const [ngay, setNgay] = useState('')
  const [gio, setGio] = useState('')
  const [gioKt, setGioKt] = useState('')
  const [phong, setPhong] = useState<string | null>(null)
  const [nguoiDay, setNguoiDay] = useState<string | null>(null)
  const [trung, setTrung] = useState<KhoiBanPhong[]>([])
  const [busy, setBusy] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  const [xong, setXong] = useState<string | null>(null)
  // Thùy 09-03: bấm "Xác nhận" 2 lần đẻ 2 buổi → sau khi lưu xong KHOÁ nút tới khi người xếp đổi field hoặc
  // bấm "Xếp thêm buổi khác". (`busy` chỉ chặn trong lúc chờ mạng, không chặn lần bấm thứ hai sau đó.)
  const [daXep, setDaXep] = useState(false)
  const [huyId, setHuyId] = useState<string | null>(null) // buổi đang hỏi "huỷ thật không?"
  const [huyBusy, setHuyBusy] = useState(false)
  // Thùy 09-09: "xếp xong bấm vào lại reset từ đầu" — trước đây form LUÔN mặc định theo TKB/ca cũ, buổi vừa
  // xếp chỉ nằm ở list phía trên nên nhìn như chưa lưu (DB có lưu). Giờ: case đã có buổi còn 'mo' ⇒ mở
  // form ở chế độ SỬA buổi đó (prefill đúng cái đã lưu, nút = "Lưu thay đổi", update chứ không đẻ buổi
  // mới); "+ Xếp thêm buổi khác" mới về chế độ tạo với mặc định.
  const [suaId, setSuaId] = useState<string | null>(null)
  // Thùy 07/12 (spec-van-hanh-trung-tam §3.8): L2–L4 mặc định = hệ đề xuất ca khối theo LỊCH CỦA EM; form gõ tay lùi thành lối "Giờ khác…".
  // L1 (sau giờ, ngay sau buổi học của em) không đổi — vẫn form cũ.
  const [cheDo, setCheDo] = useState<'lich' | 'tay'>(muc1 ? 'tay' : 'lich')
  const [daXepLich, setDaXepLich] = useState<string | null>(null) // vừa xếp theo đề xuất ⇒ hiện xác nhận, không mời xếp tiếp (1 ca tối đa 1 buổi chờ học)
  const [ghiRanh, setGhiRanh] = useState(false) // "Giờ khác…": ghi khung vừa xếp thành lịch rảnh hằng tuần — KHÔNG tick sẵn

  // Ưu tiên (Thùy 09-14): (1) ca trực khớp ca bổ trợ lần trước → (2) ca trực gần nhất → (3) mặc định cũ (TKB / ca cũ).
  function apDungCaTruc(s: CaTrucDeXuat, g: GoiYXepLich | null) {
    setTrucKey(`${s.id}|${s.ngay}`); setSlotKey(NGAY_KHAC)
    setNgay(s.ngay); setGio(hhmm(s.gio_bat_dau)); setGioKt(hhmm(s.gio_ket_thuc)); setPhong(s.phong ?? null)
    setNguoiDay(s.nhan_su_id ?? (mucLv >= 3 ? null : muc1 ? g?.ta_id ?? null : g?.ganNhat?.nguoi_day_tg ?? null))
  }
  function apDungMacDinh(g: GoiYXepLich, ct: (CaTrucDeXuat & { soHs: number })[] = caTruc) {
    if (ct.length) { apDungCaTruc(ct[0], g); return }
    setTrucKey(NGAY_KHAC)
    if (muc1) {
      const s = g.buoiSapToi[0]
      if (s) { setSlotKey(`${s.lop_id}|${s.ngay}`); apDungSlot(s) } else { setSlotKey(NGAY_KHAC); setNgay(''); setGio(''); setGioKt(''); setPhong(null) }
      setNguoiDay(g.ta_id)
    } else {
      const gn = g.ganNhat
      setSlotKey(NGAY_KHAC); setNgay('')
      setGio(hhmm(gn?.gio_bat_dau)); setGioKt(hhmm(gn?.gio_ket_thuc)); setPhong(gn?.phong ?? null)
      setNguoiDay(mucLv >= 3 ? null : gn?.nguoi_day_tg ?? null)
    }
  }
  function moSua(b: BuoiBoTroYeuDaXep) {
    setSuaId(b.id); setSlotKey(NGAY_KHAC); setTrucKey(NGAY_KHAC)
    setNgay(b.ngay); setGio(hhmm(b.gio_bat_dau)); setGioKt(hhmm(b.gio_ket_thuc)); setPhong(b.phong ?? null); setNguoiDay(b.nguoi_day_tg ?? null)
    setDaXep(false); setXong(null); setLoi(null); setDaXepLich(null)
  }

  useEffect(() => {
    setLoading(true); setLoi(null)
    Promise.all([listBuoiCuaCase(c.id), goiYXepLichBoTroYeu(c.hoc_sinh_id, c.mon), lichTrucCuaHS(c.hoc_sinh_id, c.mon).catch(() => []), caSapToi().catch(() => [] as CaSapToi[])])
      .then(([b, g, slots, cas]) => {
        // Đầy (n ≥ sức chứa) thì ca biến mất khỏi danh sách chọn — Thùy 09-16. Trừ buổi của CHÍNH em (đang sửa) khỏi đếm.
        const dem = new Map<string, number>()
        for (const x of cas) dem.set(khoaCa(x), x.so_hs - x.hs.filter((h) => h.hoc_sinh_id === c.hoc_sinh_id).length)
        const ct = caTrucConCho(goiYTheoLichTruc(slots, g.ganNhat), c.mon, dem)
        setBuois(b); setGoiY(g); setCaTruc(ct)
        // Thùy 24/09 "sửa buổi cũ rồi lưu không tính là xếp": buổi 'mo' nhưng ĐÃ HỌC (danh_gia_xong_at) không phải buổi chờ ⇒ form phải ở chế độ TẠO.
        // Chuẩn = đúng buổi RPC coi là "chờ học" (c.buoiChoHoc); phòng hờ: buổi 'mo' chưa đánh giá xong.
        const dangMo = (c.buoiChoHoc && b.find((x) => x.id === c.buoiChoHoc!.buoi_id)) ?? b.find((x) => x.trang_thai === 'mo' && !x.danh_gia_xong_at)
        if (dangMo) moSua(dangMo); else apDungMacDinh(g, ct)
      })
      .catch((e: any) => setLoi(e?.message ?? String(e)))
      .finally(() => setLoading(false))
    listNhanSu().then(setNss).catch(() => {})
    listPhong(true).then(setPhongs).catch(() => {})
  }, [c.id]) // eslint-disable-line

  function apDungSlot(s: GoiYXepLich['buoiSapToi'][number]) {
    setNgay(s.ngay)
    const kt = hhmm(s.gio_ket_thuc)
    setGio(kt); setGioKt(kt ? congPhut(kt, THOI_LUONG_MAC_DINH) : '') // "sau giờ": bắt đầu ngay khi lớp tan
    setPhong(s.phong ?? null)
  }
  function chonCaTruc(key: string) {
    if (key === NGAY_KHAC) { setTrucKey(NGAY_KHAC); if (goiY) { const g = goiY; setSlotKey(NGAY_KHAC); if (muc1 && g.buoiSapToi[0]) { setSlotKey(`${g.buoiSapToi[0].lop_id}|${g.buoiSapToi[0].ngay}`); apDungSlot(g.buoiSapToi[0]) } } return }
    const s = caTruc.find((x) => `${x.id}|${x.ngay}` === key)
    if (s) apDungCaTruc(s, goiY)
  }
  function chonSlot(key: string) {
    setSlotKey(key); setTrucKey(NGAY_KHAC)
    if (key === NGAY_KHAC) return
    const s = goiY?.buoiSapToi.find((x) => `${x.lop_id}|${x.ngay}` === key)
    if (s) apDungSlot(s)
  }

  // Đổi bất kỳ field nào sau khi đã lưu = đang xếp buổi KHÁC → mở khoá nút xác nhận.
  useEffect(() => { if (daXep) { setDaXep(false); setXong(null) } }, [ngay, gio, gioKt, phong, nguoiDay]) // eslint-disable-line

  // Báo trùng phòng (cảnh báo, không chặn) — chỉ khi đủ phòng + ngày + giờ. Đang SỬA thì bỏ qua chính buổi
  // đó (Thùy 09-09: "hiện 1 buổi mà vẫn báo trùng" = form prefill buổi đã lưu tự va với chính nó).
  useEffect(() => {
    const gBd = chuanHoaGio(gio), gKt = chuanHoaGio(gioKt)
    if (!phong || !ngay || !gBd || !gKt) { setTrung([]); return }
    let alive = true
    kiemTraTrungPhong(phong, ngay, gBd, gKt, suaId ?? undefined).then((r) => { if (alive) setTrung(r) }).catch(() => { if (alive) setTrung([]) })
    return () => { alive = false }
  }, [phong, ngay, gio, gioKt, suaId])

  // Mức 2: PLAN §0 mục 3 — buổi thường TIẾP THEO của em nên rơi 3–7 ngày sau buổi bổ trợ (retest trong buổi đó). Hold retest ⇒ không gợi ý.
  const retest = useMemo(() => {
    if (!RETEST_BAT || muc1 || !ngay || !goiY) return null
    const ke = goiY.buoiSapToi.find((s) => s.ngay > ngay)
    if (!ke) return { ke: null as null | typeof ke, cach: null as number | null, ok: false }
    const cach = soNgayCach(ngay, ke.ngay)
    return { ke, cach, ok: cach >= 3 && cach <= 7 }
  }, [muc1, ngay, goiY])

  const nsOpts = useMemo(() => nss.map((n) => ({ id: n.id, label: n.ho_ten, sub: n.ma_ns })), [nss])
  const phongOpts = useMemo(() => {
    const ds = phongs.map((p) => ({ id: p.ma_phong, label: `${p.ten_phong}${p.dang_hoat_dong ? '' : ' (đã đóng)'}` }))
    if (phong && !phongs.some((p) => p.ma_phong === phong)) ds.unshift({ id: phong, label: `${phong} (ngoài danh mục)` }) // phòng TKB cũ chưa vào danh mục — vẫn giữ để không mất mặc định
    return ds
  }, [phongs, phong])
  const tenNs = (id: string | null) => (id ? nss.find((n) => n.id === id)?.ho_ten ?? id : '')

  async function xacNhan() {
    if (busy || daXep) return
    if (!ngay) { setLoi('Chọn ngày'); return }
    const gBd = gio ? chuanHoaGio(gio) : null
    const gKt = gioKt ? chuanHoaGio(gioKt) : null
    if (gio && !gBd) { setLoi('Giờ bắt đầu sai định dạng — gõ kiểu 19:30'); return }
    if (gioKt && !gKt) { setLoi('Giờ kết thúc sai định dạng — gõ kiểu 20:30'); return }
    if (gBd && gKt && gKt <= gBd) { setLoi('Giờ kết thúc phải sau giờ bắt đầu'); return }
    setLoi(null); setBusy(true)
    try {
      const tom = `${thuCuaNgay(ngay)} ${ddmmVN(ngay)}${gBd ? ` · ${gBd}${gKt ? `–${gKt}` : ''}` : ''}${phong ? ` · ${phong}` : ''}${nguoiDay ? ` · ${tenNs(nguoiDay)}` : ''}`
      let buoiId = suaId
      if (suaId) {
        await updateBuoiMeta(suaId, { ngay, gio_bat_dau: gBd, gio_ket_thuc: gKt, phong: phong || null, nguoi_day_tg: nguoiDay })
        setXong(`Đã lưu thay đổi: ${tom}`)
      } else {
        const id = await taoBuoiBoTroYeu({
          boTroYeuId: c.id, hocSinhId: c.hoc_sinh_id, ngay,
          gio_bat_dau: gBd, gio_ket_thuc: gKt, phong: phong || null, nguoi_day_tg: nguoiDay,
        })
        buoiId = id
        setSuaId(id) // từ giờ sửa tiếp = update buổi này, không đẻ buổi mới
        setXong(`Đã xếp ${tom}`)
        if (ghiRanh && gBd && gKt) {
          try { await ghiLichRanh(c.hoc_sinh_id, { lap: 'hang_tuan', thu: thuSoCuaNgay(ngay), gio_tu: gBd, gio_den: gKt, kieu: 'ranh', nguon: 'ph_khi_xep' }); setXong(`Đã xếp ${tom} · đã ghi khung này vào lịch rảnh của em`) }
          catch (e: any) { setLoi(`Buổi đã xếp. Riêng lịch rảnh chưa ghi được: ${e?.message ?? String(e)}`) }
          setGhiRanh(false)
        }
      }
      setDaXep(true)
      onDoi({ buoi_id: buoiId ?? '', ngay, gio_bat_dau: gBd, gio_ket_thuc: gKt, phong: phong || null, nguoi_day_tg: nguoiDay, nguoi_ten: tenNs(nguoiDay) || null, diem_danh: null, qua_ngay: ngay < homNayVN() })
      setBuois(await listBuoiCuaCase(c.id))
    } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(false) }
  }

  // Huỷ buổi đã xếp (soft — trang_thai='huy', giữ dấu; dùng chung `huyBuoi` với buổi thường/bù). Chỉ buổi còn 'mo'.
  async function huy(b: BuoiBoTroYeuDaXep) {
    setHuyBusy(true); setLoi(null)
    try {
      await huyBuoi(b.id, 'OPS huỷ ở màn Xếp bổ trợ yếu')
      setHuyId(null)
      const bs = await listBuoiCuaCase(c.id)
      setBuois(bs)
      if (suaId === b.id) { setSuaId(null); if (goiY) apDungMacDinh(goiY) } // đang sửa đúng buổi vừa huỷ ⇒ về chế độ tạo
      const conCho = bs.find((x) => x.trang_thai === 'mo' && !x.danh_gia_xong_at)
      onDoi(conCho ? { buoi_id: conCho.id, ngay: conCho.ngay, gio_bat_dau: conCho.gio_bat_dau, gio_ket_thuc: conCho.gio_ket_thuc, phong: conCho.phong, nguoi_day_tg: conCho.nguoi_day_tg, nguoi_ten: tenNs(conCho.nguoi_day_tg) || null, diem_danh: null, qua_ngay: conCho.ngay < homNayVN() } : null)
    } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setHuyBusy(false) }
  }

  const nhanMacDinh = caTruc.length
    ? `Mặc định theo LỊCH TRỰC khối ${caTruc[0].khoi}${caTruc[0].bac} còn chỗ${caTruc[0].khopCaTruoc ? ' — ca khớp giờ em đã học lần trước' : ' — ca gần nhất'}. Ca đầy (3 em) không hiện.`
    : muc1
    ? (goiY?.buoiSapToi.length ? `Mặc định theo buổi học tiếp theo của lớp ${goiY.lops[0]?.ten_lop ?? ''} — sửa nếu không đúng.` : 'Không tìm thấy buổi học sắp tới của lớp em (chưa có TKB?) — nhập tay.')
    : (goiY?.ganNhat ? `Mặc định theo ca bổ trợ gần nhất (${ddmmVN(goiY.ganNhat.ngay)})${mucLv >= 3 ? ' — mức 3 đổi người dạy, chọn GV cao cấp.' : '.'}` : 'Em chưa có ca bổ trợ nào trước đây — nhập tay.')

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" onClick={onDong}>
      <div className={`max-h-[85vh] ${!daXepLich && !muc1 && !suaId && cheDo === 'lich' ? 'w-[1340px]' : 'w-[680px]'} max-w-full overflow-auto rounded-2xl bg-white p-6 shadow-2xl`} onClick={(e) => e.stopPropagation()}>
        <div className="mb-1 flex items-start justify-between">
          <h3 className="text-[16px] font-bold text-slate-800">{c.ho_ten} · {c.mon}{c.khoi ? ` · Khối ${c.khoi}` : ''} <NhanPhan phan={c.phan} /></h3>
          <button onClick={onDong} className="text-slate-400 hover:text-slate-600">✕</button>
        </div>
        <div className="mb-4 flex items-center gap-2">
          <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${MUC_CLS[mucLv] ?? MUC_CLS[1]}`}>{MUC_TEN[mucLv] ?? `L${mucLv}`}</span>
          <span className="text-[11px] text-slate-400">{c.soDang} dạng cần bổ trợ</span>
        </div>

        {buois.length > 0 && (
          <div className="mb-4 rounded-xl bg-slate-50 p-3">
            <div className="mb-1 text-[11px] font-bold uppercase tracking-wide text-slate-500">Đã xếp cho ca này ({buois.length})</div>
            <ul className="space-y-1">
              {buois.map((b) => (
                <li key={b.id} className="flex items-center gap-2 text-[13px]">
                  <div className={`min-w-0 flex-1 ${b.trang_thai === 'huy' ? 'line-through opacity-60' : ''}`}>
                    <span className="font-medium text-slate-700">{thuCuaNgay(b.ngay)} {ddmmVN(b.ngay)}{b.gio_bat_dau ? ` · ${hhmm(b.gio_bat_dau)}${b.gio_ket_thuc ? `–${hhmm(b.gio_ket_thuc)}` : ''}` : ''}</span>
                    {b.phong && <span className="ml-1.5 text-slate-500">· {b.phong}</span>}
                    {b.nguoi_day_tg && <span className="ml-1.5 text-slate-500">· {tenNs(b.nguoi_day_tg)}</span>}
                  </div>
                  {b.trang_thai === 'huy' ? (
                    <span className="shrink-0 rounded bg-rose-50 px-1.5 py-0.5 text-[11px] font-semibold text-rose-700">đã huỷ</span>
                  ) : b.danh_gia_xong_at ? (
                    <span className="shrink-0 rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-700">đã học</span>
                  ) : b.trang_thai === 'mo' ? (
                    suaId === b.id ? (
                      <span className="shrink-0 rounded bg-indigo-50 px-1.5 py-0.5 text-[11px] font-semibold text-indigo-700">đang sửa ↓</span>
                    ) : huyId === b.id ? (
                      <span className="flex shrink-0 items-center gap-1 text-[12px]">
                        <span className="text-slate-500">Huỷ buổi này?</span>
                        <button onClick={() => huy(b)} disabled={huyBusy} className="rounded bg-rose-600 px-2 py-0.5 font-semibold text-white hover:bg-rose-700 disabled:opacity-50">{huyBusy ? '…' : 'Huỷ'}</button>
                        <button onClick={() => setHuyId(null)} className="rounded px-2 py-0.5 text-slate-500 hover:bg-slate-200">Thôi</button>
                      </span>
                    ) : (
                      <span className="flex shrink-0 items-center gap-2 text-[12px]">
                        <button onClick={() => moSua(b)} className="text-indigo-600 hover:underline">Sửa</button>
                        <button onClick={() => setHuyId(b.id)} title="Huỷ buổi (giữ dấu, không xoá)" className="text-slate-400 hover:text-rose-600">Huỷ</button>
                      </span>
                    )
                  ) : <span className="shrink-0 text-[11px] text-slate-400">{b.trang_thai}</span>}
                </li>
              ))}
            </ul>
            <p className="mt-1.5 text-[11px] text-slate-400">{suaId ? 'Form dưới đang SỬA buổi đã xếp (đổi giờ/phòng/người rồi "Lưu thay đổi"). Học xong buổi này mới xếp được buổi kế.' : 'Form dưới = xếp buổi KẾ TIẾP cho ca này (buổi trước đã học xong hoặc đã huỷ).'}</p>
          </div>
        )}

        {!loading && !muc1 && !suaId && !daXepLich && (
          <div className="mb-3 inline-flex rounded-lg border border-slate-200 p-0.5 text-[13px]">
            <button onClick={() => setCheDo('lich')} className={`rounded-md px-3 py-1 font-medium ${cheDo === 'lich' ? 'bg-indigo-600 text-white' : 'text-slate-600'}`}>📅 Lịch của em</button>
            <button onClick={() => setCheDo('tay')} className={`rounded-md px-3 py-1 font-medium ${cheDo === 'tay' ? 'bg-indigo-600 text-white' : 'text-slate-600'}`}>Giờ khác…</button>
          </div>
        )}
        {loading ? <p className="text-[13px] text-slate-400">Đang lấy lịch lớp / ca gần nhất…</p> : daXepLich ? (
          <div className="space-y-3">
            <p className="rounded-lg bg-emerald-50 px-3 py-2 text-[12.5px] font-medium text-emerald-700">✓ {daXepLich}</p>
            <p className="text-[12px] text-slate-500">Buổi nằm ở danh sách phía trên — cần đổi giờ / phòng / người thì bấm "Sửa", không xếp được thì "Huỷ".</p>
            <div className="flex justify-end"><button onClick={onDong} className="rounded-lg border border-slate-200 px-3 py-1.5 text-[13px] text-slate-600 hover:bg-slate-50">Đóng</button></div>
          </div>
        ) : !muc1 && !suaId && cheDo === 'lich' ? (
          <div>
            <LichCuaEm hsId={c.hoc_sinh_id} mon={c.mon} loai="yeu" refId={c.id}
              onXep={(kq, ca) => {
                // vá màn cha tại chỗ bằng kết quả vừa ghi (không tải lại cả danh sách); danh sách buổi của ca đọc lại riêng cho case này
                onDoi({ buoi_id: kq.buoi_hoc_id, ngay: ca.ngay, gio_bat_dau: ca.gio_bat_dau, gio_ket_thuc: ca.gio_ket_thuc, phong: ca.phong, nguoi_day_tg: kq.nguoi_day_tg, nguoi_ten: ca.nguoi, diem_danh: null, qua_ngay: false })
                setDaXepLich(`Đã xếp ${thuCuaNgay(ca.ngay)} ${ddmmVN(ca.ngay)} · ${ca.gio_bat_dau}–${ca.gio_ket_thuc}${ca.phong ? ` · ${ca.phong}` : ''}${ca.nguoi ? ` · ${ca.nguoi}` : ''}`)
                listBuoiCuaCase(c.id).then(setBuois).catch(() => {})
              }}
              onGioKhac={(d) => { if (d) { setTrucKey(NGAY_KHAC); setSlotKey(NGAY_KHAC); setNgay(d.ngay); setGio(d.gio_bat_dau); setGioKt(d.gio_ket_thuc); if (d.phong) setPhong(d.phong) } setCheDo('tay') }} />
            <div className="mt-3 flex justify-end"><button onClick={onDong} className="rounded-lg border border-slate-200 px-3 py-1.5 text-[13px] text-slate-600 hover:bg-slate-50">Đóng</button></div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-[12px] text-slate-500">{suaId ? `Đang sửa buổi ${thuCuaNgay(ngay)} ${ddmmVN(ngay)} đã xếp — sửa xong bấm "Lưu thay đổi".` : nhanMacDinh}</p>

            {!suaId && caTruc.length > 0 && (
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500">Ca trực bổ trợ (lịch trực khối/lớp) *</label>
                <select value={trucKey} onChange={(e) => chonCaTruc(e.target.value)}
                  className="w-full rounded-lg border border-indigo-300 bg-indigo-50/40 px-2 py-1.5 text-[13px] outline-none focus:border-indigo-400">
                  {caTruc.map((s, i) => (
                    <option key={`${s.id}|${s.ngay}`} value={`${s.id}|${s.ngay}`}>
                      {i === 0 ? '▶ ' : ''}{thuCuaNgay(s.ngay)} {ddmmVN(s.ngay)} · {hhmm(s.gio_bat_dau)}–{hhmm(s.gio_ket_thuc)}{s.phong ? ` · ${s.phong}` : ''}{s.nhan_su_ten ? ` · ${s.nhan_su_ten}` : ''} · {s.soHs}/{s.suc_chua} em{s.khopCaTruoc ? ' ★ khớp ca trước' : ''}
                    </option>
                  ))}
                  <option value={NGAY_KHAC}>Không theo lịch trực (TKB lớp / nhập tay)…</option>
                </select>
              </div>
            )}
            {!suaId && trucKey === NGAY_KHAC && muc1 && goiY && goiY.buoiSapToi.length > 0 && (
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500">Buổi học của lớp (theo TKB) *</label>
                <select value={slotKey} onChange={(e) => chonSlot(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-[13px] outline-none focus:border-indigo-400">
                  {goiY.buoiSapToi.map((s, i) => (
                    <option key={`${s.lop_id}|${s.ngay}`} value={`${s.lop_id}|${s.ngay}`}>
                      {i === 0 ? '▶ ' : ''}{thuCuaNgay(s.ngay)} {ddmmVN(s.ngay)} · {hhmm(s.gio_bat_dau)}–{hhmm(s.gio_ket_thuc)}{s.phong ? ` · ${s.phong}` : ''} · {s.ten_lop}{s.daMo ? ' (đã mở buổi)' : ''}
                    </option>
                  ))}
                  <option value={NGAY_KHAC}>Ngày khác (nhập tay)…</option>
                </select>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500">Ngày *</label>
                <input type="date" value={ngay} disabled={!suaId && ((muc1 && slotKey !== NGAY_KHAC) || trucKey !== NGAY_KHAC)}
                  onChange={(e) => setNgay(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-[13px] outline-none focus:border-indigo-400 disabled:bg-slate-50 disabled:text-slate-500" />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500">Bắt đầu</label>
                <select value={gio} onChange={(e) => { const g = e.target.value; setGio(g); if (g) setGioKt(congPhut(g, THOI_LUONG_MAC_DINH)) }}
                  className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-[13px] tabular-nums outline-none focus:border-indigo-400">
                  <option value="">— giờ —</option>
                  {khungGioCo(gio).map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500">Kết thúc</label>
                <select value={gioKt} onChange={(e) => setGioKt(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-[13px] tabular-nums outline-none focus:border-indigo-400">
                  <option value="">— giờ —</option>
                  {khungGioCo(gioKt).filter((g) => !gio || g > gio).map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500">Phòng</label>
                <SearchSelect value={phong} onChange={setPhong} options={phongOpts} placeholder="Chọn phòng…" />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500">
                  Người bổ trợ {mucLv >= 3 ? '(GV cao cấp)' : '(TA)'}
                </label>
                <SearchSelect value={nguoiDay} onChange={setNguoiDay} options={nsOpts} placeholder="Chọn người…" />
              </div>
            </div>

            {trung.length > 0 && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[12px] text-amber-800">
                <b>⚠ Phòng {phong} đã có lịch trùng giờ:</b>
                <ul className="mt-0.5 list-inside list-disc">
                  {trung.map((k) => <li key={k.ref_id}>{hhmm(k.gio_bat_dau)}–{hhmm(k.gio_ket_thuc)} · {k.tieu_de}{k.phu_trach ? ` · ${k.phu_trach}` : ''}{buois.some((b) => b.id === k.ref_id) && <b className="ml-1 text-rose-700">← buổi KHÁC của chính ca này — xếp trùng? Huỷ bớt 1 ở list trên.</b>}</li>)}
                </ul>
              </div>
            )}
            {retest && (
              retest.ke
                ? <p className={`text-[12px] ${retest.ok ? 'text-emerald-700' : 'text-amber-700'}`}>
                    {retest.ok ? '✓' : '⚠'} Buổi thường kế tiếp của em: {thuCuaNgay(retest.ke.ngay)} {ddmmVN(retest.ke.ngay)} (cách {retest.cach} ngày{retest.ok ? ', đúng cửa sổ retest 3–7 ngày' : ' — retest nên rơi 3–7 ngày sau buổi bổ trợ'}).
                  </p>
                : <p className="text-[12px] text-amber-700">⚠ Không thấy buổi thường nào của em sau ngày này trong 28 ngày tới — không có chỗ retest.</p>
            )}

            {!suaId && !muc1 && !daXep && (
              <label className={`flex items-center gap-2 text-[12.5px] ${gio && gioKt ? 'text-slate-600' : 'text-slate-400'}`}>
                <input type="checkbox" checked={ghiRanh} disabled={!gio || !gioKt} onChange={(e) => setGhiRanh(e.target.checked)} />
                Ghi khung này là lịch rảnh hằng tuần của em (lần sau hệ đề xuất đúng khung này){!gio || !gioKt ? ' — cần đủ giờ bắt đầu + kết thúc' : ''}
              </label>
            )}
            {loi && <p className="text-[12px] text-rose-600">{loi}</p>}
            {xong && <p className="rounded-lg bg-emerald-50 px-3 py-2 text-[12px] font-medium text-emerald-700">✓ {xong}</p>}
            <div className="flex items-center justify-end gap-2 pt-1">
              {suaId && <span className="mr-auto text-[11.5px] text-slate-500">Em đang có buổi đã xếp chưa học — chỉ sửa/huỷ buổi này, không xếp thêm (1 ca tối đa 1 buổi chờ học).</span>}
              <button onClick={onDong} className="rounded-lg border border-slate-200 px-3 py-1.5 text-[13px] text-slate-600 hover:bg-slate-50">Đóng</button>
              <button onClick={xacNhan} disabled={busy || !ngay || daXep}
                className={`rounded-lg px-3 py-1.5 text-[13px] font-semibold text-white disabled:opacity-60 ${daXep ? 'bg-emerald-600' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
                {busy ? 'Đang lưu…' : daXep ? '✓ Đã lưu' : suaId ? 'Lưu thay đổi' : 'Xác nhận đã xếp'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ── TAB LỊCH TRỰC BỔ TRỢ (Thùy 09-14) ────────────────────────────────────────────────────────────────
// Slot lặp theo tuần: môn × (khối | lớp) × thứ × giờ [× phòng × người trực]. Kết thúc = đặt `hieu_luc_den` (không xoá cứng —
// buổi đã xếp theo slot cũ vẫn giải thích được). Thêm/kết thúc vá list tại chỗ (CLAUDE.md §2 React).
const THU_TEN: Record<number, string> = { 2: 'Thứ 2', 3: 'Thứ 3', 4: 'Thứ 4', 5: 'Thứ 5', 6: 'Thứ 6', 7: 'Thứ 7', 8: 'Chủ nhật' }
type LopNho = { id: string; ten_lop: string; mon: string; khoi: string | null; bac: string | null }
// Đơn vị ca = 3 × (phút / 30) × số TA — CHỈ để hiện trước khi lưu; nguồn thật là cột generated `don_vi` (mig 202609240930).
function donViCa(gio: string, gioKt: string, soTa: number): number {
  const [h1, m1] = gio.split(':').map(Number), [h2, m2] = gioKt.split(':').map(Number)
  return Math.max(0, Math.floor(((h2 * 60 + m2) - (h1 * 60 + m1)) / 30)) * 3 * soTa
}
export function LichTrucTab() {
  const [rows, setRows] = useState<LichTruc[]>([])
  const [lops, setLops] = useState<LopNho[]>([])
  const [nss, setNss] = useState<NhanSu[]>([])
  const [phongs, setPhongs] = useState<Phong[]>([])
  const [loading, setLoading] = useState(true)
  const [hienHetHieuLuc, setHienHetHieuLuc] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  // form
  const [mon, setMon] = useState('Toán')
  const [khoi, setKhoi] = useState('')
  const [bac, setBac] = useState('A') // S > A > B > C — ca bậc cao nhận HS bậc thấp hơn, không ngược lại
  const [thu, setThu] = useState(6)
  const [gio, setGio] = useState('15:00')
  const [gioKt, setGioKt] = useState('16:00')
  const [phong, setPhong] = useState<string | null>(null)
  const [nhanSu, setNhanSu] = useState<string | null>(null)
  const [nhanSu2, setNhanSu2] = useState<string | null>(null) // Thùy 24/09: ca 2 TA = 1 dòng 2 người (G3), 12 đơn vị/60'
  const [soTa, setSoTa] = useState<1 | 2>(1)
  const [ghiChu, setGhiChu] = useState('')
  const [sucChua, setSucChua] = useState('3') // Thùy 09-16: 1 ca tối đa 3 em (× số TA)

  useEffect(() => {
    Promise.all([
      listLichTruc(),
      supabase.from('lop').select('id, ten_lop, mon, khoi, bac').eq('trang_thai', 'dang_hoc').order('ten_lop').limit(500).then(({ data }) => (data ?? []) as LopNho[]),
    ]).then(([r, l]) => { setRows(r); setLops(l) }).catch((e: any) => setLoi(e?.message ?? String(e))).finally(() => setLoading(false))
    listNhanSu().then((l) => setNss(l.filter((n) => n.trang_thai === 'dang_lam'))).catch(() => {})
    listPhong(true).then(setPhongs).catch(() => {})
  }, [])

  const mons = useMemo(() => [...new Set(lops.map((l) => l.mon))].sort(), [lops])
  const khois = useMemo(() => [...new Set(lops.filter((l) => l.mon === mon).map((l) => l.khoi).filter(Boolean) as string[])].sort((a, b) => a.localeCompare(b, 'vi', { numeric: true })), [lops, mon])
  const bacs = useMemo(() => [...new Set(lops.filter((l) => l.mon === mon && (!khoi || l.khoi === khoi)).map((l) => l.bac).filter(Boolean) as string[])], [lops, mon, khoi])
  const BAC_TT: Record<string, number> = { S: 4, A: 3, B: 2, C: 1 }
  const nsOpts = useMemo(() => nss.map((n) => ({ id: n.id, label: n.ho_ten, sub: n.ma_ns })), [nss])
  const phongOpts = useMemo(() => phongs.map((p) => ({ id: p.ma_phong, label: p.ten_phong })), [phongs])
  const homNay = homNayVN()
  const conHieuLuc = (r: LichTruc) => !r.hieu_luc_den || r.hieu_luc_den >= homNay
  const hien = rows.filter((r) => hienHetHieuLuc || conHieuLuc(r))

  async function them() {
    if (!khoi) { setLoi('Chọn khối'); return }
    if (!nhanSu) { setLoi('Mỗi ca phải có người trực'); return }
    if (soTa === 2 && (!nhanSu2 || nhanSu2 === nhanSu)) { setLoi('Ca 2 TA phải chọn người trực thứ 2 (khác người 1)'); return }
    if (!(Number(sucChua) >= 1)) { setLoi('Sức chứa ≥ 1'); return }
    if (gioKt <= gio) { setLoi('Giờ kết thúc phải sau giờ bắt đầu'); return }
    setLoi(null); setBusy(true)
    try {
      const input = { mon, khoi, bac, lop_id: null, thu, gio_bat_dau: gio, gio_ket_thuc: gioKt, phong: phong || null, nhan_su_id: nhanSu, nhan_su_2_id: soTa === 2 ? nhanSu2 : null, so_ta: soTa, hieu_luc_den: null, ghi_chu: ghiChu.trim() || null, suc_chua: Number(sucChua) }
      const id = await themLichTruc(input)
      setRows((prev) => [...prev, { ...input, id, hieu_luc_tu: homNay, lop_ten: null, nhan_su_ten: nss.find((n) => n.id === nhanSu)?.ho_ten ?? null, nhan_su_2_ten: soTa === 2 ? nss.find((n) => n.id === nhanSu2)?.ho_ten ?? null : null, don_vi: donViCa(gio, gioKt, soTa) }])
      setGhiChu('')
    } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(false) }
  }
  async function ketThuc(r: LichTruc) {
    if (!confirm(`Kết thúc lịch trực ${THU_TEN[r.thu]} ${hhmm(r.gio_bat_dau)}–${hhmm(r.gio_ket_thuc)} (khối ${r.khoi}${r.bac} · ${r.mon}) từ hôm nay? Buổi đã xếp không ảnh hưởng.`)) return
    try { await ketThucLichTruc(r.id, homNay); setRows((prev) => prev.map((x) => x.id === r.id ? { ...x, hieu_luc_den: homNay } : x)) }
    catch (e: any) { setLoi(e?.message ?? String(e)) }
  }

  const sel = 'w-full rounded-lg border border-slate-300 px-2 py-1.5 text-[13px] outline-none focus:border-indigo-400'
  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
        <h2 className="mb-3 text-[13px] font-bold uppercase tracking-wide text-slate-500">Thêm lịch trực</h2>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          <div><label className="mb-1 block text-[11px] font-medium text-slate-500">Môn</label>
            <select value={mon} onChange={(e) => { setMon(e.target.value); setKhoi('') }} className={sel}>{mons.map((m) => <option key={m} value={m}>{m}</option>)}</select></div>
          <div><label className="mb-1 block text-[11px] font-medium text-slate-500">Khối *</label>
            <select value={khoi} onChange={(e) => setKhoi(e.target.value)} className={sel}><option value="">— chọn —</option>{khois.map((k) => <option key={k} value={k}>Khối {k}</option>)}</select></div>
          <div><label className="mb-1 block text-[11px] font-medium text-slate-500">Bậc ca * <span className="font-normal text-slate-400">(nhận HS bậc ≤)</span></label>
            <select value={bac} onChange={(e) => setBac(e.target.value)} className={sel}>{['S', 'A', 'B', 'C'].map((b) => <option key={b} value={b}>{b}{bacs.includes(b) ? '' : ' (khối chưa có lớp bậc này)'}</option>)}</select></div>
          <div><label className="mb-1 block text-[11px] font-medium text-slate-500">Thứ</label>
            <select value={thu} onChange={(e) => setThu(Number(e.target.value))} className={sel}>{[2, 3, 4, 5, 6, 7, 8].map((t) => <option key={t} value={t}>{THU_TEN[t]}</option>)}</select></div>
          <div><label className="mb-1 block text-[11px] font-medium text-slate-500">Bắt đầu</label>
            <select value={gio} onChange={(e) => { setGio(e.target.value); setGioKt(congPhut(e.target.value, THOI_LUONG_MAC_DINH)) }} className={`${sel} tabular-nums`}>{KHUNG_GIO.map((g) => <option key={g} value={g}>{g}</option>)}</select></div>
          <div><label className="mb-1 block text-[11px] font-medium text-slate-500">Kết thúc</label>
            <select value={gioKt} onChange={(e) => setGioKt(e.target.value)} className={`${sel} tabular-nums`}>{KHUNG_GIO.filter((g) => g > gio).map((g) => <option key={g} value={g}>{g}</option>)}</select></div>
          <div><label className="mb-1 block text-[11px] font-medium text-slate-500">Phòng</label><SearchSelect value={phong} onChange={setPhong} options={phongOpts} placeholder="Chọn phòng…" /></div>
          <div><label className="mb-1 block text-[11px] font-medium text-slate-500">Số TA <span className="font-normal text-slate-400">· {donViCa(gio, gioKt, soTa)} đơn vị</span></label>
            <select value={soTa} onChange={(e) => { const n = Number(e.target.value) as 1 | 2; setSoTa(n); setSucChua(String(3 * n)); if (n === 1) setNhanSu2(null) }} className={sel}><option value={1}>1 TA</option><option value={2}>2 TA</option></select></div>
          <div><label className="mb-1 block text-[11px] font-medium text-slate-500">Người trực{soTa === 2 ? ' 1' : ''}</label><SearchSelect value={nhanSu} onChange={setNhanSu} options={nsOpts} placeholder="Chọn người…" /></div>
          {soTa === 2 && <div><label className="mb-1 block text-[11px] font-medium text-slate-500">Người trực 2</label><SearchSelect value={nhanSu2} onChange={setNhanSu2} options={nsOpts} placeholder="Chọn người…" /></div>}
          <div><label className="mb-1 block text-[11px] font-medium text-slate-500">Sức chứa (em/ca)</label>
            <input type="number" min={1} value={sucChua} onChange={(e) => setSucChua(e.target.value)} className={sel} /></div>
          <div className="col-span-1"><label className="mb-1 block text-[11px] font-medium text-slate-500">Ghi chú</label>
            <input value={ghiChu} onChange={(e) => setGhiChu(e.target.value)} placeholder="vd: trực chung với lớp 8B2…" className={sel} /></div>
          <div className="flex items-end"><button onClick={them} disabled={busy} className="h-[34px] w-full rounded-lg bg-indigo-600 text-[13px] font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">{busy ? 'Đang lưu…' : '+ Thêm lịch trực'}</button></div>
        </div>
        {loi && <p className="mt-2 text-[12px] text-rose-600">{loi}</p>}
      </div>

      <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[13px] font-bold uppercase tracking-wide text-slate-500">Lịch trực đang hiệu lực ({rows.filter(conHieuLuc).length})</h2>
          <label className="flex items-center gap-1.5 text-[12px] text-slate-500"><input type="checkbox" checked={hienHetHieuLuc} onChange={(e) => setHienHetHieuLuc(e.target.checked)} /> hiện cả đã kết thúc</label>
        </div>
        {loading ? <p className="text-[13px] text-slate-400">Đang tải…</p> : hien.length === 0 ? (
          <p className="text-[13px] text-slate-400">Chưa có lịch trực nào — thêm ở trên. Khi có, form xếp bổ trợ sẽ tự đề xuất ca trực cho HS đúng khối/lớp.</p>
        ) : (
          <table className="w-full text-[13px]">
            <thead><tr className="text-left text-[11px] uppercase tracking-wide text-slate-400"><th className="py-1.5">Môn</th><th>Khối · bậc</th><th>Thứ · giờ</th><th>Phòng</th><th>Người trực</th><th>Đơn vị</th><th>Sức chứa</th><th>Hiệu lực</th><th></th></tr></thead>
            <tbody>
              {hien.map((r) => (
                <tr key={r.id} className={`border-t border-slate-100 ${conHieuLuc(r) ? '' : 'text-slate-400 line-through'}`}>
                  <td className="py-2 font-medium text-slate-700">{r.mon}</td>
                  <td><span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">Khối {r.khoi}</span> <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${r.bac === 'S' ? 'bg-rose-50 text-rose-700' : r.bac === 'A' ? 'bg-amber-50 text-amber-700' : 'bg-sky-50 text-sky-700'}`} title={`Nhận HS bậc ≤ ${r.bac} (thứ tự ${BAC_TT[r.bac] ?? '?'})`}>{r.bac}</span></td>
                  <td className="font-semibold text-slate-800">{THU_TEN[r.thu]} · {hhmm(r.gio_bat_dau)}–{hhmm(r.gio_ket_thuc)}</td>
                  <td>{r.phong ?? '—'}</td>
                  <td>{r.nhan_su_ten ?? <span className="text-slate-400">chưa phân</span>}{r.so_ta === 2 && <> + {r.nhan_su_2_ten ?? <span className="text-slate-400">?</span>}</>}</td>
                  <td><span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700" title="1 đơn vị = 30' × 1 TA">{r.don_vi ?? donViCa(r.gio_bat_dau, r.gio_ket_thuc, r.so_ta)} đv</span></td>
                  <td>{r.suc_chua}</td>
                  <td className="text-[12px] text-slate-500">{ddmmVN(r.hieu_luc_tu)}{r.hieu_luc_den ? ` → ${ddmmVN(r.hieu_luc_den)}` : ' →'}</td>
                  <td className="text-right">{conHieuLuc(r) && <button onClick={() => ketThuc(r)} className="text-[12px] text-slate-400 hover:text-rose-600">Kết thúc</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
