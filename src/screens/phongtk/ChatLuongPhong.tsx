// CHẤT LƯỢNG trong phòng (Thùy 10/11). Story: trưởng khối đọc Dashboard học tập, nắm tình hình chung và ra quyết định bổ trợ.
//   Thanh mục (Thùy 04/12): Dashboard học tập · Tình hình chung · HỒ SƠ HỌC TẬP · DANH SÁCH BỔ TRỢ (theo ngày, 4 tab).
//   Hồ sơ + Danh sách bổ trợ là ĐÚNG hai màn của sảnh (HoSoHocSinh · DanhSachBoTroScreen) đặt trong phòng — phòng là lối đi tắt, không có số / logic riêng.
//   Bấm tên em ở Dashboard / Danh sách ⇒ mở tab Hồ sơ NGAY TRONG PHÒNG (không nhảy ra sảnh). Mở hồ sơ = đã xem (spec-bo-tro §0b.1).
//   Mục "Đề xuất cũ" (màn nháp → gửi → duyệt của luật tuần) ĐÃ GỠ khỏi thanh mục 04/12 (Thùy "Gỡ đi") — component DanhSachBoTro bên dưới còn nguyên nhưng không nơi nào gọi.
// Thay hẳn màn Duyệt bổ trợ cũ. Mọi luật ở DB (fn_btk_*, mig 202611101645); màn chỉ gọi + vá dòng vừa đổi tại chỗ.
import { useEffect, useState } from 'react'
import DashboardHocTapScreen from '../danhgia/DashboardHocTapScreen'
import WidgetDangYeu from '../qlcl/WidgetDangYeu'
import BaoCaoCaNhan from '../troly/BaoCaoCaNhan'
import BoTroPopup from './BoTroPopup'
import HoSoHocSinh from '../ketqua/HoSoHocSinh'
import DanhSachBoTroScreen, { moDsBoTro } from '../botro/DanhSachBoTroScreen'
import OLichSu from './OLichSuBoTro'
import { tongQuanDangYeu, type OTongQuan } from '../../lib/qlcl'
import { dsBoTro, boBoTro, guiBoTro, duyetBoTro, traLaiBoTro, NHAN_TT, TEN_MUC, TEN_UU_TIEN, type BaoDongBtk, type DongBtk } from '../../lib/boTroTk'
import { ddmmVN } from '../../lib/tuan'
import { nhoBen } from '../../lib/nho'
import { TenCT } from '../kho/ui'

// Thùy 04/12: Hồ sơ học tập + Danh sách bổ trợ (theo ngày) có ngay trong phòng (lá riêng ở sảnh vẫn giữ — cùng màn).
export type MucCl = 'dashboard' | 'chung' | 'hoso' | 'ds'   // 'bo_tro' (Đề xuất cũ) đã gỡ 04/12 — máy còn nhớ giá trị đó thì về Dashboard
type Muc = MucCl
export const MUC_CL: [MucCl, string][] = [['dashboard', 'Dashboard học tập'], ['chung', 'Tình hình chung'], ['hoso', 'Hồ sơ học tập'], ['ds', 'Danh sách bổ trợ']]
export const laMucCl = (m: unknown): m is MucCl => MUC_CL.some(([k]) => k === m)
const MUC = MUC_CL
export type HsMo = { hs: string; mon: string } | null

// Hồ sơ học tập trong phòng: mo ≠ null = em vừa bấm ở Dashboard / Danh sách (mở đúng em đó); null = về em đang xem dở lần trước.
export function HoSoTrongPhong({ mo }: { mo: HsMo }) {
  return <HoSoHocSinh key={mo ? `${mo.hs}|${mo.mon}` : 'nho'} monDau={mo?.mon} hsDau={mo?.hs ?? null} />
}
// Danh sách bổ trợ (Tổng · Sau giờ · Yếu · Dashboard) trong phòng: màn gốc là màn trọn chiều cao ⇒ đặt trong khung cao cố định.
export function DsBoTroTrongPhong({ onMoHoSo }: { onMoHoSo: (hs: string, mon: string) => void }) {
  return <div className="flex h-[calc(100vh-225px)] min-h-[480px] flex-col overflow-hidden rounded-xl border border-slate-200"><DanhSachBoTroScreen onMoHoSo={onMoHoSo} /></div>
}
// "Tạo ca sau giờ" bấm trong phòng ⇒ sang tab Sau giờ của Danh sách bổ trợ trong phòng.
export const moSauGioTrongPhong = () => moDsBoTro('saugio')
// sống tới F5: rời phòng quay lại đúng mục (CLAUDE §React)
// btO: môn × khối đang xem ở Danh sách bổ trợ, nhớ riêng cho từng ghế (Thùy 23/11: mở lại phải về đúng chỗ lần trước, không reset về khối đầu)
const NHO = nhoBen<{ muc: Muc; o: OTongQuan[] | null; ds: Record<string, DongBtk[]>; btO: Partial<Record<'tk' | 'tbm', { mon: string; khoi: string | null; lop?: string | null }>> }>('chat_luong_tk', { muc: 'dashboard', o: null, ds: {}, btO: {} }, { luu: ['muc', 'btO'] })

const ngay = (t: string | null) => (t ? new Date(t).toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit' }) : '')
const thanh = (on: boolean) => `whitespace-nowrap rounded-lg px-3 py-1 text-[12.5px] font-semibold ${on ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`

function useOCuaToi() {
  const [o, setO] = useState<OTongQuan[] | null>(NHO.o)
  useEffect(() => { tongQuanDangYeu().then((d) => { NHO.o = d; setO(d) }).catch(() => setO([])) }, [])
  return o
}

// _p: lối nhảy ra sảnh cũ (onTaoCaNhe / onMoHoSo) — từ 04/12 mọi thứ mở ngay trong phòng nên không dùng nữa; giữ chữ ký cho nơi gọi.
export function ChatLuongTK(_p: { onTaoCaNhe?: () => void; onMoHoSo?: (hs: string, mon: string) => void } = {}) {
  const [muc, setMucS] = useState<Muc>(laMucCl(NHO.muc) ? NHO.muc : 'dashboard')
  const setMuc = (m: Muc) => { NHO.muc = m; setMucS(m) }
  const cacO = useOCuaToi()
  const [hsMo, setHsMo] = useState<HsMo>(null)
  const moHoSo = (hs: string, mon: string) => { setHsMo({ hs, mon }); setMuc('hoso') }
  const onTaoCaNhe = () => { moSauGioTrongPhong(); setMuc('ds') }
  const thanhMuc = (
    <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 shadow-sm">
      {MUC.map(([k, t]) => <button key={k} onClick={() => setMuc(k)} className={thanh(muc === k)}>{t}</button>)}
    </div>
  )
  return (
    <div className="space-y-4">
      {muc !== 'dashboard' && thanhMuc}
      {muc === 'dashboard' && (cacO ? <DashboardHocTapScreen phong={{ o: cacO.map((x) => ({ mon: x.mon, khoi: x.khoi })), onMoHoSo: moHoSo, dau: thanhMuc }} /> : <>{thanhMuc}<p className="text-[13px] text-slate-400">Đang tải các khối…</p></>)}
      {muc === 'chung' && <><WidgetDangYeu className="" onTaoCaNhe={onTaoCaNhe} theoNhom /><BaoCaoCaNhan chiMuc={['tuan']} /></>}
      {muc === 'hoso' && <HoSoTrongPhong mo={hsMo} />}
      {muc === 'ds' && <DsBoTroTrongPhong onMoHoSo={moHoSo} />}
    </div>
  )
}

// ĐỀ XUẤT CŨ (luật tuần, trước 03/12) — cùng 1 màn cho 2 ghế: tk (sửa · bỏ · chốt & gửi) · tbm (duyệt · trả lại). Chọn 1 ô (môn × khối) để xem.
// Từ 03/12 chốt ở Hồ sơ là hiệu lực ngay (spec-bo-tro §0b.2). 04/12 Thùy "Gỡ đi": KHÔNG còn nơi nào mở màn này (đã bỏ khỏi thanh mục của cả hai phòng);
// giữ code + hàm DB fn_btk_* + các dòng đề xuất treo — xoá hẳn phải có lệnh riêng (Luật xoá).
export function DanhSachBoTro({ che, cacO, onMoHoSo }: { che: 'tk' | 'tbm'; cacO: OTongQuan[]; onMoHoSo?: (hs: string, mon: string) => void }) {
  const mons = [...new Set(cacO.map((o) => o.mon))]
  // lần trước xem ô nào thì mở lại đúng ô đó — chỉ dùng khi ô còn nằm trong phạm vi hiện tại (đổi phân công / đổi tài khoản thì về mặc định)
  const cu = NHO.btO[che]
  const cuHopLe = !!cu && mons.includes(cu.mon) && (cu.khoi === null ? che === 'tbm' : cacO.some((o) => o.mon === cu.mon && o.khoi === cu.khoi))
  const [mon, setMonS] = useState(cuHopLe ? cu!.mon : (mons[0] ?? ''))
  const khois = cacO.filter((o) => o.mon === mon).map((o) => o.khoi)
  const [khoi, setKhoiS] = useState<string | null>(cuHopLe ? cu!.khoi : che === 'tk' ? (khois[0] ?? null) : null)   // tbm: null = mọi khối
  const [lop, setLopS] = useState<string | null>(cuHopLe ? (cu!.lop ?? null) : null)   // lọc theo lớp (Thùy 23/11) — chỉ lọc dòng đang hiện
  const nho = (m: string, k: string | null, l: string | null = null) => { NHO.btO = { ...NHO.btO, [che]: { mon: m, khoi: k, lop: l } } }
  const setLop = (l: string | null) => { setLopS(l); nho(mon, khoi, l) }
  const setMon = (m: string) => setMonS(m)
  const setKhoi = (k: string | null) => { setKhoiS(k); setLopS(null); nho(mon, k) }
  const khoa = `${mon}|${khoi ?? '*'}`
  const [ds, setDs] = useState<DongBtk[] | null>(NHO.ds[khoa] ?? null)
  const [loi, setLoi] = useState<string | null>(null)
  const [sua, setSua] = useState<DongBtk | null>(null)
  const [traLai, setTraLai] = useState<{ id: string; lyDo: string } | null>(null)
  const [dang, setDang] = useState<string | null>(null)   // id dòng đang ghi
  const [baoXong, setBaoXong] = useState<string | null>(null)
  const [lamMoi, setLamMoi] = useState(0)

  useEffect(() => {   // đổi ô = đổi ngữ cảnh ⇒ đọc lại (giữ bản đã nhớ của ô đó cho tới khi có bản mới)
    let song = true
    setDs(NHO.ds[khoa] ?? null); setLoi(null)
    if (!mon) { setDs([]); return }   // phạm vi rỗng ⇒ không gọi (trước: gọi với 'Toán')
    dsBoTro(mon, khoi).then((d) => { if (song) { NHO.ds[khoa] = d; setDs(d) } }).catch((e) => song && setLoi(e?.message ?? String(e)))
    return () => { song = false }
  }, [khoa, lamMoi]) // eslint-disable-line react-hooks/exhaustive-deps

  const va = (id: string, f: (d: DongBtk) => DongBtk | null) => setDs((cu) => {
    const moi = (cu ?? []).flatMap((d) => { if (d.id !== id) return [d]; const x = f(d); return x ? [x] : [] })
    NHO.ds[khoa] = moi; return moi
  })
  const bao = (t: string) => { setBaoXong(t); setTimeout(() => setBaoXong(null), 2500) }
  const chay = async (id: string, f: () => Promise<void>) => { setDang(id); setLoi(null); try { await f() } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setDang(null) } }

  // các lớp có trong danh sách đang tải + dòng đang hiện theo lớp chọn (lớp nhớ từ lần trước mà nay không còn em nào ⇒ coi như Cả khối)
  const cacLop = [...new Set((ds ?? []).map((d) => d.lop).filter((x): x is string => !!x))].sort((a, b) => a.localeCompare(b, 'vi', { numeric: true }))
  const lopLoc = lop && cacLop.includes(lop) ? lop : null
  const dsHien = (ds ?? []).filter((d) => !lopLoc || d.lop === lopLoc)
  const soNhap = (ds ?? []).filter((d) => d.trang_thai === 'nhap').length
  const soCho = (ds ?? []).filter((d) => d.trang_thai === 'cho_duyet').length
  const chip = (on: boolean) => `rounded-full px-3 py-1 text-[12.5px] font-semibold ${on ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        {mons.length > 1 && mons.map((m) => <button key={m} onClick={() => { const k = che === 'tk' ? (cacO.find((o) => o.mon === m)?.khoi ?? null) : null; setMon(m); setKhoiS(k); setLopS(null); nho(m, k) }} className={chip(mon === m)}>{m}</button>)}
        {che === 'tbm' && <button onClick={() => setKhoi(null)} className={chip(khoi === null)}>Mọi khối</button>}
        {khois.map((k) => <button key={k} onClick={() => setKhoi(k)} className={chip(khoi === k)}>Khối {k}</button>)}
        {cacLop.length > 1 && (
          <select value={lopLoc ?? ''} onChange={(e) => setLop(e.target.value || null)} title="Lọc theo lớp" className="h-7 rounded-full border border-slate-200 bg-white px-2 text-[12.5px] font-semibold text-slate-700">
            <option value="">{khoi === null ? 'Mọi lớp' : 'Cả khối'}</option>
            {cacLop.map((l) => <option key={l} value={l}>Lớp {l}</option>)}
          </select>
        )}
        {lopLoc && <span className="text-[12px] text-slate-400">{dsHien.length} / {(ds ?? []).length} em</span>}
        <button onClick={() => setLamMoi((x) => x + 1)} title="Đọc lại" className="ml-1 rounded-full px-2 py-1 text-[13px] text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50">↻</button>
        {baoXong && <span className="text-[12.5px] font-semibold text-emerald-600">✓ {baoXong}</span>}
        {che === 'tk' && khoi && (
          <button disabled={soNhap === 0 || dang === 'gui'} onClick={() => chay('gui', async () => {
            const n = await guiBoTro(mon, khoi)
            setDs((cu) => (cu ?? []).map((d) => d.trang_thai === 'nhap' ? { ...d, trang_thai: 'cho_duyet', gui_at: new Date().toISOString() } : d)); bao(`Đã gửi ${n} em cho trưởng bộ môn`)
          })} className="ml-auto rounded-lg bg-indigo-600 px-4 py-1.5 text-[13px] font-bold text-white shadow-sm disabled:opacity-40">
            Chốt & gửi trưởng bộ môn{soNhap ? ` (${soNhap} em)` : ''}
          </button>
        )}
        {che === 'tbm' && soCho > 0 && <span className="ml-auto text-[12.5px] font-semibold text-amber-700">{soCho} em chờ duyệt</span>}
      </div>
      {loi && <p className="rounded-lg bg-rose-50 px-3 py-2 text-[13px] text-rose-700">{loi}</p>}
      {!ds ? <p className="text-[13px] text-slate-400">Đang tải…</p> : ds.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-[13px] text-slate-500">
          {che === 'tk' ? 'Không còn đề xuất cũ nào. Từ 03/12 chốt bổ trợ ở Hồ sơ học tập — hiệu lực ngay.' : 'Không có em nào chờ duyệt.'}
        </div>
      ) : (
        <div className="overflow-auto rounded-xl border border-slate-200">
          <table className="w-full border-separate border-spacing-0 text-[13px]">
            <thead>
              <tr className="bg-slate-50 text-left text-[11.5px] font-semibold uppercase tracking-wide text-slate-500">
                <th className="border-b border-slate-200 px-3 py-2">Học sinh</th>
                {khoi === null && <th className="border-b border-slate-200 px-2 py-2">Khối</th>}
                <th className="border-b border-slate-200 px-2 py-2">Nhóm bổ trợ</th>
                <th className="border-b border-slate-200 px-2 py-2">Mức · ưu tiên</th>
                <th className="border-b border-slate-200 px-2 py-2" title="Chuông báo động của giáo viên / trợ giảng trong tuần của đề xuất">Báo động tuần</th>
                <th className="border-b border-slate-200 px-2 py-2" title="Các ca bổ trợ em có tên trong 2 tuần gần đây (tuần trước + tuần này) và kết quả">Lịch sử bổ trợ 2 tuần</th>
                <th className="border-b border-slate-200 px-2 py-2">Trạng thái</th>
                <th className="border-b border-slate-200 px-2 py-2 text-right" />
              </tr>
            </thead>
            <tbody>
              {dsHien.map((d) => (
                <tr key={d.id} className="align-top hover:bg-slate-50/60">
                  <td className="border-b border-slate-100 px-3 py-2">
                    {onMoHoSo ? <button onClick={() => onMoHoSo(d.hoc_sinh_id, mon)} className="font-semibold text-slate-800 hover:text-indigo-700 hover:underline">{d.ho_ten}</button> : <span className="font-semibold text-slate-800">{d.ho_ten}</span>}
                    <div className="text-[11.5px] text-slate-500">{[d.lop, d.ma_hs].filter(Boolean).join(' · ')}</div>
                    {/* Thùy 23/11: chỉ thống kê dạng yếu NẰM TRONG các nhóm đã chọn; dạng yếu lẻ ghi riêng (số do DB trả) */}
                    {d.dy_chon ? (
                      <div className="text-[11.5px]">
                        <b className="text-rose-600">{d.dy_chon.trong} dạng yếu</b> <span className="text-slate-500">trong nhóm chọn</span>
                        {d.dy_chon.le > 0 && <div className="text-slate-400" title="Dạng yếu nằm ngoài các nhóm đã chọn — xử lý riêng, không tính vào đề xuất này">+ {d.dy_chon.le} dạng yếu lẻ</div>}
                      </div>
                    ) : d.dang_yeu != null && <div className="text-[11.5px] text-slate-500">{d.dang_yeu} dạng yếu</div>}
                  </td>
                  {khoi === null && <td className="border-b border-slate-100 px-2 py-2 text-slate-600">{d.khoi}</td>}
                  <td className="border-b border-slate-100 px-2 py-2">
                    {d.nhom.map((n) => {
                      const ls = d.nhom_ls?.find((x) => x.ma === n.ma)
                      return (
                        <div key={n.ma} className="mb-0.5 leading-snug">
                          <span className="text-slate-800"><TenCT ten={n.ten} /></span>{n.p != null && <b className={`ml-1 ${n.p < 50 ? 'text-rose-600' : n.p < 80 ? 'text-amber-700' : 'text-emerald-700'}`}>{n.p}%</b>}
                          {d.dy_chon && <span className="ml-1 text-[11.5px] text-slate-500">· {d.dy_chon.theo_nhom[n.ma] ?? 0} dạng yếu</span>}
                          {/* nhóm này đã từng được bổ trợ chưa (số do DB trả) */}
                          {ls && (ls.so_ca > 0
                            ? <span className="ml-1.5 whitespace-nowrap rounded bg-amber-100 px-1.5 py-px text-[11px] font-semibold text-amber-800" title="Số ca bổ trợ em có mặt và được dạy dạng thuộc nhóm này">đã bổ trợ {ls.so_ca} ca{ls.lan_cuoi ? ` · gần nhất ${ddmmVN(ls.lan_cuoi)}` : ''}</span>
                            : ls.duyet_truoc > 0
                            ? <span className="ml-1.5 whitespace-nowrap rounded bg-sky-100 px-1.5 py-px text-[11px] font-semibold text-sky-800" title="Đã có đề xuất được duyệt trước đó cho nhóm này nhưng chưa ca nào dạy">đã duyệt {ls.duyet_truoc} lần, chưa dạy</span>
                            : <span className="ml-1.5 whitespace-nowrap rounded bg-slate-100 px-1.5 py-px text-[11px] font-medium text-slate-500">chưa bổ trợ lần nào</span>)}
                        </div>
                      )
                    })}
                    {d.ghi_chu && <div className="mt-0.5 text-[11.5px] italic text-slate-500">“{d.ghi_chu}”</div>}
                  </td>
                  <td className="border-b border-slate-100 px-2 py-2 text-[12px] text-slate-600">{TEN_MUC[d.muc]}<div>Ưu tiên {TEN_UU_TIEN[d.uu_tien]}</div></td>
                  <td className="border-b border-slate-100 px-2 py-2"><OBaoDong ds={d.bao_dong ?? []} /></td>
                  <td className="border-b border-slate-100 px-2 py-2"><OLichSu ds={d.lich_su ?? []} /></td>
                  <td className="border-b border-slate-100 px-2 py-2">
                    {/* Thùy 02/12: lượt đã duyệt mà case đóng vì chưa xếp được (reset thứ Hai / người huỷ) — nhãn do DB trả */}
                    {d.chua_xep && <div className="mb-1"><span className="whitespace-nowrap rounded-md bg-orange-100 px-2 py-0.5 text-[11.5px] font-bold text-orange-800" title={d.chua_xep.tu_dong ? 'Hết tuần mà chưa xếp được buổi nào — hệ thống reset 00:00 thứ Hai' : 'Người xếp lịch huỷ vì không xếp được'}>⏭ {d.chua_xep.nhan}</span>{d.chua_xep.ly_do && <div className="mt-0.5 text-[11.5px] text-orange-700">Lý do: {d.chua_xep.ly_do}</div>}</div>}
                    <span className={`whitespace-nowrap rounded-md px-2 py-0.5 text-[11.5px] font-semibold ${NHAN_TT[d.trang_thai].cls}`}>{NHAN_TT[d.trang_thai].t}</span>
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      {d.trang_thai === 'da_duyet' ? `${d.duyet_ten ?? ''} duyệt ${ngay(d.duyet_at)} · ${d.so_dang ?? 0} dạng vào case`
                        : d.trang_thai === 'cho_duyet' ? `${d.gui_ten ?? ''} gửi ${ngay(d.gui_at)}`
                        : `${d.tao_ten ?? ''} · ${ngay(d.tao_at)}`}
                    </div>
                    {d.trang_thai === 'tra_lai' && d.ly_do_tra && <div className="mt-0.5 text-[11.5px] text-rose-600">Lý do: {d.ly_do_tra}</div>}
                  </td>
                  <td className="border-b border-slate-100 px-2 py-2 text-right">
                    {che === 'tk' && (d.trang_thai === 'nhap' || d.trang_thai === 'tra_lai') && (
                      <div className="flex justify-end gap-1">
                        <button onClick={() => setSua(d)} className="rounded-md bg-slate-100 px-2.5 py-1 text-[12px] font-semibold text-slate-700 hover:bg-slate-200">Sửa</button>
                        <button disabled={dang === d.id} onClick={() => chay(d.id, async () => { await boBoTro(d.id); va(d.id, () => null); bao('Đã bỏ khỏi danh sách') })}
                          className="rounded-md px-2.5 py-1 text-[12px] font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-40">Bỏ</button>
                      </div>
                    )}
                    {che === 'tk' && d.chua_xep && (
                      <button onClick={() => setSua(d)} title="Mở popup Bổ trợ để đề xuất lại cho tuần này (nhóm · mức · ưu tiên chọn lại theo số mới)" className="whitespace-nowrap rounded-md bg-orange-600 px-2.5 py-1 text-[12px] font-bold text-white hover:bg-orange-700">Đề xuất lại</button>
                    )}
                    {che === 'tbm' && d.trang_thai === 'cho_duyet' && (
                      traLai?.id === d.id ? (
                        <div className="flex min-w-[220px] flex-col items-end gap-1">
                          <input autoFocus value={traLai.lyDo} onChange={(e) => setTraLai({ id: d.id, lyDo: e.target.value })} placeholder="Lý do trả lại…"
                            className="w-full rounded-md border border-slate-300 px-2 py-1 text-[12.5px] text-slate-800 outline-none focus:border-slate-500" />
                          <div className="flex gap-1">
                            <button onClick={() => setTraLai(null)} className="rounded-md bg-slate-100 px-2.5 py-1 text-[12px] font-semibold text-slate-600">Thôi</button>
                            <button disabled={!traLai.lyDo.trim() || dang === d.id} onClick={() => chay(d.id, async () => {
                              await traLaiBoTro(d.id, traLai.lyDo); va(d.id, (x) => ({ ...x, trang_thai: 'tra_lai', ly_do_tra: traLai.lyDo.trim() })); setTraLai(null); bao('Đã trả lại trưởng khối')
                            })} className="rounded-md bg-rose-600 px-2.5 py-1 text-[12px] font-bold text-white disabled:opacity-40">Trả lại</button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex justify-end gap-1">
                          <button onClick={() => setTraLai({ id: d.id, lyDo: '' })} className="rounded-md px-2.5 py-1 text-[12px] font-semibold text-rose-600 hover:bg-rose-50">Trả lại</button>
                          <button disabled={dang === d.id} onClick={() => chay(d.id, async () => {
                            const kq = await duyetBoTro(d.id)
                            va(d.id, (x) => ({ ...x, trang_thai: 'da_duyet', case_id: kq.case_id, so_dang: kq.so_dang, duyet_at: new Date().toISOString() }))
                            bao(`Đã duyệt — mở case, ${kq.so_dang} dạng`)
                          })} className="rounded-md bg-emerald-600 px-3 py-1 text-[12px] font-bold text-white shadow-sm disabled:opacity-40">{dang === d.id ? '…' : 'Duyệt'}</button>
                        </div>
                      )
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-[11.5px] text-slate-400">
        {che === 'tk'
          ? 'Lịch sử bổ trợ: "hết yếu x/y dạng" = trong y dạng đã dạy ở ca đó, x dạng hiện không còn ở mức yếu (mastery lưu sẵn). Nháp sửa / bỏ được. "Chốt & gửi" gửi mọi em nháp của khối cho trưởng bộ môn; bị trả lại thì sửa rồi gửi lại. Đã duyệt = đã mở case bổ trợ như cũ (Lộc xếp lịch · TA dạy · test cuối ca).'
          : 'Duyệt = mở case bổ trợ như cũ (Lộc xếp lịch theo lịch khối; L2 TA dạy · L3, L4 giáo viên dạy; test cuối ca). Dạng vào case = các dạng chưa đạt của nhóm đã chọn. Trả lại phải ghi lý do.'}
      </p>
      {sua && <BoTroPopup hs={{ id: sua.hoc_sinh_id, ten: sua.ho_ten, lop: sua.lop }} mon={mon} onDong={() => setSua(null)}
        onXong={() => { setSua(null); setLamMoi((x) => x + 1); bao('Đã lưu') }} />}
    </div>
  )
}

// Báo động trong tuần của đề xuất (chỉ hiển thị dòng DB trả về).
const NGUON_BD: Record<string, string> = { et: 'ET', btvn: 'BTVN', danhgia: 'Đánh giá', ingame: 'Trên lớp', mt: 'MT' }
function OBaoDong({ ds }: { ds: BaoDongBtk[] }) {
  if (ds.length === 0) return <span className="text-[12px] text-slate-300">Không có</span>
  return (
    <div className="min-w-[150px] max-w-[260px] space-y-0.5 text-[12px]">
      {ds.map((b, i) => (
        <div key={i} className="leading-snug" title={[b.nguoi, b.ghi_chu].filter(Boolean).join(' — ')}>
          <span className="whitespace-nowrap font-semibold text-rose-600">🚨 {ngay(b.at)} · {NGUON_BD[b.nguon] ?? b.nguon}{b.lop ? ` · ${b.lop}` : ''}</span>
          {b.ghi_chu && <span className="text-slate-600"> — {b.ghi_chu}</span>}
        </div>
      ))}
    </div>
  )
}

