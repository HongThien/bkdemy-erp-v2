// HÀNG DUYỆT HỢP NHẤT (spec-kho-chuan.md §3, 08/09) — một hàng đợi, nhiều bộ lọc; thẻ duyệt SỬA ĐƯỢC TẠI CHỖ, lưu là chuẩn.
// Bộ lọc (prop `loc`): câu mới chờ duyệt · lời giải Claude mới · máy nghi đáp số · không kiểm được · tồn đọng — đều là
// trạng thái thật trong bảng câu (fn_kho_hang_duyet), không có bảng hàng đợi. Mỗi thẻ:
//   · Dạng: bấm mở DangPickerOne (browse + ô tìm, KHÔNG dropdown) — đổi dạng thì cụm reset (cụm nằm gọn trong 1 dạng).
//   · Cụm: pill lọc theo dạng đang chọn (listCumBai) · Đề / Đáp số / Lời giải: sửa thẳng, preview MathText.
//   · ✓ Duyệt = fn_kho_duyet_cau (áp sửa + ký, 1 transaction; sửa đáp số ⇒ DB thu hồi form TN của câu, báo số form).
//   · ✕ Từ chối = fn_kho_tu_choi_cau (kho rác, lý do bắt buộc).
// Badge kiểm đáp số: máy/AI ký khớp · NGHI kèm ghi chú "máy X ≠ kho Y" — người nhìn đề, tự tính, sửa đáp số nếu kho sai.
//
// ⭐ 11/09 (CEO Thùy): TẤT CẢ bộ lọc render theo BATCH 20 câu / lần + nút "Duyệt tất cả batch". Luồng: fetch cả list, hiện
// 20 câu đầu; TA loại câu không đạt (✕ Từ chối vào kho rác) → bấm Duyệt tất cả cho số còn lại → 20 câu kế lộ ra. Trước đây
// nghi/không kiểm/câu mới bắt đi từng thẻ (spec §3 cũ) — quá chậm, đảo lại: "loại xấu + duyệt phần còn lại" là hành vi tự
// nhiên khi TA nhìn 20 câu cùng lúc. "Duyệt tất cả" gọi fn_kho_duyet_cau KHÔNG kèm sửa (bỏ qua state sửa cục bộ của thẻ).
import { useEffect, useRef, useState } from 'react'
import { useLocDang, ChonDang } from './LocDang'
import { nhanhCuaMon, NHANH_LABEL, LOAI_CAU, listHangDuyet, duyetCauHangDuyet, tuChoiCauHangDuyet, chuyenKhoCau, listCumBai, tenCum, khoTbls, HANG_DUYET_LABEL, laDangCho,
  listNguLieuCuaCau, DANG_DE_ANH, khoiChayBanDoMoi, getDangBaiTen, type CauHangDuyet, type KhoMon, type HangDuyetLoc, type CumBai, type SuaCauDuyet, type NguLieu, type CauAnhThem } from '../../lib/kho/api'
import { MathText, LoiGiaiXem, TextAnh, NguLieuBlock, inp, TenCT } from '../kho/ui'
import { SolutionField } from '../kho/DangHub'
import DangPickerOne from '../../components/DangPickerOne'
import { myNhanSuId } from '../../lib/nhansu'
import { useNhanXet, NutCanSua, NhanXetCu, DongChoSua } from './CanSua'
import { useDeSau, NutDeSau, NhanDeSau } from './DeSau'
import PhanTrang from '../../components/PhanTrang'
import { useLocNguon, ChonNguon } from './LocNguon'
import type { MonNX, TrangThaiNX } from '../../lib/kho/nhanXet'

type Row = CauHangDuyet & { mon: KhoMon }
// Phần riêng câu Tiếng Anh (ngữ liệu dùng chung + dạng đề + unit) — RPC hàng duyệt dùng chung không trả các cột này.
type AnhThem = { cau: Record<string, CauAnhThem>; nguLieu: Record<string, NguLieu> }
const KHONG_ANH: AnhThem = { cau: {}, nguLieu: {} }
const LOAI_LABEL = Object.fromEntries(LOAI_CAU.map((x) => [x.value, x.label])) as Record<string, string>
const NHANH_HGT = 'hinh_gt' // nhánh của DangPickerOne/khoCuaMon cho kho hgt (registry tailieu.ts NHANH_CUA_MON)
const NHANH_HINH_HOC = 'hinh_hoc' // nhánh của DangPickerOne/khoCuaMon cho kho hinh_hoc_cau_hoi (registry tailieu.ts NHANH_CUA_MON)
const fmtTs = (s: string) => new Date(s).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })
const BATCH_SIZE = 20

// Bộ lọc dạng của hàng duyệt. Tab "Chưa phân dạng": mọi câu cùng 1 dạng chờ ⇒ lọc vô nghĩa — lọc theo GỢI Ý BẢN ĐỒ MỚI
// (chủ đề › nhóm › dạng bài do AI gán; rổ "chưa khớp" = ⚠ theo chủ đề). Tab khác: dạng thật như cũ. (Thùy 11/10: "ko check được riêng chủ đề tích phân")
// Khối chạy BẢN ĐỒ MỚI (Thùy 26/10, mig 202610261856): dạng của câu = DẠNG BÀI đã gán ⇒ lọc theo dạng bài ở MỌI tab (đề xuất tách riêng).
function layDangLoc(r: { dang_chinh: string; ten_dang: string; ten_chuyen_de: string; bdm_chu_de?: string | null; bdm_nhom?: string | null; bdm_dang_bai?: string | null; bdm_dang_bai_id?: string | null; bdm_trang_thai?: string | null }, loc: HangDuyetLoc, bdm = false) {
  if (bdm) {
    if (r.bdm_trang_thai === 'gan' && r.bdm_dang_bai_id) return { ma: r.bdm_dang_bai_id, ten: r.bdm_dang_bai ?? r.bdm_dang_bai_id, cd: `${r.bdm_chu_de} › ${r.bdm_nhom}` }
    if (r.bdm_trang_thai === 'de_xuat' && r.bdm_dang_bai_id) return { ma: `dx:${r.bdm_dang_bai_id}`, ten: `💡 đề xuất: ${r.bdm_dang_bai ?? r.bdm_dang_bai_id}`, cd: `${r.bdm_chu_de} › ${r.bdm_nhom}` }
    if (r.bdm_trang_thai === 'chua_khop') return { ma: `ck:${r.bdm_chu_de}`, ten: '⚠ Chưa khớp dạng bài nào', cd: r.bdm_chu_de ?? '' }
    return { ma: '_chua_dang_bai', ten: 'Chưa có dạng bài', cd: '' }
  }
  if (loc === 'chua_dang') {
    if (r.bdm_dang_bai_id) return { ma: r.bdm_dang_bai_id, ten: r.bdm_dang_bai ?? r.bdm_dang_bai_id, cd: `${r.bdm_chu_de} › ${r.bdm_nhom}` }
    if (r.bdm_trang_thai === 'chua_khop') return { ma: `ck:${r.bdm_chu_de}`, ten: '⚠ Chưa khớp dạng bài nào', cd: r.bdm_chu_de ?? '' }
    return { ma: r.dang_chinh, ten: 'Chưa có gợi ý bản đồ mới', cd: '' }
  }
  return { ma: r.dang_chinh, ten: r.ten_dang, cd: r.ten_chuyen_de }
}

export default function DuyetCauTab({ mon, khoi, loc, onChanged }: { mon: string; khoi: string; loc: HangDuyetLoc; onChanged?: () => void }) {
  const kho = nhanhCuaMon(mon).filter((n): n is KhoMon => n !== 'hinh')
  const [rows, setRows] = useState<Row[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)
  const [thongBao, setThongBao] = useState<string | null>(null)
  const [busyAll, setBusyAll] = useState(false)
  // Chip lọc nhánh — cùng khuôn ChuaGiaiTab, chỉ hiện khi môn có >1 nhánh câu (Toán = Đại+HGT).
  // Không tách nhánh trong hàng đợi gộp thì 24 câu HGT bị lẫn 58 câu Đại (K12), batch đầu toàn Đại,
  // HGT chỉ trồi lên sau khi duyệt hết Đại — quá phiền khi CEO nạp lô lớn theo nhánh (11/09).
  const [nhanh, setNhanh] = useState<KhoMon | 'all'>('all')
  const [anhThem, setAnhThem] = useState<AnhThem>(KHONG_ANH)
  const reqId = useRef(0)
  const [trang, setTrangRaw] = useState(0)   // chọn trang kiểu web (Thùy 23/10): mỗi trang BATCH_SIZE câu
  const cuon = useRef<HTMLDivElement>(null)
  const setTrang = (t: number) => { setTrangRaw(t); cuon.current?.scrollTo({ top: 0 }) }
  const nhanXet = useNhanXet('cau')   // "✎ Cần sửa": câu chờ Claude sửa tạm ẩn, sửa xong hiện lại kèm nhận xét
  const deSau = useDeSau('cau')       // "⏭ Để sau": câu chưa muốn quyết xuống cuối hàng (Thùy 20/10)
  // (môn, khối) chạy bản đồ mới (DB quyết, fn_bdm_dang_chon) ⇒ câu Đại/HGT thường chọn DẠNG BÀI, không ghi dang_chinh.
  const [khoiMoi, setKhoiMoi] = useState(false)
  useEffect(() => { let song = true; setKhoiMoi(false); void khoiChayBanDoMoi(khoi, mon).then((m) => { if (song) setKhoiMoi(m) }); return () => { song = false } }, [mon, khoi])
  const laBdm = (r: Row) => khoiMoi && (r.mon === 'toan' || r.mon === 'hgt') && r.loai_cau !== 'dung_sai'

  async function reload() {
    const my = ++reqId.current
    setLoading(true); setErr(null); setRows([])
    try {
      const lists = await Promise.all(kho.map((k) => listHangDuyet(k, loc, khoi)))
      if (my !== reqId.current) return
      const all = kho.flatMap((k, i) => lists[i].map((r) => ({ ...r, mon: k })))
      // Câu Anh: kéo ngữ liệu + dạng đề theo lô 100 mã (tránh URL .in() quá dài — CLAUDE.md §2 debug 400)
      const maAnh = all.filter((r) => r.mon === 'anh').map((r) => r.ma_cau)
      const them: AnhThem = { cau: {}, nguLieu: {} }
      for (let i = 0; i < maAnh.length; i += 100) {
        const x = await listNguLieuCuaCau(maAnh.slice(i, i + 100))
        Object.assign(them.cau, x.cau); Object.assign(them.nguLieu, x.nguLieu)
      }
      if (my !== reqId.current) return
      setAnhThem(them)
      setRows(all)
    } catch (e: any) { if (my === reqId.current) setErr(e.message ?? String(e)) }
    finally { if (my === reqId.current) setLoading(false) }
  }
  useEffect(() => { setNhanh('all'); locDang.reset(); locNguon.reset(); setTrangRaw(0); reload() }, [mon, khoi, loc]) // eslint-disable-line

  function bao(msg: string) { setThongBao(msg); setTimeout(() => setThongBao(null), 2500) }
  function xong(r: Row, msg: string) { setRows((a) => a.filter((x) => !(x.mon === r.mon && x.ma_cau === r.ma_cau))); bao(msg); onChanged?.() }

  // Lọc theo chip nhánh; batch 20 câu / lần (CEO 11/09). Sau khi duyệt/từ chối trong batch, câu bị filter khỏi rows → batch tự dịch xuống.
  const rowsNhanh = deSau.xep((nhanh === 'all' ? rows : rows.filter((r) => r.mon === nhanh)).filter((r) => !nhanXet.dangChoSua(r.mon, r.ma_cau)), (r) => [r.mon, r.ma_cau])
  const soChoSua = rows.filter((r) => nhanXet.dangChoSua(r.mon, r.ma_cau)).length
  // Lọc theo DẠNG (Thùy 06/10) — lựa chọn = các dạng đang có câu trong hàng duyệt (LocDang.tsx, dùng chung mọi tab duyệt).
  // Lọc NGUỒN tài liệu (Thùy 27/10): Đề thi · Đề cương · Sách <tác giả> · Kho cũ — tính ở DB, chỉ Toán Đại/HGT có nguồn tài liệu
  const locNguon = useLocNguon(rowsNhanh, (r) => r.ma_cau, (r) => r.mon === 'toan' || r.mon === 'hgt')
  const locDang = useLocDang(locNguon.loc, (r) => layDangLoc(r, loc, laBdm(r)))
  const rowsShown = locDang.loc
  // Trang đang mở: duyệt/từ chối xong thì câu rời hàng, câu trang sau tự dồn lên (như web). Trang vượt số trang (hàng vơi) ⇒ về trang cuối.
  const soTrang = Math.max(1, Math.ceil(rowsShown.length / BATCH_SIZE))
  const tC = Math.min(trang, soTrang - 1)
  const batch = rowsShown.slice(tC * BATCH_SIZE, tC * BATCH_SIZE + BATCH_SIZE)
  const demNhanh = (m: KhoMon) => rows.filter((r) => r.mon === m).length
  // ⭐ 13/09 (Thùy: "t phân vào toạ độ hoá nhiều nhưng kho chỉ có 1 câu"): batch cũ gọi duyệt với sua={} ⇒ dạng/đề/đáp số
  // người vừa sửa trên từng thẻ bị BỎ, câu duyệt với dạng cũ (mất 140 lượt chọn dạng tối 13/09). Thẻ báo sửa đang chờ lên
  // đây (suaRef), batch áp ĐÚNG sửa của từng thẻ. Không lift state lên cha (thẻ vẫn tự quản form), chỉ gương lại kết quả.
  const suaRef = useRef(new Map<string, SuaCauDuyet>())
  const keyOf = (r: Row) => `${r.mon}:${r.ma_cau}`
  // Câu đã "⏭ Để sau" = chưa muốn quyết ⇒ duyệt hàng loạt KHÔNG cuốn theo (phải duyệt lẻ).
  const batchDuyet = batch.filter((r) => !deSau.luc(r.mon, r.ma_cau))
  async function onDuyetTatCa() {
    const batch = batchDuyet
    const soSua = batch.filter((r) => suaRef.current.has(keyOf(r))).length
    if (!batch.length || !confirm(`Duyệt cả ${batch.length} câu trong batch này${soSua ? ` — áp dụng sửa đang chờ trên ${soSua} thẻ (dạng/đề/đáp số/lời giải)` : ' (không thẻ nào có sửa)'}? Câu không đạt hãy Từ chối trước.`)) return
    setBusyAll(true)
    try {
      const nguoi = await myNhanSuId()
      const idsOk = new Set<string>()
      for (const r of batch) {
        try { await duyetCauHangDuyet(r.mon, r.ma_cau, nguoi, suaRef.current.get(keyOf(r)) ?? {}); idsOk.add(keyOf(r)); suaRef.current.delete(keyOf(r)) }
        catch { /* bỏ qua câu lỗi, tiếp tục */ }
      }
      setRows((a) => a.filter((x) => !idsOk.has(`${x.mon}:${x.ma_cau}`)))
      bao(`✓ Đã duyệt ${idsOk.size}/${batch.length} câu trong batch`)
      onChanged?.()
    } finally { setBusyAll(false) }
  }

  const chip = (n: KhoMon | 'all', label: string, count: number) => (
    <button key={n} onClick={() => { setNhanh(n); locDang.reset(); setTrangRaw(0) }}
      className={`rounded-full px-3 py-0.5 text-[12px] font-medium transition ${nhanh === n ? 'bg-violet-600 text-white' : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:text-slate-800'} ${count === 0 && n !== 'all' ? 'opacity-50' : ''}`}>
      {label} <span className={nhanh === n ? 'text-violet-200' : 'text-slate-400'}>{count}</span>
    </button>
  )

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white px-6 py-2.5">
        <span className="text-[12px] text-slate-500">
          Trang <b className="text-slate-800">{tC + 1}</b>/{soTrang} · <b>{rowsShown.length}</b> câu · {HANG_DUYET_LABEL[loc]} · khối {khoi}
          {nhanh !== 'all' && <> · <span className="text-slate-700">{NHANH_LABEL[nhanh]}</span></>}
        </span>
        {kho.length > 1 && (
          <div className="flex items-center gap-1.5">
            {chip('all', 'Tất cả', rows.length)}
            {kho.map((n) => chip(n, NHANH_LABEL[n], demNhanh(n)))}
          </div>
        )}
        <ChonNguon opts={locNguon.opts} value={locNguon.nguonChon} tong={locNguon.tong} dangNap={locNguon.dangNap}
          onChange={(v) => { locNguon.setChon(v); locDang.reset(); setTrangRaw(0) }} />
        <ChonDang opts={locDang.opts} value={locDang.dangChon} onChange={(v) => { locDang.setChon(v); setTrangRaw(0) }} tong={locDang.tong}
          nhan={loc === 'chua_dang' || khoiMoi ? 'Dạng bài (bản đồ mới)' : undefined} />
        {loc === 'nghi' && <span className="text-[12px] text-amber-700">Máy/AI tính ra khác đáp số kho. Xem đề, tự tính; kho sai thì sửa đáp số rồi Duyệt — form trắc nghiệm của câu sẽ tự thu hồi để sinh lại.</span>}
        {loc === 'cau_moi' && <span className="text-[12px] text-slate-500">Câu vào kho sau 08/09 — HS chưa thấy tới khi duyệt.</span>}
        {loc === 'chua_dang' && <span className="text-[12px] text-amber-700">{khoiMoi
          ? 'Câu chưa có DẠNG BÀI (bản đồ mới). Bấm 📁 chọn dạng bài — hoặc 💡 nhận đề xuất — rồi Duyệt; dạng bài ghi ngay khi duyệt. Không có duyệt hàng loạt ở tab này.'
          : 'Câu nhập kho mà Claude không chắc dạng (§1.5 thà bỏ trống). Lọc theo «Dạng bài (bản đồ mới)» để xem riêng 1 chủ đề; bấm 📁 chọn dạng thật cho từng câu rồi Duyệt — không có duyệt hàng loạt ở tab này.'}</span>}
        {thongBao && <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-[12px] font-medium text-emerald-700">{thongBao}</span>}
        {/* Tab Chưa phân dạng: không có batch — mọi câu đều còn dạng chờ, DB (trg_chan_duyet_dang_cho) sẽ chặn từng câu. */}
        {loc !== 'chua_dang' && (
          <button onClick={onDuyetTatCa} disabled={!batchDuyet.length || busyAll}
            className="ml-auto rounded-md bg-emerald-600 px-3.5 py-1.5 text-[13px] font-medium text-white shadow-sm hover:bg-emerald-500 disabled:opacity-40">
            {busyAll ? '⏳ Đang duyệt…' : `✓ Duyệt tất cả trang này (${batchDuyet.length})`}
          </button>
        )}
      </div>
      {!loading && soTrang > 1 && (
        <div className="border-b border-slate-100 bg-slate-50 px-6 py-1.5"><PhanTrang trang={tC} soTrang={soTrang} onChon={setTrang} tong={rowsShown.length} coTrang={BATCH_SIZE} /></div>
      )}
      <div ref={cuon} className="flex-1 overflow-auto px-3 py-3">
        {loading ? <p className="text-sm text-slate-400">Đang tải…</p>
          : err ? <p className="text-sm text-rose-600">Lỗi: {err}</p>
          : rowsShown.length === 0 ? <p className="text-sm text-slate-400">Không có câu nào ở {mon}{nhanh !== 'all' ? ` · ${NHANH_LABEL[nhanh]}` : ''} · khối {khoi} · {HANG_DUYET_LABEL[loc]}. 🎉</p>
          : (
            <>
              <div className="mb-3"><DongChoSua n={soChoSua} /></div>
              <ul className="space-y-5">{batch.map((r) => <The key={`${r.mon}:${r.ma_cau}`} r={r} mon={mon} busyAll={busyAll} bdm={laBdm(r)}
                deSauAt={deSau.luc(r.mon, r.ma_cau)} onDeSau={() => deSau.ghi(r.mon as MonNX, r.ma_cau, 'Duyệt kho › câu').then(() => bao(`⏭ ${r.ma_cau} xuống cuối hàng — duyệt sau`))}
                nx={nhanXet.cua(r.mon, r.ma_cau)} onCanSua={(t) => { nhanXet.vaNX(t); bao(`✎ Đã gửi nhận xét ${r.ma_cau} — chờ Claude sửa`); onChanged?.() }}
                anh={r.mon === 'anh' ? { cau: anhThem.cau[r.ma_cau], nl: anhThem.cau[r.ma_cau]?.ngu_lieu ? anhThem.nguLieu[anhThem.cau[r.ma_cau].ngu_lieu!] : undefined } : undefined} onXong={(msg) => xong(r, msg)}
                onSua={(s) => { if (s) suaRef.current.set(keyOf(r), s); else suaRef.current.delete(keyOf(r)) }} />)}</ul>
              {soTrang > 1 && <div className="mt-5 flex justify-center"><PhanTrang trang={tC} soTrang={soTrang} onChon={setTrang} /></div>}
            </>
          )}
      </div>
    </div>
  )
}

// 1 thẻ duyệt: state sửa cục bộ, so với bản gốc để chỉ gửi key ĐÃ ĐỔI (DB: key vắng = giữ nguyên).
// `bdm` = câu thường Đại/HGT ở khối chạy bản đồ mới: nút 📁 chọn DẠNG BÀI (gán khi Duyệt, nguon 'nguoi'), không cụm, không đổi dang_chinh.
function The({ r, mon, busyAll, bdm, onXong, onSua, anh, nx, onCanSua, deSauAt, onDeSau }: { r: Row; mon: string; busyAll: boolean; bdm: boolean; onXong: (msg: string) => void; onSua: (s: SuaCauDuyet | null) => void; anh?: { cau?: CauAnhThem; nl?: NguLieu }; nx?: TrangThaiNX; onCanSua: (t: TrangThaiNX) => void; deSauAt: string | null; onDeSau: () => Promise<void> }) {
  const laAnh = r.mon === 'anh'
  const Chu = laAnh ? TextAnh : MathText   // câu Anh: chữ thường + gạch chân, không công thức / tự in đậm
  const [de, setDe] = useState(r.noi_dung)
  const [dapAn, setDapAn] = useState(r.dap_an ?? '')
  const [loiGiai, setLoiGiai] = useState(r.loi_giai ?? '')
  const [opts, setOpts] = useState<string[]>(r.lua_chon ?? [])
  const [dang, setDang] = useState({ ma: r.dang_chinh, ten: r.ten_dang, cd: r.ten_chuyen_de })
  const [cum, setCum] = useState<string | null>(r.ma_cum)
  // Dạng bài ĐANG gán (bdm_cau_dang: của câu hoặc câu gốc) — đề xuất KHÔNG tính là gán, phải bấm 💡 nhận.
  const dbGoc = r.bdm_trang_thai === 'gan' && r.bdm_dang_bai_id ? { id: r.bdm_dang_bai_id, ten: r.bdm_dang_bai ?? r.bdm_dang_bai_id, cd: `${r.bdm_chu_de ?? ''} › ${r.bdm_nhom ?? ''}` } : null
  const [dangBai, setDangBai] = useState(dbGoc)
  const [cums, setCums] = useState<CumBai[] | null>(null)   // null = chưa tải
  const [suaDe, setSuaDe] = useState(false)
  const [suaLg, setSuaLg] = useState(false)
  const [suaOpts, setSuaOpts] = useState(false)
  const [pickDang, setPickDang] = useState(false)
  const [tuChoi, setTuChoi] = useState<string | null>(null) // null = ô từ chối đóng
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const cauTbl = khoTbls(r.mon).cauTbl
  const hasOpts = !!(r.lua_chon && r.lua_chon.length)

  useEffect(() => { if (bdm) return; let alive = true; listCumBai(dang.ma, cauTbl).then((c) => { if (alive) setCums(c) }).catch(() => { if (alive) setCums([]) }); return () => { alive = false } }, [dang.ma, cauTbl, bdm])

  const doiDe = de.trim() !== r.noi_dung.trim()
  const doiDap = dapAn.trim() !== (r.dap_an ?? '').trim()
  const doiLg = loiGiai.trim() !== (r.loi_giai ?? '').trim()
  const doiOpts = hasOpts && opts.some((o, i) => o.trim() !== (r.lua_chon![i] ?? '').trim())
  const doiDang = !bdm && dang.ma !== r.dang_chinh
  const doiCum = !bdm && (cum ?? null) !== (r.ma_cum ?? null)
  const doiDangBai = bdm && !!dangBai && dangBai.id !== dbGoc?.id
  const coSua = doiDe || doiDap || doiLg || doiOpts || doiDang || doiCum || doiDangBai
  // Thiếu dạng = luật DB (trg_chan_duyet_dang_cho): bản đồ mới ⇒ dạng chờ mà chưa có dạng bài; bản đồ cũ ⇒ dạng chờ.
  const thieuDang = bdm ? laDangCho(r.dang_chinh) && !dangBai : laDangCho(dang.ma)

  function chonDangBai(id: string, ten?: string, cd?: string) {
    setPickDang(false)
    setDangBai({ id, ten: ten ?? id, cd: cd ?? '' })
    if (!ten) void getDangBaiTen(id).then((t) => { if (t) setDangBai((d) => (d && d.id === id ? { id, ten: t.ten, cd: t.cd } : d)) }).catch(() => {})
  }
  function chonDang(maDang: string) {
    // DangPickerOne chỉ trả mã — tên hiện tạm là mã, DB trả tên thật khi tải lại; cụm reset vì cụm thuộc dạng.
    setDang({ ma: maDang, ten: maDang === r.dang_chinh ? r.ten_dang : maDang, cd: maDang === r.dang_chinh ? r.ten_chuyen_de : '' })
    setCum(maDang === r.dang_chinh ? r.ma_cum : null); setPickDang(false)
  }
  // Gói sửa gửi DB (key vắng = giữ nguyên) — dùng cho nút Duyệt lẻ VÀ gương lên cha để "Duyệt tất cả batch" áp đúng.
  function tinhSua(): SuaCauDuyet {
    const sua: SuaCauDuyet = {}
    if (doiDe) sua.noi_dung = de.trim()
    if (doiDap) sua.dap_an = dapAn.trim()
    if (doiLg) sua.loi_giai = loiGiai.trim()
    if (doiOpts) sua.lua_chon = opts.map((o) => o.trim())
    if (doiDang) sua.dang_chinh = dang.ma
    if (doiCum || doiDang) sua.ma_cum = cum
    if (doiDangBai) sua.dang_bai = dangBai!.id
    return sua
  }
  useEffect(() => { onSua(coSua ? tinhSua() : null) }, [de, dapAn, loiGiai, opts, dang.ma, cum, dangBai?.id, coSua]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => onSua(null), []) // eslint-disable-line react-hooks/exhaustive-deps
  async function onDuyet() {
    setBusy(true); setErr(null)
    try {
      const sua = tinhSua()
      const kq = await duyetCauHangDuyet(r.mon, r.ma_cau, await myNhanSuId(), sua)
      onXong(`✓ Đã duyệt ${r.ma_cau}${coSua ? ' (có sửa)' : ''}${kq.thu_hoi_form ? ` · thu hồi ${kq.thu_hoi_form} form trắc nghiệm để sinh lại` : ''}`)
    } catch (e: any) { setErr(e.message ?? String(e)); setBusy(false) }
  }
  async function onTuChoi() {
    const lyDo = (tuChoi ?? '').trim(); if (!lyDo) return
    setBusy(true); setErr(null)
    try { await tuChoiCauHangDuyet(r.mon, r.ma_cau, await myNhanSuId(), lyDo); onXong(`✕ Đã đưa ${r.ma_cau} vào kho rác`) }
    catch (e: any) { setErr(e.message ?? String(e)); setBusy(false) }
  }
  // Chuyển kho Đại số ↔ Hình giải tích (Thùy 01/12): chỉ câu Toán đang ở dạng chờ; câu nhận mã mới ở kho kia ⇒ rời hàng duyệt này.
  // Rào + cổng trưởng khối ở DB (fn_kho_cau_chuyen_kho) — câu vướng thì DB trả lý do, hiện ngay dưới nút.
  const sangKho: 'dai' | 'hgt' | null = r.mon === 'toan' ? 'hgt' : r.mon === 'hgt' ? 'dai' : null
  const [hoiChuyen, setHoiChuyen] = useState(false)
  async function onChuyenKho() {
    if (!sangKho) return
    setBusy(true); setErr(null)
    try {
      const kq = await chuyenKhoCau([r.ma_cau], sangKho)
      if (kq.ok.length) onXong(`⇄ Đã chuyển ${r.ma_cau} sang kho ${sangKho === 'hgt' ? 'Hình giải tích' : 'Đại số'} — mã mới ${kq.ok[0].ma_moi}`)
      else { setErr(kq.loi[0]?.loi ?? 'Không chuyển được'); setBusy(false); setHoiChuyen(false) }
    } catch (e: any) { setErr(e.message ?? String(e)); setBusy(false); setHoiChuyen(false) }
  }

  const lbl = 'mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400'
  const box = 'rounded-md border border-slate-200 bg-slate-50/50 px-3 py-2 text-[15px] leading-relaxed text-slate-800'
  const kiemBadge = r.kiem_may === 'nghi'
    ? <span className="rounded bg-amber-100 px-2 py-0.5 font-medium text-amber-800" title={r.kiem_may_at ? `${r.kiem_may_boi} · ${fmtTs(r.kiem_may_at)}` : undefined}>⚠ {r.kiem_may_boi === 'mcq-auto' ? 'máy' : r.kiem_may_boi} nghi: {r.kiem_may_ghi}</span>
    : r.kiem_may === 'khop' ? <span className="rounded bg-emerald-50 px-2 py-0.5 text-emerald-700">✓ {r.kiem_may_boi === 'mcq-auto' ? 'máy' : r.kiem_may_boi} đã kiểm khớp</span>
    : r.kiem_may === 'khong_kiem_duoc' ? <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600" title={r.kiem_may_ghi ?? undefined}>? không kiểm được</span>
    : null

  // ⭐ Thùy 21/11: MỖI CÂU = 1 THẺ TO, 1 HÀNG, 3 CỘT — ĐỀ (trái) · LỜI GIẢI + ĐÁP SỐ (giữa) · CHỖ DUYỆT (phải: kiểm máy, dạng, cụm, nút).
  // Chức năng giữ nguyên; chỉ đổi bố cục. Cột phải dính (sticky) khi thẻ cao hơn màn. Màn hẹp (<lg): xếp dọc đề → giải → duyệt.
  return (
    <li className={`grid grid-cols-1 rounded-xl border bg-white shadow-sm lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(300px,360px)] ${r.kiem_may === 'nghi' ? 'border-amber-300' : 'border-slate-200'}`}>
      {/* ── TRÁI: ĐỀ ── */}
      <section className="min-w-0 p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[12px] text-slate-500">
          <span className="rounded bg-violet-50 px-2 py-0.5 font-medium text-violet-700">{NHANH_LABEL[r.mon]}</span>
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600">{r.ma_cau}</code>
          <span>Khối {r.khoi} · {LOAI_LABEL[r.loai_cau] ?? r.loai_cau}</span>
          {laAnh && anh?.cau && <span className="rounded bg-sky-50 px-1.5 py-0.5 text-sky-700">{DANG_DE_ANH[anh.cau.dang_de] ?? anh.cau.dang_de}{anh.cau.unit_sgk ? ` · ${anh.cau.unit_sgk}` : ''}</span>}
          {r.nguon === 'clone' && <span className="rounded bg-amber-50 px-1.5 py-0.5 text-amber-700">clone</span>}
          {r.nguon_giai === 'ai' && <span className="rounded bg-sky-50 px-1.5 py-0.5 text-sky-700">lời giải AI{r.giai_method ? ` · ${r.giai_method}` : ''}</span>}
          <span className="text-slate-400">· vào kho {fmtTs(r.created_at)}</span>
        </div>
        <div className="flex items-center justify-between"><span className={lbl}>Đề bài{doiDe ? ' · đã sửa' : ''}</span>
          <button onClick={() => setSuaDe((v) => !v)} className="text-[11px] font-medium text-slate-400 hover:text-indigo-600">{suaDe ? '✓ Xong' : '✎ Sửa'}</button></div>
        {suaDe ? <textarea value={de} onChange={(e) => setDe(e.target.value)} className={`${inp} min-h-[160px] font-mono text-[13px]`} />
          : <div className={`${box} text-[16px]`}>{anh?.nl && <NguLieuBlock nl={anh.nl} thuTu={anh.cau?.thu_tu_trong_ngu_lieu} gon />}<Chu>{de}</Chu></div>}
        {r.anh_de && <img src={r.anh_de} alt="ảnh đề" className="mt-2 max-h-72 w-auto max-w-full rounded-lg border border-slate-200" />}
        {hasOpts && (
          <div className="mt-3">
            <div className="flex items-center justify-between">
              <span className={lbl}>Phương án{doiOpts ? ' · đã sửa' : ''}</span>
              <button onClick={() => setSuaOpts((v) => !v)} className="text-[11px] font-medium text-slate-400 hover:text-indigo-600">{suaOpts ? '✓ Xong' : '✎ Sửa'}</button>
            </div>
            {suaOpts ? (
              <ul className="space-y-1">
                {opts.map((o, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="w-4 shrink-0 text-[13px] font-medium text-slate-500">{String.fromCharCode(65 + i)}.</span>
                    <input value={o} onChange={(e) => setOpts((a) => a.map((x, j) => (j === i ? e.target.value : x)))}
                      className={`${inp} font-mono text-[13px] ${o.trim() !== (r.lua_chon![i] ?? '').trim() ? 'border-indigo-400 bg-indigo-50/40' : ''}`} />
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="space-y-1 text-[15px] text-slate-600">
                {opts.map((o, i) => <li key={i} className={String.fromCharCode(65 + i) === (r.dap_an ?? '').trim().toUpperCase() ? 'font-medium text-emerald-700' : ''}>{String.fromCharCode(65 + i)}. <Chu>{o}</Chu></li>)}
              </ul>
            )}
          </div>
        )}
        {r.menh_de && (
          <ul className="mt-3 space-y-1 text-[15px] text-slate-600">
            {r.menh_de.map((m, i) => <li key={i}>{String.fromCharCode(97 + i)}) <MathText>{m.noi_dung}</MathText> <span className="text-slate-400">[{m.dap_an}]</span></li>)}
          </ul>
        )}
      </section>

      {/* ── GIỮA: LỜI GIẢI + ĐÁP SỐ ── */}
      <section className="min-w-0 border-t border-slate-100 p-5 lg:border-l lg:border-t-0">
        <div className="mb-3 flex items-center gap-2">
          <span className={`${lbl} mb-0`}>Đáp số{doiDap ? ' · đã sửa' : ''}</span>
          <input value={dapAn} onChange={(e) => setDapAn(e.target.value)} placeholder={hasOpts ? 'Chữ cái đúng (A/B/C/D)' : 'LaTeX, vd \\dfrac{3}{4}'}
            className={`${inp} ${doiDap ? 'border-indigo-400 bg-indigo-50/40' : ''} ${r.kiem_may === 'nghi' && !doiDap ? 'border-amber-400' : ''}`} />
          {dapAn.trim() && <span className="shrink-0 rounded-md bg-slate-50 px-2 py-1 text-[15px]"><MathText>{dapAn}</MathText></span>}
        </div>
        <div className="flex items-center justify-between"><span className={lbl}>Lời giải{doiLg ? ' · đã sửa' : ''}{r.nguon_giai === 'ai' ? ' (AI)' : ''}</span>
          <button onClick={() => setSuaLg((v) => !v)} className="text-[11px] font-medium text-slate-400 hover:text-indigo-600">{suaLg ? '✓ Xong' : '✎ Sửa'}</button></div>
        {suaLg ? <SolutionField value={loiGiai} onChange={setLoiGiai} taClassName={`${inp} min-h-[260px] font-mono text-[13px]`} />
          : <div className={`${box} text-[16px]`}>{loiGiai || r.anh_dap_an ? <LoiGiaiXem raw={loiGiai} chiLoiGiai hinh={r.anh_dap_an} /> : '—'}</div>}
        {suaLg && r.anh_dap_an && <img src={r.anh_dap_an} alt="ảnh giải" className="mt-2 max-h-72 w-auto max-w-full rounded-lg border border-slate-200" />}
      </section>

      {/* ── PHẢI: CHỖ DUYỆT ── */}
      <aside className="min-w-0 rounded-b-xl border-t border-slate-100 bg-slate-50/70 p-4 lg:rounded-b-none lg:rounded-r-xl lg:border-l lg:border-t-0">
        <div className="flex flex-col gap-3 lg:sticky lg:top-3">
          <div className="flex flex-wrap items-center gap-1.5 text-[12px]">
            {kiemBadge}
            {!r.kho_chuan && <span className="rounded bg-rose-50 px-1.5 py-0.5 text-rose-700" title="Chỗ chọn câu cho HS/ET không lấy câu này tới khi duyệt">ngoài kho chuẩn</span>}
            <NhanDeSau at={deSauAt} />
          </div>

          {nx && <NhanXetCu t={nx} />}

          {/* Bản đồ mới: DẠNG BÀI (gán) — không cụm, dạng cũ chỉ hiện để đối chiếu */}
          {bdm ? (
            <div className="flex flex-col items-start gap-2 text-[12px]">
              <button onClick={() => setPickDang(true)} disabled={busy || busyAll} title="Chọn dạng bài (bản đồ mới) — ghi khi bấm Duyệt"
                className={`w-full rounded-md border px-2.5 py-1.5 text-left font-medium hover:border-indigo-400 hover:bg-indigo-50 ${!dangBai ? 'border-amber-400 bg-amber-50 text-amber-800' : doiDangBai ? 'border-indigo-400 bg-indigo-50 text-indigo-800' : 'border-slate-200 bg-white text-slate-700'}`}>
                📁 {dangBai ? <>{dangBai.cd ? <span className="text-slate-400"><TenCT ten={dangBai.cd} /> › </span> : null}<TenCT ten={dangBai.ten} /> <code className="ml-1 text-[11px] text-slate-400">{dangBai.id}</code></> : 'Chưa có dạng bài — bấm để chọn'}
              </button>
              {r.bdm_trang_thai === 'de_xuat' && r.bdm_dang_bai_id && dangBai?.id !== r.bdm_dang_bai_id && (
                <button onClick={() => chonDangBai(r.bdm_dang_bai_id!, r.bdm_dang_bai ?? undefined, `${r.bdm_chu_de ?? ''} › ${r.bdm_nhom ?? ''}`)} disabled={busy || busyAll}
                  title={r.bdm_ly_do ? `Lý do đề xuất: ${r.bdm_ly_do}` : 'Đề xuất dạng bài chờ duyệt — bấm để nhận (ghi khi Duyệt)'}
                  className="rounded bg-violet-50 px-1.5 py-0.5 text-left text-violet-700 ring-1 ring-violet-200 hover:bg-violet-100">💡 Đề xuất: <TenCT ten={r.bdm_chu_de} /> › <TenCT ten={r.bdm_nhom} /> › <TenCT ten={r.bdm_dang_bai} /> — nhận</button>
              )}
              {r.bdm_trang_thai === 'chua_khop' && <span className="rounded bg-amber-50 px-1.5 py-0.5 text-amber-700" title={r.bdm_ly_do ?? ''}>⚠ Chưa khớp dạng bài (<TenCT ten={r.bdm_chu_de} />){r.bdm_ly_do ? ` — ${r.bdm_ly_do}` : ''}</span>}
              {doiDangBai && dbGoc && <span className="text-slate-400">trước: <TenCT ten={dbGoc.ten} /></span>}
              {!laDangCho(r.dang_chinh) && <span className="text-slate-400" title="Mã dạng bản đồ cũ — chỉ lưu trữ, không sửa ở đây">dạng cũ: <TenCT ten={r.ten_dang} /> <code>{r.dang_chinh}</code></span>}
            </div>
          ) : (
            <div className="flex flex-col items-start gap-2 text-[12px]">
              <button onClick={() => setPickDang(true)} disabled={busy || busyAll} title="Đổi dạng (mở bảng tìm dạng)"
                className={`w-full rounded-md border px-2.5 py-1.5 text-left font-medium hover:border-indigo-400 hover:bg-indigo-50 ${laDangCho(dang.ma) ? 'border-amber-400 bg-amber-50 text-amber-800' : doiDang ? 'border-indigo-400 bg-indigo-50 text-indigo-800' : 'border-slate-200 bg-white text-slate-700'}`}>
                📁 {dang.cd ? <span className="text-slate-400"><TenCT ten={dang.cd} /> › </span> : null}<TenCT ten={dang.ten} /> <code className="ml-1 text-[11px] text-slate-400">{dang.ma}</code>
              </button>
              {r.dang_ai_de_xuat && r.dang_ai_de_xuat !== r.dang_chinh && <span className="text-slate-400" title="Dạng AI gán lúc vào kho">AI đề xuất: <code>{r.dang_ai_de_xuat}</code></span>}
              {r.bdm_trang_thai === 'gan' && <span className="rounded bg-violet-50 px-1.5 py-0.5 text-violet-700" title="AI gán vào dạng bài của bản đồ mới (dai_bdm_gan_cau) — chờ Thùy xác nhận">🆕 <TenCT ten={r.bdm_chu_de} /> › <TenCT ten={r.bdm_nhom} /> › <TenCT ten={r.bdm_dang_bai} /></span>}
              {r.bdm_trang_thai === 'chua_khop' && <span className="rounded bg-amber-50 px-1.5 py-0.5 text-amber-700" title={r.bdm_ly_do ?? ''}>⚠ Chưa khớp dạng bài (<TenCT ten={r.bdm_chu_de} />){r.bdm_ly_do ? ` — ${r.bdm_ly_do}` : ''}</span>}
              {!laAnh && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-slate-400">Cụm:</span>
                  {cums === null ? <span className="text-slate-400">…</span>
                    : (
                      <>
                        <button onClick={() => setCum(null)} disabled={busy || busyAll}
                          className={`rounded-full px-2.5 py-0.5 ${cum === null ? 'bg-slate-700 text-white' : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:text-slate-800'}`}>chưa phân</button>
                        {cums.map((c) => (
                          <button key={c.ma_cum} onClick={() => setCum(c.ma_cum)} disabled={busy || busyAll} title={c.ghi_chu ?? c.ma_cum}
                            className={`rounded-full px-2.5 py-0.5 ${cum === c.ma_cum ? 'bg-indigo-600 text-white' : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:text-slate-800'}`}>{tenCum(c)}</button>
                        ))}
                        {cums.length === 0 && <span className="text-slate-400">(dạng chưa có cụm)</span>}
                      </>
                    )}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-col gap-2 border-t border-slate-200 pt-3">
            {/* Dạng chờ "Chưa phân dạng": thiếu data (dạng thật) ⇒ disable là đúng luật §6; DB cũng chặn (trg_chan_duyet_dang_cho). */}
            <button onClick={onDuyet} disabled={busy || busyAll || !de.trim() || thieuDang}
              title={thieuDang ? (bdm ? 'Câu chưa có dạng bài — bấm 📁 chọn dạng bài rồi mới duyệt được' : 'Câu chưa phân dạng — bấm 📁 chọn dạng thật rồi mới duyệt được') : undefined}
              className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-[14px] font-semibold text-white shadow-sm hover:bg-emerald-500 disabled:opacity-40">
              {busy ? '⏳…' : thieuDang ? (bdm ? '⚠ Chọn dạng bài trước' : '⚠ Chọn dạng trước') : coSua ? '✓ Lưu sửa + Duyệt' : '✓ Duyệt'}
            </button>
            <div className="flex flex-wrap items-center gap-1.5">
              <NutDeSau nho onDeSau={onDeSau} disabled={busy || busyAll} />
              <NutCanSua nho doiTuong="cau" mon={r.mon as MonNX} ma={r.ma_cau} man="Duyệt kho › câu" onXong={onCanSua} />
              {sangKho && laDangCho(r.dang_chinh) && !dbGoc && (
                <button onClick={() => setHoiChuyen((v) => !v)} disabled={busy || busyAll}
                  title={`Câu nằm sai kho (vd câu vectơ ở kho Đại số) ⇒ chuyển sang kho ${sangKho === 'hgt' ? 'Hình giải tích' : 'Đại số'} để xếp được vào dạng bài của chủ đề bên đó`}
                  className="rounded-md px-2.5 py-1 text-[12px] font-medium text-indigo-600 hover:bg-indigo-50 disabled:opacity-40">⇄ Sang {sangKho === 'hgt' ? 'Hình giải tích' : 'Đại số'}</button>
              )}
              <button onClick={() => setTuChoi(tuChoi === null ? '' : null)} disabled={busy || busyAll}
                className="ml-auto rounded-md px-2.5 py-1 text-[12px] font-medium text-rose-600 hover:bg-rose-50 disabled:opacity-40">✕ Từ chối</button>
            </div>
            {hoiChuyen && sangKho && (
              <div className="flex flex-col gap-2 rounded-lg border border-indigo-200 bg-indigo-50/40 p-2.5 text-[12.5px] text-slate-700">
                <span>Chuyển câu này sang kho <b>{sangKho === 'hgt' ? 'Hình giải tích' : 'Đại số'}</b>? Câu nhận <b>mã mới</b> ở kho đó (đề thi chứa câu tự trỏ sang mã mới), mã cũ vào kho rác. Sau đó phân dạng ở hàng duyệt của kho bên kia.</span>
                <div className="flex gap-2">
                  <button onClick={onChuyenKho} disabled={busy} className="rounded-md bg-indigo-600 px-3 py-1.5 text-[12px] font-medium text-white hover:bg-indigo-500 disabled:opacity-40">{busy ? '⏳…' : 'Xác nhận chuyển'}</button>
                  <button onClick={() => setHoiChuyen(false)} className="rounded-md px-2 py-1.5 text-[12px] text-slate-500 hover:bg-slate-100">Huỷ</button>
                </div>
              </div>
            )}
            {tuChoi !== null && (
              <div className="flex flex-col gap-2 rounded-lg border border-rose-200 bg-rose-50/40 p-2.5">
                <input autoFocus value={tuChoi} onChange={(e) => setTuChoi(e.target.value)} placeholder="Lý do từ chối (bắt buộc) — câu vào kho rác, khôi phục được ở Kho"
                  className={`${inp} border-rose-200`} onKeyDown={(e) => { if (e.key === 'Enter') onTuChoi() }} />
                <div className="flex gap-2">
                  <button onClick={onTuChoi} disabled={busy || !tuChoi.trim()} className="rounded-md bg-rose-600 px-3 py-1.5 text-[12px] font-medium text-white hover:bg-rose-500 disabled:opacity-40">Xác nhận từ chối</button>
                  <button onClick={() => setTuChoi(null)} className="rounded-md px-2 py-1.5 text-[12px] text-slate-500 hover:bg-slate-100">Huỷ</button>
                </div>
              </div>
            )}
            {err && <p className="text-xs text-rose-600">{err}</p>}
          </div>
        </div>
      </aside>
      {pickDang && (
        <DangPickerOne khoi={r.khoi} mon={mon} nhanh={r.mon === 'hgt' ? NHANH_HGT : r.mon === 'hinh_hoc' ? NHANH_HINH_HOC : null} banDoMoi={bdm}
          onClose={() => setPickDang(false)} onPick={(maDang, nh) => (nh === 'bdm' ? chonDangBai(maDang) : chonDang(maDang))} />
      )}
    </li>
  )
}
