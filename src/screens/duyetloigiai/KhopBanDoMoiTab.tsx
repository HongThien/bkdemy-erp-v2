// Tab "Khớp bản đồ mới" (B4, Thùy 16/10) — duyệt câu xếp vào dạng bài của bản đồ mới.
//   Kho tạm: câu chưa đủ thông tin ở lại (không có dòng gán); khi đủ thì CHUYỂN ĐI bằng "gán".
//   Mức "cao" của AI coi như đã gán (chấp nhận ~1,3% sai) → chỉ KIỂM MẪU ~10% để đo độ chính xác, sai thì sửa.
//   Mỗi người 1 PHẠM VI (khối + chủ đề), không trùng — phân quyền & đếm đều ở DB (fn_bdm_khop_*).
// Sau mỗi quyết định: vá đúng câu tại chỗ (không tải lại cả danh sách), đếm cập nhật nền (CLAUDE.md §6).
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import SearchSelect, { type Opt } from '../../components/SearchSelect'
import { MathText, LoiGiaiXem, TenCT } from '../kho/ui'
import {
  KHOP_CAP_LABEL, KHOP_HANG_LABEL, KHOP_HANG_MOTA, khopCoPhamVi, khopDem, khopDich, khopGiao, khopGo, khopGoiY, khopHang, khopLocDs, khopNguonDs, khopPhamVi, khopQuyet, khopUngVien,
  type KhopCap, type KhopCau, type KhopDem, type KhopDich, type KhopGoiY, type KhopHang, type KhopLocMuc, type KhopPhamVi,
} from '../../lib/kho/bdmKhop'
import { useNhanXet, NutCanSua, NhanXetCu, DongChoSua } from './CanSua'
import { useDeSau, NutDeSau, NhanDeSau } from './DeSau'
import PhanTrang from '../../components/PhanTrang'
import { ChonNguon, nhanNguon, xepNguon, type NguonOpt } from './LocNguon'
import type { TrangThaiNX } from '../../lib/kho/nhanXet'
import { BDM_MON, layMonBdm } from '../../lib/kho/banDoMoi'
import { fetchCausByMa } from '../../lib/ontap'

const HANG: KhopHang[] = ['de_xuat', 'trong', 'thieu', 'mau']
const TRANG = 20
const TAG_GOI_Y: Record<string, string> = { de_xuat: '💡 AI đề xuất', phan_van: '⚖ AI đang phân vân giữa các dạng này', ban_do_cu: '📚 theo bản đồ cũ', tu_khoa: '🔎 khớp từ khoá trong đề', cung_nhom: 'cùng nhóm với dạng AI đề xuất' }
const BANG_CAU: Record<string, string> = { dai: 'dai_cau_hoi', hgt: 'hgt_cau_hoi', khtn: 'khtn_cau_hoi', vatly: 'vatly_cau_hoi', hoahoc: 'hoahoc_cau_hoi' }
// Nhớ hàng đang mở khi chuyển tab/khối rồi quay lại (module-level, sống tới F5).
const monCau = (c: KhopCau) => (c.nhanh === 'hgt' ? 'hgt' : c.nhanh === 'khtn' ? 'khtn' : c.nhanh === 'vatly' ? 'vatly' : c.nhanh === 'hoahoc' ? 'hoahoc' : 'toan') as 'hgt' | 'toan' | 'khtn' | 'vatly' | 'hoahoc'   // nhận xét "Cần sửa" ghi vào đúng kho của câu
// Nhớ cả TRANG đang mở (Thùy 23/10); trang chỉ dùng lại khi cùng khối + chủ đề.
// + PHẠM VI hiển thị theo cấp (Thùy 05/11): cấp chủ đề/chuyên đề/nhóm/dạng bài + mục đang chọn — cũng nhớ theo khối + chủ đề.
const NHO: { hang: KhopHang; trang: number; khoa: string; nguon: string; cap: KhopCap | 'all'; loc: string | null } =
  { hang: 'de_xuat', trang: 0, khoa: '', nguon: 'all', cap: 'all', loc: null }

export default function KhopBanDoMoiTab({ khoi, chuDeId, onXem, onChanged }: { khoi: string; chuDeId?: string | null; onXem?: (dangBaiId: string) => void; onChanged?: () => void }) {
  const [hang, setHangRaw] = useState<KhopHang>(NHO.hang)
  // Chọn trang kiểu web (Thùy 23/10): mỗi trang TRANG câu, trang lấy thẳng từ DB (offset) — DB xếp câu "Để sau" ở cuối.
  const khoa = `${khoi}|${chuDeId ?? ''}`
  const [trang, setTrangRaw] = useState(NHO.khoa === khoa ? NHO.trang : 0)
  // Lọc NGUỒN tài liệu (Thùy 27/10): Đề thi · Đề cương · Sách <tác giả> · Kho cũ — lọc + đếm ở DB (mig 202610271607)
  const [nguon, setNguonRaw] = useState<string>(NHO.khoa === khoa ? NHO.nguon : 'all')
  const [nguonDs, setNguonDs] = useState<NguonOpt[]>([])
  const ng = nguon === 'all' ? null : nguon
  // Phạm vi hiển thị theo CẤP (Thùy 05/11, chỉ Toán): mặc định = chủ đề đang mở trên bản đồ (như ô "Chỉ chủ đề đang xem" cũ)
  const capMacDinh = (): KhopCap | 'all' => (chuDeId ? 'chu_de' : 'all')
  const [cap, setCapRaw] = useState<KhopCap | 'all'>(NHO.khoa === khoa ? NHO.cap : capMacDinh())
  const [loc, setLocRaw] = useState<string | null>(NHO.khoa === khoa ? NHO.loc : chuDeId ?? null)
  const [locDs, setLocDs] = useState<KhopLocMuc[]>([])
  const coCap = khopCoPhamVi()
  const lc = coCap ? loc : null
  const cuon = useRef<HTMLDivElement>(null)
  const setTrang = (t: number) => { NHO.trang = t; NHO.khoa = khoa; setTrangRaw(t); cuon.current?.scrollTo({ top: 0 }) }
  const setCap = (v: KhopCap | 'all') => { NHO.cap = v; NHO.loc = null; NHO.khoa = khoa; setCapRaw(v); setLocRaw(null); setTrang(0) }
  const setLoc = (v: string | null) => { NHO.loc = v; NHO.khoa = khoa; setLocRaw(v); setTrang(0) }
  const khoaTruoc = useRef(khoa)
  useEffect(() => {
    if (khoaTruoc.current !== khoa) {
      khoaTruoc.current = khoa; NHO.nguon = 'all'; setNguonRaw('all')
      NHO.cap = capMacDinh(); NHO.loc = chuDeId ?? null; setCapRaw(NHO.cap); setLocRaw(NHO.loc); setTrang(0)
    }
  }, [khoa]) // eslint-disable-line react-hooks/exhaustive-deps
  const [dem, setDem] = useState<KhopDem | null>(null)
  const [rows, setRows] = useState<KhopCau[]>([])
  const [tong, setTong] = useState(0)
  const [gy, setGy] = useState<Record<string, KhopGoiY[]>>({})   // gợi ý dạng bài của câu đang hiện (hàng Chưa chắc / Chưa có dạng, chỉ Toán)
  const [lg, setLg] = useState<Record<string, string | null>>({})   // lời giải của câu đang hiện (nạp theo trang, không phải của cả hàng)
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)
  const [dich, setDich] = useState<KhopDich[]>([])
  const [laAdmin, setLaAdmin] = useState(false)
  const [phamVi, setPhamVi] = useState<KhopPhamVi[]>([])
  const [hienPhamVi, setHienPhamVi] = useState(false)
  const [locCD, setLocCD] = useState(true)   // KHTN: chỉ câu thuộc CHỦ ĐỀ đang xem (Toán dùng phạm vi theo cấp ở trên)
  const cd = !coCap && chuDeId && locCD ? chuDeId : null
  const req = useRef(0)
  const nhanXet = useNhanXet('cau')   // "✎ Cần sửa" nội dung câu (đề/đáp án/lời giải): chờ Claude sửa thì tạm ẩn
  const monDS = khopCoPhamVi() ? 'toan' : (BDM_MON[layMonBdm()].nhanhTl as 'khtn' | 'vatly' | 'hoahoc')   // "Để sau" theo môn của bản đồ đang mở
  const deSau = useDeSau('bdm_khop', monDS)  // "⏭ Để sau" (Thùy 20/10): câu chưa muốn quyết dạng bài xuống cuối hàng

  const setHang = (h: KhopHang) => { NHO.hang = h; setHangRaw(h); setTrang(0) }
  const setNguon = (v: string) => { NHO.nguon = v; NHO.khoa = khoa; setNguonRaw(v); setTrang(0) }

  const napDem = useCallback(async () => {
    try { setDem(await khopDem(khoi, cd, ng, lc)) } catch (e: any) { setErr(e.message ?? String(e)) }
  }, [khoi, cd, ng, lc])
  const napNguon = useCallback(async () => {
    try { setNguonDs(xepNguon((await khopNguonDs(khoi, hang, cd, lc)).map((x) => ({ nguon: x.nguon, n: Number(x.so_cau) })))) } catch { setNguonDs([]) }
  }, [khoi, hang, cd, lc])
  useEffect(() => { void napNguon() }, [napNguon])
  const napLoc = useCallback(async () => {
    if (!coCap || cap === 'all') { setLocDs([]); return }
    try { setLocDs(await khopLocDs(khoi, hang, cap, ng)) } catch { setLocDs([]) }
  }, [coCap, khoi, hang, cap, ng])
  useEffect(() => { void napLoc() }, [napLoc])

  // Đổi NGỮ CẢNH (khối/hàng) ⇒ reset + nạp lại. Mutation trong cùng ngữ cảnh ⇒ vá tại chỗ (xem quyet()).
  useEffect(() => {
    const my = ++req.current
    setRows([]); setTong(0); setLoading(true); setErr(null)
    khopHang(khoi, hang, TRANG, trang * TRANG, cd, ng, lc)
      .then((r) => { if (my === req.current) { setRows(r.rows); setTong(r.tong) } })
      .catch((e) => { if (my === req.current) setErr(e.message ?? String(e)) })
      .finally(() => { if (my === req.current) setLoading(false) })
  }, [khoi, hang, cd, trang, ng, lc])
  useEffect(() => { void napDem() }, [napDem])
  useEffect(() => { khopDich(khoi).then(setDich).catch(() => setDich([])) }, [khoi])
  const napPhamVi = useCallback(async () => {
    if (!khopCoPhamVi()) return
    try { const r = await khopPhamVi(); setLaAdmin(r.la_admin); setPhamVi(r.rows) } catch { /* không có quyền xem ⇒ bỏ qua */ }
  }, [])
  useEffect(() => { void napPhamVi() }, [napPhamVi])

  // Lời giải cho cột giữa (Thùy 21/11): RPC hàng duyệt không trả lời giải ⇒ đọc thô đúng các câu ĐANG HIỆN (≤ TRANG), gom theo kho.
  useEffect(() => {
    const can = rows.filter((c) => lg[c.ma_cau] === undefined)
    if (!can.length) return
    let song = true
    const theoKho = new Map<string, string[]>()
    for (const c of can) { const b = BANG_CAU[c.nhanh ?? 'dai']; theoKho.set(b, [...(theoKho.get(b) ?? []), c.ma_cau]) }
    void Promise.all([...theoKho].map(([b, ma]) => fetchCausByMa(ma, b).then((r) => r.map((x) => [x.ma_cau, x.loi_giai ?? null] as const)).catch(() => ma.map((m) => [m, null] as const)))).then((m) => {
      if (song) setLg((p) => ({ ...p, ...Object.fromEntries(m.flat()) }))
    })
    return () => { song = false }
  }, [rows]) // eslint-disable-line react-hooks/exhaustive-deps

  // Gợi ý dạng (Thùy 22/11): người duyệt tích 1 lần, chỉ khi mọi gợi ý sai mới phải gõ tên. Nạp cho các câu ĐANG HIỆN, một lượt / trang.
  useEffect(() => {
    if (!coCap || (hang !== 'de_xuat' && hang !== 'trong')) return
    const can = rows.filter((c) => gy[c.ma_cau] === undefined).map((c) => c.ma_cau)
    if (!can.length) return
    let song = true
    const xong = (r: Record<string, KhopGoiY[]>) => { if (song) setGy((p) => ({ ...p, ...Object.fromEntries(can.map((m) => [m, r[m] ?? []])) })) }
    khopGoiY(khoi, can).then(xong).catch(() => xong({}))
    return () => { song = false }
  }, [rows, hang, khoi, coCap]) // eslint-disable-line react-hooks/exhaustive-deps
  const dichMap = useMemo(() => new Map(dich.map((d) => [d.id, d])), [dich])

  // Bù thêm câu NỀN khi trang vơi (không xoá list đang hiện): đọc lại đúng trang này, câu trang sau đã dồn lên.
  const buThem = useCallback(async () => {
    const my = req.current
    try {
      const r = await khopHang(khoi, hang, TRANG, trang * TRANG, cd, ng, lc)
      if (my !== req.current) return
      setRows((prev) => { const co = new Set(prev.map((x) => x.ma_cau)); return [...prev, ...r.rows.filter((x) => !co.has(x.ma_cau))] })
      setTong(r.tong)
    } catch { /* nền — bỏ qua */ }
  }, [khoi, hang, cd, trang, ng, lc])

  async function quyet(c: KhopCau, hd: Parameters<typeof khopQuyet>[1], dangBai?: string | null, lyDo?: string | null) {
    await khopQuyet(c.ma_cau, hd, dangBai, lyDo)
    // vá tại chỗ: câu xong thì rời hàng đợi (riêng 'thieu' ở hàng 'trong' cũng rời vì chuyển sang hàng "Thiếu dạng")
    setRows((prev) => { const n = prev.filter((x) => x.ma_cau !== c.ma_cau); if (n.length < 6 && tong - 1 > n.length) void buThem(); return n })
    setTong((t) => Math.max(0, t - 1))
    henDemLai()
  }
  // 11/11 (audit timeout: fn_bdm_khop_dem 969 lượt × 0,85 s): duyệt liền tay nhiều câu ⇒ đọc lại số đếm/nguồn/lọc MỘT lần sau khi
  // ngừng tay 12 giây (số vẫn do DB đếm, chỉ gộp lượt gọi) — trước: mỗi câu quyết xong gọi lại cả 4 hàm đếm.
  const henDem = useRef<ReturnType<typeof setTimeout> | null>(null)
  const napLaiRef = useRef(() => {})
  napLaiRef.current = () => { void napDem(); void napNguon(); void napLoc(); onChanged?.() }   // luôn bản mới nhất (lọc đang mở)
  const henDemLai = () => {
    if (henDem.current) clearTimeout(henDem.current)
    henDem.current = setTimeout(() => { henDem.current = null; napLaiRef.current() }, 12000)
  }
  // rời màn khi còn hẹn ⇒ báo cha ngay (cha đọc lại số của nó), không để mất lượt cập nhật
  useEffect(() => () => { if (henDem.current) { clearTimeout(henDem.current); onChanged?.() } }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // "⏭ Để sau" = xuống CUỐI CẢ HÀNG (Thùy 22/10): DB đã xếp câu để sau ra sau (mig 202610221621). Hàng còn câu chưa nạp
  // ⇒ câu rời trang ngay, nạp bù câu kế tiếp; hàng đã nạp hết ⇒ giữ lại, deSau.xep đặt nó ở cuối.
  async function deSauCau(c: KhopCau) {
    await deSau.ghi(monDS, c.ma_cau, 'Bản đồ mới › Duyệt kho')
    if (tong > (trang + 1) * TRANG) {   // còn trang sau ⇒ câu rời trang này (nó đã ở cuối hàng, trang cuối)
      setRows((prev) => { const n = prev.filter((x) => x.ma_cau !== c.ma_cau); if (n.length < 6) void buThem(); return n })
    }
  }

  const soTrang = Math.max(1, Math.ceil(tong / TRANG))
  // Hàng vơi tới mức trang đang mở không còn câu ⇒ lùi về trang cuối còn câu.
  useEffect(() => { if (!loading && !rows.length && trang > 0 && trang >= soTrang) setTrang(soTrang - 1) }, [loading, rows.length, trang, soTrang]) // eslint-disable-line react-hooks/exhaustive-deps

  const ten = (d: KhopDem | null, h: KhopHang) => (d ? d[h] : 0)
  const chinhXac = dem && dem.kiem_n > 0 ? Math.round((dem.kiem_giu / dem.kiem_n) * 1000) / 10 : null

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-6 py-2.5">
        <div className="flex gap-0.5 rounded-lg bg-slate-100 p-0.5">
          {HANG.map((h) => (
            <button key={h} onClick={() => setHang(h)} title={KHOP_HANG_MOTA[h]}
              className={`rounded-md px-3 py-1 text-[13px] font-medium transition ${hang === h ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
              {KHOP_HANG_LABEL[h]}<span className="ml-1.5 rounded-full bg-slate-200/70 px-1.5 text-[11px]">{ten(dem, h)}</span>
            </button>
          ))}
        </div>
        {coCap ? <ChonPhamVi cap={cap} loc={loc} ds={locDs} onCap={setCap} onLoc={setLoc} />
          : chuDeId && (
          <label className="flex cursor-pointer items-center gap-1.5 text-[12px] text-slate-600" title="Chỉ hiện câu thuộc chủ đề đang mở trên bản đồ. Câu chưa có chủ đề luôn hiện.">
            <input type="checkbox" checked={locCD} onChange={(e) => { setLocCD(e.target.checked); setTrang(0) }} /> Chỉ chủ đề đang xem
          </label>
        )}
        <ChonNguon opts={nguonDs} value={nguon} onChange={setNguon} />
        {chinhXac !== null && (
          <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-medium ${chinhXac >= 98 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'}`}
            title="Trong các câu AI gán mức chắc đã kiểm mẫu: tỉ lệ giữ nguyên. Dưới ngưỡng thì cả khối cần xem lại.">
            Độ chính xác đo được: {chinhXac}% ({dem!.kiem_giu}/{dem!.kiem_n})
          </span>
        )}
        {khopCoPhamVi() && <button onClick={() => setHienPhamVi((v) => !v)} className="ml-auto rounded-md border border-slate-300 px-3 py-1 text-[12.5px] text-slate-600 hover:bg-slate-50">
          {laAdmin ? 'Phạm vi' : 'Phạm vi của tôi'}
        </button>}
      </div>
      {hienPhamVi && <PhamViPanel khoi={khoi} dich={dich} laAdmin={laAdmin} rows={phamVi} onDoi={napPhamVi} />}
      <p className="border-b border-slate-100 bg-slate-50 px-6 py-1.5 text-[12px] text-slate-500">{KHOP_HANG_MOTA[hang]}</p>
      {soTrang > 1 && <div className="border-b border-slate-100 bg-white px-6 py-1.5"><PhanTrang trang={trang} soTrang={soTrang} onChon={setTrang} tong={tong} coTrang={TRANG} /></div>}

      <div ref={cuon} className="flex-1 overflow-auto px-3 py-3">
        {loading ? <p className="text-sm text-slate-400">Đang tải…</p>
          : err ? <p className="text-sm text-rose-600">Lỗi: {err}</p>
          : rows.length === 0 ? (
            <p className="text-sm text-slate-400">
              {dem && HANG.every((h) => dem[h] === 0)
                ? 'Không có câu nào trong phạm vi của bạn ở khối này (hoặc bạn chưa được giao phạm vi).'
                : `Hết câu ở hàng "${KHOP_HANG_LABEL[hang]}" trong phạm vi của bạn.`}
            </p>
          ) : (
            <ul className="space-y-5">
              {rows.some((c) => nhanXet.dangChoSua(monCau(c), c.ma_cau)) && <li className="list-none"><DongChoSua n={rows.filter((c) => nhanXet.dangChoSua(monCau(c), c.ma_cau)).length} /></li>}
              {deSau.xep(rows.filter((c) => !nhanXet.dangChoSua(monCau(c), c.ma_cau)), (c) => [monDS, c.ma_cau]).map((c) => <CauCard key={c.ma_cau} c={c} hang={hang} dich={dich} onQuyet={quyet} onXem={onXem}
                nx={nhanXet.cua(monCau(c), c.ma_cau)} onCanSua={nhanXet.vaNX}
                deSauAt={deSau.luc(monDS, c.ma_cau)} onDeSau={() => deSauCau(c)} loiGiai={lg[c.ma_cau]} goiY={gy[c.ma_cau]} coGoiY={coCap} dichMap={dichMap} />)}
              {soTrang > 1 && <li className="flex list-none justify-center pt-3"><PhanTrang trang={trang} soTrang={soTrang} onChon={setTrang} /></li>}
            </ul>
          )}
      </div>
    </div>
  )
}

// Phạm vi hiển thị (Thùy 05/11): ô 1 chọn CẤP, ô 2 hiện các mục của cấp đó đang có câu trong hàng (số câu tính ở DB),
// gom theo đường dẫn cha. Mục đã chọn mà hết câu vẫn giữ trong ô (0) để người dùng thấy mình đang lọc gì.
function ChonPhamVi({ cap, loc, ds, onCap, onLoc }: {
  cap: KhopCap | 'all'; loc: string | null; ds: KhopLocMuc[]; onCap: (v: KhopCap | 'all') => void; onLoc: (v: string | null) => void
}) {
  const nhom = new Map<string, KhopLocMuc[]>()
  for (const m of ds) { const k = m.duong ?? ''; if (!nhom.has(k)) nhom.set(k, []); nhom.get(k)!.push(m) }
  const coLoc = loc && ds.some((m) => m.id === loc)
  const cls = 'rounded-md border border-slate-200 bg-white px-2 py-1 text-[12px] text-slate-700 focus:border-violet-400 focus:outline-none'
  return (
    <label className="flex items-center gap-1.5 text-[12px] text-slate-500" title="Chọn cấp, rồi chọn mục ở cấp đó — chỉ hiện câu mà dạng bài (AI đề xuất / đã gán) nằm dưới mục. Câu chưa có dạng bài chỉ lọc được theo chủ đề.">
      Phạm vi
      <select value={cap} onChange={(e) => onCap(e.target.value as KhopCap | 'all')} className={cls}>
        <option value="all">Tất cả</option>
        {(Object.keys(KHOP_CAP_LABEL) as KhopCap[]).map((k) => <option key={k} value={k}>{KHOP_CAP_LABEL[k]}</option>)}
      </select>
      {cap !== 'all' && (
        <select value={loc ?? ''} onChange={(e) => onLoc(e.target.value || null)} className={`${cls} max-w-[420px]`}>
          <option value="">— mọi {KHOP_CAP_LABEL[cap].toLowerCase()} ({ds.reduce((s, m) => s + Number(m.so_cau), 0)}) —</option>
          {[...nhom].map(([duong, ms]) => duong
            ? <optgroup key={duong} label={duong}>{ms.map((m) => <option key={m.id} value={m.id}>{m.ten} ({m.so_cau})</option>)}</optgroup>
            : ms.map((m) => <option key={m.id} value={m.id}>{m.ten} ({m.so_cau})</option>))}
          {loc && !coLoc && <option value={loc}>(mục đang chọn — 0 câu)</option>}
        </select>
      )}
    </label>
  )
}

function CauCard({ c, hang, dich, onQuyet, onXem, nx, onCanSua, deSauAt, onDeSau, loiGiai, goiY, coGoiY, dichMap }: {
  loiGiai?: string | null   // undefined = đang tải
  goiY?: KhopGoiY[]; coGoiY: boolean; dichMap: Map<string, KhopDich>   // goiY undefined = đang nạp
  c: KhopCau; hang: KhopHang; dich: KhopDich[]; onXem?: (dangBaiId: string) => void; nx?: TrangThaiNX; onCanSua: (t: TrangThaiNX) => void
  deSauAt: string | null; onDeSau: () => Promise<void>
  onQuyet: (c: KhopCau, hd: 'gan' | 'thieu' | 'bo_de_xuat' | 'mau_giu' | 'mau_doi' | 'tu_choi' | 'kho_rac', dangBai?: string | null, lyDo?: string | null) => Promise<void>
}) {
  const [chon, setChon] = useState<string | null>(null)
  const [moThieu, setMoThieu] = useState(false)
  const [lyDo, setLyDo] = useState('')
  const [moTuChoi, setMoTuChoi] = useState(false)   // Thùy 18/10: từ chối kèm lý do (bắt buộc), tuỳ chọn câu hỏng → kho rác
  const [lyDoTc, setLyDoTc] = useState('')
  const [rac, setRac] = useState(false)
  const [ban, setBan] = useState(false)
  const [loi, setLoi] = useState<string | null>(null)
  const opts: Opt[] = useMemo(() => dich.map((d) => ({ id: d.id, label: d.dang_bai, sub: `${d.chu_de} › ${d.chuyen_de} › ${d.nhom}` })), [dich])
  const choGiu = hang === 'de_xuat' || hang === 'mau'
  // Hàng Chưa chắc / Chưa có dạng: liệt kê sẵn các dạng hệ đang phân vân để tích 1 lần (Thùy 22/11); gõ tên chỉ khi mọi gợi ý sai.
  const goiYMode = hang === 'de_xuat' || hang === 'trong'
  const [goKhac, setGoKhac] = useState(false)
  const dsChon: { id: string; ten: string; duong: string; tag: string }[] = []
  if (goiYMode) {
    const them = (id: string | null | undefined, tag: string) => {
      if (!id || dsChon.length >= 8 || dsChon.some((x) => x.id === id)) return
      const d = dichMap.get(id); if (!d) return
      dsChon.push({ id, ten: d.dang_bai, duong: `${d.nhom} › ${d.chuyen_de}`, tag })
    }
    them(c.dang_bai_id, 'de_xuat')
    ;(goiY ?? []).forEach((g) => them(g.id, g.nguon))
    const goc = c.dang_bai_id ? dichMap.get(c.dang_bai_id) : null
    if (goc) dich.filter((d) => d.nhom_id === goc.nhom_id).forEach((d) => them(d.id, 'cung_nhom'))
  }

  const chay = async (f: () => Promise<void>) => { setBan(true); setLoi(null); try { await f() } catch (e: any) { setLoi(e.message ?? String(e)); setBan(false) } }
  const lc = Array.isArray(c.lua_chon) ? (c.lua_chon as string[]) : null
  const md = Array.isArray(c.menh_de) ? (c.menh_de as { noi_dung: string; dap_an: string }[]) : null

  // ⭐ Thùy 21/11: mỗi câu = 1 thẻ to, 3 cột — ĐỀ (trái) · LỜI GIẢI (giữa) · CHỖ DUYỆT (phải, dính khi cuộn). Chức năng giữ nguyên.
  return (
    <li className="grid grid-cols-1 rounded-xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(320px,380px)]">
      <section className="min-w-0 p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[12px] text-slate-500">
          <span className="font-mono text-slate-400">{c.ma_cau}</span>
          {c.nhanh === 'hgt' && <span className="rounded bg-sky-50 px-2 py-0.5 text-sky-700" title="Câu của kho Hình giải tích">Giải tích</span>}
          {c.nguon_tl?.length ? <span className="rounded bg-sky-50 px-2 py-0.5 text-sky-800" title="Nguồn tài liệu của câu">{c.nguon_tl.map(nhanNguon).join(' · ')}</span> : null}
          {c.dang_cu && <span className="rounded bg-slate-100 px-2 py-0.5" title="Nhãn ở bản đồ cũ">Cũ: {c.dang_cu}{c.chuyen_de_cu ? ` · ${c.chuyen_de_cu}` : ''}</span>}
          <NhanDeSau at={deSauAt} />
        </div>
        <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Đề bài</div>
        <div className="text-[16px] leading-relaxed text-slate-800">
          <MathText>{c.noi_dung}</MathText>
          {c.anh_de && <img src={c.anh_de} alt="" loading="lazy" className="mt-2 max-h-72 max-w-full rounded border border-slate-200" />}
          {lc && lc.length > 0 && <ol className="mt-3 space-y-1 text-[15px] text-slate-600">{lc.map((o, i) => <li key={i}>{String.fromCharCode(65 + i)}. <MathText>{o}</MathText></li>)}</ol>}
          {md && <ul className="mt-3 space-y-1 text-[15px] text-slate-600">{md.map((m, i) => <li key={i}>{String.fromCharCode(97 + i)}) <MathText>{m.noi_dung}</MathText> <span className="text-slate-400">[{m.dap_an}]</span></li>)}</ul>}
        </div>
      </section>

      <section className="min-w-0 border-t border-slate-100 p-5 lg:border-l lg:border-t-0">
        {c.dap_an && <p className="mb-3 text-[13px] text-slate-500">Đáp án: <b className="text-slate-800"><MathText>{c.dap_an}</MathText></b></p>}
        <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Lời giải</div>
        <div className="text-[16px] leading-relaxed text-slate-800">
          {loiGiai === undefined ? <span className="text-sm text-slate-400">Đang tải…</span> : loiGiai ? <LoiGiaiXem raw={loiGiai} chiLoiGiai /> : <span className="text-sm text-slate-400">— chưa có lời giải —</span>}
        </div>
      </section>

      <aside className="min-w-0 rounded-b-xl border-t border-slate-100 bg-slate-50/70 p-4 lg:rounded-b-none lg:rounded-r-xl lg:border-l lg:border-t-0">
        <div className="space-y-2 text-[13px] lg:sticky lg:top-3">
          <div className="flex items-center justify-end gap-1.5">
            <NutDeSau nho disabled={ban} onDeSau={onDeSau} />
            <NutCanSua nho doiTuong="cau" mon={monCau(c)} ma={c.ma_cau} man="Bản đồ mới › Duyệt kho" khau="de" onXong={onCanSua} />
          </div>
          {nx && <NhanXetCu t={nx} />}
          {c.dang_bai_id && (
            <div>
              <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">{hang === 'mau' ? 'AI đã gán' : 'AI đề xuất'}</div>
              <div className="font-semibold text-slate-800">{c.dang_bai}</div>
              {onXem && <button onClick={() => onXem(c.dang_bai_id!)} className="text-[12px] text-indigo-600 hover:underline">↗ Xem trên bản đồ</button>}
              <div className="text-[12px] text-slate-500">{c.chu_de} › {c.chuyen_de} › {c.nhom}</div>
            </div>
          )}
          {c.ly_do && <p className="text-[12px] italic text-slate-500">“{c.ly_do}”</p>}

          {goiYMode ? (
            <div>
              <div className="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-slate-400">{dsChon.length ? 'Chọn dạng đúng — bấm 1 lần là xong' : 'Chọn dạng bài'}</div>
              {goiY === undefined && coGoiY && <p className="mb-1 text-[12px] text-slate-400">Đang tìm thêm gợi ý…</p>}
              <div className="flex flex-col gap-1.5">
                {dsChon.map((o, i) => (
                  <button key={o.id} disabled={ban} onClick={() => chay(() => onQuyet(c, 'gan', o.id))}
                    className={`rounded-lg border px-3 py-2 text-left transition disabled:opacity-40 ${i === 0 && o.tag === 'de_xuat' ? 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100' : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50'}`}>
                    <div className="text-[13px] font-semibold text-slate-800"><TenCT ten={o.ten} /></div>
                    <div className="text-[11px] text-slate-500"><TenCT ten={o.duong} /></div>
                    <div className="mt-0.5 text-[10.5px] text-slate-400">{TAG_GOI_Y[o.tag]}</div>
                  </button>
                ))}
              </div>
              {dsChon.length === 0 && (goiY !== undefined || !coGoiY) && <p className="text-[12px] text-slate-400">Hệ chưa gợi ý được dạng nào cho câu này.</p>}
              <button onClick={() => setGoKhac((v) => !v)} className="mt-2 text-[12px] text-slate-500 underline-offset-2 hover:underline">{goKhac || dsChon.length === 0 ? '▾' : '▸'} Không dạng nào đúng — gõ tên dạng khác</button>
              {(goKhac || dsChon.length === 0) && (
                <div className="mt-1">
                  <SearchSelect value={chon} onChange={setChon} options={opts} placeholder="Gõ tên dạng bài…" allowClear />
                  <button disabled={ban || !chon}
                    onClick={() => chay(() => onQuyet(c, 'gan', chon))}
                    className="mt-1.5 w-full rounded-md bg-slate-800 px-3 py-1.5 text-[13px] font-medium text-white hover:bg-slate-700 disabled:opacity-30">Chuyển câu vào dạng này</button>
                </div>
              )}
            </div>
          ) : (
            <>
            {choGiu && c.dang_bai_id && (
              <button disabled={ban} onClick={() => chay(() => onQuyet(c, hang === 'mau' ? 'mau_giu' : 'gan', hang === 'mau' ? null : c.dang_bai_id))}
                className="w-full rounded-lg bg-emerald-600 px-3 py-2.5 text-[14px] font-semibold text-white hover:bg-emerald-500 disabled:opacity-40">✓ Đúng dạng này</button>
            )}
            <div>
              <div className="mb-1 text-[11px] text-slate-400">{choGiu && c.dang_bai_id ? 'Hoặc chọn dạng khác' : 'Chọn dạng bài'}</div>
              <SearchSelect value={chon} onChange={setChon} options={opts} placeholder="Gõ tên dạng bài…" allowClear />
              <button disabled={ban || !chon || chon === c.dang_bai_id}
                onClick={() => chay(() => onQuyet(c, hang === 'mau' ? 'mau_doi' : 'gan', chon))}
                className="mt-1.5 w-full rounded-md bg-slate-800 px-3 py-1.5 text-[13px] font-medium text-white hover:bg-slate-700 disabled:opacity-30">
                {hang === 'mau' ? 'Sai → đổi sang dạng này' : 'Chuyển câu vào dạng này'}
              </button>
            </div>
            </>
          )}
          {moTuChoi ? (
            <div className="space-y-1.5 rounded-md border border-rose-200 bg-rose-50 p-2">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-rose-700">✕ Từ chối — vì sao không hợp lý</div>
              <textarea autoFocus value={lyDoTc} onChange={(e) => setLyDoTc(e.target.value)} rows={2}
                onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && lyDoTc.trim()) void chay(() => onQuyet(c, rac ? 'kho_rac' : 'tu_choi', null, lyDoTc)) }}
                placeholder={rac ? 'Câu hỏng ở đâu (đề lỗi, thiếu dữ kiện, trùng…)' : 'vd: đây là PT tích chứ không phải dạng này · câu hình học, không thuộc Đại…'}
                className="w-full rounded-md border border-rose-200 bg-white px-2 py-1 text-[12.5px]" />
              <label className="flex cursor-pointer items-center gap-1.5 text-[12px] text-rose-800">
                <input type="checkbox" checked={rac} onChange={(e) => setRac(e.target.checked)} /> Câu hỏng / không dùng được → đưa vào kho rác
              </label>
              <div className="flex gap-2">
                <button disabled={ban || !lyDoTc.trim()} onClick={() => chay(() => onQuyet(c, rac ? 'kho_rac' : 'tu_choi', null, lyDoTc))}
                  className="rounded-md bg-rose-600 px-3 py-1 text-[12.5px] font-medium text-white disabled:opacity-30">{rac ? 'Từ chối + kho rác' : 'Từ chối'}</button>
                <button onClick={() => { setMoTuChoi(false); setLyDoTc(''); setRac(false) }} className="text-[12px] text-slate-500 hover:underline">Huỷ</button>
              </div>
              <p className="text-[11px] text-rose-700/80">{rac ? 'Câu vào kho rác (khôi phục được ở Duyệt kho).' : 'AI xếp sai: gỡ chỗ AI đặt, câu về “Chưa có dạng”.'} Lý do được lưu để Claude rút luật, không xếp kiểu này nữa.</p>
            </div>
          ) : (
            <button disabled={ban} onClick={() => { setMoTuChoi(true); if (hang === 'trong') setRac(true) }}
              className="w-full rounded-md border border-rose-200 px-3 py-1 text-left text-[12.5px] font-medium text-rose-600 hover:bg-rose-50">✕ Từ chối — ghi lý do</button>
          )}
          {(hang === 'trong' || hang === 'de_xuat') && (
            moThieu ? (
              <div className="space-y-1">
                <input value={lyDo} onChange={(e) => setLyDo(e.target.value)} placeholder="Bản đồ thiếu dạng gì? (vd: chứng minh chia hết)" className="w-full rounded-md border border-slate-300 px-2 py-1 text-[12.5px]" />
                <button disabled={ban || !lyDo.trim()} onClick={() => chay(() => onQuyet(c, 'thieu', null, lyDo))} className="rounded-md bg-amber-500 px-3 py-1 text-[12.5px] font-medium text-white disabled:opacity-30">Báo thiếu dạng</button>
              </div>
            ) : <button onClick={() => setMoThieu(true)} className="text-left text-[12px] text-amber-700 underline-offset-2 hover:underline">Bản đồ chưa có dạng phù hợp…</button>
          )}
          {loi && <p className="text-[12px] text-rose-600">{loi}</p>}
        </div>
      </aside>
    </li>
  )
}

// Phạm vi người duyệt: mỗi (khối, chủ đề) đúng 1 người; "phần còn lại của khối" cũng đúng 1 người. Admin giao/gỡ; người khác chỉ xem phần của mình.
function PhamViPanel({ khoi, dich, laAdmin, rows, onDoi }: { khoi: string; dich: KhopDich[]; laAdmin: boolean; rows: KhopPhamVi[]; onDoi: () => Promise<void> }) {
  const [ung, setUng] = useState<Opt[]>([])
  const [nguoi, setNguoi] = useState<string | null>(null)
  const [cd, setCd] = useState<string | null>('__con_lai')
  const [loi, setLoi] = useState<string | null>(null)
  const [ban, setBan] = useState(false)
  useEffect(() => { if (laAdmin) khopUngVien().then((l) => setUng(l.map((u) => ({ id: u.tai_khoan_id, label: u.ho_ten })))).catch(() => setUng([])) }, [laAdmin])
  const chuDe: Opt[] = useMemo(() => {
    const m = new Map<string, string>()
    for (const d of dich) m.set(d.chu_de_id, d.chu_de)
    return [{ id: '__con_lai', label: 'Phần còn lại của khối', sub: 'mọi chủ đề chưa giao riêng + câu chưa có chỗ' }, ...[...m].map(([id, label]) => ({ id, label }))]
  }, [dich])
  const cua = rows.filter((r) => r.khoi === khoi)
  const giao = async () => {
    if (!nguoi || !cd) return
    setBan(true); setLoi(null)
    try { await khopGiao(nguoi, khoi, cd === '__con_lai' ? null : cd); setNguoi(null); await onDoi() }
    catch (e: any) { setLoi(e.message ?? String(e)) } finally { setBan(false) }
  }
  const go = async (id: number) => { setBan(true); setLoi(null); try { await khopGo(id); await onDoi() } catch (e: any) { setLoi(e.message ?? String(e)) } finally { setBan(false) } }
  return (
    <div className="space-y-2 border-b border-slate-200 bg-slate-50 px-6 py-3 text-[13px]">
      <div className="text-[12px] text-slate-500">Khối {khoi}: mỗi người một phạm vi, không trùng nhau.</div>
      {cua.length === 0 ? <p className="text-slate-400">Chưa giao phạm vi nào ở khối này.</p> : (
        <ul className="space-y-1">
          {cua.map((r) => (
            <li key={r.id} className="flex items-center gap-2">
              <b className="text-slate-800">{r.nguoi}</b><span className="text-slate-400">·</span>
              <span>{r.chu_de ?? 'Phần còn lại của khối'}</span>
              {laAdmin && <button disabled={ban} onClick={() => go(r.id)} className="ml-auto text-[12px] text-rose-600 hover:underline">Gỡ</button>}
            </li>
          ))}
        </ul>
      )}
      {laAdmin && (
        <div className="flex flex-wrap items-end gap-2 pt-1">
          <div className="w-60"><SearchSelect value={nguoi} onChange={setNguoi} options={ung} placeholder="Chọn người duyệt…" avatars /></div>
          <div className="w-72"><SearchSelect value={cd} onChange={setCd} options={chuDe} placeholder="Chọn chủ đề…" allowClear={false} /></div>
          <button disabled={ban || !nguoi || !cd} onClick={giao} className="rounded-md bg-slate-800 px-3.5 py-1.5 text-[12.5px] font-medium text-white disabled:opacity-30">Giao</button>
        </div>
      )}
      {loi && <p className="text-[12px] text-rose-600">{loi}</p>}
    </div>
  )
}
