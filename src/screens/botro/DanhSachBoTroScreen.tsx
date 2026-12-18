// Lá "DANH SÁCH BỔ TRỢ" (spec-bo-tro.md §0b.5, Thùy chốt 03/12; mockup `mockups/bo-tro-theo-ngay.html` màn B) — tách khỏi Bù · Đuổi · Ôn thi.
// 4 tab:  Tổng     = mỗi HOẠT ĐỘNG một dòng (em × môn × một lần chốt), dữ liệu thô — xong / huỷ đều còn; lọc ở DB (fn_bt_ds)
//         Sau giờ  = L1: khởi tạo ca, in, nhập test (màn BoTroNheScreen bóc từ lá Bổ trợ)
//         Yếu      = L2–L4: Nội dung · Xếp bổ trợ · Trạng thái ca · Đánh giá ca (4 màn bóc từ lá Bổ trợ)
//         Dashboard= số hoạt động đang mở + review hằng ngày của trưởng khối theo khối (fn_bt_dashboard)
//         Bài tập bổ trợ (04/12; 14/12 mở cho mọi em) = bài GIAO THÊM em tự làm, không tính bổ trợ yếu — nhóm đang treo theo lớp / em / nhóm (BaiTapBoTroTab)
// Chốt KHÔNG ở đây — trưởng khối chốt ở Hồ sơ học tập; bấm một dòng ở tab Tổng là sang Hồ sơ của em.
// Mọi số đếm do DB trả. Sau mutation (huỷ): đọc lại NỀN, giữ danh sách cũ tới khi có danh sách mới (CLAUDE §2 React).
import { useEffect, useState, type ReactNode } from 'react'
import BoTroNheScreen from './BoTroNheScreen'
import BaiTapBoTroTab from './BaiTapBoTroTab'
import XepLichBoTroYeuScreen from '../danhgia/XepLichBoTroYeuScreen'
import NoiDungBoTroYeuScreen from '../danhgia/NoiDungBoTroYeuScreen'
import TrangThaiCaBoTroScreen from '../danhgia/TrangThaiCaBoTroScreen'
import DanhGiaCaBoTroScreen from '../danhgia/DanhGiaCaBoTroScreen'
import { dsHoatDong, dashboardBoTro, huyHoatDong, TT_HD, TEN_DUONG, type DsHoatDong, type DongHd, type DashboardBt, type TtHoatDong } from '../../lib/boTroNgay'
import { TEN_UU_TIEN, type Phan } from '../../lib/boTroTk'
import NhanPhan from '../../components/NhanPhan'
import { listLop, type Lop } from '../../lib/nhansu'
import { norm } from '../../components/SearchSelect'
import { MON_CO_KHO } from '../../lib/mon'
import { useMonChon } from '../../hooks/useMonScope'
import { ddmmVN, ngayCuaTs, homNayVN, congNgay } from '../../lib/tuan'
import { nhoBen } from '../../lib/nho'

export type DsBoTroTab = 'tong' | 'saugio' | 'yeu' | 'bai_tap' | 'dashboard'
export type YeuSub = 'noidung' | 'xep' | 'trangthai' | 'danhgia'
const TABS: { k: DsBoTroTab; ten: string; mo_ta: string }[] = [
  { k: 'tong', ten: 'Tổng', mo_ta: 'Mỗi hoạt động bổ trợ một dòng (em × môn × một lần chốt) — theo dõi từ lúc chốt tới lúc có kết quả' },
  { k: 'saugio', ten: 'Sau giờ', mo_ta: 'L1: khởi tạo ca 15–20 phút sau buổi cho em đã chốt — in lý thuyết / luyện / test, TA nhập test là xong' },
  { k: 'yeu', ten: 'Yếu', mo_ta: 'L2–L4 ca khối: nội dung → xếp → trạng thái → đánh giá ca' },
  { k: 'bai_tap', ten: 'Bài tập bổ trợ', mo_ta: 'Bài giao thêm cho em tự làm trên app (không tính bổ trợ yếu): nhóm đang treo — theo lớp, từng em, theo nhóm' },
  { k: 'dashboard', ten: 'Dashboard', mo_ta: 'Số hoạt động đang mở và nhịp review hằng ngày của từng khối' },
]
const YEU_SUB: [YeuSub, string][] = [['noidung', 'Nội dung'], ['xep', 'Xếp bổ trợ'], ['trangthai', 'Trạng thái ca'], ['danhgia', 'Đánh giá ca']]
type LocTt = TtHoatDong | 'dang_mo' | 'tat_ca'
// Nhớ trên từng máy: tab + bộ lọc (giữ lâu). Chỉ lựa chọn, không dữ liệu.
const NHO = nhoBen<{ tab: DsBoTroTab; yeu: YeuSub; mon: string | null; khoi: string; muc: number; tt: LocTt; phan: Phan | '' }>(
  'ds-bo-tro', { tab: 'tong', yeu: 'xep', mon: null, khoi: '', muc: 0, tt: 'dang_mo', phan: '' }, { luu: ['tab', 'yeu', 'mon', 'khoi', 'muc', 'tt', 'phan'] })
let capNhat: ((t: DsBoTroTab) => void) | null = null
// Nhảy tới đúng tab từ nơi khác (Việc của tôi, Trợ lý, Phòng làm việc…): gọi TRƯỚC hoặc SAU khi chuyển sang lá 'ds_bo_tro' đều được.
export function moDsBoTro(t: DsBoTroTab, yeu?: YeuSub) { NHO.tab = t; if (yeu) NHO.yeu = yeu; capNhat?.(t) }

const ngayCua = (t: string) => ngayCuaTs(Date.parse(t))
const soKhoi = (k: string) => { const m = /^\d+/.exec(k); return m ? Number(m[0]) : 99 }
const gioCua = (t: string) => new Date(t).toLocaleTimeString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit' })
const O_LOC = 'h-9 rounded-lg border border-slate-200 bg-white px-3 text-[13px] font-medium text-slate-700 outline-none focus:border-indigo-400 disabled:opacity-100'
const Nhan = ({ children }: { children: ReactNode }) => <span className="text-[12px] uppercase tracking-wider text-slate-400">{children}</span>

export default function DanhSachBoTroScreen({ mo, onMoHoSo }: { mo?: { tab: DsBoTroTab; yeu?: YeuSub }; onMoHoSo?: (hs: string, mon: string) => void } = {}) {
  const [tab, setTabS] = useState<DsBoTroTab>(() => { if (mo) { NHO.tab = mo.tab; if (mo.yeu) NHO.yeu = mo.yeu } return NHO.tab })
  capNhat = setTabS
  const setTab = (t: DsBoTroTab) => { NHO.tab = t; setTabS(t) }
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#f5f5f7]">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 bg-white px-8 py-2.5">
        <span className="mr-2 text-[15px] font-bold text-slate-800">Danh sách bổ trợ</span>
        {TABS.map((t) => (
          <button key={t.k} onClick={() => setTab(t.k)} title={t.mo_ta}
            className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${tab === t.k ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{t.ten}</button>
        ))}
        <span className="ml-auto hidden text-[11.5px] text-slate-400 md:inline">{TABS.find((t) => t.k === tab)?.mo_ta}</span>
      </div>
      {tab === 'tong' ? <TongTab onMoHoSo={onMoHoSo} /> : tab === 'saugio' ? <BoTroNheScreen /> : tab === 'yeu' ? <YeuTab /> : tab === 'bai_tap' ? <BaiTapBoTroTab onMoHoSo={onMoHoSo} /> : <DashboardTab />}
    </div>
  )
}

function YeuTab() {
  const [sub, setSubS] = useState<YeuSub>(NHO.yeu)
  const setSub = (s: YeuSub) => { NHO.yeu = s; setSubS(s) }
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-2 bg-[#f5f5f7] px-8 pt-4">
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 text-[13px] font-semibold shadow-sm">
          {YEU_SUB.map(([k, ten]) => (
            <button key={k} onClick={() => setSub(k)} className={`rounded-lg px-4 py-1.5 ${sub === k ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>{ten}</button>
          ))}
        </div>
      </div>
      {sub === 'noidung' ? <NoiDungBoTroYeuScreen /> : sub === 'trangthai' ? <TrangThaiCaBoTroScreen /> : sub === 'danhgia' ? <DanhGiaCaBoTroScreen /> : <XepLichBoTroYeuScreen />}
    </div>
  )
}

// ── TAB TỔNG ──
const O_DEM: [LocTt, string][] = [['dang_mo', 'Đang mở'], ['cho_khoi_tao', 'Chờ khởi tạo'], ['cho_xep', 'Chờ xếp'], ['cho_xep_lai', 'Chờ xếp lại'], ['da_xep', 'Đã xếp'], ['cho_ket_qua', 'Chờ kết quả'], ['xong', 'Xong'], ['huy', 'Huỷ'], ['tat_ca', 'Tất cả']]
function TongTab({ onMoHoSo }: { onMoHoSo?: (hs: string, mon: string) => void }) {
  const monChon = useMonChon(MON_CO_KHO, NHO.mon)
  const mon = monChon.mon
  const [khoi, setKhoiS] = useState(NHO.khoi)
  const [lop, setLop] = useState('')
  const [muc, setMucS] = useState(NHO.muc)
  const [phan, setPhanS] = useState<Phan | ''>(NHO.phan ?? '')   // 19/12: lọc Đại / Hình (lọc ở DB để các ô đếm theo đúng phần)
  const [tu, setTu] = useState('')            // '' = mặc định của DB (7 ngày gần đây)
  const [tt, setTtS] = useState<LocTt>(NHO.tt)
  const [tim, setTim] = useState('')
  const [lops, setLops] = useState<Lop[]>([])
  const [d, setD] = useState<DsHoatDong | null>(null)
  const [dangTai, setDangTai] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  const [luot, setLuot] = useState(0)
  const [huy, setHuy] = useState<DongHd | null>(null)
  const [tin, setTin] = useState<string | null>(null)
  const setKhoi = (v: string) => { NHO.khoi = v; setKhoiS(v); setLop('') }
  const setMuc = (v: number) => { NHO.muc = v; setMucS(v) }
  const setPhan = (v: Phan | '') => { NHO.phan = v; setPhanS(v) }
  const setTt = (v: LocTt) => { NHO.tt = v; setTtS(v) }

  useEffect(() => { listLop().then(setLops).catch(() => setLops([])) }, [])
  // Đổi bộ lọc ⇒ đọc lại; giữ danh sách cũ (mờ) tới khi có danh sách mới — không trắng màn.
  useEffect(() => {
    if (!mon) return
    let song = true
    setLoi(null); setDangTai(true)
    dsHoatDong({ mon, khoi: khoi || null, lop: lop || null, muc: muc || null, phan: phan || null, tu: tu || null, den: tu ? homNayVN() : null })
      .then((x) => { if (song) setD(x) }).catch((e) => { if (song) setLoi(e?.message ?? String(e)) }).finally(() => { if (song) setDangTai(false) })
    return () => { song = false }
  }, [mon, khoi, lop, muc, phan, tu, luot])
  useEffect(() => { if (!tin) return; const t = setTimeout(() => setTin(null), 3500); return () => clearTimeout(t) }, [tin])

  const lopMon = lops.filter((l) => l.mon === mon && l.trang_thai === 'dang_hoc')
  const khoiDs = [...new Set(lopMon.map((l) => l.khoi).filter(Boolean) as string[])].sort((a, b) => soKhoi(a) - soKhoi(b) || a.localeCompare(b))
  const lopDs = lopMon.filter((l) => !khoi || l.khoi === khoi)
  // lọc theo lựa chọn đang mở trên màn (ô trạng thái · ô tìm) — thuần hiển thị; số ở các ô đếm do DB trả
  const q = norm(tim.trim())
  const rows = (d?.rows ?? []).filter((r) => (tt === 'tat_ca' || (tt === 'dang_mo' ? !r.dong : r.tt === tt))
    && (!q || norm(`${r.ho_ten} ${r.ma_hs ?? ''} ${r.lop ?? ''} ${r.chot_ten ?? ''}`).includes(q)))
  const TH = 'border-b border-slate-200 px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-400'
  const TD = 'border-b border-slate-100 px-3 py-2.5 align-top'

  return (
    <div className="min-h-0 flex-1 overflow-auto px-8 py-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Nhan>Môn</Nhan>
        <select value={mon} disabled={monChon.mons.length <= 1} onChange={(e) => { NHO.mon = e.target.value; monChon.setMon(e.target.value); setKhoi(''); setPhan('') }} className={O_LOC}>
          {monChon.mons.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
        {(d?.co_hinh || phan) && (
          <div className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-white p-0.5 text-[13px] font-medium">
            {([['', 'Tất cả'], ['chung', 'Đại'], ['hinh', 'Hình']] as [Phan | '', string][]).map(([k, ten]) => (
              <button key={k} onClick={() => setPhan(k)} className={`h-full rounded-md px-3 ${phan === k ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>{ten}</button>
            ))}
          </div>
        )}
        <Nhan>Khối</Nhan>
        <select value={khoi} onChange={(e) => setKhoi(e.target.value)} className={O_LOC}>
          <option value="">Tất cả</option>{khoiDs.map((k) => <option key={k} value={k}>{k}</option>)}
        </select>
        <Nhan>Lớp</Nhan>
        <select value={lop} onChange={(e) => setLop(e.target.value)} className={O_LOC}>
          <option value="">Tất cả</option>{lopDs.map((l) => <option key={l.id} value={l.id}>{l.ten_lop}</option>)}
        </select>
        <Nhan>Mức</Nhan>
        <select value={muc} onChange={(e) => setMuc(Number(e.target.value))} className={O_LOC}>
          <option value={0}>Tất cả</option>{[1, 2, 3, 4].map((m) => <option key={m} value={m}>L{m}</option>)}
        </select>
        <Nhan>Chốt từ</Nhan>
        <input type="date" value={tu || d?.tu || ''} min={congNgay(homNayVN(), -99)} max={homNayVN()} onChange={(e) => setTu(e.target.value)} className={O_LOC}
          title="Hoạt động ĐANG MỞ luôn hiện; hoạt động đã xong / huỷ hiện theo ngày chốt từ mốc này (tối đa 100 ngày)" />
        <button onClick={() => setLuot((v) => v + 1)} title="Đọc lại" className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-[13px] text-slate-600 hover:bg-slate-50">↻</button>
        {tin && <span className="rounded-full bg-emerald-600 px-3 py-1 text-[12.5px] font-medium text-white">✓ {tin}</span>}
        <input value={tim} onChange={(e) => setTim(e.target.value)} placeholder="Tìm học sinh, lớp, người chốt…" className={`${O_LOC} ml-auto w-52 font-normal`} />
      </div>

      <div className="mb-3 grid grid-cols-3 gap-2 sm:grid-cols-5 xl:grid-cols-9">
        {O_DEM.map(([k, ten]) => (
          <button key={k} onClick={() => setTt(k)}
            className={`rounded-xl border px-3 py-2 text-left transition ${tt === k ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200 bg-white hover:bg-slate-50'}`}>
            <small className="block text-[11.5px] text-slate-500">{ten}</small>
            <b className={`block text-[20px] font-semibold leading-tight ${tt === k ? 'text-indigo-700' : 'text-slate-800'}`}>{d ? (d.dem[k] ?? 0) : '—'}</b>
          </button>
        ))}
      </div>
      {loi && <p className="mb-3 rounded-xl bg-rose-50 px-4 py-2 text-[13px] text-rose-700">Không đọc được danh sách: {loi}</p>}
      {d?.cat && <p className="mb-3 rounded-xl bg-amber-50 px-4 py-2 text-[13px] text-amber-800">Danh sách dài hơn 600 dòng nên chỉ hiện 600 dòng mới nhất (các ô đếm vẫn đủ) — thu hẹp khoảng ngày hoặc lọc thêm khối / lớp / mức.</p>}

      <div className={`overflow-x-auto rounded-2xl bg-white shadow-sm transition-opacity ${dangTai ? 'opacity-60' : ''}`}>
        <table className="w-full min-w-[1080px] border-collapse text-[13px] text-slate-700">
          <thead><tr>{['Chốt', 'Học sinh', 'Lớp', 'Mức', 'Nội dung', 'Ưu tiên', 'Trạng thái', 'Ca', 'Kết quả', 'Người chốt', ''].map((t, i) => <th key={i} className={TH}>{t}</th>)}</tr></thead>
          <tbody>
            {!d ? <tr><td colSpan={11} className="px-3 py-6 text-center text-slate-400">{loi ? '' : 'Đang đọc danh sách…'}</td></tr>
              : rows.length === 0 ? <tr><td colSpan={11} className="px-3 py-6 text-center text-slate-400">Không có hoạt động nào khớp bộ lọc.</td></tr>
                : rows.map((r) => (
                  <tr key={r.id} onClick={() => onMoHoSo?.(r.hoc_sinh_id, mon)} title={onMoHoSo ? 'Bấm để mở Hồ sơ học tập của em' : undefined}
                    className={`${onMoHoSo ? 'cursor-pointer' : ''} hover:bg-slate-50 ${r.dong ? 'text-slate-500' : ''}`}>
                    <td className={`${TD} whitespace-nowrap`}>{ddmmVN(ngayCua(r.chot_at))}</td>
                    <td className={TD}><span className="font-medium text-slate-800">{r.ho_ten}</span><small className="block text-[11px] text-slate-400">{r.ma_hs ?? ''}</small></td>
                    <td className={`${TD} whitespace-nowrap`}>{r.lop ?? '—'}</td>
                    <td className={`${TD} whitespace-nowrap`}><span className="mr-1 rounded bg-indigo-50 px-1 text-[12px] font-medium text-indigo-700">L{r.muc}</span><span className="text-[12px] text-slate-500">{TEN_DUONG(r.muc)}</span></td>
                    <td className={`${TD} max-w-[320px]`}>{d.co_hinh && (r.nhom.length ? [...new Set(r.nhom.map((v) => v.phan ?? r.phan))] : [r.phan]).map((p) => <span key={p} className="mr-1"><NhanPhan phan={p} du /></span>)}{r.nhom.map((v) => v.ten).join(' · ')}
                      {(r.so_dang || r.ghi_chu) && <small className="block text-[11px] text-slate-400">{[r.so_dang ? `${r.so_dang} dạng` : null, r.ghi_chu || null].filter(Boolean).join(' · ')}</small>}</td>
                    <td className={`${TD} whitespace-nowrap ${r.uu_tien === 3 && !r.dong ? 'text-rose-700' : ''}`}>{TEN_UU_TIEN[r.uu_tien] ?? r.uu_tien}</td>
                    <td className={`${TD} whitespace-nowrap`}>
                      <span className={`rounded-full border px-2 py-px text-[11.5px] font-medium ${TT_HD[r.tt].cls}`}>{TT_HD[r.tt].t}{r.tt === 'cho_xep_lai' ? ` · lần ${r.lan}` : ''}</span>
                      {r.cho_ngay != null && r.cho_ngay > 0 && <small className={`block pt-0.5 text-[11px] ${r.cho_ngay > 7 ? 'font-medium text-rose-600' : 'text-slate-400'}`}>chờ {r.cho_ngay} ngày</small>}
                    </td>
                    <td className={`${TD} whitespace-nowrap`}>
                      {r.ca ? <>{ddmmVN(r.ca.ngay)}{r.ca.gio ? ` · ${r.ca.gio}` : ''}{r.ca.phong ? ` · ${r.ca.phong}` : ''}<small className="block text-[11px] text-slate-400">{r.ca.nguoi ?? ''}</small>
                        {r.ca.qua_ngay && !r.dong && r.tt === 'da_xep' && <small className="block text-[11px] text-rose-600">đã qua ngày, chưa điểm danh</small>}</>
                        : r.hut_ngay ? <small className="text-[11.5px] text-rose-600">lần trước {ddmmVN(r.hut_ngay)}: {r.hut_ly_do || 'không diễn ra'}</small> : <span className="text-slate-300">—</span>}
                    </td>
                    <td className={TD}>
                      {r.kq ? <>{r.kq.test_tong > 0 ? `test ${r.kq.test_dung}/${r.kq.test_tong}` : 'không có bài test'}{r.kq.so_dang > 0 && <small className="block text-[11px] text-slate-400">hết yếu {r.kq.het_yeu}/{r.kq.so_dang} dạng</small>}</>
                        : r.dong && r.dong.kieu !== 'xong' ? <span className="text-[12px]">{r.dong.ly_do ?? ''}<small className="block text-[11px] text-slate-400">{ddmmVN(ngayCua(r.dong.at))}{r.dong.nguoi ? ` · ${r.dong.nguoi}` : ''}</small></span>
                          : <span className="text-slate-300">—</span>}
                    </td>
                    <td className={`${TD} whitespace-nowrap text-[12.5px]`}>{r.chot_ten ?? '—'}</td>
                    <td className={`${TD} whitespace-nowrap text-right`}>
                      {!r.dong && r.tt !== 'cho_ket_qua' && <button onClick={(e) => { e.stopPropagation(); setHuy(r) }} className="rounded-lg border border-rose-200 px-2 py-0.5 text-[12px] text-rose-700 hover:bg-rose-50">Huỷ…</button>}
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[11.5px] leading-relaxed text-slate-400">
        Một dòng = một hoạt động (em × môn × một lần chốt → một ca). Bổ trợ Đại và bổ trợ Hình luôn là hai hoạt động riêng. Chốt và sửa mức / nhóm ở Hồ sơ học tập — bấm một dòng để mở hồ sơ của em.
        Em vắng hoặc ca bị huỷ ⇒ hoạt động về “Chờ xếp lại”, không tự đóng; chỉ Huỷ (có lý do) mới đóng. Không có hạn, không reset thứ Hai.
      </p>
      {huy && <PopupHuy r={huy} onDong={() => setHuy(null)} onXong={() => { setHuy(null); setTin(`Đã huỷ hoạt động của ${huy.ho_ten}`); setLuot((v) => v + 1) }} />}
    </div>
  )
}
function PopupHuy({ r, onDong, onXong }: { r: DongHd; onDong: () => void; onXong: () => void }) {
  const [lyDo, setLyDo] = useState('')
  const [dang, setDang] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  async function lam() {
    setDang(true); setLoi(null)
    try { await huyHoatDong(r.id, lyDo); onXong() } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setDang(false) }
  }
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-slate-900/45 p-4" onClick={onDong}>
      <div className="w-[min(480px,96vw)] rounded-2xl bg-white p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="text-[15px] font-semibold text-slate-800">Huỷ hoạt động bổ trợ · {r.ho_ten}</div>
        <div className="mt-1 text-[12.5px] leading-relaxed text-slate-500">L{r.muc} {TEN_DUONG(r.muc)} · {r.nhom.map((v) => v.ten).join(', ')}. Bắt buộc ghi lý do; ca chưa học của em (nếu có) sẽ được gỡ, lịch sử vẫn giữ. Em đã có mặt ở ca thì không huỷ được.</div>
        <textarea autoFocus value={lyDo} onChange={(e) => setLyDo(e.target.value)} rows={3} placeholder="Lý do huỷ (ví dụ: phụ huynh báo bận dài ngày, không xếp được)…"
          className="mt-3 w-full resize-none rounded-lg border border-slate-300 px-2.5 py-1.5 text-[13px] outline-none focus:border-rose-400" />
        {loi && <p className="mt-2 rounded-lg bg-rose-50 px-3 py-1.5 text-[12.5px] text-rose-700">{loi}</p>}
        <div className="mt-3 flex justify-end gap-2">
          <button onClick={onDong} className="rounded-lg bg-slate-100 px-4 py-1.5 text-[13px] text-slate-700 hover:bg-slate-200">Thôi</button>
          <button onClick={lam} disabled={dang || lyDo.trim() === ''} className="rounded-lg bg-rose-600 px-4 py-1.5 text-[13px] font-semibold text-white disabled:opacity-40">{dang ? 'Đang huỷ…' : 'Xác nhận huỷ'}</button>
        </div>
      </div>
    </div>
  )
}

// ── TAB DASHBOARD — số hoạt động đang mở + nhịp review hằng ngày theo khối. Đọc một lần lúc mở tab; bấm ↻ để đọc lại (không polling). ──
function DashboardTab() {
  const monChon = useMonChon(MON_CO_KHO, NHO.mon)
  const mon = monChon.mon
  const [d, setD] = useState<DashboardBt | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [dangTai, setDangTai] = useState(false)
  const [luot, setLuot] = useState(0)
  useEffect(() => {
    if (!mon) return
    let song = true
    setLoi(null); setDangTai(true)
    dashboardBoTro(mon).then((x) => { if (song) setD(x) }).catch((e) => { if (song) setLoi(e?.message ?? String(e)) }).finally(() => { if (song) setDangTai(false) })
    return () => { song = false }
  }, [mon, luot])
  const O = ({ nhan, gia, phu, canh: canhBao }: { nhan: string; gia: number | string; phu?: string; canh?: boolean }) => (
    <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
      <small className="block text-[12px] text-slate-500">{nhan}</small>
      <b className={`block text-[26px] font-semibold leading-tight ${canhBao ? 'text-rose-700' : 'text-slate-800'}`}>{gia}</b>
      {phu && <span className="block text-[11.5px] text-slate-400">{phu}</span>}
    </div>
  )
  const TH = 'border-b border-slate-200 px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-400'
  const TD = 'border-b border-slate-100 px-3 py-2.5'
  const s = d?.so
  return (
    <div className={`min-h-0 flex-1 overflow-auto px-8 py-4 transition-opacity ${dangTai && d ? 'opacity-60' : ''}`}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Nhan>Môn</Nhan>
        <select value={mon} disabled={monChon.mons.length <= 1} onChange={(e) => { NHO.mon = e.target.value; monChon.setMon(e.target.value) }} className={O_LOC}>
          {monChon.mons.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
        <button onClick={() => setLuot((v) => v + 1)} title="Đọc lại" className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-[13px] text-slate-600 hover:bg-slate-50">↻</button>
        {d && <span className="text-[12px] text-slate-400">số tính lúc {gioCua(d.tinh_at)}</span>}
      </div>
      {loi && <p className="mb-3 rounded-xl bg-rose-50 px-4 py-2 text-[13px] text-rose-700">Không đọc được số: {loi}</p>}
      {!s ? (!loi && <p className="text-[13px] text-slate-400">Đang đọc số…</p>) : <>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
          <O nhan="Đang mở" gia={s.dang_mo} phu="hoạt động chưa có kết quả" />
          <O nhan="Chờ khởi tạo ca" gia={s.cho_khoi_tao} phu="L1 sau giờ" />
          <O nhan="Chờ xếp" gia={s.cho_xep} phu="L2–L4 ca khối" />
          <O nhan="Chờ xếp lại" gia={s.cho_xep_lai} phu="em vắng / ca huỷ" canh={s.cho_xep_lai > 0} />
          <O nhan="Đã xếp" gia={s.da_xep} phu="chờ tới ca" />
          <O nhan="Chờ kết quả" gia={s.cho_ket_qua} phu="em đã có mặt" />
          <O nhan="Chờ quá 7 ngày" gia={s.cho_qua_7} phu={`7 ngày qua: xong ${s.xong_7} · huỷ ${s.huy_7}`} canh={s.cho_qua_7 > 0} />
        </div>
        <div className="mt-4 overflow-x-auto rounded-2xl bg-white shadow-sm">
          <div className="px-4 pb-1 pt-3 text-[14px] font-semibold text-slate-800">Review hằng ngày theo khối <span className="text-[12px] font-normal text-slate-400">· trưởng khối mở Hồ sơ học tập của từng em có hoạt động mới (mở là tính đã xem), cần thì chốt bổ trợ</span></div>
          <table className="w-full min-w-[860px] border-collapse text-[13px] text-slate-700">
            <thead><tr>{['Khối', 'Trưởng khối', 'Hôm nay đã xem', 'Tồn từ hôm trước', '7 ngày: xem đúng nhịp', '7 ngày: chỉ xem · chốt · không cần · giữ · huỷ', 'Đang mở'].map((t) => <th key={t} className={TH}>{t}</th>)}</tr></thead>
            <tbody>
              {d!.khoi.length === 0 ? <tr><td colSpan={7} className="px-3 py-6 text-center text-slate-400">Môn này chưa có lớp đang học.</td></tr> : d!.khoi.map((k) => (
                <tr key={k.khoi}>
                  <td className={`${TD} font-medium text-slate-800`}>{k.khoi}<small className="ml-1.5 text-[11px] font-normal text-slate-400">{k.so_hs} em</small></td>
                  <td className={TD}>{k.truong ?? <span className="text-slate-300">chưa phân công</span>}</td>
                  <td className={TD}><span className={k.can_xem > 0 && k.da_xem >= k.can_xem ? 'text-emerald-700' : ''}>{k.da_xem} / {k.can_xem}</span> <span className="text-[12px] text-slate-400">em</span></td>
                  <td className={`${TD} ${k.ton > 0 ? 'font-medium text-rose-700' : 'text-slate-400'}`}>{k.ton > 0 ? `${k.ton} em` : '—'}</td>
                  <td className={TD} title="Số (em × ngày có buổi học) trong 7 ngày qua được xem (mở hồ sơ hoặc kết luận) muộn nhất hết ngày hôm sau">{k.nhip_tong > 0 ? `${k.nhip_dung} / ${k.nhip_tong}` : <span className="text-slate-300">—</span>}</td>
                  <td className={TD}>{k.xem ?? 0} · {k.chot} · {k.khong_can} · {k.giu} · {k.huy}</td>
                  <td className={TD}>{k.mo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[11.5px] leading-relaxed text-slate-400">
          “Cần xem” = em có buổi học, ca bổ trợ, báo động hoặc ghi chú mới (trong 7 ngày) mà chưa ai mở hồ sơ xem. “Tồn” = hoạt động mới từ trước hôm qua vẫn chưa được xem.
          Review theo ngày bắt đầu tính từ 03/12/2026. Báo cáo tuần và KPI vẫn theo tuần.
        </p>
      </>}
    </div>
  )
}
