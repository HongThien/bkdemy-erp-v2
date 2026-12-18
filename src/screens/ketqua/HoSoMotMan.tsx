// HỒ SƠ HỌC TẬP — MỘT MÀN cho 1 em × 1 môn (mockup 01/12 `mockups/ho-so-hoc-tap-1-man.html`; bố cục 03/12 `mockups/bo-tro-theo-ngay.html` màn A).
// 03/12 — BỔ TRỢ THEO NGÀY (spec-bo-tro.md §0b): đây là nơi trưởng khối review từng em mỗi ngày và CHỐT bổ trợ (hiệu lực ngay).
// Hai cột thẳng 60 / 40, giãn hết bề ngang:
//   trái  = Mới nhất (buổi học · ca bổ trợ · báo động · ghi chú) → Mastery theo nhóm bài → Ghi chú hồ sơ (chỗ nhập, ở cuối)
//   phải  = Kế hoạch đang triển khai + Kết luận hôm nay → Lịch sử bổ trợ (tóm tắt; bảng đầy đủ trong popup) → Từng buổi học (2 tuần) → MT
// MỘT lượt gọi `fn_ho_so_hoc_tap` cho cả màn (K11); bấm 1 nhóm / mở popup lịch sử mới gọi thêm. Mọi con số + luật ở DB (§2.0) —
// file này chỉ ghép câu, tô màu theo mức, và chia khối để hiện. Sau mutation: vá tại chỗ / đọc lại NỀN, không trắng màn (CLAUDE §2 React).
import { useEffect, useState, type ReactNode } from 'react'
import { LichRanhHS } from '../../components/LichRanh'
import { hoSoHocTap, type BoTroNhom, type BuoiHoSo, type HoSoHocTap, type MucMastery, type NhomHoSo } from '../../lib/hoSoHocTap'
import { dangTrongNhom, TEN_UU_TIEN, NHAN_TT, TEN_PHAN, type DangTrongNhom, type Phan } from '../../lib/boTroTk'
import NhanPhan from '../../components/NhanPhan'
import {
  ketLuanBoTro, huyHoatDong, themGhiChuHoSo, danhDauDaXem, dsHoatDong, TT_HD, TEN_NGUON, TEN_KET_LUAN, TEN_DUONG,
  type HoSoNgay, type KeHoach, type SuKienNgay, type SuKienCa, type NguonGhiChu, type DsHoatDong, type CaLs,
} from '../../lib/boTroNgay'
import { ddmmVN, thuCuaNgay, ngayCuaTs, homNayVN, soNgayGiua } from '../../lib/tuan'
import { nhoBen } from '../../lib/nho'
import BoTroPopup from '../phongtk/BoTroPopup'
import { huyNhomTreo, mauNgayTreo, CLS_NGAY_TREO, type NhomTreo } from '../../lib/baiTapBoTro'
import PhieuBaiTapIn from '../botro/PhieuBaiTapIn'
import { TenCT } from '../kho/ui'

// Nhớ khối "Đạt" đang mở trên từng máy — chỉ lựa chọn, không dữ liệu (CLAUDE §2 React).
const NHO = nhoBen<{ moDat: boolean; moLichRanh: boolean }>('ho-so-hoc-tap', { moDat: false, moLichRanh: false }, { luu: ['moDat', 'moLichRanh'] })
const SO_TUAN = 2 as const   // Thùy 03/12: Từng buổi học = 2 tuần gần đây, bỏ công tắc 2 / 4 tuần

const MAU: Record<MucMastery, { chu: string; o: string; ten: string }> = {
  yeu: { chu: 'text-rose-700', o: 'border-rose-100 bg-rose-50', ten: 'Yếu' },
  can_luyen: { chu: 'text-amber-700', o: 'border-amber-100 bg-amber-50', ten: 'Cần luyện' },
  dat: { chu: 'text-emerald-700', o: 'border-emerald-100 bg-emerald-50', ten: 'Đạt' },
}
// Tô màu 1 con số % theo cùng ngưỡng hiển thị của Dashboard học tập (80 / 50) — chỉ là màu, không kết luận gì thêm.
const mucCuaPct = (p: number): MucMastery => (p >= 80 ? 'dat' : p >= 50 ? 'can_luyen' : 'yeu')
const K_MUC: Record<MucMastery, 'ok' | 'am' | 'ro'> = { dat: 'ok', can_luyen: 'am', yeu: 'ro' }
const TEN_KENH: Record<string, string> = { et: 'ET', btvn: 'BTVN', mt: 'MT', bo_tro_test: 'Test BT', bt: 'Phiếu BT', bu_test: 'Test bù', htd_test: 'Test đuổi' }
const so = (v: number) => Number(v).toLocaleString('vi-VN', { maximumFractionDigits: 2 })
const thangCuaYm = (ym: string) => `Tháng ${Number(ym.slice(5))}`
const VN = { timeZone: 'Asia/Ho_Chi_Minh' } as const
const gioCua = (t: string) => new Date(t).toLocaleTimeString('vi-VN', { ...VN, hour: '2-digit', minute: '2-digit' })
const gioNgay = (t: string) => `${gioCua(t)} ngày ${new Date(t).toLocaleDateString('vi-VN', { ...VN, day: '2-digit', month: '2-digit' })}`
const ngayCua = (t: string) => ngayCuaTs(Date.parse(t))   // mốc giờ → ngày theo giờ VN

const PILL = {
  ok: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  am: 'border-amber-200 bg-amber-50 text-amber-700',
  ro: 'border-rose-200 bg-rose-50 text-rose-700',
  xam: 'border-slate-200 bg-slate-100 text-slate-500',
  ind: 'border-indigo-200 bg-indigo-50 text-indigo-700',
} as const
type KPill = keyof typeof PILL
function Pill({ k, children, title }: { k: KPill; children: ReactNode; title?: string }) {
  return <span title={title} className={`inline-block whitespace-nowrap rounded-full border px-2 py-px text-[11.5px] font-medium ${PILL[k]}`}>{children}</span>
}
// Card nhỏ trên dòng 2 của một buổi / một sự kiện: số (ET 62%) hoặc tag (Nộp muộn) — màu theo ngưỡng chung.
function CardSo({ k, nhan, gia, phu, title }: { k: KPill; nhan: string; gia: string; phu?: string; title?: string }) {
  return (
    <span title={title} className={`inline-flex items-baseline gap-1.5 whitespace-nowrap rounded-lg border px-2 py-1 ${PILL[k]}`}>
      <i className="text-[10.5px] not-italic uppercase tracking-wide opacity-80">{nhan}</i>
      <b className="text-[13.5px] font-semibold">{gia}</b>
      {phu && <small className="text-[11px] opacity-75">{phu}</small>}
    </span>
  )
}
function Tag({ k, children, title }: { k: KPill; children: ReactNode; title?: string }) {
  return <span title={title} className={`inline-block whitespace-nowrap rounded-lg border px-2 py-1 text-[12px] ${PILL[k]}`}>{children}</span>
}
function The({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white p-4 shadow-sm ${className}`}>{children}</div>
}
function Tieu({ children, phu, phai }: { children: ReactNode; phu?: ReactNode; phai?: ReactNode }) {
  return (
    <div className="mb-3 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span className="h-[15px] w-1 self-center rounded bg-indigo-600" />
      <span className="text-[14px] font-semibold text-slate-800">{children}</span>
      {phu && <span className="text-[12px] text-slate-400">{phu}</span>}
      {phai && <span className="ml-auto self-center">{phai}</span>}
    </div>
  )
}
const NUT = 'rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40'
const NUT_CHINH = 'rounded-lg bg-indigo-600 px-3 py-1.5 text-[12.5px] font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40'
const NUT_DO = 'rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-[12.5px] font-medium text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40'

// onDoi: báo cho màn cha (cột học sinh review) biết kết luận / kế hoạch / ghi chú của em vừa đổi ⇒ cha đọc lại hàng review ở NỀN.
export default function HoSoMotMan({ hsId, mon, onDoi }: { hsId: string; mon: string; onDoi?: () => void }) {
  const [d, setD] = useState<HoSoHocTap | null>(null)
  const [khoa, setKhoa] = useState('')          // dữ liệu đang giữ là của (em | môn) nào
  const [dangTai, setDangTai] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  const [luot, setLuot] = useState(0)           // tăng ⇒ đọc lại NỀN (giữ dữ liệu cũ tới khi có dữ liệu mới)
  const [tin, setTin] = useState<string | null>(null)
  const khoaNay = `${hsId}|${mon}`

  // Đổi em / môn = đổi ngữ cảnh ⇒ bỏ dữ liệu cũ. Đọc lại sau mutation ⇒ giữ dữ liệu cũ tới khi có dữ liệu mới (không trắng màn).
  useEffect(() => {
    let song = true
    setLoi(null); setDangTai(true)
    hoSoHocTap(hsId, mon, SO_TUAN)
      .then((x) => {
        if (!song) return
        setD(x); setKhoa(`${hsId}|${mon}`)
        // Mở hồ sơ = ĐÃ XEM (Thùy 04/12). Ghi SAU khi dữ liệu đã hiện ⇒ lượt này vẫn thấy chấm xanh ở dòng mới; cột học sinh bên trái đổi sang ✓.
        if (x.ngay?.quyen_chot && x.ngay.moi_tu) danhDauDaXem(hsId, mon).then((r) => { if (r.ghi) onDoi?.() }).catch(() => { /* không ghi được dấu đã xem thì thôi — hồ sơ vẫn đọc bình thường */ })
      })
      .catch((e) => { if (song) setLoi(e?.message ?? String(e)) })
      .finally(() => { if (song) setDangTai(false) })
    return () => { song = false }
  }, [hsId, mon, luot])
  useEffect(() => { setTin(null) }, [hsId, mon])
  useEffect(() => { if (!tin) return; const t = setTimeout(() => setTin(null), 3500); return () => clearTimeout(t) }, [tin])

  const duLieu = khoa === khoaNay ? d : null
  if (!duLieu) {
    return loi
      ? <p className="rounded-xl bg-rose-50 px-4 py-3 text-[13px] text-rose-700">Không tải được hồ sơ: {loi}</p>
      : <p className="text-sm text-slate-500">Đang tải hồ sơ…</p>
  }
  const x = duLieu
  const n = x.ngay ?? null
  // kế hoạch / kết luận đổi ⇒ nhãn bổ trợ ở Mastery, Mới nhất, Lịch sử đều có thể đổi theo ⇒ đọc lại cả hồ sơ ở nền (một lượt gọi)
  const sauKeHoach = (t: string) => { setTin(t); setLuot((v) => v + 1); onDoi?.() }
  // ghi chú: vá tại chỗ từ kết quả hàm ghi trả về (không đọc lại)
  const sauGhiChu = (g: HoSoNgay['ghi_chu'][number]) => {
    setD((p) => (p && p.ngay ? { ...p, ngay: { ...p.ngay, ghi_chu: [g, ...p.ngay.ghi_chu],
      su_kien: [{ loai: 'ghi_chu', id: g.id, at: g.at, ngay: ngayCua(g.at), moi: false, nguon: g.nguon, noi_dung: g.noi_dung, nguoi: g.nguoi }, ...p.ngay.su_kien] } } : p))
    setTin('Đã lưu ghi chú'); onDoi?.()
  }

  return (
    <div className={`@container space-y-3 rounded-2xl bg-[#f5f5f7] p-3 transition-opacity ${dangTai ? 'opacity-70' : ''}`}>
      {/* ĐẦU HỒ SƠ */}
      <div className="flex flex-wrap items-center gap-3 px-1">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-[17px] font-bold text-indigo-700">{x.hs.ho_ten.trim().split(/\s+/).pop()?.charAt(0) ?? '?'}</span>
        <div className="min-w-0">
          <h2 className="text-[22px] font-semibold leading-tight text-slate-900">{x.hs.ho_ten}</h2>
          <div className="text-[13px] text-slate-500">
            {[x.hs.ma_hs, x.hs.lop ? `Lớp ${x.hs.lop}` : `Không còn học lớp ${mon} nào`, mon, x.hs.gv && `Giáo viên: ${x.hs.gv}`, x.hs.ta && `TA: ${x.hs.ta}`].filter(Boolean).join(' · ')}
          </div>
        </div>
        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          {tin && <span className="rounded-full bg-emerald-600 px-3 py-1 text-[12.5px] font-medium text-white">✓ {tin}</span>}
          {x.tinh_at && <span className="text-[12px] text-slate-400">mastery tính lúc {gioNgay(x.tinh_at)}</span>}
        </div>
      </div>
      {loi && <p className="rounded-xl bg-rose-50 px-4 py-2 text-[13px] text-rose-700">Không tải lại được: {loi}</p>}

      {/* HAI CỘT 60 / 40 theo bề ngang KHUNG CHỨA — hẹp hơn 840px thì xếp một cột (840: vừa khung Hồ sơ trong Phòng làm việc ở màn 1440) */}
      <div className="grid grid-cols-1 items-start gap-3 @min-[840px]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="grid min-w-0 grid-cols-1 gap-3">
          {n && <KhoiMoiNhat n={n} buoi={x.buoi} />}
          <KhoiMastery x={x} hsId={hsId} mon={mon} />
          {n && <KhoiGhiChu n={n} hsId={hsId} mon={mon} onXong={sauGhiChu} />}
        </div>
        <div className="grid min-w-0 grid-cols-1 gap-3">
          {/* Thùy 14/12: hai khối SONG SONG cho mọi em — Kế hoạch (bổ trợ L1–L4, phải đi ca) · Bài tập bổ trợ (giao thêm, không tính bổ trợ yếu) */}
          {n && <KhoiKeHoach n={n} x={x} hsId={hsId} mon={mon} onXong={sauKeHoach} />}
          {n && <KhoiBaiTap n={n} x={x} hsId={hsId} mon={mon} onXong={sauKeHoach} />}
          <KhoiLichRanh hsId={hsId} />
          {n && <KhoiLichSu n={n} hs={{ id: hsId, ten: x.hs.ho_ten }} mon={mon} />}
          <KhoiBuoi buoi={x.buoi} />
          <KhoiMT x={x} />
        </div>
      </div>
    </div>
  )
}

// ── LỊCH RẢNH của em (spec-van-hanh-trung-tam §3.8, Thùy 07/12) — lịch đời sống của em, CHUNG mọi môn. Gập sẵn: mở mới gọi DB
// (bấm đến đâu gọi đến đấy); nhớ mở / gập trên từng máy để người đang nhập lịch không phải mở lại từng em.
function KhoiLichRanh({ hsId }: { hsId: string }) {
  const [mo, setMo] = useState(NHO.moLichRanh)
  return (
    <The>
      <Tieu phu="lớp học · khung người ghi · ca bổ trợ em đã đi — dùng để đề xuất ca khi xếp bổ trợ"
        phai={<button onClick={() => { NHO.moLichRanh = !mo; setMo(!mo) }} className={NUT}>{mo ? 'Gập' : 'Xem / sửa'}</button>}>Lịch rảnh</Tieu>
      {mo && <LichRanhHS hsId={hsId} />}
    </The>
  )
}

// ── ① MỚI NHẤT — buổi học · ca bổ trợ · báo động · ghi chú · lệnh huỷ, 7 ngày; chấm xanh = xảy ra sau lần xem gần nhất ──
const TEN_CA: Record<string, string> = { bo_tro_nhe: 'Ca sau giờ', bo_tro_yeu: 'Ca khối', bu: 'Buổi bù', bo_tro_duoi: 'Ca đuổi' }
const TEN_NGUON_BD: Record<string, string> = { et: 'lúc chấm ET', btvn: 'lúc chấm BTVN', mt: 'lúc chấm MT', danhgia: 'lúc đánh giá buổi' }
const LOAI_CLS = { hoc: 'bg-slate-100 text-slate-600', bt: 'bg-indigo-50 text-indigo-700', bd: 'bg-rose-50 text-rose-700', gc: 'bg-amber-50 text-amber-800', huy: 'bg-slate-100 text-slate-500' } as const
function Loai({ k, children }: { k: keyof typeof LOAI_CLS; children: ReactNode }) {
  return <span className={`mr-2 inline-block rounded-md px-1.5 py-px text-[11px] font-medium ${LOAI_CLS[k]}`}>{children}</span>
}
function TheCa({ c }: { c: SuKienCa | CaLs }) {
  const vang = c.diem_danh === 'vang' || c.diem_danh === 'vang_phep'
  const tong = c.test_tong ?? 0, dung = c.test_dung ?? 0, soDang = c.so_dang ?? 0, hetYeu = c.het_yeu ?? 0
  if (vang) return <Tag k="ro">{c.diem_danh === 'vang' ? 'Em vắng' : 'Em vắng có phép'}</Tag>
  if (c.huy) return <Tag k="xam">Ca huỷ</Tag>
  return <>
    {tong > 0 && <CardSo k={K_MUC[mucCuaPct((dung * 100) / tong)]} nhan="Test" gia={`${dung}/${tong}`} phu="câu" />}
    {soDang > 0 && <Tag k={hetYeu >= soDang ? 'ok' : hetYeu > 0 ? 'am' : 'ro'} title="Trong các dạng đã dạy ở ca này, số dạng hiện không còn ở mức yếu">Hết yếu {hetYeu}/{soDang} dạng</Tag>}
    {tong === 0 && soDang === 0 && <Tag k="xam">{c.diem_danh === 'co_mat' ? 'Có mặt, chưa ghi kết quả' : 'Chưa ghi kết quả'}</Tag>}
  </>
}
function DongSuKien({ e, buoi, daXem }: { e: SuKienNgay; buoi: BuoiHoSo[]; daXem: boolean }) {
  let dau: ReactNode = null, the: ReactNode = null, loi: ReactNode = null
  if (e.loai === 'buoi') {
    const b = buoi.find((v) => v.id === e.id)
    dau = <><Loai k="hoc">Buổi học</Loai>{b?.noi_dung ?? ''}</>
    the = b ? <TheBuoi b={b} /> : null
  } else if (e.loai === 'ca') {
    const duongL = e.ca_loai === 'bo_tro_nhe' || e.ca_loai === 'bo_tro_yeu'
    dau = <><Loai k="bt">{TEN_CA[e.ca_loai ?? ''] ?? 'Ca bổ trợ'}{duongL && e.muc ? ` · L${e.muc}` : ''}</Loai>{[e.nhom, (e.so_dang ?? 0) > 0 && `${e.so_dang} dạng`].filter(Boolean).join(' · ')}</>
    the = <TheCa c={e} />
    loi = e.nhan_xet ? <>{e.nguoi ? `${e.nguoi} ghi: ` : 'Nhận xét: '}{e.nhan_xet}</> : null
  } else if (e.loai === 'bao_dong') {
    dau = <><Loai k="bd">Báo động</Loai>{e.dang ?? ''}</>
    loi = <>{[e.nguoi, e.nguon && (TEN_NGUON_BD[e.nguon] ?? e.nguon)].filter(Boolean).join(' · ')}{e.ghi_chu ? ` — ${e.ghi_chu}` : ''}</>
  } else if (e.loai === 'ghi_chu') {
    dau = <><Loai k="gc">Ghi chú · {e.nguon ? TEN_NGUON[e.nguon] : ''}</Loai></>
    loi = <>{e.noi_dung}{e.nguoi ? <span className="text-slate-400"> — ghi bởi {e.nguoi}</span> : null}</>
  } else {
    dau = <><Loai k="huy">Huỷ bổ trợ{e.muc ? ` · L${e.muc}` : ''}</Loai></>
    loi = <>{e.ly_do ?? ''}{e.nguoi ? <span className="text-slate-400"> — {e.nguoi}</span> : null}</>
  }
  return (
    <div className="grid grid-cols-[50px_minmax(0,1fr)] gap-x-3 border-b border-slate-100 py-3 last:border-b-0">
      <div className="relative">
        {e.moi ? <span title="Mới — xảy ra sau lần xem gần nhất (hoặc chưa ai xem hồ sơ em này)" className="absolute -left-2 top-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500" />
          : daXem && <span title="Đã xem — nằm trước lần xem gần nhất" className="absolute -left-2.5 top-0.5 text-[10px] font-semibold text-emerald-600">✓</span>}
        <b className="block text-[13px] font-semibold text-slate-800">{ddmmVN(e.ngay)}</b>
        <small className="block text-[11px] text-slate-400">{thuCuaNgay(e.ngay)}</small>
      </div>
      <div className="min-w-0">
        <div className="text-[13.5px] leading-snug text-slate-800">{dau}</div>
        {the && <div className="mt-1.5 flex flex-wrap gap-1.5">{the}</div>}
        {loi && <div className="mt-1.5 text-[12.5px] leading-relaxed text-slate-500">{loi}</div>}
      </div>
    </div>
  )
}
function KhoiMoiNhat({ n, buoi }: { n: HoSoNgay; buoi: BuoiHoSo[] }) {
  const ds = n.su_kien   // Thùy 04/12: mới hay không đều hiện đủ 1 tuần gần đây; dòng đã xem mang dấu ✓, dòng mới mang chấm xanh
  const lanTruoc = n.xem ? `xem lần trước ${n.xem.hom_nay ? `hôm nay ${gioCua(n.xem.at)}` : ddmmVN(ngayCua(n.xem.at))}${n.xem.nguoi ? ` · ${n.xem.nguoi}` : ''}` : 'chưa ai xem'
  return (
    <The className="border-l-4 border-indigo-400">
      <Tieu phu={n.moi_tu ? `1 tuần gần đây · ${lanTruoc} · chấm xanh = mới từ lần đó` : `1 tuần gần đây · ${lanTruoc}${n.xem ? ' · chưa có gì mới từ đó' : ''}`}>Mới nhất</Tieu>
      {ds.length === 0 ? <p className="text-[13px] text-slate-400">1 tuần gần đây chưa có buổi học, ca bổ trợ hay ghi chú nào.</p> : <>
        {ds.map((e) => <DongSuKien key={`${e.loai}${e.id}`} e={e} buoi={buoi} daXem={!!n.xem} />)}
      </>}
    </The>
  )
}

// ── ② MASTERY theo nhóm bài: các lần đo đang được tính + kết luận + trạng thái bổ trợ ──
const LUOI_NHOM = 'grid grid-cols-[minmax(120px,1fr)_280px_54px] items-center gap-x-2.5'
function nhanBoTro(bt: BoTroNhom): { k: KPill; chu: string; title?: string } {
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
  const theoMuc = (m: MucMastery) => x.nhom.filter((v) => v.muc === m)   // chỉ chia khối để hiện; số đếm lấy từ DB (x.so.mastery)
  const dong = (v: NhomHoSo) => <DongNhom key={v.ma} n={v} dang={dang[v.ma]} onMo={() => moNhom(v.ma)} />

  return (
    <The className="overflow-x-auto">
      <Tieu phu="trung bình các lần đo gần nhất đang được tính, trong 30 ngày · bấm tên nhóm để xem từng dạng">Mastery theo nhóm bài</Tieu>
      {!x.co_do ? <p className="text-[13px] text-slate-400">Môn {mon} chưa đo theo bản đồ nhóm bài.</p>
        : x.nhom.length === 0 ? <p className="text-[13px] text-slate-400">Em chưa có lần đo nào trong 30 ngày gần đây.</p> : (
          <div className="min-w-[480px]">
            <div className={`${LUOI_NHOM} border-b border-slate-200 pb-1.5 text-[10.5px] font-semibold uppercase tracking-wide text-slate-400`}>
              <div>Nhóm bài</div>
              <div>Các lần đo gần nhất <span className="font-normal normal-case tracking-normal">· cũ → mới</span></div>
              <div className="text-center">Kết luận</div>
            </div>
            {ms.yeu > 0 && <div className="mb-0.5 mt-2.5 text-[11px] font-semibold uppercase tracking-wide text-rose-700">Yếu · {ms.yeu}</div>}
            {theoMuc('yeu').map(dong)}
            {ms.can_luyen > 0 && <div className="mb-0.5 mt-2.5 text-[11px] font-semibold uppercase tracking-wide text-amber-700">Cần luyện · {ms.can_luyen}</div>}
            {theoMuc('can_luyen').map(dong)}
            {ms.dat > 0 && (
              <div className="mt-2 border-t border-slate-100 pt-2">
                <button onClick={() => setMoDat(!moDat)} className="text-[12.5px] font-medium text-indigo-600 hover:underline">{moDat ? '▾' : '▸'} Đạt · {ms.dat} nhóm{moDat ? '' : ' — xem'}</button>
                {moDat && theoMuc('dat').map(dong)}
              </div>
            )}
          </div>
        )}
      {x.chua_do.length > 0 && (
        <div className="mt-2.5 border-t border-slate-100 pt-2.5 text-[12.5px] leading-7 text-slate-500">
          <span className="font-medium text-slate-700">Chưa đo · {ms.chua_do} nhóm</span> <span title="Nhóm mà ít nhất một bạn cùng lớp đã có số đo trong 30 ngày, còn em thì chưa">(lớp đã đo, em chưa có lần đo nào trong 30 ngày):</span>{' '}
          {x.chua_do.map((c) => <span key={c.ma} className="mr-1"><Pill k="xam" title={c.cha ?? undefined}><TenCT ten={c.ten} /></Pill></span>)}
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
    <div className="border-b border-slate-100 py-1.5 last:border-b-0">
      <div className={LUOI_NHOM}>
        <button onClick={onMo} className="min-w-0 text-left">
          <span className="block text-[13px] font-medium text-slate-800 hover:text-indigo-700"><TenCT ten={n.ten} /></span>
          <span className="mt-0.5 block text-[11.5px] leading-[1.5] text-slate-400">
            {bt ? <Pill k={bt.k} title={bt.title}>{bt.chu}</Pill> : n.muc === 'yeu' ? <Pill k="xam">Chưa có bổ trợ</Pill> : null}
            {(bt || n.muc === 'yeu') && ' '}{[n.cha, n.tin === 'thap' && 'độ tin thấp'].filter(Boolean).join(' · ')}
          </span>
        </button>
        <div className="grid grid-cols-5 gap-1">
          {Array.from({ length: 5 - n.cs }, (_, i) => <span key={`a${i}`} />)}
          {Array.from({ length: soTrong }, (_, i) => <span key={`t${i}`} className="min-h-[35px] rounded-lg border border-dashed border-slate-200" />)}
          {n.lan.map((l, i) => {
            const c = MAU[mucCuaPct(l.p)]
            return (
              <span key={i} className={`min-h-[35px] rounded-lg border px-0.5 pb-[2px] pt-[3px] text-center ${c.o}`}>
                <b className={`block text-[12.5px] font-semibold leading-tight ${c.chu}`}>{l.p}%</b>
                <small className="block whitespace-nowrap text-[9.5px] text-slate-500">{TEN_KENH[l.kenh] ?? l.kenh} {ddmmVN(l.ngay)}</small>
              </span>
            )
          })}
        </div>
        <div className="border-l border-slate-200 pl-2 text-center" title={n.n > n.lan.length ? `Trong 30 ngày có ${n.n} lần đo; kết luận lấy ${n.lan.length} lần gần nhất` : undefined}>
          <b className={`block text-[18px] font-semibold leading-none ${m.chu}`}>{n.p}%</b>
          <small className="text-[10px] text-slate-400">TB {n.lan.length} lần</small>
        </div>
      </div>
      {dang && (
        <div className="ml-1 mt-1.5 rounded-xl bg-slate-50 px-3 py-2 text-[12.5px]">
          {dang === 'dang' ? <span className="text-slate-400">Đang đọc các dạng…</span>
            : 'loi' in dang ? <span className="text-rose-600">Không xem được từng dạng: {dang.loi}</span>
              : dang.length === 0 ? <span className="text-slate-400">Nhóm này không có dạng bên dưới.</span>
                : dang.map((g) => (
                  <div key={g.ma_dang} className="flex items-center gap-2 py-0.5">
                    <span className="min-w-0 flex-1 text-slate-700"><TenCT ten={g.ten_dang} /></span>
                    {g.muc === 'chua_do' ? <Pill k="xam">Chưa đo</Pill> : <>
                      <span className="text-[11px] text-slate-400">{g.n} lần</span>
                      <b className={`w-10 text-right font-semibold ${MAU[g.muc].chu}`}>{g.p}%</b>
                      <Pill k={K_MUC[g.muc]}>{MAU[g.muc].ten}</Pill>
                    </>}
                  </div>
                ))}
        </div>
      )}
    </div>
  )
}

// ── ③ GHI CHÚ HỒ SƠ — chỗ nhập thông tin ngoài hệ thống; lưu xong hiện ngay ở Mới nhất. Chỉ thêm, không sửa / xoá. ──
function KhoiGhiChu({ n, hsId, mon, onXong }: { n: HoSoNgay; hsId: string; mon: string; onXong: (g: HoSoNgay['ghi_chu'][number]) => void }) {
  const [chu, setChu] = useState('')
  const [nguon, setNguon] = useState<NguonGhiChu>('phu_huynh')
  const [dang, setDang] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  useEffect(() => { setChu(''); setLoi(null) }, [hsId, mon])
  async function luu() {
    setDang(true); setLoi(null)
    try { onXong(await themGhiChuHoSo(hsId, mon, nguon, chu)); setChu('') }
    catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setDang(false) }
  }
  return (
    <The>
      <Tieu phu="thông tin ngoài hệ thống (phụ huynh báo, trao đổi với giáo viên…) · lưu xong hiện ngay ở Mới nhất">Ghi chú hồ sơ</Tieu>
      <textarea value={chu} onChange={(e) => setChu(e.target.value)} rows={2} maxLength={2000} placeholder="Ví dụ: phụ huynh báo ở trường con học kém phần hệ thức lượng…"
        className="w-full resize-y rounded-xl border border-slate-200 px-3 py-2 text-[13px] text-slate-800 outline-none focus:border-indigo-400" />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-[12px] text-slate-400">Nguồn</span>
        <div className="flex rounded-[10px] bg-slate-100 p-0.5">
          {(Object.keys(TEN_NGUON) as NguonGhiChu[]).map((k) => (
            <button key={k} onClick={() => setNguon(k)} className={`rounded-lg px-2.5 py-1 text-[12px] ${nguon === k ? 'bg-white font-medium text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{TEN_NGUON[k]}</button>
          ))}
        </div>
        <button onClick={luu} disabled={dang || chu.trim() === ''} className={`ml-auto ${NUT_CHINH}`}>{dang ? 'Đang lưu…' : 'Lưu ghi chú'}</button>
      </div>
      {loi && <p className="mt-2 rounded-lg bg-rose-50 px-3 py-1.5 text-[12.5px] text-rose-700">{loi}</p>}
      {n.ghi_chu.length > 0 && (
        <div className="mt-3 border-t border-slate-100 pt-1">
          {n.ghi_chu.map((g) => (
            <div key={g.id} className="border-b border-slate-100 py-2 text-[13px] leading-relaxed text-slate-700 last:border-b-0">
              <div className="text-[11.5px] text-slate-400"><span className="font-medium text-slate-600">{ddmmVN(ngayCua(g.at))}</span> · {TEN_NGUON[g.nguon]}{g.nguoi ? ` · ghi bởi ${g.nguoi}` : ''}</div>
              {g.noi_dung}
            </div>
          ))}
        </div>
      )}
    </The>
  )
}

// ── ④ KẾ HOẠCH ĐANG TRIỂN KHAI + KẾT LUẬN HÔM NAY (trưởng khối đúng môn × khối; hiệu lực ngay, không qua duyệt) ──
function Buoc({ k }: { k: KeHoach }) {
  const vt = k.tt === 'cho_ket_qua' ? 4 : k.tt === 'da_xep' ? 2 : 1   // bước ĐANG đứng (0 Chốt · 1 Xếp ca · 2 Chờ ca · 3 Có mặt · 4 Kết quả)
  const xep = k.tt === 'cho_xep_lai' ? { ten: `Chờ xếp lại · lần ${k.lan}`, phu: k.hut_ngay ? `từ ${ddmmVN(k.hut_ngay)}` : '' }
    : vt > 1 ? { ten: k.muc === 1 ? 'Khởi tạo ca' : 'Xếp ca', phu: 'đã xếp' }
      : { ten: k.muc === 1 ? 'Chờ khởi tạo ca' : 'Chờ xếp ca', phu: k.cho_ngay > 0 ? `${k.cho_ngay} ngày` : 'từ hôm nay' }
  const ds = [
    { ten: 'Chốt', phu: ddmmVN(ngayCua(k.chot_at)) }, xep,
    { ten: 'Chờ ca', phu: k.ca ? ddmmVN(k.ca.ngay) : '—' },
    { ten: 'Có mặt', phu: vt >= 4 ? '✓' : '—' },
    { ten: 'Kết quả', phu: vt >= 4 ? 'chờ nhập' : '—' },
  ]
  return (
    <div className="mt-3 grid grid-cols-5 gap-1">
      {ds.map((b, i) => (
        <div key={i} className={`rounded-lg border-t-[3px] px-1.5 py-1.5 text-center ${i < vt ? 'border-emerald-400 bg-emerald-50/60' : i === vt ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 bg-slate-50'}`}>
          <b className={`block text-[11.5px] font-medium ${i === vt ? 'text-indigo-800' : i < vt ? 'text-emerald-800' : 'text-slate-400'}`}>{b.ten}</b>
          <small className="block text-[11px] text-slate-500">{b.phu || ' '}</small>
        </div>
      ))}
    </div>
  )
}
// Tên kết luận gần nhất — kết luận của đường bài tập (hinh_thuc = 'tu_lam') gọi đúng tên việc đã làm, không gọi là "Chốt bổ trợ"
const tenKL = (kl: NonNullable<HoSoNgay['ket_luan']>) => kl.hinh_thuc === 'tu_lam' ? (kl.kieu === 'huy' ? 'Huỷ nhóm bài tập' : 'Giao bài tập bổ trợ') : TEN_KET_LUAN[kl.kieu]
// 19/12 (mig 202612190015, spec-hinh §A7b): bổ trợ ĐẠI và bổ trợ HÌNH luôn riêng ⇒ khối có Hình hiện HAI mục, mỗi mục một hoạt động, chốt / sửa / huỷ độc lập.
// "Kết luận hôm nay" (giữ nguyên / không cần bổ trợ) là kết luận cho EM nên vẫn chung một chỗ.
function KhoiKeHoach({ n, x, hsId, mon, onXong }: { n: HoSoNgay; x: HoSoHocTap; hsId: string; mon: string; onXong: (tin: string) => void }) {
  const ds = n.ke_hoach_ds ?? (n.ke_hoach ? [n.ke_hoach] : [])
  const phans = [...new Set<Phan>([...(n.phan_ds ?? ['chung' as const]), ...ds.map((k) => k.phan ?? 'chung')])]
  const tach = phans.length > 1
  const [dang, setDang] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  useEffect(() => { setLoi(null) }, [hsId, mon])
  async function ketLuan(kieu: 'khong_can' | 'giu', tin: string) {
    setDang(true); setLoi(null)
    try { await ketLuanBoTro(hsId, mon, kieu); onXong(tin) }
    catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setDang(false) }
  }
  const gan = n.ls.gan_nhat
  const kl = n.ket_luan

  return (
    <The className="border-l-4 border-indigo-400">
      <Tieu phu={tach ? 'Đại và Hình chốt riêng' : undefined}>Kế hoạch đang triển khai</Tieu>
      <div className={tach ? 'space-y-2.5' : ''}>
        {phans.map((p) => (
          <MucKeHoach key={`${hsId}|${mon}|${p}`} phan={tach ? p : null} k={ds.find((k) => (k.phan ?? 'chung') === p) ?? null} kia={tach ? ds.find((k) => (k.phan ?? 'chung') !== p) ?? null : null}
            choDuyet={n.cho_duyet && (n.cho_duyet.phan ?? 'chung') === p ? n.cho_duyet : null} quyen={n.quyen_chot} x={x} hsId={hsId} mon={mon} onXong={onXong} />
        ))}
      </div>
      {ds.length === 0 && (
        <div className="mt-2 text-[12.5px] text-slate-400">
          {gan ? <>Gần nhất: {gan.muc ? `L${gan.muc} ` : ''}{TEN_CA[gan.loai]?.toLowerCase() ?? 'ca bổ trợ'} {ddmmVN(gan.ngay)}{gan.test_tong > 0 ? ` — test ${gan.test_dung}/${gan.test_tong} câu` : ''}</> : 'Em chưa có ca bổ trợ nào trong 90 ngày.'}
        </div>
      )}

      {/* KẾT LUẬN HÔM NAY */}
      <div className="mt-3.5 border-t border-slate-100 pt-3">
        <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px]">
          <span className="font-medium text-slate-700">Kết luận hôm nay</span>
          {n.moi_tu ? <span className="text-amber-700">có hoạt động mới từ {ddmmVN(n.moi_tu)} — chưa có kết luận</span>
            : kl?.hom_nay ? <span className="text-emerald-700">✓ {gioCua(kl.at)} — {tenKL(kl)}{kl.nguoi ? ` · ${kl.nguoi}` : ''}</span>
              : <span className="text-slate-400">{kl ? `lần gần nhất ${ddmmVN(ngayCua(kl.at))} — ${tenKL(kl).toLowerCase()}; chưa có gì mới` : 'chưa có hoạt động mới'}</span>}
        </div>
        {!n.quyen_chot ? <p className="text-[12.5px] text-slate-400">Chỉ trưởng khối {n.khoi ?? ''} môn {mon} (hoặc trưởng bộ môn) kết luận và chốt bổ trợ.</p>
          : ds.length === 0 ? <button disabled={dang} onClick={() => ketLuan('khong_can', 'Đã kết luận: không cần bổ trợ')} className={NUT}>Không cần bổ trợ</button>
            : <button disabled={dang} onClick={() => ketLuan('giu', 'Đã kết luận: giữ nguyên kế hoạch')} className={NUT_CHINH}>Giữ nguyên{ds.length > 1 ? ' cả hai' : ''}</button>}
        {loi && <p className="mt-2 rounded-lg bg-rose-50 px-3 py-1.5 text-[12.5px] text-rose-700">{loi}</p>}
      </div>
    </The>
  )
}

// Một PHẦN của kế hoạch: hoạt động đang mở (nếu có) + nút chốt / sửa / huỷ của riêng phần đó. phan = null ⇒ môn / khối không có Hình, không cần tiêu đề phần.
function MucKeHoach({ phan, k, kia, choDuyet, quyen, x, hsId, mon, onXong }: {
  phan: Phan | null; k: KeHoach | null; kia: KeHoach | null; choDuyet: HoSoNgay['cho_duyet']; quyen: boolean
  x: HoSoHocTap; hsId: string; mon: string; onXong: (tin: string) => void
}) {
  const [popup, setPopup] = useState(false)
  const [moHuy, setMoHuy] = useState(false)
  const [lyDo, setLyDo] = useState('')
  const [dang, setDang] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  const ten = phan ? ` ${TEN_PHAN[phan]}` : ''
  const khongSua = k && !k.sua_duoc ? 'Em đã có mặt ở ca — chờ ca xong rồi chốt hoạt động kế tiếp' : undefined
  const tron = phan && k ? k.nhom.filter((v) => v.phan && v.phan !== phan) : []   // lần chốt trước 19/12 để chung hai phần
  async function huy(id: string) {
    setDang(true); setLoi(null)
    try { await huyHoatDong(id, lyDo); setMoHuy(false); setLyDo(''); onXong(`Đã huỷ hoạt động bổ trợ${ten}`) }
    catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setDang(false) }
  }
  return (
    <div className={phan ? 'rounded-xl border border-slate-200 px-3 py-2.5' : ''}>
      {!k ? (
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {phan && <NhanPhan phan={phan} du />}
            <span className="text-[14px] text-slate-500">Chưa có hoạt động nào đang mở</span>
            {quyen && <button onClick={() => setPopup(true)} className={`${NUT_CHINH} ml-auto`}>Chốt bổ trợ{ten} ▸</button>}
          </div>
          {choDuyet && (
            <p className="mt-2.5 rounded-xl bg-amber-50 px-3 py-2 text-[12.5px] leading-relaxed text-amber-800">
              Còn đề xuất theo luật cũ đang “{NHAN_TT[choDuyet.tt].t}”: L{choDuyet.muc} · {choDuyet.nhom.map((v) => v.ten).join(', ')}. Bấm <b className="font-semibold">Chốt bổ trợ{ten}</b> để dùng luôn — hiệu lực ngay.
            </p>
          )}
        </div>
      ) : (
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {phan && <NhanPhan phan={phan} du />}
            <span className="rounded-md bg-indigo-600 px-1.5 py-0.5 text-[12px] font-semibold text-white">L{k.muc}</span>
            <span className="text-[14.5px] font-medium text-slate-800">
              {k.muc === 1 ? 'Ca sau giờ' : 'Ca khối'} · {k.ca ? [`${thuCuaNgay(k.ca.ngay)} ${ddmmVN(k.ca.ngay)}`, k.ca.gio, k.ca.phong].filter(Boolean).join(' · ') : 'chưa có ca'}
            </span>
            <span className={`rounded-full border px-2 py-px text-[11.5px] font-medium ${TT_HD[k.tt].cls}`}>{TT_HD[k.tt].t}{k.tt === 'cho_xep_lai' ? ` · lần ${k.lan}` : ''}</span>
            {quyen && (
              <span className="ml-auto flex gap-2">
                <button disabled={dang || !k.sua_duoc} title={khongSua} onClick={() => setPopup(true)} className={NUT}>Sửa mức / nhóm</button>
                <button disabled={dang || !k.sua_duoc} title={khongSua} onClick={() => setMoHuy(!moHuy)} className={NUT_DO}>Huỷ…</button>
              </span>
            )}
          </div>
          <div className="mt-1.5 text-[12.5px] leading-relaxed text-slate-500">
            {[k.ca?.nguoi && `${k.ca.nguoi} dạy`, `${k.nhom.map((v) => v.ten).join(', ')}${k.so_dang ? ` (${k.so_dang} dạng)` : ''}`, `ưu tiên ${TEN_UU_TIEN[k.uu_tien] ?? k.uu_tien}`,
              `chốt ${ddmmVN(ngayCua(k.chot_at))}${k.chot_ten ? ` bởi ${k.chot_ten}` : ''}`].filter(Boolean).join(' · ')}
          </div>
          {tron.length > 0 && <div className="mt-1 text-[12.5px] text-amber-700">Lần chốt này còn để chung cả {TEN_PHAN[phan === 'chung' ? 'hinh' : 'chung']} ({tron.map((v) => v.ten).join(', ')}){k.sua_duoc ? ' — bấm “Sửa mức / nhóm” để tách ra.' : '.'}</div>}
          {k.lan > 1 && <div className="mt-1 text-[12.5px] text-slate-500">Lần {k.lan - 1}: ca {k.hut_ngay ? ddmmVN(k.hut_ngay) : ''} — <span className="text-rose-700">{k.hut_ly_do || 'không diễn ra'}</span></div>}
          {!k.ca && k.cho_ngay > 7 && <div className="mt-1 text-[12.5px] text-rose-700">Đã chờ {k.cho_ngay} ngày chưa có ca.</div>}
          {k.tt === 'da_xep' && k.ca?.qua_ngay && <div className="mt-1 text-[12.5px] text-rose-700">Ca đã qua ngày mà chưa có điểm danh / kết quả.</div>}
          {k.ghi_chu && <div className="mt-1 text-[12.5px] text-slate-500">Ghi chú: {k.ghi_chu}</div>}
          <Buoc k={k} />
          {moHuy && (
            <div className="mt-2.5 rounded-xl bg-rose-50/70 p-3">
              <div className="mb-1.5 text-[12.5px] text-rose-800">Huỷ hoạt động{ten} L{k.muc} này — bắt buộc ghi lý do. Ca chưa học của em (nếu có) sẽ được gỡ; lịch sử vẫn giữ.</div>
              <textarea value={lyDo} onChange={(e) => setLyDo(e.target.value)} rows={2} placeholder="Lý do huỷ (ví dụ: phụ huynh báo bận dài ngày)…"
                className="w-full resize-none rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 text-[13px] outline-none focus:border-rose-400" />
              <div className="mt-2 flex justify-end gap-2">
                <button onClick={() => { setMoHuy(false); setLyDo('') }} className={NUT}>Thôi</button>
                <button disabled={dang || lyDo.trim() === ''} onClick={() => huy(k.id)} className={NUT_DO}>Xác nhận huỷ</button>
              </div>
            </div>
          )}
        </div>
      )}
      {loi && <p className="mt-2 rounded-lg bg-rose-50 px-3 py-1.5 text-[12.5px] text-rose-700">{loi}</p>}
      {popup && (
        <BoTroPopup cheDo="chot" phan={phan ?? undefined} phanKia={kia} hs={{ id: hsId, ten: x.hs.ho_ten, lop: x.hs.lop }} mon={mon} dau={k ? { nhom: k.nhom, muc: k.muc, uu_tien: k.uu_tien, ghi_chu: k.ghi_chu } : null}
          onDong={() => setPopup(false)}
          onChot={(kq) => { setPopup(false); onXong(kq.kieu === 'sua' ? `Đã sửa bổ trợ${ten} — L${kq.muc}, hiệu lực ngay` : `Đã chốt bổ trợ${ten} L${kq.muc} — hiệu lực ngay`) }} />
      )}
    </div>
  )
}

// ── ④b BÀI TẬP BỔ TRỢ — giao THÊM (Thùy 14/12; trước 14/12 chỉ lớp "giai đoạn luyện đề" mới có và nó THAY khối Kế hoạch) ──
// Đứng song song với "Kế hoạch đang triển khai" cho MỌI em: bổ trợ L1–L4 = phải đi ca · bài tập bổ trợ = giao thêm, KHÔNG tính bổ trợ yếu.
// Mỗi nhóm một dòng (ngày giao · số ngày treo · lần nhắc · em đã luyện gì). Không mức L, không ca.
// Nhóm chỉ rời khi em nộp test (DB tự đóng) hoặc trưởng khối huỷ (bắt buộc lý do). Màu số ngày chỉ để nhìn.
// "Kết luận hôm nay" chỉ nằm ở khối Kế hoạch (nói về bổ trợ L1–L4); giao bài tập cũng được DB ghi là một lần đã xem em.
// 14/12 (bước 3): nhóm nào cũng IN được phiếu giấy (lô chưa làm kế tiếp của từng dạng — đúng lô em gặp trên app; giấy không chấm).
//   Giao mà tắt "hiện trên app học sinh" ⇒ nhóm chỉ là phiếu giấy: không treo, hiện ở dòng "Chỉ phát phiếu giấy" 14 ngày + Kho tài liệu.
function DongNhomTreo({ t, quyen, dang, onHuy, onIn }: { t: NhomTreo; quyen: boolean; dang: boolean; onHuy: (lyDo: string) => void; onIn: () => void }) {
  const [mo, setMo] = useState(false)
  const [lyDo, setLyDo] = useState('')
  return (
    <div className="rounded-xl border border-slate-100 bg-white px-3 py-2">
      <div className="flex flex-wrap items-center gap-2">
        <span className="min-w-0 flex-1 text-[13.5px] font-medium text-slate-800">{t.ten}</span>
        {t.lan > 1 && <span className="rounded-full bg-indigo-50 px-1.5 py-px text-[11px] font-semibold text-indigo-700">nhắc lại · lần {t.lan}</span>}
        <span className={`rounded-full px-2 py-px text-[11.5px] font-semibold tabular-nums ${CLS_NGAY_TREO[mauNgayTreo(t.so_ngay)]}`}>{t.so_ngay} ngày</span>
      </div>
      <div className="mt-0.5 text-[12px] leading-relaxed text-slate-500">
        {[`giao ${ddmmVN(ngayCua(t.giao_at))}${t.giao_ten ? ` · ${t.giao_ten}` : ''}`, `${t.dang.length} dạng`,
          t.so_dang_da_luyen ? `đã luyện ${t.so_dang_da_luyen}/${t.dang.length} dạng (${t.luyen_dung}/${t.luyen_tra_loi} câu đúng)` : 'chưa luyện',
          t.test ? `đang làm test (${t.test.tra_loi}/${t.test.so_cau} câu)` : null].filter(Boolean).join(' · ')}
      </div>
      {!mo && (
        <div className="mt-1 flex items-center gap-3">
          <button onClick={onIn} className="text-[11.5px] font-medium text-indigo-600 hover:underline">🖨 In phiếu</button>
          {quyen && <button disabled={dang} onClick={() => setMo(true)} className="text-[11.5px] font-medium text-rose-600 hover:underline disabled:opacity-40">Huỷ nhóm này…</button>}
        </div>
      )}
      {mo && (
        <div className="mt-2 rounded-lg bg-rose-50/70 p-2.5">
          <textarea value={lyDo} onChange={(e) => setLyDo(e.target.value)} rows={2} placeholder="Lý do huỷ (bắt buộc — ví dụ: giao nhầm nhóm)…"
            className="w-full resize-none rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 text-[13px] outline-none focus:border-rose-400" />
          <div className="mt-1.5 flex justify-end gap-2">
            <button onClick={() => { setMo(false); setLyDo('') }} className={NUT}>Thôi</button>
            <button disabled={dang || lyDo.trim() === ''} onClick={() => onHuy(lyDo)} className={NUT_DO}>Xác nhận huỷ</button>
          </div>
        </div>
      )}
    </div>
  )
}
function KhoiBaiTap({ n, x, hsId, mon, onXong }: { n: HoSoNgay; x: HoSoHocTap; hsId: string; mon: string; onXong: (tin: string) => void }) {
  const bt = n.bai_tap ?? { treo: [], xong: [] }
  const [popup, setPopup] = useState(false)
  const [dang, setDang] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  const [inNhom, setInNhom] = useState<string[] | null>(null)   // id các nhóm đang mở trang in phiếu giấy
  useEffect(() => { setPopup(false); setLoi(null); setInNhom(null) }, [hsId, mon])
  async function lam(viec: () => Promise<unknown>, tin: string) {
    setDang(true); setLoi(null)
    try { await viec(); onXong(tin) } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setDang(false) }
  }
  const coTreo = bt.treo.length > 0
  const giay = bt.xong.filter((v) => v.dong_kieu === 'giay')   // nhóm chỉ phát phiếu giấy (không treo) trong 14 ngày
  const roi = bt.xong.filter((v) => v.dong_kieu !== 'giay')
  return (
    <The className="border-l-4 border-sky-400">
      <Tieu phu="giao thêm · em tự làm trên app · rời khi em nộp test · in được phiếu giấy"
        phai={bt.treo.length > 1 ? <button onClick={() => setInNhom(bt.treo.map((t) => t.id))} className={NUT}>🖨 In phiếu {bt.treo.length} nhóm</button> : undefined}>
        Bài tập bổ trợ{coTreo ? ` · ${bt.treo.length} nhóm đang treo` : ''}
      </Tieu>
      {!coTreo ? <div className="text-[14px] text-slate-500">Chưa có nhóm nào đang treo.</div> : (
        <div className="space-y-1.5">
          {bt.treo.map((t) => <DongNhomTreo key={t.id} t={t} quyen={n.quyen_chot} dang={dang} onIn={() => setInNhom([t.id])} onHuy={(ly) => lam(() => huyNhomTreo(t.id, ly), `Đã huỷ nhóm ${t.ten}`)} />)}
        </div>
      )}
      {giay.length > 0 && (
        <div className="mt-2.5 text-[12px] leading-relaxed text-slate-500">
          <span className="font-medium text-slate-600">📄 Chỉ phát phiếu giấy (14 ngày, không treo): </span>
          {giay.map((v, i) => <span key={v.id}>{i ? ' · ' : ''}{v.ten} — {ddmmVN(ngayCua(v.giao_at))} <button onClick={() => setInNhom([v.id])} className="font-medium text-indigo-600 hover:underline">in lại</button></span>)}
        </div>
      )}
      {roi.length > 0 && (
        <div className="mt-2.5 text-[12px] leading-relaxed text-slate-500">
          <span className="font-medium text-slate-600">Đã xong 14 ngày: </span>
          {roi.map((v, i) => <span key={v.id}>{i ? ' · ' : ''}{v.ten} — {v.dong_kieu === 'test' ? `test ${v.test_dung ?? 0}/${v.test_tong ?? 0} sau ${v.so_ngay} ngày` : <span className="text-rose-700">huỷ: {v.dong_ly_do}</span>}</span>)}
        </div>
      )}
      <div className="mt-3 border-t border-slate-100 pt-3">
        {!(n.quyen_giao ?? n.quyen_chot) ? <p className="text-[12.5px] text-slate-400">Chỉ trưởng khối {n.khoi ?? ''} môn {mon} (hoặc trưởng bộ môn, người được cấp quyền giao) giao bài tập bổ trợ.</p> : (
          <div className="flex flex-wrap items-center gap-2">
            <button disabled={dang} onClick={() => setPopup(true)} className={NUT_CHINH}>Giao bài tập bổ trợ ▸</button>
            <span className="text-[12px] text-slate-400">không tính bổ trợ yếu · không xếp ca</span>
          </div>
        )}
        {loi && <p className="mt-2 rounded-lg bg-rose-50 px-3 py-1.5 text-[12.5px] text-rose-700">{loi}</p>}
      </div>
      {popup && (
        <BoTroPopup cheDo="bai_tap" hs={{ id: hsId, ten: x.hs.ho_ten, lop: x.hs.lop }} mon={mon} treo={bt.treo.map((t) => ({ ma: t.ma, lan: t.lan }))}
          onDong={() => setPopup(false)}
          onGiao={(kq) => {
            setPopup(false)
            if (kq.giay) setInNhom(kq.nhom.filter((x) => x.giay).map((x) => x.id))   // tắt "hiện trên app" ⇒ mở luôn trang in phiếu giấy
            onXong('Bài tập bổ trợ: ' + [kq.moi && `giao ${kq.moi} nhóm trên app`, kq.giay && `${kq.giay} nhóm phiếu giấy`, kq.nhac_lai && `nhắc lại ${kq.nhac_lai} nhóm`].filter(Boolean).join(' · ') + ' — hiệu lực ngay')
          }} />
      )}
      {inNhom && <PhieuBaiTapIn nhom={inNhom} onDong={() => setInNhom(null)} />}
    </The>
  )
}

// ── ⑤ LỊCH SỬ BỔ TRỢ — tóm tắt 30 ngày + vài ca gần nhất; bảng đầy đủ (mọi hoạt động, kể cả bù · đuổi) trong popup ──
function kqCa(c: CaLs): { chu: string; cls: string } {
  if (c.diem_danh === 'vang' || c.diem_danh === 'vang_phep') return { chu: 'vắng', cls: 'text-rose-700' }
  if (c.huy) return { chu: 'ca huỷ', cls: 'text-slate-400' }
  if (!c.xong && c.diem_danh !== 'co_mat') return { chu: 'đã xếp', cls: 'text-indigo-600' }
  if (c.test_tong > 0) return { chu: `test ${c.test_dung}/${c.test_tong}`, cls: MAU[mucCuaPct((c.test_dung * 100) / c.test_tong)].chu }
  if (c.so_dang > 0) return { chu: `hết yếu ${c.het_yeu}/${c.so_dang}`, cls: 'text-slate-600' }
  return { chu: 'có mặt', cls: 'text-slate-500' }
}
function KhoiLichSu({ n, hs, mon }: { n: HoSoNgay; hs: { id: string; ten: string }; mon: string }) {
  const [mo, setMo] = useState(false)
  useEffect(() => { setMo(false) }, [hs.id, mon])
  const ls = n.ls, gan = ls.gan_nhat
  const cach = gan ? soNgayGiua(gan.ngay, homNayVN()) : null
  const O = ({ nhan, lon, phu, cls = 'text-slate-800' }: { nhan: string; lon: string; phu: string; cls?: string }) => (
    <div className="rounded-xl bg-slate-50 px-3 py-2.5">
      <small className="block text-[11px] text-slate-400">{nhan}</small>
      <b className={`block text-[18px] font-semibold leading-tight ${cls}`}>{lon}</b>
      <span className="block text-[11.5px] text-slate-500">{phu}</span>
    </div>
  )
  return (
    <The>
      <Tieu phai={<button onClick={() => setMo(true)} className="rounded-lg px-2 py-1 text-[12.5px] text-indigo-600 hover:bg-indigo-50">Xem chi tiết ▸</button>}>Lịch sử bổ trợ</Tieu>
      <div className="grid grid-cols-3 gap-2">
        <O nhan="Gần nhất" lon={gan ? ddmmVN(gan.ngay) : '—'} phu={gan ? `${cach === 0 ? 'hôm nay' : cach === 1 ? 'hôm qua' : `${cach} ngày trước`}${gan.muc ? ` · L${gan.muc} ${TEN_DUONG(gan.muc)}` : ''}` : 'chưa có ca nào'} />
        <O nhan="30 ngày qua" lon={`${ls.so_ca_30} ca`} phu={[ls.l1_30 > 0 && `L1 × ${ls.l1_30}`, ls.vang_30 > 0 && `vắng ${ls.vang_30}`, n.huy_30 > 0 && `huỷ ${n.huy_30}`].filter(Boolean).join(' · ') || 'em có mặt'} />
        <O nhan="Sau các ca đó" lon={ls.dang_30 > 0 ? `${ls.het_yeu_30} / ${ls.dang_30}` : '—'} phu="dạng hết yếu"
          cls={ls.dang_30 === 0 ? 'text-slate-300' : ls.het_yeu_30 >= ls.dang_30 ? 'text-emerald-700' : ls.het_yeu_30 > 0 ? 'text-amber-700' : 'text-rose-700'} />
      </div>
      {ls.ca.length > 0 && (
        <div className="mt-2">
          {ls.ca.slice(0, 4).map((c) => { const kq = kqCa(c); return (
            <div key={c.buoi_id} className="flex items-baseline gap-2.5 border-b border-slate-100 py-2 text-[13px] last:border-b-0">
              <span className="w-10 shrink-0 text-slate-500">{ddmmVN(c.ngay)}</span>
              <span className="w-7 shrink-0 text-[12px] font-medium text-indigo-700">{c.muc ? `L${c.muc}` : ''}</span>
              <span className="min-w-0 flex-1 truncate text-slate-700" title={c.nhom ?? undefined}>{c.nhom ?? TEN_CA[c.loai]}</span>
              <span className={`shrink-0 text-[12.5px] ${kq.cls}`}>{kq.chu}</span>
            </div>
          ) })}
          {ls.ca.length > 4 && <div className="pt-2 text-[12px] text-slate-400">Còn {ls.ca.length - 4} ca cũ hơn trong 90 ngày — xem chi tiết.</div>}
        </div>
      )}
      {mo && <PopupLichSu hs={hs} mon={mon} onDong={() => setMo(false)} />}
    </The>
  )
}
// Bảng đầy đủ: mỗi hoạt động một dòng (kể cả huỷ, hết hiệu lực theo luật tuần) + buổi bù / đuổi. Gọi DB lúc mở (bấm đến đâu gọi đến đấy).
function PopupLichSu({ hs, mon, onDong }: { hs: { id: string; ten: string }; mon: string; onDong: () => void }) {
  const [d, setD] = useState<DsHoatDong | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  useEffect(() => { dsHoatDong({ mon, hs: hs.id }).then(setD).catch((e) => setLoi(e?.message ?? String(e))) }, [hs.id, mon])
  // xếp chung hoạt động + buổi bù / đuổi theo ngày, mới nhất trước — chỉ là thứ tự hiện
  const dong = d ? [
    ...d.rows.map((r) => ({ khoa: r.id, ngay: ngayCua(r.chot_at), hd: r, khac: null as null | NonNullable<DsHoatDong['khac']>[number] })),
    ...(d.khac ?? []).map((b) => ({ khoa: b.buoi_id, ngay: b.ngay, hd: null as null | DsHoatDong['rows'][number], khac: b })),
  ].sort((a, b) => (a.ngay < b.ngay ? 1 : a.ngay > b.ngay ? -1 : 0)) : []
  const TD = 'border-b border-slate-100 px-2.5 py-2 align-top'
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-slate-900/45 p-4" onClick={onDong}>
      <div className="flex max-h-[88vh] w-[min(1040px,96vw)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-baseline gap-2 border-b border-slate-100 px-5 py-3">
          <span className="text-[15px] font-semibold text-slate-800">Lịch sử hoạt động bổ trợ · {hs.ten}</span>
          <span className="text-[12px] text-slate-400">toàn bộ, mới nhất ở trên · gồm cả bù, đuổi</span>
          <button onClick={onDong} className="ml-auto rounded-lg bg-slate-100 px-3 py-1 text-[12.5px] text-slate-700 hover:bg-slate-200">Đóng</button>
        </div>
        <div className="min-h-0 flex-1 overflow-auto px-5 py-3">
          {loi ? <p className="rounded-lg bg-rose-50 px-3 py-2 text-[13px] text-rose-700">{loi}</p>
            : !d ? <p className="text-[13px] text-slate-400">Đang đọc lịch sử…</p>
              : dong.length === 0 ? <p className="text-[13px] text-slate-400">Em chưa có hoạt động bổ trợ nào.</p> : (
                <table className="w-full border-collapse text-left text-[13px] text-slate-700">
                  <thead><tr className="text-[11px] uppercase tracking-wide text-slate-400">
                    {['Chốt', 'Loại · mức', 'Nhóm bài', 'Ca', 'Trạng thái', 'Kết quả'].map((t) => <th key={t} className="border-b border-slate-200 px-2.5 py-1.5 font-semibold">{t}</th>)}
                  </tr></thead>
                  <tbody>
                    {dong.map(({ khoa, hd: r, khac: b }) => r ? (
                      <tr key={khoa}>
                        <td className={`${TD} whitespace-nowrap`}>{ddmmVN(ngayCua(r.chot_at))}<small className="block text-[11px] text-slate-400">{r.chot_ten ?? ''}</small></td>
                        <td className={`${TD} whitespace-nowrap`}><span className="mr-1 rounded bg-indigo-50 px-1 text-[12px] font-medium text-indigo-700">L{r.muc}</span>{TEN_DUONG(r.muc)}</td>
                        <td className={TD}>{r.nhom.map((v) => v.ten).join(' · ')}{r.so_dang ? <small className="block text-[11px] text-slate-400">{r.so_dang} dạng</small> : null}</td>
                        <td className={`${TD} whitespace-nowrap`}>
                          {r.ca ? <>{ddmmVN(r.ca.ngay)}{r.ca.gio ? ` · ${r.ca.gio}` : ''}<small className="block text-[11px] text-slate-400">{r.ca.nguoi ?? ''}</small></> : <span className="text-slate-300">—</span>}
                          {r.lan > 1 && <small className="block text-[11px] text-rose-600">đã xếp hụt {r.lan - 1} lần{r.hut_ngay ? ` · ${ddmmVN(r.hut_ngay)}` : ''}</small>}
                        </td>
                        <td className={`${TD} whitespace-nowrap`}><span className={`rounded-full border px-2 py-px text-[11.5px] ${TT_HD[r.tt].cls}`}>{TT_HD[r.tt].t}</span></td>
                        <td className={TD}>
                          {r.kq ? <>{r.kq.test_tong > 0 ? <>test <b className={`font-semibold ${MAU[mucCuaPct((r.kq.test_dung * 100) / r.kq.test_tong)].chu}`}>{r.kq.test_dung}/{r.kq.test_tong}</b></> : 'không có bài test'}
                            {r.kq.so_dang > 0 && <small className="block text-[11px] text-slate-400">hết yếu {r.kq.het_yeu}/{r.kq.so_dang} dạng</small>}</>
                            : r.dong && r.dong.kieu !== 'xong' ? <span className="text-slate-500">{r.dong.ly_do ?? ''}<small className="block text-[11px] text-slate-400">{ddmmVN(ngayCua(r.dong.at))}{r.dong.nguoi ? ` · ${r.dong.nguoi}` : ''}</small></span>
                              : <span className="text-slate-300">—</span>}
                        </td>
                      </tr>
                    ) : b ? (
                      <tr key={khoa} className="text-slate-500">
                        <td className={TD}>—</td>
                        <td className={TD}>{b.loai === 'bu' ? 'Bù' : 'Đuổi'}</td>
                        <td className={TD}>{b.loai === 'bu' ? 'Buổi bù cho buổi vắng' : 'Ca học đuổi'}</td>
                        <td className={`${TD} whitespace-nowrap`}>{ddmmVN(b.ngay)}</td>
                        <td className={TD}><span className={`rounded-full border px-2 py-px text-[11.5px] ${b.huy ? PILL.xam : b.xong ? PILL.ok : PILL.ind}`}>{b.huy ? 'Huỷ' : b.xong ? 'Xong' : 'Đã xếp'}</span></td>
                        <td className={TD}>{b.diem_danh === 'co_mat' ? 'có mặt' : b.diem_danh === 'vang' || b.diem_danh === 'vang_phep' ? <span className="text-rose-700">vắng</span> : <span className="text-slate-300">—</span>}</td>
                      </tr>
                    ) : null)}
                  </tbody>
                </table>
              )}
        </div>
      </div>
    </div>
  )
}

// ── ⑥ TỪNG BUỔI HỌC (2 tuần): mỗi buổi 2 dòng — tên buổi · các card nhỏ ET / BTVN (màu theo ngưỡng) + tag ──
const TEN_THAI_DO: Partial<Record<NonNullable<BuoiHoSo['thai_do']>, string>> = { chua_het_suc: 'Chưa hết sức', chua_nghiem_tuc: 'Chưa nghiêm túc', chong_doi: 'Chống đối' }
const TEN_BU: Record<NonNullable<BuoiHoSo['bu']>, { chu: string; k: KPill }> = {
  da_bu: { chu: 'Đã bù', k: 'ok' }, da_xep: { chu: 'Đã xếp buổi bù', k: 'ind' }, khong_bu: { chu: 'Đã ghi không bù', k: 'xam' }, chua: { chu: 'Chưa bù', k: 'ro' },
}
function TheBuoi({ b }: { b: BuoiHoSo }) {
  if (b.diem_danh === 'vang' || b.diem_danh === 'vang_phep') {
    return <><Tag k="ro">{b.diem_danh === 'vang' ? 'Vắng không phép' : 'Vắng có phép'}</Tag>{b.bu && <Tag k={TEN_BU[b.bu].k}>{TEN_BU[b.bu].chu}</Tag>}</>
  }
  const thaiDo = b.thai_do ? TEN_THAI_DO[b.thai_do] : null
  const trong = b.et == null && b.bt_pct == null && (b.nop == null || b.nop === 'nop_dung_han') && !thaiDo
  return <>
    {b.et != null && <CardSo k={K_MUC[mucCuaPct(b.et)]} nhan="ET" gia={`${b.et}%`} phu={b.et_lop != null ? `lớp ${b.et_lop}%` : undefined} title={b.et_hang != null ? `Hạng ${b.et_hang}/${b.et_n} trong lớp buổi đó` : undefined} />}
    {b.bt_pct != null && <CardSo k={K_MUC[mucCuaPct(b.bt_pct)]} nhan="BTVN" gia={`${b.bt_pct}%`} />}
    {b.nop === 'khong_lam' && <Tag k="ro">BTVN không làm</Tag>}
    {b.nop === 'nop_muon' && <Tag k="am">Nộp muộn</Tag>}
    {b.nop === 'xin_phep' && <Tag k="xam">BTVN xin phép</Tag>}
    {thaiDo && <Tag k={b.thai_do === 'chong_doi' ? 'ro' : 'am'}>{thaiDo}</Tag>}
    {trong && <span className="text-[12px] text-slate-300">{b.nop === 'nop_dung_han' ? 'BTVN nộp đúng hạn, chưa có điểm' : 'Chưa có ET / BTVN'}</span>}
  </>
}
function KhoiBuoi({ buoi }: { buoi: BuoiHoSo[] }) {
  return (
    <The>
      <Tieu phu="2 tuần gần đây · mới nhất ở trên">Từng buổi học</Tieu>
      {buoi.length === 0 ? <p className="text-[13px] text-slate-400">Không có buổi học nào trong 2 tuần gần đây.</p> : buoi.map((b) => (
        <div key={b.id} className="border-b border-slate-100 py-2.5 last:border-b-0">
          <div className="flex items-baseline gap-2 text-[13.5px] leading-snug text-slate-800">
            <b className="shrink-0 font-semibold">{ddmmVN(b.ngay)}</b>
            <span className="shrink-0 text-[11.5px] text-slate-400">{thuCuaNgay(b.ngay)}</span>
            <span className="min-w-0">{b.noi_dung ?? ''}</span>
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1.5"><TheBuoi b={b} /></div>
        </div>
      ))}
    </The>
  )
}

// ── ⑦ MT theo tháng (≤3 tháng có điểm gần nhất) + thi trường ──
const TEN_DOT: Record<string, string> = { giua_ky_1: 'Giữa kì I', cuoi_ky_1: 'Cuối kì I', giua_ky_2: 'Giữa kì II', cuoi_ky_2: 'Cuối kì II' }
function KhoiMT({ x }: { x: HoSoHocTap }) {
  return (
    <The>
      <Tieu phu="điểm · hạng trong khối">MT theo tháng</Tieu>
      {x.mt.length === 0 ? <p className="text-[13px] text-slate-400">Chưa có điểm MT trong 4 tháng gần đây.</p> : x.mt.map((m) => (
        <div key={m.ym} className="flex items-baseline gap-2.5 border-b border-slate-100 py-1.5 last:border-b-0" title={`Kì MT từ 25/${m.ym.slice(5)} đến mùng 10 tháng sau`}>
          <span className="w-[62px] shrink-0 text-[13px] text-slate-500">{thangCuaYm(m.ym)}</span>
          <b className="w-11 shrink-0 text-[19px] font-semibold text-slate-800">{so(m.diem)}</b>
          <span className="text-[12.5px] text-slate-500">
            hạng {m.hang}/{m.tong}
            {m.co_ban != null && ` · cơ bản ${so(m.co_ban)}${m.khung_cb != null ? `/${so(m.khung_cb)}` : ''}`}
            {m.nang_cao != null && m.khung_nc != null && ` · nâng cao ${so(m.nang_cao)}/${so(m.khung_nc)}`}
          </span>
        </div>
      ))}
      {x.truong.length > 0 && (
        <div className="mt-2 text-[12.5px] text-slate-500">
          Thi trường: {x.truong.map((t, i) => <span key={i}>{i > 0 && ' · '}{(t.dot && TEN_DOT[t.dot]) || t.ten || 'Kì thi'} <b className="font-semibold text-slate-800">{so(t.diem)}</b></span>)}
        </div>
      )}
    </The>
  )
}
