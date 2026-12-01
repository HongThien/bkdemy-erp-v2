// HỒ SƠ HỌC TẬP — MỘT MÀN cho 1 em × 1 môn (Thùy duyệt mockup 01/12: `mockups/ho-so-hoc-tap-1-man.html`).
// Thay 2 tab "Tổng quan / Dạng bài" cũ. Thứ tự đọc: cờ vấn đề → hàng số → MASTERY theo nhóm bài (khối chính: các lần đo đang được
// tính + số kết luận) cạnh cột Từng buổi (gọn) → Bổ trợ · MT theo tháng.
// MỘT lượt gọi `fn_ho_so_hoc_tap` cho cả màn (K11); bấm 1 nhóm mới gọi dạng của nhóm đó. Mọi con số + luật cờ ở DB (§2.0) —
// file này chỉ ghép câu, tô màu theo mức DB trả, và lọc dòng theo mức để chia khối.
import { useEffect, useState, type ReactNode } from 'react'
import { hoSoHocTap, type BoTroNhom, type BuoiHoSo, type CoHoSo, type HoSoHocTap, type MucMastery, type NhomHoSo } from '../../lib/hoSoHocTap'
import { dangTrongNhom, NHAN_TT, type DangTrongNhom } from '../../lib/boTroTk'
import { ddmmVN, thuCuaNgay } from '../../lib/tuan'
import { nhoBen } from '../../lib/nho'
import OLichSuBoTro from '../phongtk/OLichSuBoTro'

// Nhớ lựa chọn cửa sổ (2 / 4 tuần) và khối "Đạt" đang mở trên từng máy — chỉ lựa chọn, không dữ liệu (CLAUDE §2 React).
const NHO = nhoBen<{ soTuan: 2 | 4; moDat: boolean }>('ho-so-hoc-tap', { soTuan: 4, moDat: false }, { luu: ['soTuan', 'moDat'] })

const MAU: Record<MucMastery, { chu: string; o: string; ten: string }> = {
  yeu: { chu: 'text-rose-700', o: 'border-rose-100 bg-rose-50', ten: 'Yếu' },
  can_luyen: { chu: 'text-amber-700', o: 'border-amber-100 bg-amber-50', ten: 'Cần luyện' },
  dat: { chu: 'text-emerald-700', o: 'border-emerald-100 bg-emerald-50', ten: 'Đạt' },
}
// Tô màu 1 con số % theo cùng ngưỡng hiển thị của Dashboard học tập (80 / 50) — chỉ là màu, không kết luận gì thêm.
const mucCuaPct = (p: number): MucMastery => (p >= 80 ? 'dat' : p >= 50 ? 'can_luyen' : 'yeu')
const TEN_KENH: Record<string, string> = { et: 'ET', btvn: 'BTVN', mt: 'MT', bo_tro_test: 'Test BT', bt: 'Phiếu BT', bu_test: 'Test bù', htd_test: 'Test đuổi' }
const so = (v: number) => Number(v).toLocaleString('vi-VN', { maximumFractionDigits: 2 })
const thangCuaYm = (ym: string) => `Tháng ${Number(ym.slice(5))}`
const gioNgay = (t: string) => { const d = new Date(t), o = { timeZone: 'Asia/Ho_Chi_Minh' } as const
  return `${d.toLocaleTimeString('vi-VN', { ...o, hour: '2-digit', minute: '2-digit' })} ngày ${d.toLocaleDateString('vi-VN', { ...o, day: '2-digit', month: '2-digit' })}` }

const PILL = {
  ok: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  am: 'border-amber-200 bg-amber-50 text-amber-700',
  ro: 'border-rose-200 bg-rose-50 text-rose-700',
  xam: 'border-slate-200 bg-slate-100 text-slate-500',
  ind: 'border-indigo-200 bg-indigo-50 text-indigo-700',
} as const
function Pill({ k, children, title }: { k: keyof typeof PILL; children: ReactNode; title?: string }) {
  return <span title={title} className={`inline-block whitespace-nowrap rounded-full border px-2 py-px text-[11.5px] font-semibold ${PILL[k]}`}>{children}</span>
}
function The({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white p-4 shadow-sm ${className}`}>{children}</div>
}
function Tieu({ children, phu }: { children: ReactNode; phu?: ReactNode }) {
  return (
    <div className="mb-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span className="h-[15px] w-1 self-center rounded bg-indigo-600" />
      <span className="text-[14px] font-semibold text-slate-800">{children}</span>
      {phu && <span className="text-[12px] text-slate-400">{phu}</span>}
    </div>
  )
}

export default function HoSoMotMan({ hsId, mon }: { hsId: string; mon: string }) {
  const [soTuan, setSoTuanS] = useState<2 | 4>(NHO.soTuan)
  const [d, setD] = useState<HoSoHocTap | null>(null)
  const [khoa, setKhoa] = useState('')          // dữ liệu đang giữ là của (em | môn) nào
  const [dangTai, setDangTai] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  const setSoTuan = (v: 2 | 4) => { NHO.soTuan = v; setSoTuanS(v) }
  const khoaNay = `${hsId}|${mon}`

  // Đổi em / môn = đổi ngữ cảnh ⇒ bỏ dữ liệu cũ. Đổi 2 ↔ 4 tuần ⇒ giữ dữ liệu cũ tới khi có dữ liệu mới (không trắng màn).
  useEffect(() => {
    let song = true
    setLoi(null); setDangTai(true)
    hoSoHocTap(hsId, mon, soTuan)
      .then((x) => { if (song) { setD(x); setKhoa(`${hsId}|${mon}`) } })
      .catch((e) => { if (song) setLoi(e?.message ?? String(e)) })
      .finally(() => { if (song) setDangTai(false) })
    return () => { song = false }
  }, [hsId, mon, soTuan])

  const duLieu = khoa === khoaNay ? d : null
  if (!duLieu) {
    return loi
      ? <p className="rounded-xl bg-rose-50 px-4 py-3 text-[13px] text-rose-700">Không tải được hồ sơ: {loi}</p>
      : <p className="text-sm text-slate-500">Đang tải hồ sơ…</p>
  }
  const x = duLieu
  const nuaTuan = x.cua_so.so_tuan === 2 ? '1 tuần' : '2 tuần'

  return (
    <div className={`@container space-y-3 rounded-2xl bg-[#f5f5f7] p-3 transition-opacity ${dangTai ? 'opacity-60' : ''}`}>
      {/* ĐẦU HỒ SƠ */}
      <div className="flex flex-wrap items-center gap-3 px-1">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-[17px] font-bold text-indigo-700">{x.hs.ho_ten.trim().split(/\s+/).pop()?.charAt(0) ?? '?'}</span>
        <div className="min-w-0">
          <h2 className="text-[22px] font-semibold leading-tight text-slate-900">{x.hs.ho_ten}</h2>
          <div className="text-[13px] text-slate-500">
            {[x.hs.ma_hs, x.hs.lop ? `Lớp ${x.hs.lop}` : `Không còn học lớp ${mon} nào`, mon, x.hs.gv && `Giáo viên: ${x.hs.gv}`, x.hs.ta && `TA: ${x.hs.ta}`].filter(Boolean).join(' · ')}
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-[12px] text-slate-400">{ddmmVN(x.cua_so.tu)} – {ddmmVN(x.cua_so.den)}{x.tinh_at ? ` · mastery tính lúc ${gioNgay(x.tinh_at)}` : ''}</span>
          <div className="flex rounded-[10px] bg-slate-200/80 p-0.5">
            {([2, 4] as const).map((v) => (
              <button key={v} onClick={() => setSoTuan(v)}
                className={`rounded-lg px-3 py-1 text-[12.5px] font-semibold ${soTuan === v ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{v} tuần</button>
            ))}
          </div>
        </div>
      </div>
      {loi && <p className="rounded-xl bg-rose-50 px-4 py-2 text-[13px] text-rose-700">Không tải lại được: {loi}</p>}

      <CoVanDe co={x.co} nuaTuan={nuaTuan} />
      <HangSo x={x} nuaTuan={nuaTuan} />

      {/* bố cục theo bề ngang KHUNG CHỨA (màn nằm trong nhiều chỗ: KQHT, Phòng trưởng khối) — đủ ~1100px mới xếp 2 cột:
          trái = Mastery (khối chính, thường dài) · phải = Từng buổi → Bổ trợ → MT xếp chồng cho kín cột */}
      <div className="grid grid-cols-1 items-start gap-3 @min-[1100px]:grid-cols-[minmax(0,2.3fr)_minmax(0,1fr)]">
        <KhoiMastery x={x} hsId={hsId} mon={mon} />
        <div className="grid min-w-0 grid-cols-1 gap-3">
          <KhoiBuoi buoi={x.buoi} nuaTuan={nuaTuan} />
          <KhoiBoTro x={x} />
          <KhoiMT x={x} />
        </div>
      </div>
    </div>
  )
}

// ── ① CỜ VẤN ĐỀ — DB quyết cờ nào bật + mức; ở đây chỉ ghép câu từ các số đi kèm ──
function cauCo(c: CoHoSo, nuaTuan: string): { dam: string; them: string } {
  switch (c.ma) {
    case 'et': {
      const giam = c.giam != null && c.giam > 0, duoi = c.duoi_lop != null && c.duoi_lop > 0
      return giam
        ? { dam: `ET giảm ${c.giam} điểm`, them: `${c.truoc}% → ${c.gan}%${duoi ? `, thấp hơn lớp ${c.duoi_lop} điểm` : ''}` }
        : { dam: `ET thấp hơn lớp ${c.duoi_lop} điểm`, them: `em ${c.gan}% · lớp ${c.lop}%` }
    }
    case 'btvn':
      return { dam: `BTVN nộp ${c.nop}/${c.giao} buổi`, them: `${nuaTuan} gần đây: ${[c.khong_lam > 0 && `${c.khong_lam} buổi không làm`, c.muon > 0 && `${c.muon} buổi nộp muộn`].filter(Boolean).join(', ')}` }
    case 'vang':
      return { dam: `Vắng chưa bù ${c.chua_bu} buổi`, them: c.ngay.map(ddmmVN).join(', ') }
    case 'nhom_yeu':
      return { dam: `${c.yeu} nhóm bài yếu`, them: c.chua_bt > 0 ? `${c.chua_bt} nhóm chưa có bổ trợ` : 'đều đã có bổ trợ' }
    case 'mt':
      return { dam: c.diem < c.diem_truoc ? 'MT giảm điểm' : 'MT tụt hạng trong khối', them: `điểm ${so(c.diem_truoc)} → ${so(c.diem)} · hạng ${c.hang_truoc} → ${c.hang}/${c.tong}` }
  }
}
function CoVanDe({ co, nuaTuan }: { co: CoHoSo[]; nuaTuan: string }) {
  if (co.length === 0) {
    return <The className="border-l-4 border-emerald-400 !py-2.5"><span className="text-[13.5px] text-slate-600">Không có vấn đề nổi bật trong cửa sổ đang xem.</span></The>
  }
  const coNang = co.some((c) => c.muc === 'nang')
  return (
    <The className={`border-l-4 ${coNang ? 'border-rose-500' : 'border-amber-400'}`}>
      <Tieu phu={`hệ thống tự nêu · so ${nuaTuan} gần đây với ${nuaTuan} trước đó`}>Vấn đề cần để ý</Tieu>
      <ul className="grid grid-cols-1 gap-x-5 gap-y-1.5 @min-[860px]:grid-cols-2">
        {co.map((c) => {
          const t = cauCo(c, nuaTuan)
          return (
            <li key={c.ma} className="flex items-baseline gap-2 text-[13.5px] text-slate-700">
              <span className={`h-2 w-2 shrink-0 -translate-y-px rounded-full ${c.muc === 'nang' ? 'bg-rose-600' : 'bg-amber-500'}`} />
              <span><b className="font-semibold text-slate-900">{t.dam}</b> — {t.them}</span>
            </li>
          )
        })}
      </ul>
    </The>
  )
}

// ── ② HÀNG SỐ ──
function OSo({ nhan, children, phu }: { nhan: string; children: ReactNode; phu?: ReactNode }) {
  return (
    <div className="rounded-2xl bg-white px-3.5 py-3 shadow-sm">
      <div className="text-[12px] font-semibold text-slate-500">{nhan}</div>
      <div className="mt-1 flex items-baseline gap-1.5 text-[26px] font-bold leading-tight">{children}</div>
      {phu && <div className="mt-0.5 text-[12px] text-slate-500">{phu}</div>}
    </div>
  )
}
function HangSo({ x, nuaTuan }: { x: HoSoHocTap; nuaTuan: string }) {
  const { chuyen_can: cc, et, btvn, mastery: ms } = x.so
  const mt = x.mt[0] ?? null
  return (
    <div className="grid grid-cols-2 gap-3 @min-[700px]:grid-cols-3 @min-[1050px]:grid-cols-5">
      <OSo nhan="Chuyên cần"
        phu={cc.so_buoi === 0 ? 'Chưa có buổi nào trong cửa sổ' : cc.vang === 0 ? 'Không vắng buổi nào' : <>Vắng {cc.vang}{cc.khong_phep > 0 ? ` (${cc.khong_phep} không phép)` : ''}{cc.chua_bu > 0 ? <> · <b className="font-semibold text-rose-700">{cc.chua_bu} chưa bù</b></> : ' · đã bù / không bù'}</>}>
        <span className={cc.vang === 0 ? 'text-slate-800' : cc.chua_bu > 0 ? 'text-rose-700' : 'text-amber-700'}>{cc.co_mat}/{cc.so_buoi}</span>
        <span className="text-[12.5px] font-semibold text-slate-400">buổi</span>
      </OSo>
      <OSo nhan={`ET · ${nuaTuan} gần đây`}
        phu={et.gan == null ? `${nuaTuan} trước đó: ${et.truoc != null ? `${et.truoc}%` : '—'}` : <>Trước đó {et.truoc != null ? `${et.truoc}%` : '—'}{et.lop_gan != null ? ` · lớp ${et.lop_gan}%` : ''}</>}>
        {et.gan == null ? <span className="text-slate-300">—</span> : <>
          <span className={MAU[mucCuaPct(et.gan)].chu}>{et.gan}%</span>
          {et.chenh != null && et.chenh !== 0 && <span className={`text-[12.5px] font-bold ${et.chenh > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>{et.chenh > 0 ? '↑' : '↓'} {Math.abs(et.chenh)}</span>}
        </>}
      </OSo>
      <OSo nhan="BTVN"
        phu={btvn.giao === 0 ? 'Chưa có buổi nào được chấm BTVN' : [btvn.khong_lam > 0 && `Không làm ${btvn.khong_lam}`, btvn.muon > 0 && `nộp muộn ${btvn.muon}`, btvn.xin_phep > 0 && `xin phép ${btvn.xin_phep}`, btvn.dung != null && `đúng ${btvn.dung}%`].filter(Boolean).join(' · ') || 'Nộp đủ, đúng hạn'}>
        <span className={btvn.khong_lam > 0 ? 'text-rose-700' : btvn.muon > 0 ? 'text-amber-700' : 'text-slate-800'}>{btvn.nop}/{btvn.giao}</span>
        <span className="text-[12.5px] font-semibold text-slate-400">buổi nộp</span>
      </OSo>
      <OSo nhan={mt ? `MT ${thangCuaYm(mt.ym).toLowerCase()}` : 'MT'}
        phu={mt ? <>Hạng {mt.hang}/{mt.tong} khối{mt.diem_truoc != null && mt.ym_truoc ? ` · ${thangCuaYm(mt.ym_truoc).toLowerCase()}: ${so(mt.diem_truoc)}` : ''}</> : 'Chưa có điểm MT 4 tháng gần đây'}>
        {mt ? <span className="text-slate-800">{so(mt.diem)}</span> : <span className="text-slate-300">—</span>}
      </OSo>
      <div className="col-span-2 rounded-2xl bg-white px-3.5 py-3 shadow-sm @min-[1050px]:col-span-1">
        <div className="text-[12px] font-semibold text-slate-500">Mastery hiện tại · theo nhóm bài</div>
        <div className="my-2 flex h-2 overflow-hidden rounded-full bg-slate-100">
          <span className="bg-emerald-400" style={{ flexGrow: ms.dat }} />
          <span className="bg-amber-400" style={{ flexGrow: ms.can_luyen }} />
          <span className="bg-rose-400" style={{ flexGrow: ms.yeu }} />
          <span className="bg-slate-200" style={{ flexGrow: ms.chua_do }} />
        </div>
        <div className="text-[12px] text-slate-500">
          <b className="text-emerald-700">{ms.dat}</b> đạt · <b className="text-amber-700">{ms.can_luyen}</b> cần luyện · <b className="text-rose-700">{ms.yeu}</b> yếu · <b className="text-slate-700">{ms.chua_do}</b> chưa đo
        </div>
      </div>
    </div>
  )
}

// ── ③ MASTERY theo nhóm bài (khối chính): các lần đo đang được tính + kết luận + bổ trợ ──
// Trạng thái bổ trợ nằm ngay dưới tên nhóm (không tách cột) để tên nhóm đủ chỗ hiện trọn trên 1–2 dòng.
const LUOI_NHOM = 'grid grid-cols-[minmax(200px,1fr)_334px_64px] items-center gap-x-2.5'
function nhanBoTro(bt: BoTroNhom): { k: keyof typeof PILL; chu: string; title?: string } {
  const L = bt.muc ? `L${bt.muc} · ` : ''
  switch (bt.tt) {
    case 'nhap': return { k: 'xam', chu: `${L}đề xuất nháp` }
    case 'cho_duyet': return { k: 'ind', chu: `${L}chờ duyệt` }
    case 'tra_lai': return { k: 'ro', chu: `${L}bị trả lại` }
    case 'dang_bo_tro': return { k: 'ind', chu: `${L}đang bổ trợ` }
    case 'da_hoc': return { k: 'ok', chu: `Đã bổ trợ ${bt.so_ca} ca${bt.lan_cuoi ? ` · ${ddmmVN(bt.lan_cuoi)}` : ''}`, title: 'Số ca bổ trợ em có mặt và được dạy dạng thuộc nhóm này' }
  }
}
function KhoiMastery({ x, hsId, mon }: { x: HoSoHocTap; hsId: string; mon: string }) {
  const [moDat, setMoDatS] = useState(NHO.moDat)
  const setMoDat = (v: boolean) => { NHO.moDat = v; setMoDatS(v) }
  // Bấm 1 nhóm ⇒ xem từng dạng của nhóm (gọi DB lúc bấm, nhớ lại khi mở lần 2)
  const [dang, setDang] = useState<Record<string, DangTrongNhom[] | 'dang' | { loi: string }>>({})
  useEffect(() => { setDang({}) }, [hsId, mon])
  const moNhom = (ma: string) => {
    if (dang[ma]) { setDang((s) => { const t = { ...s }; delete t[ma]; return t }); return }
    setDang((s) => ({ ...s, [ma]: 'dang' }))
    dangTrongNhom(hsId, mon, ma).then((ds) => setDang((s) => ({ ...s, [ma]: ds }))).catch((e) => setDang((s) => ({ ...s, [ma]: { loi: e?.message ?? String(e) } })))
  }
  const ms = x.so.mastery
  const theoMuc = (m: MucMastery) => x.nhom.filter((n) => n.muc === m)   // chỉ chia khối để hiện; số đếm lấy từ DB (x.so.mastery)
  const dong = (n: NhomHoSo) => <DongNhom key={n.ma} n={n} dang={dang[n.ma]} onMo={() => moNhom(n.ma)} />

  return (
    <The className="overflow-x-auto">
      <Tieu phu="kết luận = trung bình các lần đo gần nhất đang được tính, trong 30 ngày · cùng số với Dashboard học tập · bấm tên nhóm để xem từng dạng">Mastery theo nhóm bài</Tieu>
      {!x.co_do ? <p className="text-[13px] text-slate-400">Môn {mon} chưa đo theo bản đồ nhóm bài.</p>
        : x.nhom.length === 0 ? <p className="text-[13px] text-slate-400">Em chưa có lần đo nào trong 30 ngày gần đây.</p> : (
          <div className="min-w-[640px]">
            <div className={`${LUOI_NHOM} border-b border-slate-200 pb-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-400`}>
              <div>Nhóm bài</div>
              <div>Các lần đo gần nhất <span className="font-medium normal-case tracking-normal">· cũ → mới</span></div>
              <div className="text-center">Kết luận</div>
            </div>
            {ms.yeu > 0 && <div className="mb-0.5 mt-2.5 text-[11px] font-bold uppercase tracking-wide text-rose-700">Yếu · {ms.yeu}</div>}
            {theoMuc('yeu').map(dong)}
            {ms.can_luyen > 0 && <div className="mb-0.5 mt-2.5 text-[11px] font-bold uppercase tracking-wide text-amber-700">Cần luyện · {ms.can_luyen}</div>}
            {theoMuc('can_luyen').map(dong)}
            {ms.dat > 0 && (
              <div className="mt-2 border-t border-slate-100 pt-2">
                <button onClick={() => setMoDat(!moDat)} className="text-[12.5px] font-semibold text-indigo-600 hover:underline">{moDat ? '▾' : '▸'} Đạt · {ms.dat} nhóm{moDat ? '' : ' — xem'}</button>
                {moDat && theoMuc('dat').map(dong)}
              </div>
            )}
          </div>
        )}
      {x.chua_do.length > 0 && (
        <div className="mt-2.5 border-t border-slate-100 pt-2.5 text-[12.5px] leading-7 text-slate-500">
          <b className="text-slate-800">Chưa đo · {ms.chua_do} nhóm</b> <span title="Nhóm mà ít nhất một bạn cùng lớp đã có số đo trong 30 ngày, còn em thì chưa">(lớp đã đo, em chưa có lần đo nào trong 30 ngày):</span>{' '}
          {x.chua_do.map((c) => <span key={c.ma} className="mr-1"><Pill k="xam" title={c.cha ?? undefined}>{c.ten}</Pill></span>)}
        </div>
      )}
    </The>
  )
}
function DongNhom({ n, dang, onMo }: { n: NhomHoSo; dang: DangTrongNhom[] | 'dang' | { loi: string } | undefined; onMo: () => void }) {
  const m = MAU[n.muc]
  const bt = n.bt ? nhanBoTro(n.bt) : null
  const soTrong = Math.max(0, n.cs - n.lan.length)   // ô còn trống trong số lần được tính (Hình 3 · còn lại 5) — chỉ để vẽ khung
  return (
    <div className="border-b border-slate-100 py-2 last:border-b-0">
      <div className={LUOI_NHOM}>
        <button onClick={onMo} className="min-w-0 text-left">
          <span className="block text-[13.5px] font-semibold text-slate-800 hover:text-indigo-700">{n.ten}</span>
          <span className="mt-0.5 block text-[11.5px] leading-[1.5] text-slate-400">
            {bt ? <Pill k={bt.k} title={bt.title}>{bt.chu}</Pill> : n.muc === 'yeu' ? <Pill k="xam">Chưa có bổ trợ</Pill> : null}
            {(bt || n.muc === 'yeu') && ' '}{[n.cha, n.tin === 'thap' && 'độ tin thấp'].filter(Boolean).join(' · ')}
          </span>
        </button>
        <div className="grid grid-cols-5 gap-[5px]">
          {Array.from({ length: 5 - n.cs }, (_, i) => <span key={`a${i}`} />)}
          {Array.from({ length: soTrong }, (_, i) => <span key={`t${i}`} className="min-h-[41px] rounded-[9px] border border-dashed border-slate-200" />)}
          {n.lan.map((l, i) => {
            const c = MAU[mucCuaPct(l.p)]
            return (
              <span key={i} className={`min-h-[41px] rounded-[9px] border px-0.5 pb-[3px] pt-1 text-center ${c.o}`}>
                <b className={`block text-[13.5px] leading-tight ${c.chu}`}>{l.p}%</b>
                <small className="block whitespace-nowrap text-[10px] text-slate-500">{TEN_KENH[l.kenh] ?? l.kenh} {ddmmVN(l.ngay)}</small>
              </span>
            )
          })}
        </div>
        <div className="border-l border-slate-200 pl-2 text-center" title={n.n > n.lan.length ? `Trong 30 ngày có ${n.n} lần đo; kết luận lấy ${n.lan.length} lần gần nhất` : undefined}>
          <b className={`block text-[22px] font-bold leading-none ${m.chu}`}>{n.p}%</b>
          <small className="text-[10.5px] text-slate-400">TB {n.lan.length} lần</small>
        </div>
      </div>
      {dang && (
        <div className="ml-1 mt-1.5 rounded-xl bg-slate-50 px-3 py-2 text-[12.5px]">
          {dang === 'dang' ? <span className="text-slate-400">Đang đọc các dạng…</span>
            : 'loi' in dang ? <span className="text-rose-600">Không xem được từng dạng: {dang.loi}</span>
              : dang.length === 0 ? <span className="text-slate-400">Nhóm này không có dạng bên dưới.</span>
                : dang.map((g) => (
                  <div key={g.ma_dang} className="flex items-center gap-2 py-0.5">
                    <span className="min-w-0 flex-1 text-slate-700">{g.ten_dang}</span>
                    {g.muc === 'chua_do' ? <Pill k="xam">Chưa đo</Pill> : <>
                      <span className="text-[11px] text-slate-400">{g.n} lần</span>
                      <b className={`w-10 text-right ${MAU[g.muc].chu}`}>{g.p}%</b>
                      <Pill k={g.muc === 'dat' ? 'ok' : g.muc === 'can_luyen' ? 'am' : 'ro'}>{MAU[g.muc].ten}</Pill>
                    </>}
                  </div>
                ))}
        </div>
      )}
    </div>
  )
}

// ── ④ TỪNG BUỔI (gọn): điểm danh · ET so lớp · BTVN ──
const LUOI_BUOI = 'grid grid-cols-[44px_72px_58px_minmax(0,1fr)] items-start gap-x-2 gap-y-px'
const TEN_NOP: Record<NonNullable<BuoiHoSo['nop']>, { k: keyof typeof PILL; chu: string }> = {
  nop_dung_han: { k: 'ok', chu: 'Đúng hạn' }, nop_muon: { k: 'am', chu: 'Nộp muộn' }, khong_lam: { k: 'ro', chu: 'Không làm' }, xin_phep: { k: 'xam', chu: 'Xin phép' },
}
const TEN_THAI_DO: Partial<Record<NonNullable<BuoiHoSo['thai_do']>, string>> = { chua_het_suc: 'chưa hết sức', chua_nghiem_tuc: 'chưa nghiêm túc', chong_doi: 'chống đối' }
const TEN_BU: Record<NonNullable<BuoiHoSo['bu']>, { chu: string; cls: string }> = {
  da_bu: { chu: 'đã bù', cls: 'text-emerald-700' }, da_xep: { chu: 'đã xếp buổi bù', cls: 'text-indigo-600' },
  khong_bu: { chu: 'đã ghi không bù', cls: 'text-slate-500' }, chua: { chu: 'chưa bù', cls: 'font-semibold text-rose-700' },
}
function KhoiBuoi({ buoi, nuaTuan }: { buoi: BuoiHoSo[]; nuaTuan: string }) {
  const gan = buoi.filter((b) => b.gan), truoc = buoi.filter((b) => !b.gan)   // DB đã gắn cờ `gan` cho từng buổi; ở đây chỉ chia 2 khối để hiện
  const ngan = (t: string) => <div className="mb-0.5 mt-1.5 rounded-md bg-slate-50 px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wide text-slate-400">{t}</div>
  return (
    <The>
      <Tieu phu="mới nhất ở trên">Từng buổi học</Tieu>
      {buoi.length === 0 ? <p className="text-[13px] text-slate-400">Không có buổi học nào trong cửa sổ đang xem.</p> : <>
        <div className={`${LUOI_BUOI} border-b border-slate-200 px-0.5 pb-1.5 text-[10.5px] font-bold uppercase tracking-wide text-slate-400`}>
          <div>Buổi</div><div>Điểm danh</div><div>ET</div><div>BTVN</div>
        </div>
        {gan.length > 0 && ngan(`${nuaTuan} gần đây`)}
        {gan.map((b) => <DongBuoi key={b.id} b={b} />)}
        {truoc.length > 0 && ngan(`${nuaTuan} trước đó`)}
        {truoc.map((b) => <DongBuoi key={b.id} b={b} />)}
      </>}
    </The>
  )
}
function DongBuoi({ b }: { b: BuoiHoSo }) {
  const vang = b.diem_danh === 'vang' || b.diem_danh === 'vang_phep'
  const nop = b.nop ? TEN_NOP[b.nop] : null
  const btPhu = [b.bt_pct != null && `đúng ${b.bt_pct}%`, b.thai_do && TEN_THAI_DO[b.thai_do]].filter(Boolean).join(' · ')
  return (
    <div className={`${LUOI_BUOI} border-b border-slate-100 px-0.5 py-1.5 last:border-b-0`}>
      <div><b className="block text-[13px] text-slate-800">{ddmmVN(b.ngay)}</b><small className="block text-[10.5px] text-slate-400">{thuCuaNgay(b.ngay)}</small></div>
      {vang ? (
        <div className="col-span-3">
          <Pill k="ro">{b.diem_danh === 'vang' ? 'Vắng không phép' : 'Vắng có phép'}</Pill>
          {b.bu && <span className={`ml-1.5 text-[12px] ${TEN_BU[b.bu].cls}`}>{TEN_BU[b.bu].chu}</span>}
        </div>
      ) : <>
        <div>{b.diem_danh === 'co_mat' ? <Pill k="ok">Có mặt</Pill> : <Pill k="xam">Chưa ghi</Pill>}</div>
        <div title={b.et_hang != null ? `Hạng ${b.et_hang}/${b.et_n} trong lớp buổi đó` : undefined}>
          {b.et == null ? <span className="text-slate-300">—</span> : <>
            <b className={`block text-[14px] leading-tight ${MAU[mucCuaPct(b.et)].chu}`}>{b.et}%</b>
            <small className="block text-[11px] text-slate-400">lớp {b.et_lop}%</small>
          </>}
        </div>
        <div>
          {nop ? <Pill k={nop.k}>{nop.chu}</Pill> : <span className="text-slate-300">—</span>}
          {btPhu && <small className="block text-[11px] text-slate-400">{btPhu}</small>}
        </div>
      </>}
      {b.noi_dung && <div className="col-span-3 col-start-2 text-[11.5px] text-slate-500">{b.noi_dung}</div>}
    </div>
  )
}

// ── ⑤ BỔ TRỢ: trạng thái hiện tại + các ca 2 tuần (tuần trước + tuần này) ──
function KhoiBoTro({ x }: { x: HoSoHocTap }) {
  const h = x.bt.hien_tai
  const tt = h ? NHAN_TT[h.tt] : null
  return (
    <The className="overflow-x-auto">
      <Tieu phu="tuần trước + tuần này">Bổ trợ</Tieu>
      <div className={`mb-2.5 rounded-xl px-3 py-2 text-[13px] ${h ? 'bg-indigo-50 text-indigo-900' : 'bg-slate-50 text-slate-500'}`}>
        {h && tt ? <>
          <b className="font-semibold">Hiện tại:</b> {h.muc ? `L${h.muc} · ` : ''}{tt.t.toLowerCase()}
          {h.gui_at ? ` · gửi ${ddmmVN(h.gui_at.slice(0, 10))}` : ''}{h.ca_ngay ? ` · ca kế tiếp ${ddmmVN(h.ca_ngay)}` : ''}{h.tt === 'dang_bo_tro' && !h.ca_ngay ? ' · chưa có ca được xếp từ hôm nay' : ''}
        </> : 'Hiện không có đề xuất hay lượt bổ trợ nào đang mở.'}
      </div>
      <OLichSuBoTro ds={x.bt.ca} />
    </The>
  )
}

// ── ⑥ MT theo tháng (≤3 tháng có điểm gần nhất) + thi trường ──
const TEN_DOT: Record<string, string> = { giua_ky_1: 'Giữa kì I', cuoi_ky_1: 'Cuối kì I', giua_ky_2: 'Giữa kì II', cuoi_ky_2: 'Cuối kì II' }
function KhoiMT({ x }: { x: HoSoHocTap }) {
  return (
    <The>
      <Tieu phu="điểm · hạng trong khối">MT theo tháng</Tieu>
      {x.mt.length === 0 ? <p className="text-[13px] text-slate-400">Chưa có điểm MT trong 4 tháng gần đây.</p> : x.mt.map((m) => (
        <div key={m.ym} className="flex items-baseline gap-2.5 border-b border-slate-100 py-1.5 last:border-b-0" title={`Kì MT từ 25/${m.ym.slice(5)} đến mùng 10 tháng sau`}>
          <span className="w-[62px] shrink-0 text-[13px] text-slate-500">{thangCuaYm(m.ym)}</span>
          <b className="w-11 shrink-0 text-[20px] font-bold text-slate-800">{so(m.diem)}</b>
          <span className="text-[12.5px] text-slate-500">
            hạng {m.hang}/{m.tong}
            {m.co_ban != null && ` · cơ bản ${so(m.co_ban)}${m.khung_cb != null ? `/${so(m.khung_cb)}` : ''}`}
            {m.nang_cao != null && m.khung_nc != null && ` · nâng cao ${so(m.nang_cao)}/${so(m.khung_nc)}`}
          </span>
        </div>
      ))}
      {x.truong.length > 0 && (
        <div className="mt-2 text-[12.5px] text-slate-500">
          Thi trường: {x.truong.map((t, i) => <span key={i}>{i > 0 && ' · '}{(t.dot && TEN_DOT[t.dot]) || t.ten || 'Kì thi'} <b className="text-slate-800">{so(t.diem)}</b></span>)}
        </div>
      )}
    </The>
  )
}
