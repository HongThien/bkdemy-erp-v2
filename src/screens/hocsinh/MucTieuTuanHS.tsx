// ============================================================================
// MucTieuTuanHS — "Mục tiêu tuần" của em (spec-muc-tieu-tuan.md §9.1–9.2, Thùy chốt 12–13/11).
//   · Đầu màn: Tiến độ mục tiêu tuần (vạch đầu tuần + cờ đích) · Việc của con x/y · Xếp hạng tiến độ (bấm ⇒ top 20 toàn trung tâm).
//   · Cột trái: Phần 1 Bài trên lớp (buổi thuộc tuần — lùi một buổi, 17/11 tối) + Phần 2 Ôn tập — mỗi dòng nhóm GỌN (tên · ▲/▼ · % · cờ ở mục tiêu tuần); bấm mới mở
//     danh sách DẠNG của nhóm trong tuần — bấm dạng ⇒ màn dạng của Học từ đầu (Đọc lý thuyết · Luyện tập · Test; Thùy 16/11).
//     Nhóm chưa thấy dạng nào (giáo trình chưa lên hệ) ⇒ nút chung Xem lại bài trên lớp · Luyện tập.
//   · Cột phải: Việc của con tuần này (Đã làm / Sắp tới / Tự luyện không bắt buộc), nhãn Tốt · Tạm ổn · Chưa tốt.
//   · TỔNG KẾT TUẦN TỰ ĐỘNG (Thùy 08/12, spec-van-hanh-tuan §4.0): 00:00 thứ Hai máy chốt sổ cho mọi em. Lớp chưa công bố tuần mới ⇒ màn hiện
//     TỜ TỔNG KẾT tuần trước (fn_mtt_cua_toi kèm sẵn tk_to — cùng lượt gọi); lớp đã công bố ⇒ thêm một dòng dẫn tới tổng kết tuần trước.
//     Tuần trước chưa có sổ ⇒ "thầy cô đang soạn" như cũ. "Các tuần trước" = sổ chốt (trend).
// Mọi con số từ DB (fn_mtt_cua_toi · fn_mtt_top · fn_mtt_cac_tuan — mig 202611131000). Khung/màu theo style (design/STYLE-HS.md).
// ============================================================================
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { ManHS, DauTrangHS, TheHS, NutHS, NhanHS, NhomHS, TrongHS, MAU, THE, HEAD } from './skin/KhungHS'
import { monCuaHS } from '../../lib/tuluyen'
import { htdLoTrinh, type DangHTD } from '../../lib/hoctudau'
import { mauDocMon } from './skin/registry'

// Thùy 13/11: "UI để nền trắng cho dễ nhìn, đừng để nền tối" — màn này là màn ĐỌC (design/STYLE-HS.md §Menu vs màn riêng):
// mọi style đều dùng bảng màu đọc nền sáng (--sk-doc-*, registry DOC_MAC_DINH / Skin.doc) + màu nhấn theo MÔN (mauDocMon).
// Đè biến --sk-* trong phạm vi màn ⇒ ManHS/TheHS/NutHS/MAU bên trong tự ra nền trắng, không gõ màu tay.
function NenSang({ mon, children }: { mon: string | null; children: ReactNode }) {
  const m = mauDocMon(mon)
  const bien = {
    '--sk-nen-trong': 'var(--sk-doc-nen)', '--sk-bg': 'var(--sk-doc-nen)', '--sk-surface': 'var(--sk-doc-giay)', '--sk-surface2': 'var(--sk-doc-vd)',
    '--sk-ink': 'var(--sk-doc-ink)', '--sk-muted': 'var(--sk-doc-muted)', '--sk-line': 'var(--sk-doc-line)',
    '--sk-acc': m.acc, '--sk-acc-ink': 'var(--sk-doc-giay)',
    '--sk-card-border': '1px solid var(--sk-doc-line)', '--sk-card-left': '1px solid var(--sk-doc-line)', '--sk-card-shadow': 'var(--sk-doc-bong)',
    '--sk-card-clip': 'none', '--sk-blur': 'none', '--sk-chu-bong': 'none',
    '--sk-font': 'var(--sk-doc-font)', '--sk-font-head': 'var(--sk-doc-font)', '--sk-head-case': 'none', '--sk-head-track': 'normal',
  } as CSSProperties
  return <div style={bien}>{children}</div>
}
import { TenCT } from '../kho/ui'
import {
  mttCuaToi, mttTop, mttCacTuan, mttViecDang, laChuaChot, tenTuan, thuNgay, ngayNgan, gioPhut, nhanChenh, nhanHoc, congNgay,
  NHAN_MUC, NHAN_TT, TEN_VIEC,
  type MttKetQua, type MttTo, type MttNhom, type MttViec, type MttViecDang, type MttTop, type MttTuanCu, type MucDanhGia,
} from '../../lib/mucTieuTuan'

// nền nhạt NGỮ NGHĨA, trong suốt ⇒ đọc được trên skin sáng lẫn tối (y khuôn ThongTinHocTap)
const NEN = { dung: 'rgba(34,160,107,0.16)', sai: 'rgba(229,72,77,0.16)', canhBao: 'rgba(224,144,30,0.16)' }
const mauPct = (p: number | null) => (p == null ? MAU.muted : p >= 80 ? MAU.dung : p >= 50 ? MAU.canhBao : MAU.sai)
const mauMuc = (m: MucDanhGia | null) => (m === 'tot' ? MAU.dung : m === 'tam_on' ? MAU.canhBao : m === 'chua_tot' ? MAU.sai : MAU.muted)
const nenMuc = (m: MucDanhGia | null) => (m === 'tot' ? NEN.dung : m === 'tam_on' ? NEN.canhBao : m === 'chua_tot' ? NEN.sai : MAU.surface2)
const mauChenh = (h?: string) => (h === 'len' ? MAU.dung : h === 'xuong' ? MAU.sai : MAU.muted)

export type DichMoMTT = 'bai_tren_lop' | 'luyen_tap' | { mon: string; ma_dang: string; ten_dang: string }

// nhớ tờ + nhóm đang mở tới F5 — đi sang màn dạng rồi quay lại thì đứng đúng chỗ cũ, không chớp trắng (CLAUDE.md §2)
const NHO: { mon: string | null; kq: MttKetQua | undefined; mo: string | null; tk: MttTo | null } = { mon: null, kq: undefined, mo: null, tk: null }

// Ô "Mục tiêu tuần" ở Home: tờ của MÔN đang chọn (một tờ = một môn); chưa chọn môn thì hỏi môn của em
export function MucTieuTuanTheoMon({ mon, onBack, onMo }: { mon: string | null; onBack: () => void; onMo?: (d: DichMoMTT) => void }) {
  const [m, setM] = useState<string | null | undefined>(mon ?? undefined)
  useEffect(() => { if (mon) { setM(mon); return } let a = true; monCuaHS().then((x) => a && setM(x)).catch(() => a && setM(null)); return () => { a = false } }, [mon])
  if (m === undefined) return <NenSang mon={null}><ManHS><DauTrangHS tieuDe="Mục tiêu tuần này" onBack={onBack} /><TrongHS>Đang tải…</TrongHS></ManHS></NenSang>
  if (m === null) return <NenSang mon={null}><ManHS><DauTrangHS tieuDe="Mục tiêu tuần này" onBack={onBack} /><TrongHS>Em chưa có lớp nào.</TrongHS></ManHS></NenSang>
  return <MucTieuTuanHS mon={m} onBack={onBack} onMo={onMo} />
}

export default function MucTieuTuanHS({ mon, onBack, onMo }: { mon: string; onBack: () => void; onMo?: (dich: DichMoMTT) => void }) {
  const [man, setMan] = useState<'tuan' | 'cac_tuan' | 'tong_ket'>('tuan')
  const [kq, setKq] = useState<MttKetQua | undefined>(NHO.mon === mon ? NHO.kq : undefined)
  const [loi, setLoi] = useState<string | null>(null)
  const [moTop, setMoTop] = useState(false)
  // tờ tổng kết tuần trước của lớp ĐÃ công bố: bấm dòng "Tổng kết tuần trước" mới gọi (bấm đến đâu gọi đến đấy), nhớ tới F5
  const [tkTo, setTkTo] = useState<MttTo | null | undefined>(NHO.mon === mon ? NHO.tk : undefined)
  const [tkLoi, setTkLoi] = useState(false)
  const moTongKet = (tuan: string) => {
    setMan('tong_ket'); setTkLoi(false)
    if (NHO.tk && NHO.mon === mon && NHO.tk.tuan === tuan) { setTkTo(NHO.tk); return }
    setTkTo(undefined)
    mttCuaToi(mon, tuan).then((r) => { const t = r && !laChuaChot(r) ? r : null; NHO.tk = t; setTkTo(t) }).catch(() => setTkLoi(true))
  }
  useEffect(() => {
    let alive = true
    if (NHO.mon !== mon) { setKq(undefined); NHO.mo = null; NHO.tk = null; setTkTo(undefined); setMan('tuan') }   // đổi môn = đổi ngữ cảnh ⇒ tải lại; về lại cùng môn ⇒ giữ tờ cũ, làm mới nền
    setLoi(null)
    mttCuaToi(mon).then((r) => { if (alive) { NHO.mon = mon; NHO.kq = r; setKq(r) } }).catch((e) => alive && setLoi(String(e?.message ?? e)))
    return () => { alive = false }
  }, [mon])

  if (man === 'cac_tuan') return <NenSang mon={mon}><CacTuanHS mon={mon} onBack={() => setMan('tuan')} /></NenSang>
  const to = kq && !laChuaChot(kq) ? kq : null
  // lớp chưa công bố tuần mới ⇒ hiện tờ tổng kết tuần trước (đã về cùng lượt gọi)
  const tkSan = kq && laChuaChot(kq) ? (kq.tk_to ?? null) : null
  if (man === 'tong_ket') return (
    <NenSang mon={mon}><ManHS>
      <DauTrangHS tieuDe="Tổng kết tuần" onBack={() => setMan('tuan')} theoMon
        phu={tkTo ? `Tuần ${tenTuan(tkTo.tuan, tkTo.den_ngay)}${tkTo.hs.lop ? ` · Lớp ${tkTo.hs.lop}` : ''}` : undefined} />
      {tkLoi && <TrongHS>Không tải được tổng kết tuần.</TrongHS>}
      {tkTo === undefined && !tkLoi && <TrongHS>Đang tải…</TrongHS>}
      {tkTo === null && <TrongHS>Tuần này chưa có tổng kết.</TrongHS>}
      {tkTo && <ToTuan to={tkTo} tongKet onTop={() => setMoTop(true)} onMo={onMo} />}
      {moTop && tkTo && <BangTop mon={mon} toi={tkTo} tuan={tkTo.tuan} onDong={() => setMoTop(false)} />}
    </ManHS></NenSang>
  )
  return (
    <NenSang mon={mon}><ManHS>
      <DauTrangHS tieuDe={tkSan ? 'Tổng kết tuần trước' : 'Mục tiêu tuần này'} onBack={onBack} theoMon
        phu={to ? `Tuần ${tenTuan(to.tuan, to.den_ngay)}${to.hs.lop ? ` · Lớp ${to.hs.lop}` : ''}`
          : tkSan ? `Tuần ${tenTuan(tkSan.tuan, tkSan.den_ngay)}${tkSan.hs.lop ? ` · Lớp ${tkSan.hs.lop}` : ''}` : undefined}
        phai={<NutHS phu onClick={() => setMan('cac_tuan')} className="!h-10 !px-3 !text-[14px]">Các tuần trước</NutHS>} />
      {loi && <TrongHS>Không tải được mục tiêu tuần. {loi}</TrongHS>}
      {kq === undefined && !loi && <TrongHS>Đang tải…</TrongHS>}
      {kq === null && <TrongHS>Em chưa có lớp môn {mon} trong tuần này.</TrongHS>}
      {/* Thùy 23/11: tuần có buổi KIỂM TRA THÁNG (đặt ở Giáo trình tuần) ⇒ báo ngay đầu tờ, kể cả khi mục tiêu tuần chưa công bố */}
      {kq && (kq.kiem_tra ?? []).map((k) => (
        <div key={k.ngay} className="px-4 py-3" style={{ background: NEN.canhBao, borderRadius: 'var(--sk-radius)', color: MAU.ink }}>
          <p className="text-[15.5px] font-bold" style={HEAD}>📝 Kiểm tra tháng (MT) — {thuNgay(k.ngay)}</p>
          <p className="mt-0.5 text-[13.5px]">Buổi này lớp {k.lop} làm bài kiểm tra tháng, không học bài mới. Em ôn lại các nhóm bài trong mục tiêu trước buổi kiểm tra.</p>
        </div>
      ))}
      {tkSan && <ToTuan to={tkSan} tongKet onTop={() => setMoTop(true)} onMo={onMo} />}
      {kq && laChuaChot(kq) && !tkSan && (
        <TheHS className="px-5 py-6 text-center">
          <p className="text-[18px] font-bold" style={{ ...HEAD, color: MAU.ink }}>Thầy cô đang soạn mục tiêu tuần</p>
          <p className="mt-1 text-[14.5px]" style={{ color: MAU.muted }}>Sau buổi họp chiều thứ Hai, mục tiêu tuần {ngayNgan(kq.tuan)} của em sẽ hiện ở đây. Em xem kết quả tuần trước ở “Các tuần trước”.</p>
        </TheHS>
      )}
      {to && <ToTuan to={to} onTop={() => setMoTop(true)} onMo={onMo} />}
      {/* lớp đã công bố tuần mới: một dòng dẫn tới tổng kết tuần trước (số do DB kèm sẵn — tk_truoc) */}
      {to?.tk_truoc && (
        <TheHS className="flex items-center gap-3 px-4 py-3" onClick={() => moTongKet(to.tk_truoc!.tuan)}>
          <span className="min-w-0 flex-1 text-[14.5px]" style={{ color: MAU.ink }}>
            <b>Tổng kết tuần trước</b> ({tenTuan(to.tk_truoc.tuan, to.tk_truoc.den_ngay)}):{' '}
            {to.tk_truoc.tien_do == null ? 'chưa có tiến độ' : `tiến độ ${Math.round(to.tk_truoc.tien_do)}%`}
            {to.tk_truoc.nhom_tong > 0 ? ` · ${to.tk_truoc.nhom_dat}/${to.tk_truoc.nhom_tong} nhóm đạt` : ''}
            {` · ${to.tk_truoc.viec_xong}/${to.tk_truoc.viec_tong} việc`}{to.tk_truoc.hang ? ` · hạng #${to.tk_truoc.hang}` : ''}
          </span>
          <span className="text-[18px]" style={{ color: MAU.muted }}>›</span>
        </TheHS>
      )}
      {moTop && <BangTop mon={mon} toi={to ?? tkSan} tuan={tkSan?.tuan} onDong={() => setMoTop(false)} />}
    </ManHS></NenSang>
  )
}

// ── tờ tuần ─────────────────────────────────────────────────────────────────
// tongKet = tờ tổng kết tuần đã chốt: không có "Sắp tới", không có dòng "tính vào tuần sau" / "đang xếp hàng", ghi mốc chốt
function ToTuan({ to, onTop, onMo, tongKet }: { to: MttTo; onTop: () => void; onMo?: (d: DichMoMTT) => void; tongKet?: boolean }) {
  const [mo, setMoS] = useState<string | null>(NHO.mo)
  const setMo = (x: string | null) => { NHO.mo = x; setMoS(x) }
  const p1 = to.nhom.filter((n) => n.phan === 1)
  const p2 = to.nhom.filter((n) => n.phan === 2)
  const daLam = to.viec.filter((v) => v.tt !== 'sap_toi')
  const sapToi = to.viec.filter((v) => v.tt === 'sap_toi')
  const khongNhom = !!tongKet && to.nhom.length === 0   // môn chưa có nhóm bài: tờ tổng kết chỉ có hoạt động + điểm
  return (
    <>
      <div className={khongNhom ? 'grid gap-3' : 'grid gap-3 md:grid-cols-[1.5fr_1fr_1fr]'}>
        {!khongNhom && <TheHS className="p-4">
          <div className="flex items-baseline gap-2">
            <span className="flex-1 text-[13px] font-bold uppercase tracking-wide" style={{ color: MAU.muted }}>{tongKet ? 'Tiến độ tuần' : 'Tiến độ mục tiêu tuần'}</span>
            {to.tien_do_d != null && <span className="text-[13px] font-bold" style={{ color: to.tien_do_d > 0 ? MAU.dung : to.tien_do_d < 0 ? MAU.sai : MAU.muted }}>
              {to.tien_do_d > 0 ? '▲' : to.tien_do_d < 0 ? '▼' : '='} {Math.abs(to.tien_do_d)} so với đầu tuần</span>}
          </div>
          <div className="mt-1 flex items-center gap-3">
            <span className="w-[84px] text-[32px] font-extrabold leading-none" style={{ ...HEAD, color: MAU.ink }}>{to.tien_do == null ? '—' : `${Math.round(to.tien_do)}%`}</span>
            <ThanhTong p={to.tien_do} dau={to.tien_do_dau} />
          </div>
          {to.tien_do == null && <p className="mt-1 text-[12.5px]" style={{ color: MAU.muted }}>{tongKet ? 'Tuần này không có nhóm bài nào được đo.' : 'Có số sau lần đo đầu tiên của tuần.'}</p>}
          {tongKet && to.nhom_tong != null && to.nhom_tong > 0 && <p className="mt-1 text-[12.5px]" style={{ color: MAU.muted }}>{to.nhom_dat ?? 0}/{to.nhom_tong} nhóm bài đạt mục tiêu tuần</p>}
        </TheHS>}
        <TheHS className="p-4">
          <span className="text-[13px] font-bold uppercase tracking-wide" style={{ color: MAU.muted }}>Việc của con</span>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-[32px] font-extrabold leading-none" style={{ ...HEAD, color: MAU.ink }}>{to.viec_xong}</span>
            <span className="text-[16px]" style={{ color: MAU.muted }}>/ {to.viec_tong} việc đã làm</span>
          </div>
          <p className="mt-1 text-[12.5px]" style={{ color: MAU.muted }}>{tongKet ? 'Tự luyện không tính vào đây' : `Còn ${sapToi.length} việc sắp tới · tự luyện không tính vào đây`}</p>
        </TheHS>
        {!khongNhom && <TheHS className="p-4" onClick={onTop}>
          <span className="text-[13px] font-bold uppercase tracking-wide" style={{ color: MAU.muted }}>Xếp hạng tiến độ</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-[32px] font-extrabold leading-none" style={{ ...HEAD, color: MAU.acc }}>{to.hang ? `#${to.hang}` : '—'}</span>
            {to.hang_doi != null && to.hang_doi !== 0 && <span className="text-[13px] font-bold" style={{ color: to.hang_doi > 0 ? MAU.dung : MAU.sai }}>{to.hang_doi > 0 ? `lên ${to.hang_doi} bậc` : `xuống ${-to.hang_doi} bậc`}</span>}
            <span className="ml-auto text-[18px]" style={{ color: MAU.muted }}>›</span>
          </div>
          <p className="mt-1 text-[12.5px]" style={{ color: MAU.muted }}>{to.so_hs ? `Trên ${to.so_hs} bạn · ` : ''}toàn trung tâm, mọi khối · bấm xem top 20</p>
        </TheHS>}
      </div>

      <div className={khongNhom ? 'grid items-start gap-4' : 'grid items-start gap-4 lg:grid-cols-[1.45fr_1fr]'}>
        {!khongNhom && <div className="flex flex-col gap-3">
          <Phan ten="Trên lớp" phu={`${p1.length} nhóm bài`} rong="Tuần này chưa có bài trên lớp.">
            {p1.map((n) => <DongNhom key={n.ma} n={n} mo={mo === n.ma} onBam={() => setMo(mo === n.ma ? null : n.ma)} onMo={onMo} mon={to.mon} />)}
            {to.sap_hoc && !tongKet && (
              <p className="px-1 text-[13px]" style={{ color: MAU.muted }}>
                Bài {thuNgay(to.sap_hoc.ngay)}{to.sap_hoc.nhom.length ? ` (${to.sap_hoc.nhom.join(' · ')})` : ''}: tính vào mục tiêu tuần sau — bài về nhà được chấm trước buổi học kế tiếp.
              </p>
            )}
          </Phan>
          <Phan ten="Ôn tập" phu={`${p2.length} nhóm bài`} rong="Tuần này em không có nhóm ôn tập.">
            {p2.map((n) => <DongNhom key={n.ma} n={n} mo={mo === n.ma} onBam={() => setMo(mo === n.ma ? null : n.ma)} onMo={onMo} mon={to.mon}
              kiemTra={to.viec.filter((v) => v.loai === 'sau_gio' || v.loai === 'bo_tro')} />)}
          </Phan>
          {to.xep_hang_cho.length > 0 && !tongKet && (
            <TheHS className="px-4 py-3">
              <p className="text-[14px] font-bold" style={{ color: MAU.ink }}>Đang xếp hàng: {to.xep_hang_cho.length} nhóm</p>
              <p className="mt-0.5 text-[13px]" style={{ color: MAU.muted }}>{to.xep_hang_cho.map((x) => x.ten).join(' · ')} — vào kế hoạch các tuần sau.</p>
            </TheHS>
          )}
        </div>}

        <TheHS className="p-4">
          <div className="flex items-baseline gap-2">
            <span className="flex-1 text-[17px] font-bold" style={{ ...HEAD, color: MAU.ink }}>{tongKet ? 'Hoạt động trong tuần' : 'Hoạt động tuần này'}</span>
            <span className="text-[13px]" style={{ color: MAU.muted }}>{to.viec_xong}/{to.viec_tong} đã làm</span>
          </div>
          {to.viec.length === 0 && <p className="mt-2 text-[14px]" style={{ color: MAU.muted }}>{tongKet ? 'Tuần này không có việc nào.' : 'Tuần này chưa có việc nào.'}</p>}
          {daLam.length > 0 && <><NhomHS>Đã làm</NhomHS><div className="mt-1 flex flex-col gap-1.5">{daLam.map((v) => <DongViec key={v.loai + v.buoi_id} v={v} hsId={to.hs.id} mon={to.mon} />)}</div></>}
          {sapToi.length > 0 && <><NhomHS>{tongKet ? 'Chưa tới hạn lúc chốt' : 'Sắp tới'}</NhomHS><div className="mt-1 flex flex-col gap-1.5">{sapToi.map((v) => <DongViec key={v.loai + v.buoi_id} v={v} hsId={to.hs.id} mon={to.mon} />)}</div></>}
          <NhomHS>Tự luyện trên app · không bắt buộc</NhomHS>
          <div className="mt-1 flex items-center gap-3 px-3 py-2" style={{ background: MAU.surface2, borderRadius: 'var(--sk-radius)' }}>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center text-[14px] font-bold" style={{ borderRadius: 'var(--sk-radius-pill)', background: MAU.surface, color: MAU.muted }}>•</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14.5px] font-bold" style={{ color: MAU.ink }}>{to.tu_luyen.so_cau > 0 ? `${to.tu_luyen.so_cau} câu · ${to.tu_luyen.so_luot} lượt` : 'Chưa luyện câu nào'}</span>
              {to.tu_luyen.nhom.length > 0 && <span className="block text-[12.5px]" style={{ color: MAU.muted }}>{to.tu_luyen.nhom.join(' · ')}</span>}
            </span>
            {to.tu_luyen.pct != null && <span className="text-[14px] font-bold" style={{ color: MAU.ink }}>đúng {to.tu_luyen.pct}%</span>}
          </div>
          {tongKet ? <p className="mt-3 text-[11.5px]" style={{ color: MAU.muted }}>Chốt 00:00 {thuNgay(congNgay(to.tuan, 7))} · không sửa sau khi chốt</p>
            : to.so_tinh_at && <p className="mt-3 text-[11.5px]" style={{ color: MAU.muted }}>Số cập nhật lúc {gioPhut(to.so_tinh_at)}</p>}
        </TheHS>
      </div>
    </>
  )
}

function Phan({ ten, phu, rong, children }: { ten: string; phu: string; rong: string; children: ReactNode[] }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline gap-2">
        <span className="text-[17px] font-bold" style={{ ...HEAD, color: MAU.ink, textShadow: '0 1px 8px var(--sk-bg)' }}>{ten}</span>
        <span className="text-[13px]" style={{ color: MAU.muted }}>{phu}</span>
      </div>
      {children.length === 0 ? <TheHS className="px-4 py-3"><span className="text-[14px]" style={{ color: MAU.muted }}>{rong}</span></TheHS> : children}
    </div>
  )
}

// thanh tiến độ tổng (đầy thanh = đạt hết mục tiêu tuần) — Thùy 18/11: mọi vạch nằm TRONG thanh, bỏ que + cờ nhô ra; vạch đứt = đầu tuần
function ThanhTong({ p, dau }: { p: number | null; dau: number | null }) {
  return (
    <div className="relative h-[19px] flex-1 overflow-hidden" style={{ background: MAU.surface2, borderRadius: 'var(--sk-radius-pill)' }} aria-label={p == null ? 'Chưa có số' : `Tiến độ ${Math.round(p)}%`} role="img">
      <div className="h-full" style={{ width: `${Math.max(0, Math.min(100, p ?? 0))}%`, background: MAU.acc, borderRadius: 'var(--sk-radius-pill)' }} />
      {dau != null && p != null && <div className="absolute inset-y-0" style={{ left: `${Math.min(100, dau)}%`, borderLeft: `1.5px dashed ${MAU.muted}` }} title={`Đầu tuần ${Math.round(dau)}%`} />}
    </div>
  )
}

// dòng nhóm GỌN — vạch mục tiêu TUẦN trong thanh (số dưới vạch) + vạch mảnh "đích 80%" trong thanh khi mục tiêu tuần còn thấp hơn
// tình trạng từng dạng = lộ trình Học từ đầu của chính em (htd_lo_trinh) — chỉ đọc khi mở chi tiết 1 nhóm có dạng, nhớ theo môn
const NHO_LO_TRINH: Record<string, Map<string, DangHTD>> = {}
function useTinhTrangDang(mon: string, can: boolean) {
  const [m, setM] = useState<Map<string, DangHTD> | null>(NHO_LO_TRINH[mon] ?? null)
  useEffect(() => {
    if (!can || NHO_LO_TRINH[mon]) { if (NHO_LO_TRINH[mon]) setM(NHO_LO_TRINH[mon]); return }
    let alive = true
    htdLoTrinh(mon).then((ds) => { const x = new Map(ds.map((d) => [d.ma_dang, d])); NHO_LO_TRINH[mon] = x; if (alive) setM(x) }).catch(() => {})
    return () => { alive = false }
  }, [mon, can])
  return m
}
const tinhTrangDang = (d?: DangHTD): { chu: string; mau: string } =>
  !d ? { chu: 'Chưa học', mau: MAU.muted }
  : d.xong ? { chu: '✓ Đã xong', mau: MAU.dung }
  : !d.mo ? { chu: '🔒 Chưa mở', mau: MAU.muted }
  : d.doc_ly_thuyet ? { chu: 'Đang luyện', mau: MAU.canhBao }
  : { chu: 'Chưa học', mau: MAU.muted }

function DongNhom({ n, mo, onBam, onMo, mon, kiemTra }: { n: MttNhom; mo: boolean; onBam: () => void; onMo?: (d: DichMoMTT) => void; mon: string; kiemTra?: MttViec[] }) {
  const c = nhanChenh(n.p, n.d)
  const tt = useTinhTrangDang(mon, mo && (n.dang?.length ?? 0) > 0)
  const mt = n.mt
  return (
    <div style={THE} className="overflow-hidden">
      <button onClick={onBam} className="w-full px-4 pb-1.5 pt-3 text-left" aria-expanded={mo} aria-label={`Mở chi tiết nhóm ${n.ten}`}>
        <div className="flex items-center gap-2.5">
          <span className="min-w-0 flex-1 text-[15.5px] font-bold" style={{ color: MAU.ink }}>
            <TenCT ten={n.ten} />{n.phan === 1 && nhanHoc(n.ngay_hoc) && <span className="ml-1.5 text-[12.5px] font-semibold" style={{ color: MAU.muted }}>· {nhanHoc(n.ngay_hoc)}</span>}
          </span>
          {c && <span className="text-[12.5px] font-bold" style={{ color: mauChenh(c.huong) }}>{c.chu}</span>}
          <span className="text-[18px] font-extrabold" style={{ color: mauPct(n.p) }}>{n.p == null ? 'Chưa đo' : `${n.p}%`}</span>
          {/* nhãn = Đạt / Chưa đạt MỤC TIÊU TUẦN (Thùy 17/11 khuya) — cờ dat_mt do DB tính sẵn, cùng điều kiện với tiến độ */}
          {n.p != null && n.dat_mt != null && (
            <span className="px-2 py-0.5 text-[12.5px] font-bold" style={{ background: n.dat_mt ? NEN.dung : NEN.canhBao, color: n.dat_mt ? MAU.dung : MAU.canhBao, borderRadius: 'var(--sk-radius-pill)' }} title="So với mục tiêu tuần">{n.dat_mt ? 'Đạt' : 'Chưa đạt'}</span>
          )}
          <span className="text-[14px]" style={{ color: MAU.muted, transform: mo ? 'rotate(180deg)' : 'none' }}>⌄</span>
        </div>
        <div className="relative mt-1 h-[38px]">
          {/* Thùy 18/11: thanh dày hơn ~20% (8 → 10 px), vạch mục tiêu nằm TRONG thanh (màu nhấn của style, viền màu mặt thẻ) */}
          <div className="absolute left-0 right-0 top-[14px] h-[10px] overflow-hidden" style={{ background: MAU.surface2, borderRadius: 'var(--sk-radius-pill)' }}>
            <div className="h-full" style={{ width: `${n.p ?? 0}%`, background: mauPct(n.p), borderRadius: 'var(--sk-radius-pill)' }} />
          </div>
          {n.p != null && n.p_dau != null && <div className="absolute top-[14px] h-[10px]" style={{ left: `${n.p_dau}%`, borderLeft: `1.5px dashed ${MAU.muted}` }} title={`Đầu tuần ${n.p_dau}%`} />}
          {mt != null && mt < n.dich && <>
            <div className="absolute top-[14px] h-[10px]" style={{ left: `${n.dich}%`, borderLeft: `1.5px solid ${MAU.muted}` }} />
            <span className="absolute top-0 text-[10px] font-semibold" style={{ left: `calc(${n.dich}% + 5px)`, color: MAU.muted }}>đích {n.dich}%</span>
          </>}
          {mt != null && <>
            <div className="absolute top-[14px] h-[10px] w-[4px] -translate-x-1/2" style={{ left: `${mt}%`, background: MAU.acc, boxShadow: `0 0 0 1.5px ${MAU.surface}`, borderRadius: 2 }} title={`Mục tiêu tuần ${mt}%`} />
            <span className="absolute top-[25px] -translate-x-1/2 text-[11px] font-bold" style={{ left: `${mt}%`, color: MAU.ink }}>{mt}%</span>
          </>}
        </div>
      </button>
      {mo && (
        <div className="flex flex-col gap-2.5 px-4 pb-4 pt-2.5" style={{ borderTop: `1px solid ${MAU.line}`, background: MAU.surface2 }}>
          <p className="text-[13.5px]" style={{ color: MAU.ink }}>
            {mt != null ? `Tuần này có ${n.k} lần đo. Làm Tốt cả ${n.k} lần thì nhóm lên ${mt}%.` : 'Tuần này nhóm này không có lần đo.'}
            {n.n != null ? ` Số hiện tại tính trên ${Math.min(n.n, 5)} lần gần nhất.` : ' Nhóm này chưa có lần đo nào.'}
            {n.mt != null && n.mt < n.dich ? ` Đích của cả đợt là ${n.dich}%.` : ''}
          </p>
          {kiemTra && kiemTra.length > 0 && kiemTra.map((v) => (
            <div key={v.buoi_id} className="px-3 py-2 text-[13.5px] font-bold" style={{ background: NEN.canhBao, borderRadius: 'var(--sk-radius)', color: MAU.ink }}>
              {TEN_VIEC[v.loai]}: {thuNgay(v.ngay)}{v.gio ? `, ${v.gio}` : ''}{v.phong ? ` · phòng ${v.phong}` : ''}
            </div>
          ))}
          {(n.dang?.length ?? 0) > 0 ? (
            <div className="flex flex-col gap-1.5">
              <p className="text-[12.5px] font-semibold" style={{ color: MAU.muted }}>Các dạng bài tuần này · bấm một dạng để học</p>
              {n.dang!.map((d) => {
                const t = tinhTrangDang(tt?.get(d.ma))
                return (
                  <button key={d.ma} onClick={() => onMo?.({ mon, ma_dang: d.ma, ten_dang: d.ten })}
                    className="flex items-center gap-2 px-3 py-2.5 text-left transition active:scale-[0.99]" style={{ ...THE, borderRadius: 'var(--sk-radius)' }}>
                    <span className="min-w-0 flex-1 truncate text-[14px] font-semibold" style={{ color: MAU.ink }} title={d.ten}><TenCT ten={d.ten} /></span>
                    <span className="shrink-0 text-[12px] font-bold" style={{ color: tt ? t.mau : MAU.muted }}>{tt ? t.chu : '…'}</span>
                    <span className="shrink-0 text-[13px] font-bold" style={{ color: MAU.acc }}>›</span>
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              <NutHS phu onClick={() => onMo?.('bai_tren_lop')} className="!text-[14px]">Xem lại bài trên lớp</NutHS>
              <NutHS onClick={() => onMo?.('luyen_tap')} className="!text-[14px]">Luyện tập</NutHS>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// dòng phụ GỌN như ERP (Thùy 17/11, áp app HS 19/11): KHÔNG liệt kê nhóm/dạng — chỉ nộp / hạn / giờ phòng
function moTaGon(v: MttViec): string {
  const x: (string | null | undefined)[] = []
  if (v.loai === 'btvn') x.push(v.tt === 'sap_toi' ? (v.han ? `hạn trước buổi ${thuNgay(v.han)}` : null) : v.tt === 'chua_nop' ? 'chưa nộp' : v.tt === 'cho_cham' ? 'đã nộp, đang chấm'
    : v.nop === 'nop_muon' ? 'nộp muộn' : v.nop === 'nop_dung_han' ? 'nộp đúng hạn' : null)
  if (v.loai === 'sau_gio' || v.loai === 'bo_tro') x.push(v.gio, v.phong ? `phòng ${v.phong}` : null)
  return x.filter(Boolean).join(' · ')
}

// 1 việc: dòng gọn + "Chi tiết" ⇒ bấm mới gọi kết quả TỪNG DẠNG của việc đó (fn_mtt_viec_dang — cùng hàm với ERP)
function DongViec({ v, hsId, mon }: { v: MttViec; hsId: string; mon: string }) {
  const [mo, setMo] = useState(false)
  const [ds, setDs] = useState<MttViecDang[] | null>(null)
  const [loi, setLoi] = useState(false)
  const coChiTiet = (v.loai === 'et' || v.loai === 'mt' || v.loai === 'btvn') && v.pct != null
  useEffect(() => {
    if (!mo || ds) return
    let alive = true
    setLoi(false)
    mttViecDang(hsId, mon, v.buoi_id, v.loai).then((r) => alive && setDs(r)).catch(() => alive && setLoi(true))
    return () => { alive = false }
  }, [mo]) // eslint-disable-line react-hooks/exhaustive-deps
  const xong = v.tt === 'xong' || v.tt === 'cho_cham'
  const phu = moTaGon(v)
  return (
    <div className="px-3 py-2" style={{ background: MAU.surface2, borderRadius: 'var(--sk-radius)' }}>
      <div className="flex items-center gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center text-[14px] font-bold"
          style={{ borderRadius: 'var(--sk-radius-pill)', background: xong ? NEN.dung : v.tt === 'sap_toi' ? MAU.surface : NEN.sai, color: xong ? MAU.dung : v.tt === 'sap_toi' ? MAU.muted : MAU.sai }} aria-hidden>
          {xong ? '✓' : v.tt === 'sap_toi' ? '○' : '!'}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[14.5px] font-bold" style={{ color: MAU.ink }}>{TEN_VIEC[v.loai]} · {thuNgay(v.ngay)}</span>
          {phu && <span className="block text-[12.5px]" style={{ color: MAU.muted }}>{phu}</span>}
          {v.ghi_chu && <span className="block text-[12.5px] font-semibold" style={{ color: v.tt === 'vang' ? MAU.sai : MAU.canhBao }}>{v.ghi_chu}</span>}
        </span>
        {coChiTiet && (
          <button onClick={() => setMo((x) => !x)} aria-expanded={mo} className="shrink-0 whitespace-nowrap px-1 py-1 text-[12.5px] font-bold" style={{ color: MAU.acc }}>{mo ? 'Ẩn ▴' : 'Chi tiết ▾'}</button>
        )}
        {v.pct != null && <span className="text-[15px] font-extrabold" style={{ color: MAU.ink }}>{v.pct}%</span>}
        {v.muc ? <span className="whitespace-nowrap px-2 py-0.5 text-[12px] font-bold" style={{ background: nenMuc(v.muc), color: mauMuc(v.muc), borderRadius: 'var(--sk-radius-pill)' }}>{NHAN_MUC[v.muc]}</span>
          : v.tt !== 'sap_toi' && v.tt !== 'xong' ? <NhanHS mau={v.tt === 'cho_cham' ? MAU.muted : MAU.sai}>{NHAN_TT[v.tt]}</NhanHS> : null}
      </div>
      {mo && (
        <div className="mt-2 overflow-hidden" style={{ background: MAU.surface, border: `1px solid ${MAU.line}`, borderRadius: 'var(--sk-radius)' }}>
          {loi && <p className="px-3 py-2 text-[12.5px]" style={{ color: MAU.sai }}>Không tải được chi tiết.</p>}
          {!ds && !loi && <p className="px-3 py-2 text-[12.5px]" style={{ color: MAU.muted }}>Đang tải…</p>}
          {ds && ds.length === 0 && <p className="px-3 py-2 text-[12.5px]" style={{ color: MAU.muted }}>Chưa có câu nào được chấm.</p>}
          {ds?.map((d, i) => (
            <div key={d.ma ?? '_'} className="flex items-center gap-2 px-3 py-1.5 text-[13px]" style={i > 0 ? { borderTop: `1px solid ${MAU.line}` } : undefined}>
              <span className="min-w-0 flex-1" style={{ color: d.ma ? MAU.ink : MAU.muted }}><TenCT ten={d.ten} /></span>
              <span className="shrink-0 text-[12px]" style={{ color: MAU.muted }}>{d.so_cau} câu</span>
              <span className="w-11 shrink-0 text-right font-extrabold" style={{ color: mauPct(d.pct) }}>{d.pct}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── top 20 toàn trung tâm ───────────────────────────────────────────────────
function BangTop({ mon, toi, tuan, onDong }: { mon: string; toi: MttTo | null; tuan?: string; onDong: () => void }) {
  const [top, setTop] = useState<MttTop | null | undefined>(undefined)
  useEffect(() => { let a = true; mttTop(mon, tuan).then((t) => a && setTop(t)).catch(() => a && setTop(null)); return () => { a = false } }, [mon, tuan])
  const ds = top?.ds ?? []
  const trongTop = !!toi?.hang && toi.hang <= 20
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(8,11,22,0.65)' }} onClick={onDong}>
      <div className="max-h-[90dvh] w-full max-w-[680px] overflow-y-auto p-5" style={THE} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <p className="text-[19px] font-bold" style={{ ...HEAD, color: MAU.ink }}>Top 20 tiến độ tuần{tuan ? ` ${ngayNgan(tuan)}` : ''} · toàn trung tâm</p>
            <p className="text-[12.5px]" style={{ color: MAU.muted }}>Môn {mon} · mọi khối · xếp theo tiến độ tới mục tiêu của từng bạn</p>
          </div>
          <NutHS phu onClick={onDong} className="!h-10 !px-3 !text-[14px]">Đóng</NutHS>
        </div>
        {top === undefined && <p className="mt-4 text-[14px]" style={{ color: MAU.muted }}>Đang tải…</p>}
        {top !== undefined && ds.length === 0 && <p className="mt-4 text-[14px]" style={{ color: MAU.muted }}>Bảng xếp hạng tuần này chưa có số.</p>}
        <div className="mt-3 grid gap-1.5 md:grid-flow-col md:grid-cols-2 md:grid-rows-10">
          {ds.map((r) => (
            <div key={r.hang + r.ten} className="flex items-center gap-2.5 px-3 py-2" style={{ background: MAU.surface2, borderRadius: 'var(--sk-radius)' }}>
              <span className="w-7 text-[14px] font-extrabold" style={{ color: r.hang <= 3 ? MAU.acc : MAU.muted }}>{r.hang}</span>
              <span className="min-w-0 flex-1 truncate text-[14px] font-semibold" style={{ color: MAU.ink }}>{r.ten}</span>
              <span className="text-[12px]" style={{ color: MAU.muted }}>{r.lop ?? ''}</span>
              <span className="w-10 text-right text-[14px] font-bold" style={{ color: MAU.ink }}>{r.tien_do}%</span>
            </div>
          ))}
        </div>
        {toi && !trongTop && (
          <div className="mt-3 flex items-center gap-2.5 px-3 py-2" style={{ border: `1.5px solid ${MAU.acc}`, borderRadius: 'var(--sk-radius)' }}>
            <span className="w-10 text-[14px] font-extrabold" style={{ color: MAU.acc }}>{toi.hang ? `#${toi.hang}` : '—'}</span>
            <span className="flex-1 text-[14px] font-bold" style={{ color: MAU.ink }}>Em · {toi.hs.ten}</span>
            <span className="text-[14px] font-bold" style={{ color: MAU.ink }}>{toi.tien_do == null ? '—' : `${Math.round(toi.tien_do)}%`}</span>
          </div>
        )}
      </div>
    </div>
  )
}

// ── các tuần đã chốt (trend) ────────────────────────────────────────────────
function CacTuanHS({ mon, onBack }: { mon: string; onBack: () => void }) {
  const [ds, setDs] = useState<MttTuanCu[] | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  useEffect(() => { let a = true; mttCacTuan(mon).then((d) => a && setDs(d)).catch((e) => a && setLoi(String(e?.message ?? e))); return () => { a = false } }, [mon])
  const cuoi = ds && ds.length ? ds[ds.length - 1] : null
  const nhoms = ds ? [...new Map(ds.flatMap((t) => t.nhom.map((n) => [n.ma, n.ten] as const))).entries()] : []
  return (
    <ManHS>
      <DauTrangHS tieuDe="Các tuần đã chốt" phu="Mỗi tuần chốt sáng thứ Hai, không sửa sau khi chốt" onBack={onBack} theoMon />
      {loi && <TrongHS>Không tải được. {loi}</TrongHS>}
      {!ds && !loi && <TrongHS>Đang tải…</TrongHS>}
      {ds && ds.length === 0 && <TrongHS>Chưa có tuần nào được chốt.</TrongHS>}
      {ds && cuoi && (
        <>
          <div className="grid gap-3 md:grid-cols-3">
            <TheHS className="p-4"><NhoTieuDe>Tiến độ tuần {ngayNgan(cuoi.tuan)}</NhoTieuDe><So>{cuoi.tien_do == null ? '—' : `${Math.round(cuoi.tien_do)}%`}</So></TheHS>
            <TheHS className="p-4"><NhoTieuDe>Việc con đã làm</NhoTieuDe><So>{cuoi.viec_xong}/{cuoi.viec_tong}</So></TheHS>
            <TheHS className="p-4"><NhoTieuDe>Hạng tiến độ toàn trung tâm</NhoTieuDe><So mau={MAU.acc}>{cuoi.hang ? `#${cuoi.hang}` : '—'}</So></TheHS>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <BieuDoCot ten="Tiến độ mục tiêu tuần" ds={ds.map((t) => ({ tuan: t.tuan, v: t.tien_do, chu: t.tien_do == null ? '—' : `${Math.round(t.tien_do)}%` }))} max={100} />
            <BieuDoCot ten="Việc con đã làm" ds={ds.map((t) => ({ tuan: t.tuan, v: t.viec_tong ? t.viec_xong : null, chu: `${t.viec_xong}/${t.viec_tong}` }))}
              max={Math.max(1, ...ds.map((t) => t.viec_tong))} />
          </div>
          {nhoms.length > 0 && (
            <TheHS className="overflow-x-auto p-4">
              <p className="mb-2 text-[15px] font-bold" style={{ color: MAU.ink }}>Từng nhóm bài qua các tuần</p>
              <table className="min-w-full text-[12.5px]">
                <thead><tr>
                  <th className="pb-1 pr-2 text-left font-semibold" style={{ color: MAU.muted }}>Nhóm bài</th>
                  {ds.map((t) => <th key={t.tuan} className="pb-1 text-center font-semibold" style={{ color: MAU.muted }}>{ngayNgan(t.tuan)}</th>)}
                </tr></thead>
                <tbody>
                  {nhoms.map(([ma, ten]) => (
                    <tr key={ma}>
                      <td className="max-w-[220px] truncate py-0.5 pr-2 font-semibold" style={{ color: MAU.ink }} title={ten}>{ten}</td>
                      {ds.map((t) => {
                        const o = t.nhom.find((n) => n.ma === ma)
                        return <td key={t.tuan} className="p-0.5"><div className="flex h-7 items-center justify-center text-[12px] font-bold"
                          style={{ borderRadius: 'var(--sk-radius)', ...(o?.p == null ? { border: `1px dashed ${MAU.line}`, color: MAU.muted } : { background: o.p >= 80 ? NEN.dung : o.p >= 50 ? NEN.canhBao : NEN.sai, color: MAU.ink }) }}>
                          {o?.p == null ? '—' : `${o.p}%`}</div></td>
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </TheHS>
          )}
        </>
      )}
    </ManHS>
  )
}
const NhoTieuDe = ({ children }: { children: ReactNode }) => <p className="text-[12.5px] font-bold uppercase tracking-wide" style={{ color: MAU.muted }}>{children}</p>
const So = ({ children, mau }: { children: ReactNode; mau?: string }) => <p className="mt-1 text-[28px] font-extrabold leading-none" style={{ ...HEAD, color: mau ?? MAU.ink }}>{children}</p>

// biểu đồ cột 1 chuỗi (tuần), nhãn chỉ ở cột mới nhất; rê chuột / chạm giữ xem số từng tuần (title)
function BieuDoCot({ ten, ds, max }: { ten: string; ds: { tuan: string; v: number | null; chu: string }[]; max: number }) {
  return (
    <TheHS className="p-4">
      <p className="text-[15px] font-bold" style={{ color: MAU.ink }}>{ten}</p>
      <div className="mt-2 flex h-[140px] items-end gap-1" role="img" aria-label={`${ten}: ${ds.map((d) => `${ngayNgan(d.tuan)} ${d.chu}`).join(', ')}`}>
        {ds.map((d, i) => (
          <div key={d.tuan} className="flex h-full flex-1 flex-col items-center justify-end gap-1" title={`Tuần ${ngayNgan(d.tuan)}: ${d.chu}`}>
            {i === ds.length - 1 && <span className="text-[12px] font-bold" style={{ color: MAU.ink }}>{d.chu}</span>}
            <div className="w-[60%] max-w-[26px]" style={{ height: `${d.v == null ? 0 : Math.max(2, (d.v / max) * 110)}px`, background: MAU.acc, opacity: i === ds.length - 1 ? 1 : 0.55, borderRadius: '4px 4px 0 0' }} />
          </div>
        ))}
      </div>
      <div className="mt-1 flex gap-1" style={{ borderTop: `1px solid ${MAU.line}` }}>
        {ds.map((d) => <span key={d.tuan} className="flex-1 pt-1 text-center text-[11px]" style={{ color: MAU.muted }}>{ngayNgan(d.tuan)}</span>)}
      </div>
    </TheHS>
  )
}
