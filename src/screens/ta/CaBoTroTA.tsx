// CA BỔ TRỢ YẾU — phía TRỢ GIẢNG (PLAN-botro-yeu-ca.md §6). Máy TA, tài khoản TA.
// List: ca tôi đứng (hôm nay · nợ cũ · sắp tới 7 ngày) + retest đến hạn của lớp tôi là TA (thông tin để đưa iPad).
// Detail 1 ca: điểm danh → tiến độ live (poll 10s, per dạng/cụm) → "Đóng ca & sinh test" (khoá sau khi có test)
// → điểm test theo dạng → nhận xét (mẫu + gõ) + mức → "Hoàn tất ca" (khoá sau khi xong). Mọi số từ fn_btyeu_*.
// KHÔNG import màn ERP desktop (luật app TA). Class màu literal (Tailwind JIT).
import { batPoll } from '../../lib/poll'
import { useEffect, useState, type ReactNode } from 'react'
import { caTA, boDiemDanhYeu, dongCa, hoanTatCa, cauTlnCuaCa, suaKetQuaTln, listPhieuGiayCuaCa, inSinhBaiGiay, inSinhHinhGiay, inLayBaiGiay, layCheDoCa, datCheDoCa, inTestGiay, type CaTA, type ViecCaBoTro, type ViecRetest, type CauTlnTA, type BaiInGiay, type CheDoCa, RETEST_BAT } from '../../lib/botro_yeu_ca'
import { TrangIn, NhapKetQua } from './PhieuGiayYeuTA'
import SauGioCa from './SauGioCa'
import { MathText, TenCT } from '../kho/ui'
import { CauCuaEmTA } from './CauCuaEmTA'
import { diemDanh, huyBuoi, MUC_CATALOG } from '../../lib/gami'
import { coQuyenDiemDanhSauGio, diemDanhSauGio, ghiChuTaSauGio } from '../../lib/botro_nhe'
import { timNhanXetMau, type NhanXetMau } from '../../lib/detest'
import { homNayVN, ddmmVN, thuCuaNgay } from '../../lib/tuan'
import { BKTabHeader, BKRowCard, MaHS } from '../../components/bk/BKUI'

const POLL_MS = 10000
const hhmm = (t: string | null | undefined) => (t ? String(t).slice(0, 5) : '')
const MUC_TEN: Record<number, string> = { 1: 'L1 · sau giờ', 2: 'L2 · ca khối', 3: 'L3 · ca khối', 4: 'L4 · ca khối' }   // thang L1–L4 (Thùy 11/11; 17/11: L2–L4 cùng ca khối, khác người dạy)

type TrangThai = 'cho_em' | 'vang' | 'dang_luyen' | 'cho_test' | 'cho_nhan_xet' | 'hoan_tat' | 'sap_toi'
function trangThaiCa(c: ViecCaBoTro, homNay: string): TrangThai {
  if (c.danh_gia_xong_at) return 'hoan_tat'
  if (c.ngay > homNay) return 'sap_toi'
  if (c.diem_danh === 'vang' || c.diem_danh === 'vang_phep') return 'vang'
  if (!c.diem_danh) return 'cho_em'
  if (!c.co_test) return 'dang_luyen'
  if (!c.test_da_nop) return 'cho_test'
  return 'cho_nhan_xet'
}
// pill trạng thái — bảng màu BK (vỏ BK 07/09)
const TT_NHAN: Record<TrangThai, { ten: string; cls: string }> = {
  cho_em: { ten: 'Chờ em đến', cls: 'bg-white/85 text-[#63709A]' },
  vang: { ten: 'Vắng', cls: 'bg-[#FFE3EA] text-[#C0355A]' },
  dang_luyen: { ten: 'Đang luyện', cls: 'bg-[#EEF3FF] text-[#2F73F6]' },
  cho_test: { ten: 'Đã đóng ca · chờ test', cls: 'bg-[#FFF1D6] text-[#C27A00]' },
  cho_nhan_xet: { ten: 'Đã test · chờ nhận xét', cls: 'bg-[#E6DDFF] text-[#6A4BD6]' },
  hoan_tat: { ten: 'Hoàn tất', cls: 'bg-[#E4F8EC] text-[#1E8A52]' },
  sap_toi: { ten: 'Sắp tới', cls: 'bg-white/85 text-[#63709A]' },
}

export default function CaBoTroTA({ viec, onDoi }: { viec: { ca: ViecCaBoTro[]; retest: ViecRetest[] }; onDoi: () => void }) {
  const [moId, setMoId] = useState<string | null>(null)
  // Bổ trợ sau giờ: ô + tab riêng ở màn chính (SauGioNhapTA) — không hiện ở đây
  const homNay = homNayVN()
  if (moId) return <CaDetail buoiId={moId} onBack={() => { setMoId(null); onDoi() }} />

  const nhom = (tt: (t: TrangThai, c: ViecCaBoTro) => boolean) => viec.ca.filter((c) => !c.nhe && tt(trangThaiCa(c, homNay), c))
  const homNayCa = nhom((_t, c) => c.ngay === homNay)
  const noCu = nhom((t, c) => c.ngay < homNay && t !== 'hoan_tat')
  const sapToi = nhom((t) => t === 'sap_toi')

  return (
    <div>
      <BKTabHeader icon="/bk-ui/pr_tai_nghe.png" title="Bổ trợ yếu"
        sub={`${homNayCa.length ? `${homNayCa.length} ca hôm nay` : 'Không có ca hôm nay'}${viec.retest.length ? ` · ${viec.retest.length} retest` : ''}`} />
      <div className="mx-auto flex max-w-[1000px] flex-col gap-1 px-2 pb-4">
        {noCu.length > 0 && <Nhom tieuDe="⚠ Ca chưa hoàn tất" cls="text-[#C0355A]" items={noCu} homNay={homNay} onMo={setMoId} />}
        <Nhom tieuDe="Hôm nay" cls="text-[#63709A]" items={homNayCa} homNay={homNay} onMo={setMoId} rong="Không có ca bổ trợ hôm nay." />
        {viec.retest.length > 0 && (
          <div className="flex flex-col gap-1">
            <p className="px-1 pt-1 text-[11px] font-bold uppercase tracking-wide text-[#6A4BD6]">Retest đến hạn · đưa iPad cho em sau ET</p>
            {viec.retest.map((r) => (
              <BKRowCard key={r.bai_test_id} icon="/bk-ui/pr_et.png" bg="#E6DDFF" accent="#8B6BEF"
                title={<>{r.ho_ten} <MaHS ma={r.ma_hs} className="ml-1" /> <span className="font-normal text-[#63709A]">· {r.ten_lop}</span></>}
                sub={<span>{r.so_cau} câu · {r.mon}{r.ngay < homNay ? ` · ⚠ hạn ${ddmmVN(r.ngay)} (em vắng?)` : ' · hôm nay'}{r.buoi_bo_tro_ngay ? ` · ca ${ddmmVN(r.buoi_bo_tro_ngay)}` : ''}</span>}
                right={<span className="shrink-0 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-bold text-[#63709A]">em tự làm trên iPad</span>} />
            ))}
          </div>
        )}
        {sapToi.length > 0 && <Nhom tieuDe="Sắp tới" cls="text-[#63709A]" items={sapToi} homNay={homNay} onMo={setMoId} />}
      </div>
    </div>
  )
}

function Nhom({ tieuDe, cls, items, homNay, onMo, rong }: { tieuDe: string; cls: string; items: ViecCaBoTro[]; homNay: string; onMo: (id: string) => void; rong?: string }) {
  if (items.length === 0 && !rong) return null
  return (
    <div className="flex flex-col gap-1">
      <p className={`px-1 pt-1 text-[11px] font-bold uppercase tracking-wide ${cls}`}>{tieuDe}</p>
      {items.length === 0 ? (
        <div className="flex items-center gap-2 rounded-[20px] bg-white/80 px-3 py-2">
          <img src="/bk-ui/mascot_read.png" alt="" className="h-12 w-12 object-contain" draggable={false} />
          <p className="text-[12.5px] text-[#63709A]">{rong}</p>
        </div>
      ) : items.map((c) => {
        const tt = TT_NHAN[trangThaiCa(c, homNay)]
        return (
          <BKRowCard key={c.buoi_id} icon="/bk-ui/pr_tai_nghe.png" bg="#E6DDFF" accent="#8B6BEF" onClick={() => onMo(c.buoi_id)}
            title={<>{c.ho_ten} <MaHS ma={c.ma_hs} className="ml-1" /> <span className="font-normal text-[#63709A]">· {c.mon}{c.khoi ? ` · K${c.khoi}` : ''}</span></>}
            sub={<>
              <span>{c.ngay === homNay ? 'hôm nay' : `${thuCuaNgay(c.ngay)} ${ddmmVN(c.ngay)}`}{c.gio_bat_dau ? ` · ${hhmm(c.gio_bat_dau)}` : ''}{c.phong ? ` · ${c.phong}` : ''}</span>
              <span className="rounded-full bg-white/80 px-1.5 py-px font-semibold">{c.nhe ? 'L1 · sau giờ' : MUC_TEN[c.level ?? 1] ?? `L${c.level}`}</span>
              <span>{c.so_dang} dạng</span>
            </>}
            right={<span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${tt.cls}`}>{tt.ten}</span>} />
        )
      })}
    </div>
  )
}

// ── DETAIL 1 CA ──────────────────────────────────────────────────────────────
// Export cho màn ERP Bổ trợ Nhẹ (Thùy 29/10): ca Nhẹ chạy bằng đúng máy ca Yếu (fn_btyeu_*); `nhe` chỉ đổi câu chữ vắng (không bù).
// 11/11: Nhẹ ⇒ BỔ TRỢ SAU GIỜ (L1) — `nhe` thay bước 2–4 bằng SauGioCa (3 thứ in riêng + nhập test = xong).
export function CaDetail({ buoiId, onBack, nhe }: { buoiId: string; onBack: () => void; nhe?: boolean }) {
  const [ca, setCa] = useState<CaTA | null | undefined>(undefined)
  const [busy, setBusy] = useState<string | null>(null)
  const [loi, setLoi] = useState<string | null>(null)
  const [ok, setOk] = useState<string | null>(null)
  const [hoiVang, setHoiVang] = useState(false)
  const [hoiDong, setHoiDong] = useState(false)
  // form nhận xét
  const [nx, setNx] = useState('')
  const [mucMa, setMucMa] = useState<string | null>(null)
  const [khongTest, setKhongTest] = useState(false)
  // Thùy 24/09: buổi xong ⇒ case phải tiến — TA tick dạng ĐÃ DẠY buổi này (mặc định tick hết dạng còn mở). null = chưa khởi tạo từ ca.
  const [tickDay, setTickDay] = useState<Set<string> | null>(null)
  const [lyDo, setLyDo] = useState('')
  const [mau, setMau] = useState<NhanXetMau[]>([])
  const [now, setNow] = useState(Date.now())

  // Câu TRẢ LỜI NGẮN em đã trả lời trong ca — TA chỉnh Đúng/Sai (Thùy 19/09). Poll cùng nhịp; chỉnh xong vá tại chỗ.
  const [tln, setTln] = useState<CauTlnTA[]>([])
  const [tlnBusy, setTlnBusy] = useState<string | null>(null)
  const [tlnMo, setTlnMo] = useState<boolean | null>(null) // null = theo mặc định: TỰ MỞ khi có câu máy chấm sai (Thùy 19/09: "ko thấy hiện chỗ nào")
  const taiTln = () => cauTlnCuaCa(buoiId).then(setTln).catch(() => {})
  // PHIẾU GIẤY (Thùy 21/09): thiếu iPad ⇒ in bài ra giấy; TA đứng ca là người NHẬP KẾT QUẢ (bấm đáp án em khoanh, máy chấm).
  const [phieu, setPhieu] = useState<{ bai_test_id: string; so_cau: number; in_giay_at: string }[]>([])
  const [phieuIn, setPhieuIn] = useState<BaiInGiay | null>(null)
  const [phieuNhap, setPhieuNhap] = useState<BaiInGiay | null>(null)
  const [soCauIn, setSoCauIn] = useState(5)
  const taiPhieu = () => listPhieuGiayCuaCa(buoiId).then(setPhieu).catch(() => {})
  // 2 CHẾ ĐỘ (Thùy 21/09): 📱 app = em làm 100% trên iPad · 📄 giấy = in phiếu, TA nhập đáp án em khoanh (cả test cuối ca). TA bấm chọn, lưu theo ca.
  const [cheDo, setCheDo] = useState<CheDoCa | null>(null)
  async function chonCheDo(v: CheDoCa) {
    if (!ca) return
    const cu = cheDo; setCheDo(v)
    try { await datCheDoCa(ca.buoi_hoc_hs_id, v) } catch (e: any) { setCheDo(cu); setLoi(e?.message ?? String(e)) }
  }
  async function inTest() {
    setBusy('intest'); setLoi(null)
    try { const id = await inTestGiay(buoiId); setPhieuIn(await inLayBaiGiay(id)) } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(null) }
  }
  async function nhapTest() {
    setBusy('nhaptest'); setLoi(null)
    try { const id = await inTestGiay(buoiId); setPhieuNhap(await inLayBaiGiay(id)) } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(null) }
  }
  async function inPhieuMoi() {
    setBusy('in'); setLoi(null); setOk(null)
    try {
      const r = await inSinhBaiGiay(buoiId, soCauIn)
      if (r.dang_khong_co_cau.length) setOk(`Đã tạo phiếu ${r.so_cau} câu. ${r.dang_khong_co_cau.length} dạng chưa có câu nào đủ chuẩn trong kho (trắc nghiệm · trả lời ngắn · tự luận có lời giải) nên không in được.`)
      setPhieuIn(await inLayBaiGiay(r.bai_test_id)); taiPhieu()
    } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(null) }
  }
  // Ca 📱 app có dạng Hình mô hình: in RIÊNG phiếu Hình (Thùy 14/10 bước 2).
  async function inPhieuHinh() {
    setBusy('in'); setLoi(null); setOk(null)
    try {
      const r = await inSinhHinhGiay(buoiId, 2)
      setOk(`Đã tạo phiếu Hình ${r.so_cau} câu — in ra cho em, TA dạy trên giấy — phần luyện không cần nhập kết quả.`)
      setPhieuIn(await inLayBaiGiay(r.bai_test_id)); taiPhieu()
    } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(null) }
  }
  async function moPhieu(id: string, che: 'in' | 'nhap') {
    setBusy(id); setLoi(null)
    try { const b = await inLayBaiGiay(id); if (che === 'in') setPhieuIn(b); else setPhieuNhap(b) } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(null) }
  }
  async function chinhTln(x: CauTlnTA, dung: boolean) {
    setTlnBusy(x.bai_lam_cau_id); setLoi(null)
    try {
      const r = await suaKetQuaTln(x.bai_lam_cau_id, dung)
      setTln((prev) => prev.map((y) => y.bai_lam_cau_id === x.bai_lam_cau_id ? { ...y, verdict: r.verdict, cham_boi: r.doi ? 'manual' : y.cham_boi, da_sua: y.da_sua || r.doi } : y))
      if (r.doi) tai() // tỉ lệ đúng theo dạng/cụm ở khối Luyện đổi theo
    } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setTlnBusy(null) }
  }
  const tai = async () => { try { const c = await caTA(buoiId); setCa(c); if (c) layCheDoCa(c.buoi_hoc_hs_id).then((v) => setCheDo((cur) => cur ?? v)).catch(() => {}); if (c?.danh_gia) { setNx(c.danh_gia.nhan_xet ?? ''); setMucMa(c.danh_gia.muc_ma) } } catch (e: any) { setLoi(e?.message ?? String(e)); setCa(null) } }
  useEffect(() => { tai(); taiTln(); taiPhieu() }, [buoiId]) // eslint-disable-line
  useEffect(() => batPoll(() => { setNow(Date.now()); taiTln(); return tai() }, POLL_MS), [buoiId]) // eslint-disable-line
  useEffect(() => { if (ca?.mon) timNhanXetMau(ca.mon, 'kien_thuc', '').then(setMau).catch(() => {}) }, [ca?.mon])

  async function chay(k: string, f: () => Promise<void>, xong?: string) {
    setBusy(k); setLoi(null); setOk(null)
    try { await f(); await tai(); if (xong) setOk(xong) } catch (e: any) { setLoi(e?.message ?? String(e)) } finally { setBusy(null) }
  }

  // Thùy 29/09: dạng đã học LẤY TỪ DỮ LIỆU — ca 📱 app: DB tự lấy dạng em có làm câu trong ca (không tick, DB bỏ qua tick gửi lên);
  // chỉ ca 📄 giấy TA mới tick, mặc định KHÔNG tick — tick sẵn duy nhất dạng máy đã đánh dấu ở buổi này (có kết quả phiếu đã nhập).
  const dangMo = ca ? ca.dangs.filter((d) => !d.dong_at) : []
  const tickMacDinh = () => new Set(dangMo.filter((d) => d.day_buoi_id === ca?.buoi_id).map((d) => d.ma_dang))
  const tick = tickDay ?? (ca ? tickMacDinh() : new Set<string>())
  const doiTick = (ma: string) => { const n = new Set(tick); if (n.has(ma)) n.delete(ma); else n.add(ma); setTickDay(n) }

  if (ca === undefined) return <div className="p-6 text-center text-[13px] text-slate-400">Đang tải ca…</div>
  if (!ca) return <div className="p-6"><button onClick={onBack} className="text-[13px] text-indigo-600">‹ Quay lại</button><p className="mt-3 text-[13px] text-rose-600">{loi ?? 'Không thấy ca.'}</p></div>

  const coMat = ca.diem_danh === 'co_mat'
  const coHinh = ca.dangs.some((d) => d.la_hinh_mh && !d.dong_at) // có bài Hình mô hình ĐANG MỞ trong ca
  const vang = ca.diem_danh === 'vang' || ca.diem_danh === 'vang_phep'
  const daDong = !!ca.test
  const testDaNop = !!ca.test?.da_nop
  const hoanTat = !!ca.danh_gia_xong_at
  const tongCau = ca.dangs.reduce((s, d) => s + d.so_cau, 0)
  const cauCuoi = ca.dangs.map((d) => d.cau_cuoi_at).filter(Boolean).sort().pop()
  const tlnDangMo = tlnMo ?? tln.some((x) => x.verdict !== 'correct')
  const imPhut = cauCuoi ? Math.floor((now - Date.parse(cauCuoi)) / 60000) : null

  return (
    <div>
      <BKTabHeader onBack={onBack} icon="/bk-ui/pr_tai_nghe.png" title={`${ca.hs.ho_ten}${ca.hs.ma_hs ? ` · ${ca.hs.ma_hs}` : ''} · ${ca.mon}${ca.hs.khoi ? ` · K${ca.hs.khoi}` : ''}`}
        sub={`${thuCuaNgay(ca.ngay)} ${ddmmVN(ca.ngay)} · ${nhe ? 'L1 · sau giờ' : MUC_TEN[ca.hs.level ?? 1] ?? `L${ca.hs.level}`} · ${ca.dangs.length} dạng${ca.so_lan_huy ? ` · đã huỷ ${ca.so_lan_huy} lần` : ''}`} />

      <div className="mx-auto max-w-[1000px] px-2 pb-8 pt-1">
        {loi && <p className="mb-3 rounded-xl bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700">{loi}</p>}
        {ok && <p className="mb-3 rounded-xl bg-emerald-50 px-3 py-2 text-[12.5px] font-medium text-emerald-700">✓ {ok}</p>}

        {/* 1. Điểm danh — ca SAU GIỜ: chỉ Trang tích (Thùy 21/11); TA chỉ ghi chú ở app TA */}
        {nhe ? <KhoiDiemDanhSauGio ca={ca} chay={chay} busy={busy} /> : <Khoi so={1} ten="Điểm danh" trang={coMat ? 'xong' : vang ? 'xong' : 'dang'}>
          {/* Thùy 28/09: chạm 1 lần = điểm danh, chạm LẠI nút đang chọn = bỏ điểm danh (DB chặn nếu em đã làm bài / đã đóng ca). */}
          {coMat || vang ? (
            <div className="flex flex-col gap-1.5">
              <div className="flex gap-2">
                <button disabled={!!busy || hoanTat || daDong} onClick={() => coMat && chay('bo', () => boDiemDanhYeu(ca.buoi_hoc_hs_id), 'Đã bỏ điểm danh.')}
                  className={`flex-1 rounded-xl py-2.5 text-[14px] font-bold disabled:opacity-60 ${coMat ? 'bg-emerald-600 text-white' : 'border border-slate-200 text-slate-400'}`}>{busy === 'bo' && coMat ? '…' : '✓ Em có mặt'}</button>
                <button disabled={!!busy || hoanTat || daDong} onClick={() => vang && chay('bo', () => boDiemDanhYeu(ca.buoi_hoc_hs_id), 'Đã bỏ điểm danh vắng — buổi mở lại.')}
                  className={`rounded-xl px-4 py-2.5 text-[14px] font-semibold disabled:opacity-60 ${vang ? 'bg-rose-600 text-white' : 'border border-slate-200 text-slate-400'}`}>{busy === 'bo' && vang ? '…' : 'Vắng'}</button>
              </div>
              <p className="text-[11.5px] text-slate-500">{hoanTat || daDong ? 'Ca đã đóng — không đổi điểm danh được.' : coMat ? 'Em có mặt — iPad của em đã thấy ca. Chạm lại “Em có mặt” để bỏ điểm danh (chỉ khi em chưa làm câu nào).' : 'Em vắng — buổi đã huỷ. Chạm lại “Vắng” nếu điểm danh nhầm (buổi mở lại).'}</p>
            </div>
          )
            : hoiVang ? (
              <div className="flex flex-wrap items-center gap-2 text-[13px]">
                <span className="text-slate-600">Đánh vắng và HUỶ buổi này?</span>
                <button disabled={!!busy} onClick={() => chay('vang', async () => { await diemDanh(ca.buoi_hoc_hs_id, 'vang'); await huyBuoi(ca.buoi_id, nhe ? 'HS vắng ca Nhẹ — không bù' : 'HS vắng ca bổ trợ yếu') }, nhe ? 'Đã đánh vắng — em quay lại hàng chờ sau giờ.' : 'Đã đánh vắng và huỷ buổi. Em quay lại Cần xếp, chờ xếp lại.')}
                  className="rounded-lg bg-rose-600 px-3 py-1.5 font-semibold text-white disabled:opacity-50">Vắng · huỷ buổi</button>
                <button onClick={() => setHoiVang(false)} className="rounded-lg px-3 py-1.5 text-slate-500">Thôi</button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button disabled={!!busy || ca.trang_thai !== 'mo'} onClick={() => chay('comat', () => diemDanh(ca.buoi_hoc_hs_id, 'co_mat'), 'Đã điểm danh có mặt — em mở app là thấy ca.')}
                  className="flex-1 rounded-xl bg-emerald-600 py-2.5 text-[14px] font-bold text-white disabled:opacity-50">{busy === 'comat' ? '…' : '✓ Em có mặt'}</button>
                <button disabled={!!busy || ca.trang_thai !== 'mo'} onClick={() => setHoiVang(true)} className="rounded-xl border border-rose-200 px-4 py-2.5 text-[14px] font-semibold text-rose-600 disabled:opacity-50">Vắng</button>
              </div>
            )}
        </Khoi>}

        {nhe ? <SauGioCa ca={ca} onDoi={tai} /> : <>
        {/* 1b. CHỌN CHẾ ĐỘ — hiện khi em có mặt; khoá khi ca đã đóng */}
        {coMat && (
          <div className={`mb-3 rounded-2xl p-3 ring-1 ${cheDo ? 'bg-white ring-slate-200' : 'bg-amber-50 ring-amber-300'}`}>
            <p className="mb-2 text-[13.5px] font-bold text-slate-800">Em làm bài bằng gì? {!cheDo && <span className="font-medium text-amber-700">— chọn 1 trong 2 để bắt đầu</span>}</p>
            <div className="grid grid-cols-2 gap-2">
              {([['app', '📱', 'Trên iPad', 'Em tự làm trên app — máy chấm, TA theo dõi tiến độ.'], ['giay', '📄', 'In giấy', 'Thiếu iPad: in phiếu cho em luyện; TA chỉ nhập kết quả bài test cuối ca.']] as const).map(([v, icon, ten, mo]) => (
                <button key={v} disabled={daDong && cheDo !== v} onClick={() => chonCheDo(v)}
                  className={`rounded-xl px-3 py-2.5 text-left transition disabled:opacity-40 ${cheDo === v ? (v === 'giay' ? 'bg-amber-500 text-white shadow' : 'bg-indigo-600 text-white shadow') : 'border border-slate-200 bg-white text-slate-700'}`}>
                  <span className="block text-[15px] font-bold">{icon} {ten}{cheDo === v ? ' ✓' : ''}</span>
                  <span className={`mt-0.5 block text-[11.5px] leading-snug ${cheDo === v ? 'text-white/90' : 'text-slate-500'}`}>{mo}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 2. Tiến độ luyện */}
        <Khoi so={2} ten={cheDo === 'giay' ? 'Luyện trên GIẤY' : 'Luyện'} trang={!coMat ? 'cho' : daDong ? 'xong' : 'dang'}
          phu={coMat && !daDong ? (cheDo === 'giay' ? (phieu.length ? `${phieu.length} phiếu đã in · luyện không cần nhập kết quả` : 'in phiếu đầu tiên ở khối dưới') : tongCau === 0 ? 'em chưa làm câu nào' : imPhut != null && imPhut >= 5 ? `⚠ im ${imPhut} phút` : 'đang làm · tự cập nhật 10s') : undefined}>
          {ca.dangs.length === 0 ? <p className="text-[13px] text-slate-400">Ca chưa có dạng — chọn ở "Nội dung bổ trợ yếu".</p> : (
            <div className="flex flex-col gap-2">
              {ca.dangs.map((d) => (
                <div key={d.ma_dang} className="rounded-xl bg-slate-50 px-3 py-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-semibold text-slate-800">{d.la_hinh_mh && <span className="mr-1.5 rounded bg-violet-100 px-1.5 py-px text-[10.5px] font-bold text-violet-700">📐 Hình · giấy</span>}<TenCT ten={d.ten_dang} /></p>
                      <p className="truncate text-[11.5px] text-slate-400">{d.ten_chuyen_de}{d.day_at && d.day_buoi_id !== ca.buoi_id ? ' · đã học ca trước' : ''}{d.dong_at ? ' · ✓ đã đóng dạng' : ''}</p>
                    </div>
                    <TiLe dung={d.so_dung} tong={d.so_cau} />
                  </div>
                  {d.cums.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {d.cums.map((c, i) => (
                        <span key={c.ma_cum ?? i} className="rounded-md bg-white px-2 py-0.5 text-[11px] text-slate-600 ring-1 ring-slate-200">
                          <TenCT ten={c.ten} />: <b className={c.so_cau && c.so_dung / c.so_cau >= 0.7 ? 'text-emerald-700' : 'text-amber-700'}>{c.so_dung}/{c.so_cau}</b>{c.so_goi_y ? ` · 💡${c.so_goi_y}` : ''}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </Khoi>

        {/* 2‑. TA xem đúng câu em đang làm + đáp án + lời giải chi tiết (Thùy 16/10) — cả ca giấy: phiếu in không kèm lời giải để TA giảng */}
        {coMat && <CauCuaEmTA hocSinhId={ca.hs.id} buoiId={ca.buoi_id} mon={ca.mon} giay={cheDo === 'giay'} />}

        {/* 2a. PHIẾU GIẤY — in khi thiếu iPad + nhập kết quả (hiện khi em có mặt và ca chưa đóng, hoặc đã có phiếu) */}
        {(phieu.length > 0 || (coMat && !daDong && (cheDo === 'giay' || coHinh))) && (
          <div className="mb-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[13.5px] font-bold text-slate-800">📄 Phiếu giấy</p>
              <span className="text-[11.5px] text-slate-500">{cheDo !== 'giay' && coHinh ? 'bài Hình theo mô hình học trên giấy — in riêng cho em, TA dạy — không cần nhập kết quả' : 'thiếu iPad thì in — cùng bộ câu app sẽ đưa, né câu em đã gặp'}</span>
              {coMat && !daDong && cheDo !== 'giay' && coHinh && (
                <button disabled={!!busy} onClick={inPhieuHinh} className="ml-auto rounded-lg bg-violet-600 px-3 py-1.5 text-[12.5px] font-semibold text-white disabled:opacity-50">{busy === 'in' ? 'Đang chọn bài…' : '🖨 In phiếu Hình'}</button>
              )}
              {coMat && !daDong && cheDo === 'giay' && (
                <span className="ml-auto flex items-center gap-1.5">
                  <select value={soCauIn} onChange={(e) => setSoCauIn(Number(e.target.value))} className="rounded-md border border-slate-300 px-1.5 py-1 text-[12px]">{[3, 5, 8, 10].map((n) => <option key={n} value={n}>{n} câu/dạng</option>)}</select>
                  <button disabled={!!busy} onClick={inPhieuMoi} className="rounded-lg bg-slate-800 px-3 py-1.5 text-[12.5px] font-semibold text-white disabled:opacity-50">{busy === 'in' ? 'Đang chọn câu…' : '🖨 In phiếu mới'}</button>
                </span>
              )}
            </div>
            {phieu.length === 0 ? <p className="mt-1.5 text-[12.5px] text-slate-400">Chưa in phiếu nào cho ca này.</p> : (
              <div className="mt-2 flex flex-col gap-1.5">
                {phieu.map((g, i) => (
                  <div key={g.bai_test_id} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-[13px]">
                    <span className="font-semibold text-slate-700">Phiếu {i + 1}</span>
                    <span className="text-slate-500">{g.so_cau} câu · in lúc {new Date(g.in_giay_at).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</span>
                    {/* Thùy 11/12: phần LUYỆN không đánh giá — phiếu luyện không có nút nhập kết quả, chỉ bài TEST cuối ca mới nhập */}
                    <button disabled={busy === g.bai_test_id} onClick={() => moPhieu(g.bai_test_id, 'in')} className="ml-auto rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[12.5px] text-slate-600">🖨 In lại</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {phieuIn && <TrangIn bai={phieuIn} onDong={() => setPhieuIn(null)} />}
        {phieuNhap && <NhapKetQua bai={phieuNhap} onDong={() => { setPhieuNhap(null); tai() }} />}

        {/* 2b. Câu trả lời ngắn — TA chỉnh kết quả (chỉ hiện khi em đã trả lời ≥1 câu TLN) */}
        {coMat && (
          <div className="mb-3 rounded-2xl bg-white p-3 ring-1 ring-amber-200">
            <button onClick={() => setTlnMo(!tlnDangMo)} className="flex w-full items-center justify-between gap-2 text-left">
              <div className="min-w-0">
                <p className="text-[13.5px] font-bold text-slate-800">✍ Câu trả lời ngắn — chỉnh kết quả</p>
                <p className="text-[11.5px] text-slate-500">{tln.length} câu · máy chấm sai {tln.filter((x) => x.verdict !== 'correct').length}{tln.some((x) => x.da_sua) ? ` · đã chỉnh tay ${tln.filter((x) => x.da_sua).length}` : ''} — em làm đúng (nháp/nói miệng) mà máy chấm sai thì tích lại ở đây.</p>
              </div>
              <span className="shrink-0 text-slate-400">{tlnDangMo ? '▾' : '▸'}</span>
            </button>
            {tlnDangMo && tln.length === 0 && <p className="mt-2 text-[12.5px] text-slate-400">Em chưa trả lời câu trả lời ngắn nào trong ca này (câu trắc nghiệm máy chấm chắc chắn nên không cần chỉnh).</p>}
            {tlnDangMo && tln.length > 0 && (
              <div className="mt-2 flex flex-col gap-2">
                {tln.map((x) => {
                  const dung = x.verdict === 'correct'
                  const hsTxt = x.dap_an_hs == null ? '—' : typeof x.dap_an_hs === 'string' ? x.dap_an_hs : JSON.stringify(x.dap_an_hs)
                  const keyTxt = x.dap_an_key == null ? '—' : typeof x.dap_an_key === 'string' ? x.dap_an_key : JSON.stringify(x.dap_an_key)
                  return (
                    <div key={x.bai_lam_cau_id} className={`rounded-xl px-3 py-2 ring-1 ${dung ? 'bg-emerald-50/50 ring-emerald-200' : 'bg-rose-50/50 ring-rose-200'}`}>
                      <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-slate-500">
                        <span className="rounded bg-white px-1.5 py-px ring-1 ring-slate-200">{x.loai_bai === 'bo_tro' ? 'Luyện' : x.loai_bai === 'bo_tro_test' ? 'Test cuối ca' : 'Retest'}</span>
                        {x.ma_cau && <span className="text-slate-400">{x.ma_cau}</span>}
                        {x.da_sua && <span className="rounded bg-amber-100 px-1.5 py-px text-amber-800">đã chỉnh tay</span>}
                      </div>
                      {x.noi_dung && <div className="mt-1 text-[13px] leading-snug text-slate-800"><MathText>{x.noi_dung}</MathText></div>}
                      {/* Thùy 12/10: câu có hình — TA phải thấy hình mới so được bài em làm */}
                      {x.anh_de && <img src={x.anh_de} alt="hình của câu" className="mt-1.5 max-h-[240px] max-w-full rounded border border-slate-200 bg-white" />}
                      <div className="mt-1 grid grid-cols-2 gap-2 text-[12.5px]">
                        <div><span className="text-slate-400">Em trả lời: </span><b className={dung ? 'text-emerald-700' : 'text-rose-700'}><MathText>{hsTxt}</MathText></b></div>
                        <div><span className="text-slate-400">Đáp án: </span><b className="text-slate-700"><MathText>{keyTxt}</MathText></b></div>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <button disabled={tlnBusy === x.bai_lam_cau_id || dung} onClick={() => chinhTln(x, true)}
                          className={`flex-1 rounded-lg py-1.5 text-[13px] font-bold ${dung ? 'bg-emerald-600 text-white' : 'border border-emerald-300 bg-white text-emerald-700'} disabled:opacity-100`}>{dung ? '✓ Đúng' : 'Tích ĐÚNG'}</button>
                        <button disabled={tlnBusy === x.bai_lam_cau_id || !dung} onClick={() => chinhTln(x, false)}
                          className={`flex-1 rounded-lg py-1.5 text-[13px] font-bold ${!dung ? 'bg-rose-600 text-white' : 'border border-rose-300 bg-white text-rose-700'} disabled:opacity-100`}>{!dung ? '✗ Sai' : 'Tích SAI'}</button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* 3. Đóng ca & test */}
        <Khoi so={3} ten="Đóng ca · test cuối buổi" trang={!coMat ? 'cho' : !daDong ? 'dang' : testDaNop ? 'xong' : 'dang'}>
          {!daDong ? (
            hoiDong ? (
              <div className="flex flex-wrap items-center gap-2 text-[13px]">
                <span className="text-slate-600">Đóng ca? Em không luyện thêm được; hệ sinh test từ {phieu.length ? 'các dạng đã luyện / đã in phiếu' : `${ca.dangs.filter((d) => d.so_cau > 0).length} dạng đã luyện`}{tongCau === 0 && phieu.length === 0 ? ' — chưa luyện gì → ca đóng "không học", không test' : ''}.</span>
                <button disabled={!!busy} onClick={() => chay('dong', async () => { const r = await dongCa(ca.buoi_id); setHoiDong(false); if (r.khong_hoc) setOk('Ca đóng "không học" — không có test. Nhận xét rồi hoàn tất.') }, undefined)}
                  className="rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white disabled:opacity-50">{busy === 'dong' ? 'Đang sinh test…' : 'Đóng ca & sinh test'}</button>
                <button onClick={() => setHoiDong(false)} className="rounded-lg px-3 py-1.5 text-slate-500">Thôi</button>
              </div>
            ) : (
              <button disabled={!coMat || !!busy} onClick={() => setHoiDong(true)} className="w-full rounded-xl bg-indigo-600 py-2.5 text-[14px] font-bold text-white disabled:opacity-40">Đóng ca & sinh test</button>
            )
          ) : (
            <div className="text-[13px]">
              <p className="text-slate-700">✓ Đã đóng ca · test {ca.test!.so_cau} câu {testDaNop ? <span className="font-semibold text-emerald-700">· {cheDo === 'giay' ? 'đã nhập & nộp' : 'em đã nộp'}</span> : <span className="font-semibold text-amber-700">· {cheDo === 'giay' ? 'in ra cho em làm, rồi nhập kết quả & nộp' : 'chờ em làm trên iPad'}</span>}</p>
              {cheDo === 'giay' && !testDaNop && (
                <div className="mt-2 flex gap-2">
                  <button disabled={!!busy} onClick={inTest} className="flex-1 rounded-xl bg-slate-800 py-2.5 text-[13.5px] font-bold text-white disabled:opacity-50">{busy === 'intest' ? '…' : '🖨 In bài kiểm tra'}</button>
                  <button disabled={!!busy} onClick={nhapTest} className="flex-1 rounded-xl bg-amber-500 py-2.5 text-[13.5px] font-bold text-white disabled:opacity-50">{busy === 'nhaptest' ? '…' : '✎ Nhập kết quả & nộp'}</button>
                </div>
              )}
              {testDaNop && ca.test!.theo_dang.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {ca.test!.theo_dang.map((t) => {
                    const d = ca.dangs.find((x) => x.ma_dang === t.ma_dang)
                    return <span key={t.ma_dang} className="rounded-md bg-slate-50 px-2 py-0.5 text-[11.5px] text-slate-600 ring-1 ring-slate-200"><TenCT ten={d?.ten_dang ?? t.ma_dang} />: <b className={t.so_cau && t.so_dung / t.so_cau >= 0.5 ? 'text-emerald-700' : 'text-rose-700'}>{t.so_dung}/{t.so_cau}</b></span>
                  })}
                </div>
              )}
              {!RETEST_BAT ? null /* hold retest 29/09 — không sinh, không nhắc */
                : ca.retest ? <p className="mt-1.5 text-[12px] text-violet-700">📝 Retest đã sinh: {ca.retest.so_cau} câu · làm sau ET {thuCuaNgay(ca.retest.ngay)} {ddmmVN(ca.retest.ngay)} (TA lớp đưa iPad){ca.retest.da_nop ? ' · ✓ đã nộp' : ''}</p>
                : <p className="mt-1.5 text-[12px] text-amber-700">⚠ Không sinh được retest (lớp em không có buổi thường trong 28 ngày tới) — báo OPS.</p>}
            </div>
          )}
        </Khoi>

        {/* 4. Nhận xét & hoàn tất */}
        <Khoi so={4} ten="Nhận xét · hoàn tất ca" trang={hoanTat ? 'xong' : coMat ? 'dang' : 'cho'}>
          {hoanTat ? (
            <div className="text-[13px] text-slate-700">
              <p className="text-emerald-700">✓ Đã hoàn tất ca.</p>
              {/* Thùy 29/09: hết dạng yếu + TA đóng ca ⇒ DB đóng case (day_xong). App chỉ báo kết quả DB trả. */}
              {!RETEST_BAT && (ca.case_trang_thai === 'hoan_thanh'
                ? <p className="mt-1.5 rounded-xl bg-emerald-50 px-3 py-2 font-semibold text-emerald-800">🎉 {ca.case_ket_qua === 'het_han' ? `Case bổ trợ yếu ${ca.mon} đã HẾT HẠN 14 ngày và được đóng.` : `Bổ trợ yếu ${ca.mon} đã đóng (1 tuần bổ trợ 1 lần). Nếu em còn dạng yếu trong các dạng đã học, hệ tự đưa em vào Đang theo dõi — Trang duyệt tuần sau.`}</p>
                : ca.so_dang_con_day > 0 && <p className="mt-1.5 rounded-xl bg-indigo-50 px-3 py-2 text-indigo-800">Còn {ca.so_dang_con_day} dạng chưa dạy — không xếp thêm buổi; còn dạng yếu thì em vào Đang theo dõi.</p>)}
              {ca.danh_gia?.muc_ma && <p className="mt-1">Mức: <b>{MUC_CATALOG.find((m) => m.ma === ca.danh_gia!.muc_ma)?.nhan ?? ca.danh_gia.muc_ma}</b></p>}
              {ca.danh_gia?.nhan_xet && <p className="mt-1 whitespace-pre-wrap text-slate-600">{ca.danh_gia.nhan_xet}</p>}
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {mau.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {mau.slice(0, 8).map((m) => <button key={m.id} onClick={() => setNx((s) => (s ? s + '\n' : '') + m.noiDung)} className="rounded-lg bg-slate-100 px-2 py-1 text-left text-[11.5px] text-slate-600 active:bg-slate-200">+ {m.noiDung.length > 48 ? m.noiDung.slice(0, 48) + '…' : m.noiDung}</button>)}
                </div>
              )}
              <textarea value={nx} onChange={(e) => setNx(e.target.value)} rows={3} placeholder="Nhận xét cho phụ huynh và GV: em làm được gì, còn yếu gì…"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-[13.5px] outline-none focus:border-indigo-400" />
              <select value={mucMa ?? ''} onChange={(e) => setMucMa(e.target.value || null)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-[13px] outline-none focus:border-indigo-400">
                <option value="">— Mức (tuỳ chọn) —</option>
                {MUC_CATALOG.map((m) => <option key={m.ma} value={m.ma}>Mức {m.muc} · {m.nhan}</option>)}
              </select>
              {daDong && !testDaNop && (
                <label className="flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2 text-[12.5px] text-amber-800">
                  <input type="checkbox" checked={khongTest} onChange={(e) => setKhongTest(e.target.checked)} className="mt-0.5" />
                  <span className="flex-1">Em không làm test cuối buổi (bỏ về / hết giờ)
                    {khongTest && <input value={lyDo} onChange={(e) => setLyDo(e.target.value)} placeholder="Lý do…" className="mt-1.5 w-full rounded-lg border border-amber-200 bg-white px-2 py-1.5 text-[13px] outline-none" />}
                  </span>
                </label>
              )}
              {dangMo.length > 0 && cheDo !== 'giay' && (
                // 📱 app (hoặc chưa chọn): KHÔNG tick — dạng đã học = dạng em có làm câu trên app buổi này (DB tính, app chỉ hiện).
                <div className="rounded-xl bg-indigo-50/60 px-3 py-2 text-[12.5px]">
                  <p className="mb-1 text-[12px] font-bold text-indigo-800">Dạng em đã học buổi này <span className="font-normal text-indigo-600">— máy lấy từ bài em làm trên app, TA không cần tick</span></p>
                  {dangMo.filter((d) => d.day_buoi_id === ca.buoi_id).map((d) => (
                    <p key={d.ma_dang} className="py-0.5 text-slate-700">✓ <TenCT ten={d.ten_dang} /><span className="text-slate-400"> · luyện {d.so_dung}/{d.so_cau}</span></p>
                  ))}
                  {!dangMo.some((d) => d.day_buoi_id === ca.buoi_id) && <p className="py-0.5 text-slate-500">Em chưa làm dạng nào trên app buổi này.</p>}
                  {!RETEST_BAT && (ca.so_dang_con_day === 0
                    ? <p className="mt-1 font-semibold text-amber-700">⚠ Em đã học hết dạng yếu ⇒ bấm Hoàn tất là bổ trợ yếu {ca.mon} kết thúc.</p>
                    : <p className="mt-1 text-slate-500">Còn {ca.so_dang_con_day} dạng chưa học ⇒ hoàn tất là KẾT THÚC case (1 tuần 1 lần), không xếp thêm buổi; em còn dạng yếu sẽ vào Đang theo dõi.</p>)}
                  {!daDong && <p className="mt-1 text-[11.5px] text-slate-400">Em học trên giấy? Chọn “📄 In giấy” ở trên để tick dạng tay.</p>}
                </div>
              )}
              {dangMo.length > 0 && cheDo === 'giay' && (
                <div className="rounded-xl bg-indigo-50/60 px-3 py-2">
                  <p className="mb-1 text-[12px] font-bold text-indigo-800">Dạng đã dạy buổi này <span className="font-normal text-indigo-600">— 📄 ca giấy: tick dạng em ĐÃ HỌC (dạng tick ⇒ {RETEST_BAT ? 'chờ retest' : 'đã dạy xong'}, không tick ⇒ xếp buổi sau). Dạng có kết quả phiếu đã nhập được tick sẵn.</span></p>
                  {!RETEST_BAT && <p className="mb-1 text-[11.5px] font-semibold text-amber-700">⚠ Tick đủ mọi dạng còn phải học ⇒ em HẾT dạng yếu: bấm Hoàn tất là bổ trợ yếu {ca.mon} của em KẾT THÚC.</p>}
                  {dangMo.map((d) => (
                    <label key={d.ma_dang} className="flex items-start gap-2 py-0.5 text-[12.5px] text-slate-700">
                      <input type="checkbox" checked={tick.has(d.ma_dang)} onChange={() => doiTick(d.ma_dang)} className="mt-0.5" />
                      <span className="flex-1"><TenCT ten={d.ten_dang} />{d.so_cau > 0 ? <span className="text-slate-400"> · luyện {d.so_dung}/{d.so_cau}</span> : null}{d.dat === false ? <span className="text-rose-600"> · retest trượt, dạy lại</span> : d.day_at && d.day_buoi_id !== ca.buoi_id ? <span className="text-slate-400"> · đã dạy buổi trước</span> : null}</span>
                    </label>
                  ))}
                </div>
              )}
              <button disabled={!!busy || !coMat || (!daDong && tongCau > 0) || (daDong && !testDaNop && !(khongTest && lyDo.trim()))}
                onClick={() => chay('ht', () => hoanTatCa(ca.buoi_id, nx, mucMa, khongTest ? lyDo.trim() : null, cheDo === 'giay' ? [...tick] : undefined), 'Đã hoàn tất ca.')}
                className="w-full rounded-xl bg-emerald-600 py-2.5 text-[14px] font-bold text-white disabled:opacity-40">
                {busy === 'ht' ? 'Đang lưu…' : 'Hoàn tất ca'}
              </button>
              {!daDong && tongCau > 0 && <p className="text-[11.5px] text-slate-400">Đóng ca (bước 3) trước rồi mới hoàn tất.</p>}
              {daDong && !testDaNop && !khongTest && <p className="text-[11.5px] text-slate-400">Chờ em nộp test, hoặc tick "không làm test" kèm lý do.</p>}
            </div>
          )}
        </Khoi>
        </>}
      </div>
    </div>
  )
}

// Điểm danh ca Bổ trợ sau giờ (Thùy 21/11): CHỈ người có quyền `diem_danh_sau_gio` (Trang, admin) tích có mặt / vắng — DB chặn người khác (fn_btnhe_diem_danh).
// Không có bài làm ⇒ hệ thống tự ghi vắng lúc 0h hôm sau; Trang sửa dựa trên ghi chú TA.
function KhoiDiemDanhSauGio({ ca, chay, busy }: { ca: CaTA; chay: (k: string, f: () => Promise<void>, xong?: string) => Promise<void>; busy: string | null }) {
  const [duoc, setDuoc] = useState(false)
  const [ghiChu, setGhiChu] = useState<{ noi_dung: string; ten_ta: string | null } | null>(null)
  useEffect(() => { coQuyenDiemDanhSauGio().then(setDuoc) }, [])
  useEffect(() => { ghiChuTaSauGio([ca.buoi_id]).then((r) => setGhiChu(r[ca.buoi_id] ?? null)).catch(() => {}) }, [ca.buoi_id])
  const coMat = ca.diem_danh === 'co_mat'
  const vang = ca.diem_danh === 'vang' || ca.diem_danh === 'vang_phep'
  const xong = !!ca.danh_gia_xong_at
  return (
    <Khoi so={1} ten="Điểm danh (Trang)" trang={coMat || vang ? 'xong' : 'dang'}>
      <div className="flex flex-col gap-2">
        {duoc ? (
          <div className="flex gap-2">
            <button disabled={!!busy || xong} onClick={() => !coMat && chay('dd', () => diemDanhSauGio(ca.buoi_hoc_hs_id, 'co_mat'), 'Đã điểm danh có mặt.')}
              className={`flex-1 rounded-xl py-2.5 text-[14px] font-bold disabled:opacity-60 ${coMat ? 'bg-emerald-600 text-white' : 'border border-emerald-300 text-emerald-700'}`}>✓ Em có mặt</button>
            <button disabled={!!busy || xong} onClick={() => !vang && chay('dd', () => diemDanhSauGio(ca.buoi_hoc_hs_id, 'vang'), 'Đã điểm danh vắng — buổi huỷ.')}
              className={`rounded-xl px-4 py-2.5 text-[14px] font-semibold disabled:opacity-60 ${vang ? 'bg-rose-600 text-white' : 'border border-rose-200 text-rose-600'}`}>Vắng</button>
          </div>
        ) : (
          <p className="rounded-xl bg-slate-50 px-3 py-2 text-[13px] font-semibold text-slate-700">{coMat ? '✓ Em có mặt' : vang ? 'Em vắng' : 'Chưa điểm danh'}</p>
        )}
        <p className="text-[11.5px] text-slate-500">{duoc ? 'Chỉ Trang điểm danh ca sau giờ.' : 'Điểm danh ca sau giờ do Trang tích.'} Em có bài nộp = có mặt; không có bài, hệ thống tự ghi vắng lúc 0h hôm sau — Trang sửa nếu cần.{xong ? ' Ca đã xong — không đổi được.' : ''}</p>
        {ghiChu && <p className="rounded-xl bg-amber-50 px-3 py-2 text-[12.5px] text-amber-900">📝 TA ghi chú{ghiChu.ten_ta ? ` (${ghiChu.ten_ta})` : ''}: {ghiChu.noi_dung}</p>}
      </div>
    </Khoi>
  )
}

function Khoi({ so, ten, trang, phu, children }: { so: number; ten: string; trang: 'cho' | 'dang' | 'xong'; phu?: string; children: ReactNode }) {
  const dot = trang === 'xong' ? 'bg-emerald-500 text-white' : trang === 'dang' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'
  return (
    <div className={`mb-3 rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-sm ${trang === 'cho' ? 'opacity-60' : ''}`}>
      <div className="mb-2 flex items-center gap-2">
        <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[12px] font-bold ${dot}`}>{trang === 'xong' ? '✓' : so}</span>
        <p className="text-[14px] font-bold text-slate-800">{ten}</p>
        {phu && <span className="ml-auto text-[11.5px] text-slate-400">{phu}</span>}
      </div>
      {children}
    </div>
  )
}

function TiLe({ dung, tong }: { dung: number; tong: number }) {
  if (!tong) return <span className="shrink-0 text-[11.5px] text-slate-400">chưa làm</span>
  const p = Math.round((dung / tong) * 100)
  return <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11.5px] font-semibold ${p >= 70 ? 'bg-emerald-50 text-emerald-700' : p >= 40 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>{dung}/{tong} · {p}%</span>
}

export function demNoBoTro(viec: { ca: ViecCaBoTro[]; retest: ViecRetest[] }): number {
  const homNay = homNayVN()
  // sau giờ: đếm ở ô riêng "Bổ trợ sau giờ" (màn chính), không vào nợ tab Bổ trợ
  return viec.ca.filter((c) => c.ngay <= homNay && !c.danh_gia_xong_at && c.diem_danh !== 'vang' && !c.nhe).length + viec.retest.length
}
