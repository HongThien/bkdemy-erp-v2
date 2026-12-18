// HỒ SƠ HỌC TẬP — khung chọn em + HÀNG REVIEW HẰNG NGÀY (spec-bo-tro.md §0b.1, Thùy chốt 03/12; mockup `mockups/bo-tro-theo-ngay.html` màn A).
// Dùng chung cho lá "Hồ sơ học tập" và tab "Từng học sinh" của Kết quả học tập (tách khỏi KetQuaScreen 03/12).
// Cột trái = LUÔN hiện đủ mọi em của MỘT khối × môn, gom theo lớp (Thùy 04/12: "có mới hay không vẫn hiện đầy đủ, xem rồi thì có dấu tích"):
// ✓ = đã xem (đã kết luận, từ đó chưa có gì mới) · "từ dd/mm" = có hoạt động chưa xem từ ngày đó. Lọc Chưa xem / Đã xem chỉ là tuỳ chọn.
// MỘT lượt gọi `fn_bt_review_hang` cho cột trái; mọi số đếm do DB trả. Kết luận xong 1 em ⇒ đọc lại hàng ở NỀN, không xoá danh sách,
// em đang mở giữ nguyên (CLAUDE §2 React). Trang giãn hết bề ngang — không đặt max-width.
import { useEffect, useRef, useState } from 'react'
import SearchSelect, { type Opt } from '../../components/SearchSelect'
import { listHSDangHoc } from '../../lib/tuyensinh'
import { listLop, listLopCuaHS } from '../../lib/nhansu'
import { oCuaToi } from '../../lib/giaoTrinhTuan'
import { reviewHang, TT_HD, type EmReview, type ReviewHang } from '../../lib/boTroNgay'
import { tenHienThiDs } from '../../lib/hoten'
import { MON_CO_KHO } from '../../lib/mon'
import { useMonChon } from '../../hooks/useMonScope'
import { ddmmVN } from '../../lib/tuan'
import { nhoBen } from '../../lib/nho'
import HoSoMotMan from './HoSoMotMan'

type Seg = 'can' | 'da' | 'ca'
// Nhớ trên từng máy: khối đang xem của từng môn + chế độ danh sách (giữ lâu) · em / lớp đang mở (trong ngày). Chỉ lựa chọn, không dữ liệu.
// `che` (chế độ lọc cột trái) chỉ nhớ trong ngày — sáng hôm sau về "Tất cả". (Khoá cũ `seg` bỏ: bản 03/12 mặc định "Cần xem" làm lớp không có gì mới trông như trống.)
const NHO = nhoBen<{ khoi: Record<string, string>; che: Seg; lop: string; hs: { id: string; mon: string } | null }>(
  'ho-so-review', { khoi: {}, che: 'ca', lop: '', hs: null }, { luu: ['khoi'], trongNgay: ['che', 'lop', 'hs'] })
const soKhoi = (k: string) => { const m = /^\d+/.exec(k); return m ? Number(m[0]) : 99 }

// monDau / hsDau: mở sẵn 1 em (màn khác chuyển sang). monCoDinh: ẩn nút chọn môn khác.
export default function HoSoHocSinh({ monDau, hsDau = null, monCoDinh = false }: { monDau?: string; hsDau?: string | null; monCoDinh?: boolean } = {}) {
  const monChon = useMonChon(MON_CO_KHO, monDau)
  const [monCD] = useState(monDau ?? '')
  const mon = monCoDinh ? monCD : monChon.mon, setMon = monChon.setMon
  const [hsId, setHsIdS] = useState<string | null>(hsDau ?? (NHO.hs && NHO.hs.mon === mon ? NHO.hs.id : null))
  const setHsId = (id: string | null) => { NHO.hs = id ? { id, mon } : null; setHsIdS(id) }
  const monTruoc = useRef(mon)   // chỉ xoá em đang chọn khi NGƯỜI DÙNG đổi môn (không phải lúc mount / StrictMode chạy lại)
  const [khoi, setKhoiS] = useState<string | null>(null)
  const [khoiDs, setKhoiDs] = useState<string[]>([])
  const [lopLoc, setLopLocS] = useState(NHO.lop)
  const setLopLoc = (v: string) => { NHO.lop = v; setLopLocS(v) }
  const [seg, setSegS] = useState<Seg>(NHO.che)
  const setSeg = (v: Seg) => { NHO.che = v; setSegS(v) }
  const [hsOpts, setHsOpts] = useState<Opt[]>([])
  const [hang, setHang] = useState<ReviewHang | null>(null)
  const [khoaHang, setKhoaHang] = useState('')
  const [loi, setLoi] = useState<string | null>(null)
  const [luot, setLuot] = useState(0)   // tăng ⇒ đọc lại hàng review ở NỀN (giữ danh sách cũ tới khi có danh sách mới)
  const chonKhoi = (k: string) => { NHO.khoi = { ...NHO.khoi, [mon]: k }; setKhoiS(k); setLopLoc('') }

  // Đổi môn = đổi ngữ cảnh: nạp học sinh cho ô tìm + các khối của môn; khối mặc định = khối đã nhớ → khối trong phạm vi của tôi → khối đầu.
  useEffect(() => {
    let song = true
    if (monTruoc.current !== mon) { monTruoc.current = mon; setHsId(null); setKhoiS(null); setLopLoc('') }
    if (!mon) return
    listHSDangHoc(mon).then((hs) => { if (song) setHsOpts(hs.map((h) => ({ id: h.id, label: h.ho_ten, sub: [h.ma_hs, h.khoi && `K${h.khoi}`].filter(Boolean).join(' · ') || undefined }))) }).catch(() => { if (song) setHsOpts([]) })
    Promise.all([listLop(), oCuaToi().catch(() => [])]).then(([ls, o]) => {
      if (!song) return
      const ds = [...new Set(ls.filter((l) => l.mon === mon && l.trang_thai === 'dang_hoc' && l.khoi).map((l) => l.khoi as string))].sort((a, b) => soKhoi(a) - soKhoi(b) || a.localeCompare(b))
      setKhoiDs(ds)
      const nho = NHO.khoi[mon], cuaToi = o.find((v) => v.mon === mon && ds.includes(v.khoi))?.khoi
      setKhoiS((k) => k ?? (nho && ds.includes(nho) ? nho : cuaToi ?? ds[0] ?? null))   // em mở sẵn đã đặt khối thì giữ
    }).catch((e) => { if (song) setLoi(e?.message ?? String(e)) })
    return () => { song = false }
  }, [mon]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (hsDau) pickHS(hsDau) }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Hàng review của (môn, khối). Đổi môn / khối ⇒ bỏ danh sách cũ; sau kết luận (luot) ⇒ giữ danh sách cũ tới khi có mới.
  const khoaNay = `${mon}|${khoi ?? ''}`
  useEffect(() => {
    if (!mon || !khoi) return
    let song = true
    setLoi(null)
    reviewHang(mon, khoi).then((x) => { if (song) { setHang(x); setKhoaHang(`${mon}|${khoi}`) } }).catch((e) => { if (song) setLoi(e?.message ?? String(e)) })
    return () => { song = false }
  }, [mon, khoi, luot])
  const h = khoaHang === khoaNay ? hang : null

  // Chọn em từ ô TÌM ⇒ chuyển sang khối của em (theo lớp đang học của môn) để cột trái hiện đúng khối.
  async function pickHS(id: string | null) {
    setHsId(id)
    if (!id) return
    try {
      const gds = await listLopCuaHS(id)
      const g = (gds as any[]).find((v) => v.trang_thai === 'dang_hoc' && v.lop?.mon === mon && v.lop?.khoi)
      if (g && g.lop.khoi !== khoi) chonKhoi(g.lop.khoi)
    } catch { /* không suy được khối thì giữ khối đang xem */ }
  }

  const segHien: Seg = seg
  // lọc theo lựa chọn đang mở trên màn (lớp · chế độ) — thuần hiển thị
  const hien = (h?.hs ?? []).filter((e) => (!lopLoc || e.lop_id === lopLoc) && (segHien === 'ca' || (segHien === 'can' ? e.can_xem : e.da_kl)))
  const tenHT = tenHienThiDs(hien.map((e) => e.ho_ten))
  const lopHien = (h?.lop ?? []).filter((l) => !lopLoc || l.lop_id === lopLoc)
  const O_LOC = 'h-9 rounded-lg border border-slate-200 bg-white px-3 text-[13px] font-medium text-slate-700 outline-none focus:border-indigo-400 disabled:opacity-100'
  const nhan = (t: string) => <span className="text-[12px] uppercase tracking-wider text-slate-400">{t}</span>

  return (
    <>
      {/* Bộ lọc MỘT HÀNG: môn · khối · lớp · số review hôm nay · ô tìm học sinh dồn góc phải */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {nhan('Môn')}
        <select value={mon} disabled={monCoDinh || monChon.mons.length <= 1} onChange={(e) => setMon(e.target.value)} className={O_LOC}>
          {(monCoDinh ? [mon] : monChon.mons).map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
        {nhan('Khối')}
        <select value={khoi ?? ''} disabled={khoiDs.length <= 1} onChange={(e) => chonKhoi(e.target.value)} className={O_LOC}>
          {khoiDs.map((k) => <option key={k} value={k}>{k}</option>)}
        </select>
        {nhan('Lớp')}
        <select value={lopLoc} onChange={(e) => setLopLoc(e.target.value)} className={O_LOC}>
          <option value="">Tất cả</option>
          {(h?.lop ?? []).map((l) => <option key={l.lop_id} value={l.lop_id}>{l.lop}</option>)}
        </select>
        {h && <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[12.5px] text-emerald-700" title="Đã xem = hồ sơ em đã được mở xem (hoặc đã kết luận) và từ đó chưa có buổi học, ca bổ trợ, báo động hay ghi chú nào mới. Tính trên hoạt động 7 ngày gần đây.">Đã xem {h.da_kl} / {h.so_hs} em · hôm nay {h.da_xem}</span>}
        {h && h.ton > 0 && <span className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-[12.5px] text-rose-700" title="Em có hoạt động từ trước hôm qua (trong 7 ngày) mà chưa ai mở hồ sơ xem">Tồn từ hôm trước {h.ton} em</span>}
        <div className="ml-auto w-72"><SearchSelect value={hsId} onChange={pickHS} options={hsOpts} placeholder="Tìm học sinh…" avatars /></div>
      </div>
      {loi && <p className="mb-3 rounded-xl bg-rose-50 px-4 py-2 text-[13px] text-rose-700">Không đọc được danh sách review: {loi}</p>}

      <div className="flex gap-4">
        {/* CỘT TRÁI: hàng review của khối, gom theo lớp */}
        <aside className="w-60 shrink-0">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 bg-slate-50 p-1.5">
              <div className="flex rounded-[10px] bg-slate-200/70 p-0.5 text-[12px]">
                {([['ca', 'Tất cả'], ['can', `Chưa xem${h ? ` ${h.con_xem}` : ''}`], ['da', `Đã xem${h ? ` ${h.da_kl}` : ''}`]] as [Seg, string][]).map(([k, t]) => (
                  <button key={k} onClick={() => setSeg(k)} className={`flex-1 whitespace-nowrap rounded-lg px-1.5 py-1 ${segHien === k ? 'bg-white font-medium text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{t}</button>
                ))}
              </div>
            </div>
            <div className="max-h-[calc(100vh-230px)] overflow-auto">
              {!h ? <p className="px-3 py-3 text-[12px] text-slate-400">{!khoi ? (mon ? 'Môn này chưa có lớp đang học.' : 'Chưa có môn trong quyền của bạn.') : loi ? '' : 'Đang đọc danh sách…'}</p>
                : hien.length === 0 ? <p className="px-3 py-4 text-[12.5px] leading-relaxed text-slate-400">{segHien === 'can' ? 'Không còn em nào chưa xem — mọi em đã được xem sau hoạt động gần nhất.' : segHien === 'da' ? 'Chưa em nào được xem.' : 'Không có học sinh.'}</p>
                  : lopHien.map((l) => {
                    const cuaLop = hien.map((e, i) => ({ e, ten: tenHT[i] })).filter((v) => v.e.lop_id === l.lop_id)
                    if (cuaLop.length === 0) return null
                    return (
                      <div key={l.lop_id}>
                        <div className="flex items-baseline justify-between border-b border-slate-100 bg-slate-50/70 px-3 py-1 text-[11px] uppercase tracking-wide text-slate-500">
                          <span className="font-semibold">{l.lop}</span>
                          <span title="Đã xem / số học sinh của lớp">✓ {l.da_kl} / {l.so}</span>
                        </div>
                        {cuaLop.map(({ e, ten }) => <DongEm key={e.id} e={e} ten={ten} on={e.id === hsId} onChon={() => setHsId(e.id)} />)}
                      </div>
                    )
                  })}
            </div>
          </div>
          <p className="mt-2 px-1 text-[11.5px] leading-relaxed text-slate-400">✓ = đã xem (đã mở hồ sơ, từ đó chưa có gì mới) · “từ 01/12” = có hoạt động từ ngày đó chưa xem, tính trong 7 ngày · L1–L4 = em đang có hoạt động bổ trợ mở. Mở hồ sơ của em là tính đã xem (người có quyền chốt của khối).</p>
        </aside>

        {/* CỘT PHẢI: hồ sơ MỘT MÀN của em đang chọn */}
        <div className="min-w-0 flex-1">
          {!hsId ? (
            <div className="rounded-xl border border-dashed border-slate-200 py-16 text-center text-sm text-slate-500">Chọn một học sinh (cột trái hoặc ô tìm) để xem hồ sơ.</div>
          ) : (
            <HoSoMotMan hsId={hsId} mon={mon} onDoi={() => setLuot((v) => v + 1)} />
          )}
        </div>
      </div>
    </>
  )
}

function DongEm({ e, ten, on, onChon }: { e: EmReview; ten: string; on: boolean; onChon: () => void }) {
  return (
    <button onClick={onChon} title={e.ho_ten}
      className={`flex w-full items-center gap-1.5 px-3 py-1.5 text-left text-[13px] ${on ? 'bg-indigo-50 text-indigo-700' : e.da_kl ? 'text-slate-400 hover:bg-slate-50' : 'text-slate-700 hover:bg-slate-50'}`}>
      <span className={`min-w-0 flex-1 truncate ${on ? 'font-medium' : ''}`}>{ten}</span>
      {e.can_xem && e.moi_tu && <span className={`shrink-0 text-[11px] ${e.ton ? 'font-medium text-rose-600' : 'text-amber-600'}`}>từ {ddmmVN(e.moi_tu)}</span>}
      {(e.hd_ds ?? (e.hd ? [{ ...e.hd, phan: 'chung' as const }] : [])).map((h) => (
        <span key={h.phan} title={`Đang có hoạt động${h.phan === 'hinh' ? ' Hình' : ''} L${h.muc} — ${TT_HD[h.tt].t}`} className={`shrink-0 rounded px-1 text-[10.5px] font-medium ${h.phan === 'hinh' ? 'bg-teal-50 text-teal-700' : 'bg-indigo-50 text-indigo-700'}`}>{h.phan === 'hinh' ? 'Hình ' : ''}L{h.muc}</span>
      ))}
      {e.da_kl && <span title={`Đã xem ${e.kl ? ddmmVN(e.kl) : ''} — từ đó chưa có gì mới`} className="shrink-0 text-[12px] font-semibold text-emerald-600">✓</span>}
    </button>
  )
}
