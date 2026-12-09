// ChamBtvn — màn CHẤM BTVN HỢP NHẤT 2 ĐƯỜNG (PLAN-app-ta.md §5, CEO chốt 30/08 ④⑤⑥):
// · HS nộp APP (📱): xem xấp ảnh + VẼ ĐÁNH DẤU lên ảnh (bản mới path_cham, ảnh gốc immutable)
//   + Đ/C/S per câu (gami_grades — ĐÚNG đường cũ) + trạng thái nộp HỆ ĐỀ XUẤT (TA tick xác nhận)
//   + nhận xét CHỌN TỪ LIST + 📤 Trả bài → PH thấy bài chấm + đáp án.
// · HS không nộp app: chấm nhập tay từ bài Zalo y hệt BtvnTab ERP (2 đường sống song song).
// Đóng BTVN = fn_dong_btvn (EXP như cũ + TỰ TRẢ nốt lượt nộp đã chấm). BTVN vẫn THAM KHẢO —
// không mastery/Elo (CEO ⑦).
// Màn chấm 1 HS (09/09): full-screen, landscape = ảnh+tool 70% trái · form 30% phải; portrait = xếp dọc.
// HS không có ảnh = chấm giấy, chỉ có form.
import { useEffect, useRef, useState } from 'react'
import JSZip from 'jszip'
import {
  listProblems, listGrades, gradeET, gradeETBulk, deleteGrade, loadBTVNForBuoi, syncBTVNProblems,
  loadHinhForBuoiPhase, syncHinhProblems, getBtvnKetQua, setBtvnKetQua, closeBTVN, reopenBTVN,
  listCanhBao,
  type BuoiHocHS, type Problem, type Grade, type ETResult, type BtvnKQ, type BtvnTrangThai, type BtvnThaiDo, type CanhBao, type DangTaiLieu, type LuoiSync, laOHinh,
} from '../../lib/gami'
import { listNopTheoBuoi, deXuatTrangThai, signUrls, uploadAnhCham, boAnhCham, xoayAnh, doiChoAnh, listNhanXetMau, setNhanXet, traBai, xacNhanBuoi, chuyenBuoi, listBuoiBtvnCuaLop, type BtvnNop, type BtvnNopAnh, type NhanXetMau, type BuoiBtvn } from '../../lib/btvnnop'
import { ddmmVN, thuCuaNgay } from '../../lib/tuan'
import { tenHienThiDs } from '../../lib/hoten'
import { ET_KQ, DongBar, CanhBaoLuoi, type BuoiFull } from './ChamBuoi'
import { ChuongBaoDong, ChipCanhBao, useDangTaiLieu, hopDang } from '../../components/ChuongBaoDong'
import { TenCT } from '../kho/ui'

const NOP_OPTS: { v: BtvnTrangThai; l: string }[] = [
  { v: 'nop_dung_han', l: 'Nộp đúng hạn' }, { v: 'nop_muon', l: 'Nộp muộn' }, { v: 'xin_phep', l: 'Đã xin phép' }, { v: 'khong_lam', l: 'Không làm bài' },
]
const THAIDO_OPTS: { v: BtvnThaiDo; l: string }[] = [
  { v: 'nghiem_tuc', l: 'Nghiêm túc' }, { v: 'chua_het_suc', l: 'Chưa hết sức' }, { v: 'chua_nghiem_tuc', l: 'Chưa nghiêm túc' }, { v: 'chong_doi', l: 'Chống đối' },
]

type DeXuat = { nopAt: string; deXuat: string }

export default function ChamBtvn({ buoi, roster, tenDang, napTenDang, onChange }: {
  buoi: BuoiFull; roster: BuoiHocHS[]; tenDang: (md: string | null) => string
  napTenDang: (mds: (string | null)[]) => Promise<void>; onChange: () => void
}) {
  const buoiId = buoi.id
  const [probs, setProbs] = useState<Problem[]>([])
  const [grades, setGrades] = useState<Grade[]>([])
  const [missing, setMissing] = useState(false)
  const [sync, setSync] = useState<LuoiSync | null>(null) // lưới ↔ phiếu BTVN có khớp không (banner như ET)
  const [kq, setKq] = useState<Record<string, BtvnKQ>>({})
  const [nop, setNop] = useState<Record<string, BtvnNop>>({})
  const [deXuat, setDeXuat] = useState<Record<string, DeXuat>>({})
  const [urls, setUrls] = useState<Record<string, string>>({})
  const [nxMau, setNxMau] = useState<NhanXetMau[]>([])
  const [cb, setCb] = useState<CanhBao[]>([])
  const [loading, setLoading] = useState(true)
  const [closing, setClosing] = useState(false)
  const [hsMo, setHsMo] = useState<string | null>(null)
  const dong = !!buoi.btvn_dong_at
  const coMat = roster.filter((r) => r.diem_danh === 'co_mat')
  // HS nộp app nhưng KHÔNG co_mat (vắng/chưa điểm danh) vẫn hiện để chấm — bài đã nộp là bài thật.
  const themNop = roster.filter((r) => r.diem_danh !== 'co_mat' && nop[r.hoc_sinh_id])
  const dsHS = [...coMat, ...themNop]
  const tenHT = tenHienThiDs(dsHS.map((r) => r.hoc_sinh?.ho_ten))
  const dangBuoi = [...new Set(probs.map((p) => p.ma_dang).filter(Boolean))] as string[]
  const dangTL = useDangTaiLieu(buoi.id, 'btvn', buoi.lop?.mon) // 🚨 luật chung chuông (CEO 09/09): dạng có trong PHIẾU BTVN

  async function reloadP() {
    const [p, g] = await Promise.all([listProblems(buoiId, 'btvn'), listGrades(buoiId)])
    setProbs(p); setGrades(g); napTenDang(p.map((x) => x.ma_dang))
  }
  async function reloadNop() {
    const n = await listNopTheoBuoi(buoiId)
    setNop(n)
    const paths = Object.values(n).flatMap((x) => x.anh.flatMap((a) => [a.path, a.path_cham].filter(Boolean) as string[]))
    setUrls(await signUrls(paths).catch(() => ({})))
  }
  // Nạp lưới = sync bám PHIẾU BTVN (lớp+ngày). `dongHienTai` truyền tường minh vì gọi lại NGAY sau "Mở lại"
  // (effect chỉ chạy theo buoiId). Bài học 7S1 20/09 (23/09): gán nhầm phiếu → chấm → đóng → gán lại ⇒ sync
  // từ chối đổi cấu trúc (đúng luật) nhưng kết quả bị nuốt ⇒ lưới đứng im không lý do. Xem BtvnTab ERP.
  async function napLuoi(dongHienTai: boolean) {
    try {
      const { btvnId, caus } = await loadBTVNForBuoi(buoiId)
      // TUẦN TỰ — Đại + Hình chia sẻ slot problem_no (xem BtvnTab ERP).
      const s = btvnId ? await syncBTVNProblems(buoiId, caus, dongHienTai) : null
      const { dapAn: hinhDapAn } = await loadHinhForBuoiPhase(buoiId, 'btvn')
      const sh = hinhDapAn.length ? await syncHinhProblems(buoiId, 'btvn', hinhDapAn, dongHienTai) : null
      setMissing(!btvnId && !hinhDapAn.length)
      setSync(s || sh ? {
        probs: [...(s?.probs ?? []), ...(sh?.probs ?? [])], moCoi: [...(s?.moCoi ?? []), ...(sh?.moCoi ?? [])],
        khongRoRang: s?.khongRoRang ?? sh?.khongRoRang ?? null, doiCauTruc: !!(s?.doiCauTruc || sh?.doiCauTruc),
      } : null)
      await reloadP()
    } catch { setMissing(true) }
  }
  useEffect(() => { (async () => {
    setLoading(true)
    await napLuoi(dong)
    try {
      const [k, dx, nx, c] = await Promise.all([
        getBtvnKetQua(buoiId), deXuatTrangThai(buoiId).catch(() => ({})), listNhanXetMau().catch(() => []), listCanhBao(buoiId).catch(() => []),
      ])
      setKq(k); setDeXuat(dx); setNxMau(nx); setCb(c)
      await reloadNop()
    } catch { /* bảng nộp chưa có (migration chưa áp) → app vẫn chấm đường tay */ }
    setLoading(false)
  })() }, [buoiId]) // eslint-disable-line

  const gradeOf = (pid: string, hsid: string) => grades.find((g) => g.problem_id === pid && g.hoc_sinh_id === hsid)
  async function pickKQ(pid: string, hsId: string, result: ETResult) {
    const g = gradeOf(pid, hsId)
    try { if (g?.result === result) await deleteGrade(pid, hsId); else await gradeET({ buoiId, problemId: pid, hocSinhId: hsId, result, loi: [] }); await reloadP() }
    catch (e: any) { alert(e.message ?? String(e)) }
  }
  async function bulkRow(hsId: string, result: ETResult) {
    if (!probs.length) return
    const daCham = probs.filter((p) => gradeOf(p.id, hsId)).length
    if (daCham > 0 && !confirm(`Đã chấm ${daCham}/${probs.length} câu — GHI ĐÈ tất cả thành "${ET_KQ.find((k) => k.v === result)?.lbl}"?`)) return
    try { await gradeETBulk({ buoiId, hocSinhId: hsId, problemIds: probs.map((p) => p.id), result }); await reloadP() }
    catch (e: any) { alert(e.message ?? String(e)) }
  }
  async function setKQField(hsId: string, patch: Partial<BtvnKQ>) {
    setKq((m) => ({ ...m, [hsId]: { ...(m[hsId] ?? { trang_thai_nop: null, thai_do: null }), ...patch } }))
    try { await setBtvnKetQua(buoiId, hsId, patch) } catch (e: any) { alert(e.message ?? String(e)) }
  }
  async function dong_() {
    if (closing) return
    if (!confirm('Đóng BTVN? Thưởng EXP theo trạng thái nộp + tự TRẢ BÀI các lượt nộp app đã chấm.')) return
    setClosing(true)
    try { const r = await closeBTVN(buoiId); if (r.already) alert('BTVN đã đóng.'); else { alert(`Đã đóng BTVN — thưởng EXP cho ${r.thuong} HS.`); onChange() } }
    catch (e: any) { alert(e?.message ?? String(e)) } finally { setClosing(false) }
  }
  // Mở lại BTVN đã đóng để sửa (dùng cả ở thanh đầu danh sách và trong màn chấm từng em).
  async function moLai_() {
    if (!confirm('Mở lại BTVN? EXP đã thưởng sẽ tính lại khi đóng.')) return
    try { await reopenBTVN(buoiId); onChange(); await napLuoi(false) } catch (e: any) { alert(e?.message ?? String(e)) }
  }
  async function traBai_(hsId: string) {
    try { await traBai(buoiId, hsId); await reloadNop() } catch (e: any) { alert(e.message ?? String(e)) }
  }
  // Hệ chỉ GÁN TẠM buổi khi PH nộp không định danh — TA chốt tại đây (CEO 30/08 đêm).
  async function xacNhan_(hsId: string) {
    try { await xacNhanBuoi(buoiId, hsId); await reloadNop() } catch (e: any) { alert(e.message ?? String(e)) }
  }
  async function chuyen_(hsId: string, buoiMoi: string) {
    try { await chuyenBuoi(hsId, buoiId, buoiMoi); setHsMo(null); await reloadNop() } catch (e: any) { alert(e.message ?? String(e)) }
  }
  async function toggleNhanXet(hsId: string, ma: string) {
    const n = nop[hsId]
    if (!n) return
    const on = n.nhan_xet_ma.includes(ma)
    const next = on ? n.nhan_xet_ma.filter((x) => x !== ma) : [...n.nhan_xet_ma, ma]
    setNop((cur) => ({ ...cur, [hsId]: { ...cur[hsId], nhan_xet_ma: next } }))
    try { await setNhanXet(buoiId, hsId, next) } catch (e: any) { alert(e.message ?? String(e)); reloadNop() }
  }

  if (loading) return <p className="text-[13px] text-slate-400">Đang tải BTVN…</p>
  if (missing && Object.keys(nop).length === 0)
    return <p className="text-[13px] text-slate-400">Chưa có BTVN cho buổi này (khớp <b className="text-slate-600">lớp + ngày</b>) và chưa có HS nào nộp qua app.</p>
  if (dsHS.length === 0) return <p className="text-[13px] text-slate-400">Chưa có HS điểm danh "có mặt" và chưa ai nộp app.</p>

  const soNop = Object.keys(nop).length
  const iMo = dsHS.findIndex((r) => r.hoc_sinh_id === hsMo)
  const rMo = iMo >= 0 ? dsHS[iMo] : null
  return (
    <div>
      <div className="mb-2.5 flex items-center gap-2">
        <span className="text-[12px] text-slate-400">{probs.length} câu · {dsHS.length} HS{soNop > 0 && <> · <b className="text-teal-700">📱 {soNop} nộp app</b></>}</span>
        <div className="ml-auto"><DongBar dong={dong} dongLbl="Đóng BTVN" onDong={dong_} onMoLai={moLai_} closing={closing} /></div>
      </div>
      {/* Lưới KHÔNG khớp phiếu BTVN — báo rõ như tab ET (trước 23/09 màn này nuốt kết quả sync, đứng im không lý do). */}
      {sync?.doiCauTruc && <CanhBaoLuoi mau="amber" text="Phiếu BTVN của buổi đã đổi sau khi đóng — lưới giữ theo lúc chấm. Muốn bám phiếu mới: ↩ Mở lại, hệ tự đồng bộ (ô cũ còn điểm giữ lại, đánh dấu Ngoài phiếu)." />}
      {sync?.khongRoRang === 'lech_so' && <CanhBaoLuoi mau="rose" text={`Số ô (${probs.length}) khác số câu trong phiếu — hệ KHÔNG tự đoán ô nào ứng câu nào. Đối chiếu trên ERP desktop.`} />}
      {sync?.khongRoRang === 'lech_dang' && <CanhBaoLuoi mau="rose" text="Dạng của ô không khớp dạng của câu (phiếu bị thay/bớt câu ở giữa sau khi chấm) — hệ không đoán. Đối chiếu trên ERP desktop." />}
      {!!sync?.moCoi.length && <CanhBaoLuoi mau="rose" text={`${sync.moCoi.length} ô có điểm nhưng câu không còn trong phiếu — điểm giữ nguyên, ô đánh dấu Ngoài phiếu.`} />}

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {dsHS.map((r, i) => {
          const hsId = r.hoc_sinh_id
          const n = nop[hsId]
          const dx = deXuat[hsId]
          const daChamSo = probs.filter((p) => gradeOf(p.id, hsId)).length
          const daVe = n?.anh.filter((a) => a.path_cham).length ?? 0
          return (
            <button key={r.id} onClick={() => setHsMo(hsId)} className="flex min-h-[52px] w-full items-center gap-2 rounded-2xl border border-slate-200/70 bg-white px-3 py-2 text-left shadow-sm active:bg-slate-50">
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-[13.5px] font-bold text-slate-800">
                  <span className="truncate">{tenHT[i]}</span>
                  {r.diem_danh !== 'co_mat' && <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">vắng buổi</span>}
                </p>
                <p className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-slate-400">
                  {n ? (
                    <>
                      <span className="rounded bg-teal-50 px-1.5 py-0.5 font-semibold text-teal-700">📱 {n.anh.length} ảnh{daVe > 0 && ` · ✎ ${daVe}`}</span>
                      {!n.buoi_xac_nhan_at && <span className="rounded bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-700">⚠ chưa chốt buổi</span>}
                      {dx && <span className={`rounded px-1.5 py-0.5 font-semibold ${dx.deXuat === 'nop_dung_han' ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-orange-600'}`}>đề xuất: {dx.deXuat === 'nop_dung_han' ? 'đúng hạn' : 'nộp muộn'}</span>}
                      {n.tra_at ? <span className="rounded bg-indigo-50 px-1.5 py-0.5 font-semibold text-indigo-600">✓ đã trả PH</span> : null}
                    </>
                  ) : <span>chấm giấy / Zalo</span>}
                  {probs.length > 0 && <span>· chấm {daChamSo}/{probs.length}</span>}
                </p>
              </div>
              <span className="text-slate-300">›</span>
            </button>
          )
        })}
      </div>

      {rMo && (
        <ChamMotHS key={rMo.hoc_sinh_id} r={rMo} ten={tenHT[iMo]} buoi={buoi} n={nop[rMo.hoc_sinh_id]} dx={deXuat[rMo.hoc_sinh_id]}
          v={kq[rMo.hoc_sinh_id] ?? { trang_thai_nop: null, thai_do: null }} probs={probs} gradeOf={gradeOf} dong={dong} moCoiIds={new Set((sync?.moCoi ?? []).map((m) => m.problem.id))}
          urls={urls} nxMau={nxMau} dangTaiLieu={hopDang(dangTL.dang, dangBuoi, tenDang)} dangLoading={dangTL.loading} tenDang={tenDang} cb={cb.filter((x) => x.hoc_sinh_id === rMo.hoc_sinh_id)}
          onClose={() => setHsMo(null)} moLai={moLai_} pickKQ={pickKQ} bulkRow={bulkRow} setKQField={setKQField} traBai={traBai_}
          xacNhan={xacNhan_} chuyen={chuyen_} toggleNhanXet={toggleNhanXet} reloadNop={reloadNop}
          onCanhBaoChanged={async () => setCb(await listCanhBao(buoiId))} />
      )}
    </div>
  )
}

// ── MÀN CHẤM 1 HS — full-screen. Landscape: ảnh+tool 70% trái · form 30% phải. Portrait: ảnh trên, form dưới.
// HS không có ảnh (chấm giấy) → chỉ form.
function ChamMotHS({ r, ten, buoi, n, dx, v, probs, gradeOf, dong, moCoiIds, urls, nxMau, dangTaiLieu, dangLoading, tenDang, cb,
  onClose, moLai, pickKQ, bulkRow, setKQField, traBai, xacNhan, chuyen, toggleNhanXet, reloadNop, onCanhBaoChanged }: {
  r: BuoiHocHS; ten: string; buoi: BuoiFull; n?: BtvnNop; dx?: DeXuat; v: BtvnKQ; probs: Problem[]
  gradeOf: (pid: string, hsId: string) => Grade | undefined; dong: boolean; moCoiIds: Set<string>; urls: Record<string, string>
  nxMau: NhanXetMau[]; dangTaiLieu: DangTaiLieu[]; dangLoading: boolean; tenDang: (md: string | null) => string; cb: CanhBao[]
  onClose: () => void; moLai: () => void; pickKQ: (pid: string, hsId: string, result: ETResult) => void; bulkRow: (hsId: string, result: ETResult) => void
  setKQField: (hsId: string, patch: Partial<BtvnKQ>) => void; traBai: (hsId: string) => void; xacNhan: (hsId: string) => void
  chuyen: (hsId: string, buoiMoi: string) => void; toggleNhanXet: (hsId: string, ma: string) => void
  reloadNop: () => Promise<void>; onCanhBaoChanged: () => Promise<void>
}) {
  const hsId = r.hoc_sinh_id
  const coAnh = !!n && n.anh.length > 0
  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-slate-100" style={{ paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="flex min-h-[46px] items-center gap-2 border-b border-slate-200 bg-white px-3">
        <button onClick={onClose} className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-semibold text-slate-600 active:bg-slate-100">‹ Danh sách</button>
        <p className="min-w-0 flex-1 truncate text-[14px] font-bold text-slate-900">{ten}
          {r.diem_danh !== 'co_mat' && <span className="ml-1.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">vắng buổi</span>}
          {!coAnh && <span className="ml-1.5 text-[11.5px] font-medium text-slate-400">chấm giấy</span>}
        </p>
        {n && (n.tra_at
          ? <span className="rounded-lg bg-indigo-50 px-2.5 py-1.5 text-[12px] font-semibold text-indigo-600">✓ Đã trả PH</span>
          : <button onClick={() => { if (confirm('Trả bài cho PH? PH sẽ thấy ảnh bài chấm + kết quả + đáp án chi tiết.')) traBai(hsId) }}
              disabled={!n.buoi_xac_nhan_at} title={n.buoi_xac_nhan_at ? '' : 'Chốt buổi trước đã'}
              className="min-h-[36px] rounded-lg bg-indigo-600 px-3 text-[12.5px] font-semibold text-white active:bg-indigo-500 disabled:opacity-40">📤 Trả bài PH</button>)}
      </div>

      <div className="flex min-h-0 flex-1 flex-col landscape:flex-row">
        {coAnh && (
          <div className="flex min-h-0 flex-col border-slate-200 portrait:h-[70%] portrait:border-b landscape:w-[70%] landscape:border-r">
            <VeAnh key={hsId} ten={ten} anhDs={n!.anh} urls={urls} reloadNop={reloadNop} daTra={!!n!.tra_at} />
          </div>
        )}
        <div className="min-h-0 flex-1 overflow-y-auto bg-white px-3 py-2.5">
          {/* BTVN đã đóng ⇒ mọi nút Đ/C/S + trạng thái bị khoá; nói rõ lý do + cho mở lại NGAY TẠI ĐÂY (TA báo 16/10: bấm hoàn thành xong không sửa lại được). */}
          {dong && (
            <div className="mb-2.5 flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 p-2.5">
              <p className="min-w-0 flex-1 text-[12px] font-medium text-amber-800">🔒 BTVN buổi này đã đóng nên chưa sửa được. Muốn chấm thêm / sửa: bấm <b>Mở lại</b>, sửa xong nhớ đóng lại.</p>
              <button onClick={moLai} className="min-h-[36px] shrink-0 rounded-lg bg-amber-600 px-3 text-[12.5px] font-bold text-white active:bg-amber-500">↩ Mở lại</button>
            </div>
          )}
          {n && !n.buoi_xac_nhan_at && !dong && (
            <ChotBuoiBanner lopId={buoi.lop_id ?? ''} buoiNgay={buoi.ngay} onDungBuoi={() => xacNhan(hsId)} onChuyen={(bm) => chuyen(hsId, bm)} />
          )}

          <p className="mb-1 text-[11px] font-semibold text-slate-400">Trạng thái nộp{dx ? ' (hệ đề xuất ←)' : ''}:</p>
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {NOP_OPTS.map((o) => (
              <button key={o.v} disabled={dong} onClick={() => setKQField(hsId, { trang_thai_nop: v.trang_thai_nop === o.v ? null : o.v })}
                className={`min-h-[34px] rounded-lg border px-2.5 text-[12px] font-semibold disabled:opacity-50 ${v.trang_thai_nop === o.v ? 'border-transparent bg-teal-600 text-white' : dx && dx.deXuat === o.v && !v.trang_thai_nop ? 'border-teal-400 border-dashed text-teal-700' : 'border-slate-200 text-slate-500'}`}>{o.l}{dx && dx.deXuat === o.v && !v.trang_thai_nop ? ' ←' : ''}</button>
            ))}
          </div>
          <p className="mb-1 text-[11px] font-semibold text-slate-400">Thái độ:</p>
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {THAIDO_OPTS.map((o) => (
              <button key={o.v} disabled={dong} onClick={() => setKQField(hsId, { thai_do: v.thai_do === o.v ? null : o.v })}
                className={`min-h-[34px] rounded-lg border px-2.5 text-[12px] font-semibold disabled:opacity-50 ${v.thai_do === o.v ? 'border-transparent bg-slate-700 text-white' : 'border-slate-200 text-slate-500'}`}>{o.l}</button>
            ))}
          </div>

          {/* chấm per câu Đ/C/S (tham khảo — không mastery/Elo) */}
          {probs.length > 0 && (
            <div className="mb-2.5 rounded-xl border border-slate-100 bg-slate-50/60 p-2">
              <div className="mb-1.5 flex items-center gap-1.5">
                <span className="text-[11px] font-semibold text-slate-400">Tất cả:</span>
                {ET_KQ.map((k) => (
                  <button key={k.v} onClick={() => bulkRow(hsId, k.v)} disabled={dong} className={`h-8 w-9 rounded-lg border bg-white text-[12px] font-bold ${k.idle} disabled:opacity-40`}>{k.lbl}</button>
                ))}
              </div>
              <div className="flex flex-col gap-1">
                {probs.map((p) => {
                  const g = gradeOf(p.id, hsId)
                  return (
                    <div key={p.id} className="flex items-center gap-2">
                      <span className="min-w-0 flex-1 truncate text-[12px] text-slate-600">
                        <b>{moCoiIds.has(p.id) ? 'Ngoài phiếu' : laOHinh(p) ? `Bài ${p.hinh_nhan}` : `Câu ${p.problem_no}`}</b>
                        <span className="text-slate-400"> · <TenCT ten={laOHinh(p) ? 'Hình' : tenDang(p.ma_dang)} /></span>
                      </span>
                      <div className="flex gap-1">
                        {ET_KQ.map((k) => (
                          <button key={k.v} onClick={() => pickKQ(p.id, hsId, k.v)} disabled={dong}
                            className={`h-9 w-10 rounded-lg border text-[13px] font-bold transition ${g?.result === k.v ? k.sel : `${k.idle} bg-white`} ${dong && g?.result !== k.v ? 'opacity-40' : ''}`}>{k.lbl}</button>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* nhận xét gửi PH — CHỌN TỪ LIST (CEO 30/08), chỉ có nghĩa với lượt nộp app */}
          {n && nxMau.length > 0 && (
            <div className="mb-2.5">
              <p className="mb-1 text-[11px] font-semibold text-slate-400">Nhận xét gửi PH (chọn):</p>
              <div className="flex flex-wrap gap-1.5">
                {nxMau.map((m) => {
                  const on = n.nhan_xet_ma.includes(m.ma)
                  return (
                    <button key={m.ma} onClick={() => toggleNhanXet(hsId, m.ma)}
                      className={`rounded-lg border px-2 py-1 text-left text-[11.5px] font-medium ${on ? 'border-transparent bg-teal-600 text-white' : 'border-slate-200 text-slate-500'}`}>{m.noi_dung}</button>
                  )
                })}
              </div>
            </div>
          )}

          {/* 🚨 chuông dùng chung (CEO 09/09): luôn bấm được, dạng = có trong phiếu BTVN + ghi chú */}
          <div className="flex flex-wrap items-center gap-1.5">
            <ChuongBaoDong buoiId={buoi.id} hsId={hsId} hsTen={r.hoc_sinh?.ho_ten ?? '?'} nguon="btvn" khoi={buoi.lop?.khoi} mon={buoi.lop?.mon} nhan="Kém dạng"
              className="min-h-[38px] rounded-lg border border-rose-200 px-2.5 text-[12.5px] font-semibold text-rose-600 active:bg-rose-50"
              dangTaiLieu={dangTaiLieu} dangLoading={dangLoading} onSaved={() => { void onCanhBaoChanged() }} />
            <ChipCanhBao cb={cb} tenDang={tenDang} mon={buoi.lop?.mon} onChanged={() => { void onCanhBaoChanged() }} />
          </div>
        </div>
      </div>
    </div>
  )
}

// Banner chốt buổi: "✓ Đúng buổi này" hoặc "→ Buổi khác" (picker 12 buổi có BTVN của lớp).
function ChotBuoiBanner({ lopId, buoiNgay, onDungBuoi, onChuyen }: {
  lopId: string; buoiNgay: string; onDungBuoi: () => void; onChuyen: (buoiMoi: string) => void
}) {
  const [moPicker, setMoPicker] = useState(false)
  const [dsBuoi, setDsBuoi] = useState<BuoiBtvn[] | null>(null)
  async function moChuyen() {
    setMoPicker(true)
    if (!dsBuoi && lopId) setDsBuoi(await listBuoiBtvnCuaLop(lopId).catch(() => []))
  }
  return (
    <div className="mb-2.5 rounded-xl border border-amber-300 bg-amber-50 p-2.5">
      <p className="mb-1.5 text-[12px] font-medium text-amber-800">⚠ PH nộp không chọn buổi — hệ <b>gán tạm</b> vào buổi học gần nhất. Nộp muộn/nộp bù thì chuyển sang đúng buổi; chốt rồi mới trả bài được.</p>
      <div className="flex flex-wrap gap-1.5">
        <button onClick={onDungBuoi} className="min-h-[36px] rounded-lg bg-amber-600 px-3 text-[12.5px] font-bold text-white active:bg-amber-500">✓ Đúng buổi này</button>
        <button onClick={moChuyen} className="min-h-[36px] rounded-lg border border-amber-400 px-3 text-[12.5px] font-semibold text-amber-800 active:bg-amber-100">→ Bài thuộc buổi khác</button>
      </div>
      {moPicker && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-900/40 p-3 sm:items-center" onClick={() => setMoPicker(false)}>
          <div className="max-h-[70dvh] w-full max-w-[440px] overflow-auto rounded-2xl bg-white p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <p className="mb-2 text-[14px] font-bold text-slate-900">Chuyển bài sang buổi nào?</p>
            {dsBuoi === null ? <p className="text-[12px] text-slate-400">Đang tải…</p>
              : dsBuoi.filter((b) => b.ngay !== buoiNgay).length === 0 ? <p className="text-[12px] text-slate-400">Lớp không có buổi nào khác trong 60 ngày gần đây.</p>
              : dsBuoi.filter((b) => b.ngay !== buoiNgay).map((b) => (
                <button key={b.id} onClick={() => { setMoPicker(false); onChuyen(b.id) }}
                  className="mb-1.5 flex min-h-[44px] w-full items-center gap-2 rounded-xl border border-slate-200 px-3 text-left active:bg-slate-50">
                  <span className="text-[13.5px] font-semibold text-slate-800">{thuCuaNgay(b.ngay)} · {ddmmVN(b.ngay)}</span>
                  <span className="ml-auto flex gap-1">
                    {b.co_phieu ? <span className="rounded bg-teal-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-teal-700">có phiếu BTVN</span>
                      : <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10.5px] font-semibold text-slate-400">không có phiếu</span>}
                    {b.dong && <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10.5px] font-semibold text-slate-500">đã đóng</span>}
                  </span>
                </button>
              ))}
            <button onClick={() => setMoPicker(false)} className="mt-1 min-h-[40px] w-full rounded-lg text-[13px] text-slate-500">Huỷ</button>
          </div>
        </div>
      )}
    </div>
  )
}


// ── VẼ ĐÁNH DẤU lên xấp ảnh. Ảnh = <img> lớp dưới, nét vẽ = canvas TRONG SUỐT lớp trên (tẩy chỉ xoá nét,
// không đụng ảnh); Lưu = ghép 2 lớp thành PNG MỚI (path_cham) — ảnh gốc immutable. Nét CHƯA LƯU của từng
// trang giữ trong memory khi chuyển trang (mất khi đóng màn). Toạ độ chạm map qua tỉ lệ rect (né zoom CSS).
// Bộ tool (CEO 09/09): bút đỏ/xanh (iPad) · tẩy · dấu Đ/S đỏ · khoanh ◯ / khung ▭ kéo to nhỏ · chữ (laptop,
// ô nhập tại chỗ) · cỡ Nhỏ/Vừa/Lớn áp cho chữ + dấu + nét · phím tắt 1 2 3 D S T O R, Ctrl+Z.
type Tool = 'xem' | 'but' | 'tay' | 'D' | 'S' | 'text' | 'tron' | 'cn'
type Co = number // cỡ chữ kiểu Paint (14…72) — px trên ảnh rộng 800, ảnh khác tự tỉ lệ
type Xoay = 0 | 90 | 180 | 270
type Nen = { w: number; h: number; el: CanvasImageSource } // ảnh nền (đã xoay) — vẽ lên canvas nền + ghép khi lưu
type Mark =
  | { k: 'net'; mau: string; tay: boolean; pts: { x: number; y: number }[] }
  | { k: 'dau'; loai: 'D' | 'S'; x: number; y: number; co: Co }
  | { k: 'text'; x: number; y: number; text: string; co: Co; mau: string }
  | { k: 'hinh'; loai: 'tron' | 'cn'; x1: number; y1: number; x2: number; y2: number }
const DO = '#e11d48', XANH = '#2563eb', DEN = '#111827'
// Màu áp cho Bút + Chữ (CEO 09/09: cần đen ngoài đỏ/xanh). Đ/S/khoanh/khung luôn đỏ.
const MAUS: { v: string; lbl: string; cls: string; phim: string }[] = [
  { v: DO, lbl: 'Đỏ', cls: 'bg-rose-600', phim: '1' },
  { v: XANH, lbl: 'Xanh', cls: 'bg-blue-600', phim: '2' },
  { v: DEN, lbl: 'Đen', cls: 'bg-slate-900', phim: '3' },
]
const TOOLS: { t: Tool; lbl: string; phim: string; cls: string }[] = [
  // ✋ Kéo: 1 ngón dời ảnh đang phóng (2 ngón thì luôn chụm phóng + dời, tool nào cũng vậy).
  { t: 'xem', lbl: '✋ Kéo', phim: 'H', cls: 'bg-slate-700 text-white border-transparent' },
  { t: 'but', lbl: '✏️ Bút', phim: 'B', cls: 'bg-slate-700 text-white border-transparent' },
  { t: 'tay', lbl: '🧹 Tẩy', phim: 'E', cls: 'bg-slate-600 text-white border-transparent' },
  { t: 'D', lbl: 'Đ', phim: 'D', cls: 'bg-rose-600 text-white border-transparent' },
  { t: 'S', lbl: 'S', phim: 'S', cls: 'bg-rose-600 text-white border-transparent' },
  { t: 'tron', lbl: '◯ Khoanh', phim: 'O', cls: 'bg-rose-600 text-white border-transparent' },
  { t: 'cn', lbl: '▭ Khung', phim: 'R', cls: 'bg-rose-600 text-white border-transparent' },
  { t: 'text', lbl: 'Aa Chữ', phim: 'T', cls: 'bg-slate-700 text-white border-transparent' },
]
const PHIM_TOOL: Record<string, Tool> = { h: 'xem', b: 'but', e: 'tay', d: 'D', s: 'S', o: 'tron', r: 'cn', t: 'text' }
const CO_LIST: Co[] = [14, 16, 18, 20, 22, 24, 26, 28, 32, 36, 40, 48, 56, 64, 72]
const pxChu = (co: Co, W: number) => Math.round(co * (W / 800))
// TOÀN MÀN (Dương 25/09 — điện thoại dọc chỉ thấy 1 dải ảnh, không kéo/phóng được): chạm ảnh ⇒ mở toàn màn, bộ tool
// ở trên, ảnh vừa khung; phóng = chụm 2 ngón / nút －＋ / lăn chuột, tự viết vì ta.html khoá pinch (user-scalable=no).
// Phóng bằng CSS transform lên khối ảnh ⇒ toaDo() đọc rect đã biến đổi nên nét vẫn rơi đúng chỗ.
const PHONG_MIN = 1, PHONG_MAX = 6
type Vp = { s: number; x: number; y: number } // phóng + dời (px khung) khi toàn màn
const VP0: Vp = { s: 1, x: 0, y: 0 }

// Lưu ảnh HS nộp về máy (CEO 25/09) — TẢI ẢNH GỐC (anh.path), không phải bản đã chấm.
// Đặt tên an toàn Windows/macOS: bỏ dấu tiếng Việt + ký tự lạ.
function tenFileAnToan(s: string): string {
  const khongDau = s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[Đđ]/g, (m) => (m === 'Đ' ? 'D' : 'd'))
  return khongDau.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'anh'
}
const duoiFile = (path: string) => path.match(/\.([a-zA-Z0-9]+)$/)?.[1] ?? 'jpg'
function taiBlob(blob: Blob, tenFile: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob); a.download = tenFile
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 10000)
}
async function taiMotAnh(url: string, tenFile: string) {
  const blob = await fetch(url).then((r) => r.blob())
  taiBlob(blob, tenFile)
}
// >1 ảnh → gộp ZIP (tải rời nhiều file cùng lúc dễ bị trình duyệt chặn/hỏi xác nhận từng cái).
async function taiNhieuAnhZip(items: { url: string; ten: string }[], tenZip: string) {
  const zip = new JSZip()
  const blobs = await Promise.all(items.map((it) => fetch(it.url).then((r) => r.blob())))
  blobs.forEach((b, i) => zip.file(items[i].ten, b))
  taiBlob(await zip.generateAsync({ type: 'blob' }), tenZip)
}

function VeAnh({ ten, anhDs, urls, reloadNop, daTra }: { ten: string; anhDs: BtvnNopAnh[]; urls: Record<string, string>; reloadNop: () => Promise<void>; daTra: boolean }) {
  const tenSlug = tenFileAnToan(ten)
  // Bản local của xấp ảnh + URL: sau Lưu tự cập nhật path_cham ngay, không chờ cha reload.
  const [anhs, setAnhs] = useState<BtvnNopAnh[]>(anhDs)
  const [localUrls, setLocalUrls] = useState<Record<string, string>>(urls)
  const [idx, setIdx] = useState(0)
  const [tool, setTool] = useState<Tool>('but')
  const [full, setFull] = useState(false)
  const [vp, setVp] = useState<Vp>(VP0)
  const vpRef = useRef<Vp>(VP0)
  vpRef.current = vp
  const khungRef = useRef<HTMLDivElement>(null) // khung nhìn toàn màn (nhận mọi chạm)
  const [khung, setKhung] = useState({ w: 0, h: 0 })
  const ptrs = useRef(new Map<number, { x: number; y: number; pen: boolean }>())
  // cử chỉ đang chạy: kéo 1 ngón · chụm 2 ngón · 'bo' = vừa chụm xong còn 1 ngón trên kính → bỏ tới khi nhấc hết
  const cu = useRef<null | { kieu: 'keo'; x0: number; y0: number; v0: Vp } | { kieu: 'chum'; d0: number; mx: number; my: number; v0: Vp } | { kieu: 'bo' }>(null)
  const [mau, setMau] = useState<string>(DO)
  const [co, setCo] = useState<Co>(24)
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [taiBusy, setTaiBusy] = useState(false)
  const [daLuu, setDaLuu] = useState(false) // flash "✓ Đã lưu" 2.5s (§6: feedback sau lưu, không alert)
  const [tick, setTick] = useState(0)
  // ô nhập chữ tại chỗ: toạ độ canvas + vị trí % để đặt input đè lên ảnh
  const [nhap, setNhap] = useState<{ x: number; y: number; px: number; py: number } | null>(null)
  const [nhapText, setNhapText] = useState('')
  const nhapMoAt = useRef(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // NỀN = ảnh gốc đã xoay theo góc của trang (PH hay nộp ảnh ngang/ngược — CEO 14/09). Xoay ≠ 0 ⇒ nền là canvas
  // offscreen; Lưu ghép nền đã xoay + nét ⇒ PNG path_cham đứng đúng chiều, PH cũng thấy bản đứng.
  const gocRef = useRef<HTMLImageElement | null>(null)
  const [nen, setNen] = useState<Nen | null>(null)
  const nenRef = useRef<Nen | null>(null)
  nenRef.current = nen
  const bgRef = useRef<HTMLCanvasElement>(null) // canvas NỀN (đồng bộ, không qua toBlob/blob URL — tab bị che vẫn đúng)
  // Góc xoay theo trang: khởi tạo từ góc đã lưu ở DB (btvn_nop_anh.xoay, 08/11) — bản đã vẽ (path_cham) đứng sẵn ⇒ 0.
  // Mỗi lần xoay trang CHƯA có bản vẽ ⇒ lưu luôn góc vào DB (PH/màn khác cũng thấy ảnh đứng đúng chiều).
  const xoayRef = useRef<Record<string, Xoay>>(Object.fromEntries(anhDs.map((a) => [a.id, (a.path_cham ? 0 : a.xoay) as Xoay])))
  const gocDb = (a: BtvnNopAnh) => (a.path_cham ? 0 : a.xoay)
  const marksRef = useRef<Record<string, Mark[]>>({}) // nháp theo TRANG (key = anh.id)
  const drawing = useRef(false)
  const toolRef = useRef<Tool>(tool)
  toolRef.current = tool
  const mauRef = useRef(DO)
  mauRef.current = mau

  useEffect(() => { setLocalUrls((cur) => ({ ...urls, ...cur })) }, [urls])

  const anh = anhs[idx]
  const src = anh ? localUrls[anh.path_cham ?? anh.path] : undefined
  // Đọc id trang qua REF: handler phím tắt (đăng ký 1 lần) gọi undo/paint từ closure cũ — bám `anh` của
  // lần render đầu thì Ctrl+Z ở trang 2 xoá nhầm mark trang 1 rồi vẽ đè nét trang 1 lên canvas (bug 09/09).
  const anhIdRef = useRef(anh?.id ?? '')
  anhIdRef.current = anh?.id ?? ''
  const marks = () => (marksRef.current[anhIdRef.current] ??= [])

  // Dựng nền từ ảnh gốc + góc xoay (đồng bộ). 0° dùng thẳng ảnh; khác 0 vẽ xoay vào canvas offscreen.
  function dungNen(goc: HTMLImageElement, xoay: Xoay) {
    if (xoay === 0) { setNen({ w: goc.naturalWidth, h: goc.naturalHeight, el: goc }); return }
    const doc = xoay === 90 || xoay === 270
    const cv = document.createElement('canvas')
    cv.width = doc ? goc.naturalHeight : goc.naturalWidth
    cv.height = doc ? goc.naturalWidth : goc.naturalHeight
    const ctx = cv.getContext('2d')!
    ctx.translate(cv.width / 2, cv.height / 2)
    ctx.rotate((xoay * Math.PI) / 180)
    ctx.drawImage(goc, -goc.naturalWidth / 2, -goc.naturalHeight / 2)
    setNen({ w: cv.width, h: cv.height, el: cv })
  }
  useEffect(() => {
    setReady(false); gocRef.current = null; setNen(null); setNhap(null)
    if (!src) return
    const img = new Image()
    img.crossOrigin = 'anonymous' // signed URL Supabase có CORS * — cần để canvas export không taint
    img.onload = () => { gocRef.current = img; dungNen(img, xoayRef.current[anhIdRef.current] ?? 0) }
    img.onerror = () => alert('Không tải được ảnh — thử đóng mở lại.')
    img.src = src
    // eslint-disable-next-line
  }, [src])
  // Vẽ nền + nét THẲNG (không rAF): tab bị che thì rAF không chạy → canvas giữ trang/góc cũ tới khi có sự kiện.
  useEffect(() => {
    const bg = bgRef.current
    if (!nen || !bg) return
    bg.width = nen.w; bg.height = nen.h
    bg.getContext('2d')!.drawImage(nen.el, 0, 0)
    setVp(VP0) // đổi trang / xoay ⇒ về vừa khung
    setReady(true); paint()
  }, [nen]) // eslint-disable-line

  // ── TOÀN MÀN: đo khung, ảnh vừa khung ở s=1, phóng/dời bằng transform ──
  useEffect(() => {
    const el = khungRef.current
    if (!full || !el) return
    const ro = new ResizeObserver(() => setKhung({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    // lăn chuột = phóng quanh con trỏ (laptop). Listener native vì React gắn wheel passive — không preventDefault được.
    const lan = (e: WheelEvent) => {
      e.preventDefault()
      const r = el.getBoundingClientRect()
      phongTai(vpRef.current.s * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX - r.left, e.clientY - r.top)
    }
    el.addEventListener('wheel', lan, { passive: false })
    return () => { ro.disconnect(); el.removeEventListener('wheel', lan) }
  }, [full]) // eslint-disable-line
  const vua = (() => {
    if (!nen || !khung.w || !khung.h) return { w: 0, h: 0, ox: 0, oy: 0 }
    const w = Math.min(khung.w, (khung.h * nen.w) / nen.h), h = (w * nen.h) / nen.w
    return { w, h, ox: (khung.w - w) / 2, oy: (khung.h - h) / 2 }
  })()
  const vuaRef = useRef(vua)
  vuaRef.current = vua
  // Phóng tới mức s, giữ nguyên điểm ảnh đang nằm dưới (px, py) của khung. Đọc qua REF — listener lăn chuột đăng ký 1 lần.
  function phongTai(s: number, px: number, py: number) {
    s = Math.min(PHONG_MAX, Math.max(PHONG_MIN, s))
    if (s <= PHONG_MIN + 0.001) { setVp(VP0); return }
    const v = vpRef.current, f = vuaRef.current
    const cx = (px - f.ox - v.x) / v.s, cy = (py - f.oy - v.y) / v.s
    setVp({ s, x: px - f.ox - cx * s, y: py - f.oy - cy * s })
  }
  const phongGiua = (k: number) => { const el = khungRef.current; if (el) phongTai(vpRef.current.s * k, el.clientWidth / 2, el.clientHeight / 2) }
  function diemKhung(e: React.PointerEvent) {
    const r = khungRef.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top, pen: e.pointerType === 'pen' }
  }
  function haiNgon() {
    const [a, b] = [...ptrs.current.values()]
    return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }
  }
  function kDown(e: React.PointerEvent) {
    if (!ready || (e.target as HTMLElement).tagName === 'INPUT') return // chạm trong ô nhập chữ ≠ chạm ảnh
    // iPad: bút đang trên kính thì bỏ qua lòng bàn tay (touch) — không cho nó thành ngón thứ 2 chụm
    if (e.pointerType === 'touch' && [...ptrs.current.values()].some((p) => p.pen)) return
    ptrs.current.set(e.pointerId, diemKhung(e))
    try { khungRef.current!.setPointerCapture(e.pointerId) } catch { /* pointer đã nhấc */ }
    if (ptrs.current.size === 2) {
      // ngón thứ 2 ⇒ chụm; nét ngón 1 vừa bắt đầu là chạm nhầm ⇒ bỏ
      if (drawing.current) { drawing.current = false; marks().pop(); paint(); setTick((n) => n + 1) }
      const g = haiNgon()
      cu.current = { kieu: 'chum', d0: g.d, mx: g.mx, my: g.my, v0: vpRef.current }
      return
    }
    if (ptrs.current.size > 2 || cu.current?.kieu === 'bo') return
    const p = ptrs.current.get(e.pointerId)!
    if (toolRef.current === 'xem') { cu.current = { kieu: 'keo', x0: p.x, y0: p.y, v0: vpRef.current }; return }
    cu.current = null
    down(e)
  }
  function kMove(e: React.PointerEvent) {
    if (!ptrs.current.has(e.pointerId)) return
    const p = diemKhung(e)
    ptrs.current.set(e.pointerId, p)
    const c = cu.current
    if (c?.kieu === 'chum' && ptrs.current.size >= 2) {
      const g = haiNgon()
      const s = Math.min(PHONG_MAX, Math.max(PHONG_MIN, (c.v0.s * g.d) / c.d0))
      if (s <= PHONG_MIN + 0.001) { setVp(VP0); return }
      // điểm ảnh dưới tâm 2 ngón lúc bắt đầu đi theo tâm 2 ngón hiện tại (chụm + dời cùng lúc)
      const cx = (c.mx - vua.ox - c.v0.x) / c.v0.s, cy = (c.my - vua.oy - c.v0.y) / c.v0.s
      setVp({ s, x: g.mx - vua.ox - cx * s, y: g.my - vua.oy - cy * s })
    } else if (c?.kieu === 'keo') {
      if (c.v0.s > PHONG_MIN) setVp({ s: c.v0.s, x: c.v0.x + p.x - c.x0, y: c.v0.y + p.y - c.y0 })
    } else if (!c) move(e)
  }
  function kUp(e: React.PointerEvent) {
    if (!ptrs.current.delete(e.pointerId)) return
    if (drawing.current) up()
    if (cu.current?.kieu === 'chum') cu.current = { kieu: 'bo' }
    if (!ptrs.current.size) cu.current = null
  }
  function moFull() { if (ready) { setVp(VP0); setFull(true) } }
  function dongFull() { setNhap(null); setFull(false); ptrs.current.clear(); cu.current = null; drawing.current = false }

  // Xoay 90° trang hiện tại: nền dựng lại + nét CHƯA LƯU xoay theo (toạ độ khung cũ W×H → khung mới H×W).
  function xoay90(chieu: 1 | -1) {
    const goc = gocRef.current, n = nenRef.current
    if (!goc || !n || busy) return
    const cu = xoayRef.current[anhIdRef.current] ?? 0
    const moi = ((((cu + chieu * 90) % 360) + 360) % 360) as Xoay
    xoayRef.current[anhIdRef.current] = moi
    const aHt = anhs.find((x) => x.id === anhIdRef.current)
    if (aHt && !aHt.path_cham) {
      const id = aHt.id
      setAnhs((cur) => cur.map((x) => (x.id === id ? { ...x, xoay: moi } : x)))
      xoayAnh(id, moi).catch((e) => alert(`Không lưu được góc xoay: ${e?.message ?? e}`))
    }
    const W = n.w, H = n.h
    const f = chieu === 1 ? (p: { x: number; y: number }) => ({ x: H - p.y, y: p.x }) : (p: { x: number; y: number }) => ({ x: p.y, y: W - p.x })
    for (const m of marks()) {
      if (m.k === 'net') m.pts = m.pts.map(f)
      else if (m.k === 'hinh') { const a = f({ x: m.x1, y: m.y1 }), b = f({ x: m.x2, y: m.y2 }); m.x1 = a.x; m.y1 = a.y; m.x2 = b.x; m.y2 = b.y }
      else { const q = f({ x: m.x, y: m.y }); m.x = q.x; m.y = q.y }
    }
    setNhap(null); setReady(false)
    dungNen(goc, moi)
  }

  // Phím tắt laptop (bỏ qua khi đang gõ trong ô nhập).
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') return
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); return }
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === '[') { xoay90(-1); return }
      if (e.key === ']') { xoay90(1); return }
      const m = MAUS.find((x) => x.phim === e.key)
      if (m) { setMau(m.v); if (toolRef.current !== 'text') setTool('but'); return }
      if (e.key === 'Escape') { dongFull(); return }
      if (e.key === '+' || e.key === '=') { phongGiua(1.25); return }
      if (e.key === '-') { phongGiua(1 / 1.25); return }
      const t = PHIM_TOOL[e.key.toLowerCase()]
      if (t) { setTool(t); setNhap(null) }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
    // eslint-disable-next-line
  }, [])

  function paint() {
    const cv = canvasRef.current, n = nenRef.current
    if (!cv || !n) return
    if (cv.width !== n.w || cv.height !== n.h) { cv.width = n.w; cv.height = n.h }
    const ctx = cv.getContext('2d')!
    ctx.clearRect(0, 0, cv.width, cv.height)
    const W = cv.width
    const lw = Math.max(3, W / 300)
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'
    for (const m of marks()) {
      ctx.globalCompositeOperation = 'source-over'
      if (m.k === 'net') {
        ctx.globalCompositeOperation = m.tay ? 'destination-out' : 'source-over'
        ctx.strokeStyle = m.mau; ctx.lineWidth = m.tay ? lw * 4 : lw
        ctx.beginPath()
        m.pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)))
        if (m.pts.length === 1) ctx.lineTo(m.pts[0].x + 0.1, m.pts[0].y)
        ctx.stroke()
      } else if (m.k === 'dau') {
        ctx.fillStyle = DO
        ctx.font = `bold ${pxChu(m.co * 1.6, W)}px sans-serif`
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
        ctx.fillText(m.loai === 'D' ? 'Đ' : 'S', m.x, m.y)
      } else if (m.k === 'text') {
        ctx.fillStyle = m.mau
        ctx.font = `bold ${pxChu(m.co, W)}px sans-serif`
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle'
        ctx.fillText(m.text, m.x, m.y)
      } else {
        const x = Math.min(m.x1, m.x2), y = Math.min(m.y1, m.y2), w = Math.abs(m.x2 - m.x1), h = Math.abs(m.y2 - m.y1)
        ctx.strokeStyle = DO; ctx.lineWidth = lw * 1.2
        ctx.beginPath()
        if (m.loai === 'cn') ctx.rect(x, y, w, h)
        else ctx.ellipse(x + w / 2, y + h / 2, Math.max(1, w / 2), Math.max(1, h / 2), 0, 0, Math.PI * 2)
        ctx.stroke()
      }
    }
    ctx.globalCompositeOperation = 'source-over'
  }
  function toaDo(e: React.PointerEvent): { x: number; y: number; px: number; py: number } {
    const cv = canvasRef.current!
    const rect = cv.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width, py = (e.clientY - rect.top) / rect.height
    return { x: px * cv.width, y: py * cv.height, px, py }
  }
  function down(e: React.PointerEvent) {
    if (!ready || toolRef.current === 'xem') return
    if (nhap) { setNhap(null); return } // đang có ô nhập → chạm ngoài = huỷ
    const p = toaDo(e)
    const t = toolRef.current
    if (t === 'D' || t === 'S') { marks().push({ k: 'dau', loai: t, x: p.x, y: p.y, co }); paint(); setTick((n) => n + 1); return }
    // preventDefault: chặn mousedown mặc định dời focus khỏi ô nhập vừa mount (canvas không focus được → blur → ô biến mất)
    if (t === 'text') { e.preventDefault(); nhapMoAt.current = Date.now(); setNhapText(''); setNhap(p); return }
    drawing.current = true
    if (t === 'tron' || t === 'cn') marks().push({ k: 'hinh', loai: t, x1: p.x, y1: p.y, x2: p.x, y2: p.y })
    else marks().push({ k: 'net', mau: mauRef.current, tay: t === 'tay', pts: [p] })
    paint()
  }
  function move(e: React.PointerEvent) {
    if (!drawing.current) return
    const ms = marks(); const m = ms[ms.length - 1]; const p = toaDo(e)
    if (m?.k === 'net') m.pts.push(p)
    else if (m?.k === 'hinh') { m.x2 = p.x; m.y2 = p.y }
    paint()
  }
  function up() {
    if (!drawing.current) return
    drawing.current = false
    const ms = marks(); const m = ms[ms.length - 1]
    // khung/khoanh kéo quá nhỏ (chạm nhầm) → bỏ
    if (m?.k === 'hinh' && Math.abs(m.x2 - m.x1) < 8 && Math.abs(m.y2 - m.y1) < 8) { ms.pop(); paint() }
    setTick((n) => n + 1)
  }
  function undo() { marks().pop(); paint(); setTick((n) => n + 1) }
  function xacNhanText() {
    const text = nhapText.trim()
    if (nhap && text) { marks().push({ k: 'text', x: nhap.x, y: nhap.y, text, co, mau }); paint() }
    setNhap(null); setNhapText(''); setTick((n) => n + 1)
  }

  async function luu() {
    const cv = canvasRef.current, n = nenRef.current
    if (!cv || !n || busy) return
    setBusy(true)
    try {
      const out = document.createElement('canvas')
      out.width = n.w; out.height = n.h
      const ctx = out.getContext('2d')!
      ctx.drawImage(n.el, 0, 0); ctx.drawImage(cv, 0, 0) // nền ĐÃ XOAY + nét ⇒ bản chấm đứng đúng chiều
      const blob = await new Promise<Blob>((res, rej) => out.toBlob((b) => (b ? res(b) : rej(new Error('Không xuất được ảnh'))), 'image/png'))
      const path = await uploadAnhCham(anh.id, blob)
      const u = await signUrls([path])
      marksRef.current[anh.id] = []
      xoayRef.current[anh.id] = 0 // ảnh path_cham đã đứng, mở lại không xoay thêm
      setLocalUrls((cur) => ({ ...cur, ...u }))
      setAnhs((cur) => cur.map((a) => (a.id === anh.id ? { ...a, path_cham: path } : a)))
      reloadNop().catch(() => {})
      setDaLuu(true); setTimeout(() => setDaLuu(false), 2500)
    } catch (e: any) { alert(e.message ?? String(e)) } finally { setBusy(false) }
  }

  // Tải trang đang xem VỀ MÁY (nền đã xoay + nét đang có, kể cả chưa lưu). iPhone: share sheet ⇒ "Lưu hình ảnh";
  // máy khác: tải file. Không ghi gì vào hệ thống.
  async function taiVe() {
    const cv = canvasRef.current, n = nenRef.current
    if (!cv || !n) return
    try {
      const out = document.createElement('canvas')
      out.width = n.w; out.height = n.h
      const ctx = out.getContext('2d')!
      ctx.drawImage(n.el, 0, 0); ctx.drawImage(cv, 0, 0)
      const blob = await new Promise<Blob>((res, rej) => out.toBlob((b) => (b ? res(b) : rej(new Error('Không xuất được ảnh'))), 'image/jpeg', 0.9))
      const file = new File([blob], `${tenSlug}-trang${idx + 1}.jpg`, { type: 'image/jpeg' })
      if (navigator.canShare?.({ files: [file] })) {
        try { await navigator.share({ files: [file] }) } catch { /* người dùng đóng share sheet */ }
        return
      }
      const u = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = u; a.download = file.name; document.body.appendChild(a); a.click(); a.remove()
      setTimeout(() => URL.revokeObjectURL(u), 5000)
    } catch (e: any) { alert(e.message ?? String(e)) }
  }

  // Lưu ảnh HS nộp về máy — LUÔN là ảnh GỐC (anh.path có URL riêng trong localUrls dù đã chấm), không
  // phải bản đánh dấu. Từng cái tải thẳng; ≥2 ảnh gộp ZIP để né trình duyệt chặn tải-nhiều-file.
  async function taiTrangNay() {
    if (!anh || taiBusy) return
    const url = localUrls[anh.path]
    if (!url) { alert('Chưa có URL ảnh gốc — thử mở lại tab.'); return }
    setTaiBusy(true)
    try { await taiMotAnh(url, `${tenSlug}_trang${idx + 1}.${duoiFile(anh.path)}`) }
    catch (e: any) { alert(e.message ?? String(e)) } finally { setTaiBusy(false) }
  }
  async function taiTatCa() {
    if (taiBusy || !anhs.length) return
    setTaiBusy(true)
    try {
      const items = anhs.map((a, i) => ({ url: localUrls[a.path], ten: `trang${i + 1}.${duoiFile(a.path)}` })).filter((x): x is { url: string; ten: string } => !!x.url)
      if (!items.length) throw new Error('Chưa có URL ảnh gốc — thử mở lại tab.')
      await taiNhieuAnhZip(items, `${tenSlug}_BTVN.zip`)
    } catch (e: any) { alert(e.message ?? String(e)) } finally { setTaiBusy(false) }
  }

  const soNet = marks().length
  const chuaLuu = (id: string) => (marksRef.current[id]?.length ?? 0) > 0
  // "Làm lại trang": bỏ bản chấm đã lưu (nét đã ghép vào ảnh không hoàn tác được) → về ảnh gốc PH nộp.
  // Đổi chỗ trang đang xem với trang liền trước/sau: vá local ngay (không nạp lại xấp ảnh), DB đánh số lại.
  async function doiCho(huong: -1 | 1) {
    const j = idx + huong
    if (!anh || busy || j < 0 || j >= anhs.length) return
    setBusy(true)
    try {
      await doiChoAnh(anh.id, huong)
      setAnhs((cur) => { const m = [...cur]; [m[idx], m[j]] = [m[j], m[idx]]; return m })
      setIdx(j)
      reloadNop().catch(() => {})
    } catch (e: any) { alert(e.message ?? String(e)) } finally { setBusy(false) }
  }
  async function lamLai() {
    if (!anh?.path_cham || busy) return
    if (!confirm('Bỏ bản chấm của trang này và quay về ảnh gốc? Nét đã vẽ trên trang này sẽ mất.')) return
    setBusy(true)
    try {
      await boAnhCham(anh.id)
      marksRef.current[anh.id] = []
      xoayRef.current[anh.id] = anh.xoay as Xoay // quay về ảnh gốc ⇒ dùng góc đã lưu ở DB
      setAnhs((cur) => cur.map((a) => (a.id === anh.id ? { ...a, path_cham: null } : a)))
      setNhap(null); setTick((n) => n + 1)
      reloadNop().catch(() => {})
    } catch (e: any) { alert(e.message ?? String(e)) } finally { setBusy(false) }
  }
  const conTro = tool === 'xem' ? 'cursor-grab' : tool === 'text' || tool === 'D' || tool === 'S' ? 'cursor-cell' : 'cursor-crosshair'
  // CÙNG 1 cây DOM cho 2 chế độ (chỉ đổi class/style) — canvas không bị unmount nên nền + nét giữ nguyên khi vào/ra toàn màn.
  return (
    <div className={full ? 'fixed inset-0 z-[80] flex flex-col bg-slate-900' : 'flex min-h-0 flex-1 flex-col'}
      style={full ? { paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' } : undefined}>
      {full && (
      <>
      {/* Dòng 1 — CUỘN NGANG trên màn hẹp (điện thoại): trước đây flex-wrap bung tới 3 dòng, ăn hết
          chỗ của ảnh trên toàn màn. Chỉ 1 dòng cố định + shrink-0 từng nút để scroll ngang thay vì bị bóp chữ. */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-200 bg-white px-2 py-1.5">
        <button onClick={dongFull} title="Thoát toàn màn (Esc)" className="min-h-[36px] shrink-0 rounded-lg border border-slate-300 px-2.5 text-[12.5px] font-bold text-slate-700 active:bg-slate-100">✕ Thu nhỏ</button>
        <span className="mx-0.5 h-6 w-px shrink-0 bg-slate-200" />
        {MAUS.map((m) => (
          <button key={m.v} onClick={() => { setMau(m.v); if (tool !== 'text') setTool('but') }} title={`${m.lbl} (phím ${m.phim})`} aria-label={`Màu ${m.lbl}`}
            className={`h-9 w-9 shrink-0 rounded-full border-2 ${m.cls} ${mau === m.v ? 'border-slate-900 ring-2 ring-slate-300' : 'border-white'}`} />
        ))}
        <span className="mx-0.5 h-6 w-px shrink-0 bg-slate-200" />
        {TOOLS.map((t) => (
          <button key={t.t} onClick={() => { setTool(t.t); setNhap(null) }} title={`phím ${t.phim}`}
            className={`min-h-[36px] min-w-[40px] shrink-0 rounded-lg border px-2 text-[12.5px] font-bold ${tool === t.t ? t.cls : 'border-slate-200 bg-white text-slate-600'}`}>{t.lbl}</button>
        ))}
        <span className="mx-1 h-6 w-px shrink-0 bg-slate-200" />
        <label className="flex shrink-0 items-center gap-1 text-[11px] font-semibold text-slate-400">Cỡ chữ
          <select value={co} onChange={(e) => setCo(Number(e.target.value))} title="Cỡ chữ (áp cho Chữ và dấu Đ/S)"
            className="h-9 rounded-lg border border-slate-200 bg-white px-1.5 text-[13px] font-bold text-slate-700">
            {CO_LIST.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <button onClick={() => xoay90(-1)} disabled={!ready || busy} title="Xoay trái 90° (phím [)" aria-label="Xoay trái" className="min-h-[36px] min-w-[40px] shrink-0 rounded-lg border border-slate-200 px-2 text-[15px] font-bold text-slate-600 disabled:opacity-30">⟲</button>
        <button onClick={() => xoay90(1)} disabled={!ready || busy} title="Xoay phải 90° (phím ])" aria-label="Xoay phải" className="min-h-[36px] min-w-[40px] shrink-0 rounded-lg border border-slate-200 px-2 text-[15px] font-bold text-slate-600 disabled:opacity-30">⟳</button>
        <button onClick={() => phongGiua(1 / 1.25)} disabled={vp.s <= PHONG_MIN} title="Thu nhỏ (phím -, hoặc chụm 2 ngón)" aria-label="Thu nhỏ" className="min-h-[36px] min-w-[40px] shrink-0 rounded-lg border border-slate-200 px-2 text-[14px] font-bold text-slate-600 disabled:opacity-30">－</button>
        <button onClick={() => setVp(VP0)} title="Vừa màn" className="min-h-[36px] min-w-[46px] shrink-0 rounded-lg border border-slate-200 px-1 text-[11.5px] font-semibold text-slate-500">{Math.round(vp.s * 100)}%</button>
        <button onClick={() => phongGiua(1.25)} disabled={vp.s >= PHONG_MAX} title="Phóng to (phím +, hoặc chụm 2 ngón)" aria-label="Phóng to" className="min-h-[36px] min-w-[40px] shrink-0 rounded-lg border border-slate-200 px-2 text-[14px] font-bold text-slate-600 disabled:opacity-30">＋</button>
        <button onClick={taiVe} disabled={!ready} title="Tải trang này (đã đánh dấu) về máy" className="min-h-[36px] shrink-0 rounded-lg border border-slate-200 px-2.5 text-[12.5px] font-semibold text-slate-600 disabled:opacity-30">⬇ Tải về</button>
        <button onClick={undo} disabled={!soNet} title="Ctrl+Z" className="min-h-[36px] shrink-0 rounded-lg border border-slate-200 px-2.5 text-[12.5px] font-semibold text-slate-600 disabled:opacity-30">↩ Hoàn tác</button>
        {anh?.path_cham && !daTra && (
          <button onClick={lamLai} disabled={busy} title="Bỏ bản chấm đã lưu của trang này, quay về ảnh gốc"
            className="min-h-[36px] shrink-0 rounded-lg border border-rose-200 px-2.5 text-[12.5px] font-semibold text-rose-600 active:bg-rose-50 disabled:opacity-40">↺ Làm lại trang</button>
        )}
      </div>
      {/* Dòng 2 — LUÔN THẤY, không cuộn: Lưu là nút quan trọng nhất, không được để phải cuộn mới bấm được. */}
      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-white px-2 py-1.5">
        <button onClick={taiTrangNay} disabled={taiBusy || !ready} title="Tải ảnh gốc HS nộp (trang này) về máy"
          className="min-h-[36px] rounded-lg border border-slate-200 px-2.5 text-[12.5px] font-semibold text-slate-600 disabled:opacity-30">⬇ Tải ảnh</button>
        {anhs.length > 1 && (
          <button onClick={taiTatCa} disabled={taiBusy} title="Tải tất cả ảnh gốc HS nộp (gộp .zip)"
            className="min-h-[36px] rounded-lg border border-slate-200 px-2.5 text-[12.5px] font-semibold text-slate-600 disabled:opacity-30">{taiBusy ? 'Đang nén…' : `⬇ Tất cả (${anhs.length})`}</button>
        )}
        <button onClick={luu} disabled={busy || !ready || (!soNet && !(xoayRef.current[anh?.id ?? ''] ?? 0))}
          className={`ml-auto min-h-[36px] rounded-lg px-3.5 text-[12.5px] font-bold text-white active:bg-teal-500 ${daLuu ? 'bg-emerald-600 disabled:opacity-100' : 'bg-teal-600 disabled:opacity-40'}`}>
          {busy ? 'Đang lưu…' : daLuu ? '✓ Đã lưu trang' : '💾 Lưu trang này'}</button>
      </div>
      </>
      )}

      {/* Khung ảnh. Thường: xem trước, chạm = mở toàn màn. Toàn màn: nhận mọi chạm (vẽ / kéo / chụm), ảnh vừa khung ở 100%. */}
      <div ref={khungRef} onPointerDown={full ? kDown : undefined} onPointerMove={full ? kMove : undefined}
        onPointerUp={full ? kUp : undefined} onPointerCancel={full ? kUp : undefined}
        className={full ? `relative min-h-0 flex-1 touch-none select-none overflow-hidden ${conTro}` : 'relative min-h-0 flex-1 overflow-auto bg-slate-800 p-2'}>
        {!src && <p className="p-6 text-center text-[13px] text-white/60">Không có URL ảnh (thử mở lại tab BTVN).</p>}
        {src && (
          <div onClick={full ? undefined : moFull}
            className={full ? 'absolute left-0 top-0' : `relative mx-auto w-full max-w-[1100px] ${ready ? 'cursor-zoom-in' : ''}`}
            style={full ? { width: vua.w, height: vua.h, transformOrigin: '0 0', transform: `translate(${vua.ox + vp.x}px, ${vua.oy + vp.y}px) scale(${vp.s})` } : undefined}>
            {!nen && <p className="p-6 text-center text-[13px] text-white/60">Đang tải ảnh…</p>}
            <canvas ref={bgRef} className={`block w-full select-none ${full ? 'h-full' : 'h-auto rounded-lg'} ${nen ? '' : 'hidden'}`} />
            <canvas ref={canvasRef} className={`pointer-events-none absolute inset-0 h-full w-full select-none ${full ? '' : 'rounded-lg'}`} data-tick={tick} />
            {!full && ready && (
              <span className="pointer-events-none absolute right-2 top-2 rounded-lg bg-slate-900/75 px-2.5 py-1.5 text-[12px] font-bold text-white shadow">⤢ Chạm để chấm</span>
            )}
            {nhap && (
              <input autoFocus ref={(el) => { if (el && document.activeElement !== el) setTimeout(() => el.focus(), 0) }}
                value={nhapText} onChange={(e) => setNhapText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') xacNhanText(); if (e.key === 'Escape') { setNhap(null); setNhapText('') } }}
                onBlur={(e) => { if (Date.now() - nhapMoAt.current < 300) { e.target.focus(); return } xacNhanText() }} placeholder="Gõ rồi Enter" maxLength={80}
                style={{ left: `${nhap.px * 100}%`, top: `${nhap.py * 100}%`, transform: 'translateY(-50%)', fontSize: `${Math.max(13, Math.min(28, co * 0.7))}px`, color: mau, borderColor: mau }}
                className="absolute z-10 w-[220px] max-w-[60%] rounded-md border-2 bg-white/95 px-2 py-1 font-bold shadow-lg outline-none" />
            )}
          </div>
        )}
      </div>

      {anhs.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto border-t border-slate-200 bg-white px-2 py-1.5">
          <span className="shrink-0 text-[11px] font-semibold text-slate-400">Trang {idx + 1}/{anhs.length}</span>
          {/* Đổi chỗ trang đang xem (PH/TA đẩy nhầm thứ tự — 08/11): chỉ đổi thu_tu hiển thị, danh tính ảnh = id */}
          <button onClick={() => doiCho(-1)} disabled={busy || idx === 0} title="Đổi chỗ với trang trước"
            className="shrink-0 rounded-md border border-slate-200 px-1.5 py-1 text-[12px] font-bold text-slate-600 disabled:opacity-30">◀</button>
          <button onClick={() => doiCho(1)} disabled={busy || idx === anhs.length - 1} title="Đổi chỗ với trang sau"
            className="shrink-0 rounded-md border border-slate-200 px-1.5 py-1 text-[12px] font-bold text-slate-600 disabled:opacity-30">▶</button>
          {anhs.map((a, i) => {
            const s = localUrls[a.path_cham ?? a.path]
            return (
              <button key={a.id} onClick={() => { setIdx(i); setNhap(null) }} className={`relative shrink-0 overflow-hidden rounded-md border-2 ${i === idx ? 'border-teal-500' : 'border-transparent'}`}>
                {s ? <img src={s} alt="" className="h-14 w-10 object-cover" draggable={false} /> : <span className="flex h-14 w-10 items-center justify-center bg-slate-100 text-[9px] text-slate-400">…</span>}
                {a.path_cham && <span className="absolute right-0.5 top-0.5 rounded bg-rose-600 px-0.5 text-[8px] font-bold text-white">✎</span>}
                {(chuaLuu(a.id) || (xoayRef.current[a.id] ?? 0) !== gocDb(a)) && <span className="absolute bottom-0.5 left-0.5 h-2 w-2 rounded-full bg-amber-400" title="chưa lưu" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
