// In ĐỀ THI — tái dùng engine PrintView (paged.js). KHÁC giáo trình/ET: render THEO PHẦN GỐC, THEO
// THỨ TỰ GỐC (không gom lại theo dạng/form) — CauItem đã tự dispatch theo loại câu (TN/ĐS/TLN/tự luận),
// nên chỉ cần lặp phần → lặp câu, số thứ tự "Câu N." đếm LIÊN TỤC xuyên mọi phần.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Previewer } from '../../lib/paged'   // qua cửa chung: có bản vá mất chữ ở chỗ ngắt trang (src/lib/paged.ts)
import { getTaiLieuFull, kieuCols, anhPhaiCua, type TaiLieuFull } from '../../lib/tailieu'
import { gopPhanTuLuan } from '../../lib/phanTuLuan'
import { deThiMeta as getMeta, deKhongKeDong, dongCuaCauDe, baiTheoDe } from '../../lib/dethi'
import type { CheDoHinh } from '../../lib/kho/hinhGiaoTrinh'
import { CauFlow, itemsTheoDe, CHROME_CSS, buildPagedCss, uploadPagesAsLink, pageChrome, printWithFilename } from './PrintView'
import { AnhMmCtx, AnhPhaiCtx } from './anhMmCtx'
import { nguonCau } from '../../lib/tailieuBdm'
import { hlBaiTheoMa, type CdhBai } from '../../lib/chuyenDeHinh'
import { BaiHinhIn, CDH_CSS } from './bdm/HinhLuyenIn'

const CAP_LABEL: Record<string, string> = { vao_10: 'Tuyển sinh vào 10', thpt_qg: 'THPT Quốc gia', hsg: 'Học sinh giỏi' }

// onlyPhanId = chỉ dựng 1 PHẦN (nút "👁 Xem phần" ở màn soạn — như "👁 Xem buổi" của builder giáo trình); số câu vẫn đếm như cả đề.
export default function DeThiPrintView({ id, onClose, headless, linkOnly, onFail, onReady, onRenderErr, onlyPhanId }: { id: string; onClose: () => void; headless?: boolean; linkOnly?: boolean; onFail?: () => void; onReady?: () => void; onRenderErr?: (msg: string) => void; onlyPhanId?: string }) {
  const [full, setFull] = useState<TaiLieuFull | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const [gv, setGv] = useState(false)
  const [pages, setPages] = useState(0)
  const [rendering, setRendering] = useState(true)
  const [, setDl] = useState(false) // "đang lấy link" — chỉ đọc trong headless linkOnly, nút "⬇ Tải PDF" đã bỏ
  const [dlErr, setDlErr] = useState<string | null>(null)
  const srcRef = useRef<HTMLDivElement>(null)
  const dstRef = useRef<HTMLDivElement>(null)
  const activeContainerRef = useRef<HTMLElement | null>(null)
  // SỔ TAY BÀI TẬP (spec-builder §7b): cùng bản in, mặc định CÓ lời giải (sổ tay = bài + cách giải), kèm nguồn từng bài; đợi nguồn rồi mới dựng trang (không dựng 2 lần).
  const [nguon, setNguon] = useState<Record<string, string> | null>(null)
  // Sổ tay: bài Hình–Luyện trọn ý (HLB…, mig 202612071624) — một lượt đọc nội dung cả sổ, in bằng BaiHinhIn như chuyên đề Hình.
  const [bl, setBl] = useState<Record<string, CdhBai>>({})
  useEffect(() => {
    getTaiLieuFull(id).then(async (f) => {
      const st = f.taiLieu.loai === 'so_tay'
      const nb = (f.taiLieu.cau_hinh?.nhanhByCau ?? {}) as Record<string, string>
      const maBl = st ? [...new Set(f.phans.flatMap((p) => p.maCaus ?? []).filter((m) => nb[m] === 'hinh_luyen'))] : []
      const [ng, bls] = st ? await Promise.all([nguonCau(id).catch(() => ({})), hlBaiTheoMa(maBl)]) : [null, []]
      if (st) { setGv(true); setNguon(ng); setBl(Object.fromEntries(bls.map((b) => [b.ma_bai, b]))) }
      setFull(f)
    }).catch((e) => setErr(e.message ?? String(e)))
  }, [id])
  const laSoTay = full?.taiLieu.loai === 'so_tay'

  useEffect(() => {
    if (!full || !srcRef.current || !dstRef.current) return
    let cancelled = false
    setRendering(true)
    // ⭐ 08-19 (Thùy: "bỏ hẳn header footer cũ khỏi TẤT CẢ tài liệu" — Đề thi bị sót khỏi đợt 08-08,
    // xem PrintView.tsx/ETPrintView.tsx/MTPrintView.tsx cùng dòng comment): dải sóng cũ (logo + "Tên·Khối")
    // vẫn hiện vì `ch` truyền thẳng cau_hinh chưa ép 'none'. Ép cứng như mọi loại tài liệu khác.
    const ch0 = full.taiLieu.cau_hinh ?? {}
    const ch = { ...ch0, header: 'none' as const, footer: 'none' as const }
    const css = buildPagedCss(full.taiLieu, ch, ch.mau || '#2D9CDB') + DETHI_CSS + (full.taiLieu.loai === 'so_tay' ? CDH_CSS : '')
    const cssUrl = URL.createObjectURL(new Blob([css], { type: 'text/css' }))
    const html = srcRef.current.innerHTML
    // Race-safe: KHÔNG xoá DOM của container cũ (rút DOM giữa lúc paged.js còn đo layout dở → sinh trang
    // CHẠY LOẠN — xem DEVLOG 07-11). Run mới có container RIÊNG; resolve xong mới ẨN container khác +
    // trỏ activeContainerRef. Tải/in luôn theo activeContainerRef, không quét cả dstRef.
    const dst = dstRef.current
    const container = document.createElement('div')
    dst.appendChild(container)
    // Watchdog: paged.js từng TREO VĨNH VIỄN không resolve (xem DEVLOG 07-11) — headless (in nhanh/lấy
    // link) mắc kẹt "⏳" mãi mãi KHÔNG CÓ NÚT ĐÓNG nếu không set dlErr. Quá 30s coi như treo.
    let settled = false
    const watchdog = setTimeout(() => {
      if (settled || cancelled) return
      settled = true
      container.style.display = 'none'
      setDlErr('Dựng trang quá lâu (>30s) — đóng rồi thử lại.'); setRendering(false)
      onRenderErr?.('Dựng trang quá lâu (>30s)')
    }, 30000)
    // Chờ font sẵn sàng TRƯỚC khi đo layout — xem PrintView.tsx (fix cùng đợt): thiếu bước này paged.js
    // đo bằng font fallback rồi font thật swap vào sau làm 1 khối bị đo/dựng 2 lần lệch nhau → trang
    // trắng + nội dung nhân đôi. Đồng bộ với PrintView.tsx/ETPrintView.tsx/MTPrintView.tsx (cùng lớp bug).
    ;(async () => {
      try { await (document as Document & { fonts?: { ready?: Promise<unknown> } }).fonts?.ready } catch { /* */ }
      if (settled || cancelled) return
      new Previewer().preview(html, [cssUrl], container)
        .then((flow: { total?: number }) => {
          if (settled) return
          settled = true; clearTimeout(watchdog)
          if (cancelled) { container.style.display = 'none'; return }
          Array.from(dst.children).forEach((c) => { if (c !== container) (c as HTMLElement).style.display = 'none' })
          activeContainerRef.current = container
          setPages(flow?.total ?? 0); setRendering(false)
          onReady?.()
        })
        .catch((e: unknown) => {
          if (settled) return
          settled = true; clearTimeout(watchdog)
          container.style.display = 'none'
          if (!cancelled) { setDlErr('Dựng trang lỗi: ' + (e instanceof Error ? e.message : String(e))); setRendering(false); onRenderErr?.(e instanceof Error ? e.message : String(e)) }
        })
        .finally(() => URL.revokeObjectURL(cssUrl))
    })()
    return () => { cancelled = true; clearTimeout(watchdog) }
  }, [full, gv])

  const seg = (on: boolean) => `rounded-md px-3 py-1 text-[13px] font-medium transition ${on ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`
  // "🔗 Lấy link" — CHỈ dùng cho linkOnly (headless). "⬇ Tải PDF" cũ đã BỎ, giờ dùng NATIVE print
  // (window.print(), xem uploadPagesAsLink trong PrintView.tsx — quyết định kiến trúc 07-11).
  const printFileName = () => `${full?.taiLieu.ten ?? ''}${laSoTay ? (gv ? '' : ' - Chỉ đề') : gv ? ' - Bản GV' : ''}`
  async function layLink(): Promise<boolean> {
    if (!activeContainerRef.current || !full) return false
    setDl(true); setDlErr(null)
    const chChrome = { ...(full.taiLieu.cau_hinh ?? {}), header: 'none' as const, footer: 'none' as const }
    try { await uploadPagesAsLink(activeContainerRef.current, printFileName(), pageChrome(full.taiLieu, chChrome), full.taiLieu.id); return true }
    catch (e) { setDlErr('Lấy link lỗi: ' + (e instanceof Error ? e.message : String(e))); return false }
    finally { setDl(false) }
  }

  const didAutoDl = useRef(false)
  useEffect(() => {
    if (!headless || didAutoDl.current || rendering || dlErr || !full || !dstRef.current) return
    didAutoDl.current = true
    const t = setTimeout(() => { linkOnly ? layLink().then((ok) => (ok ? onClose() : (onFail ?? onClose)())) : printWithFilename(printFileName()) }, 350)
    return () => clearTimeout(t)
  }, [headless, rendering, dlErr, full]) // eslint-disable-line
  useEffect(() => {
    if (!headless || linkOnly) return
    const onAfter = () => onClose()
    window.addEventListener('afterprint', onAfter)
    return () => window.removeEventListener('afterprint', onAfter)
  }, [headless, linkOnly]) // eslint-disable-line

  if (headless) return createPortal(
    <>
      <div style={{ position: 'fixed', top: 0, left: 0, zIndex: 88, width: '210mm', background: '#fff' }}><div ref={dstRef} className="pv-pages" /></div>
      <div ref={srcRef} className="pv-src" aria-hidden>{full && <DeThiDoc full={full} gv={gv} nguon={nguon} bl={bl} />}</div>
      <div className="no-print fixed inset-0 z-[95] flex items-center justify-center bg-white">
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-4 text-sm font-medium text-slate-700 shadow-xl">
          {dlErr ? <span className="text-rose-600">{dlErr}</span> : linkOnly ? <>⏳ Đang lấy link…</> : <>⏳ Đang chuẩn bị in{pages ? ` (${pages} trang)` : ''}…</>}
          {dlErr && <button onClick={onClose} className="ml-3 rounded border border-slate-300 px-2.5 py-1 text-xs text-slate-600">Đóng</button>}
        </div>
      </div>
      <style>{CHROME_CSS}</style>
    </>,
    document.body,
  )
  return createPortal(
    <div className="pv-overlay fixed inset-0 z-[80] flex flex-col bg-slate-300/90">
      <div className="no-print flex items-center gap-3 border-b border-slate-300 bg-white px-5 py-2.5 shadow-sm">
        <span className="text-sm font-semibold text-slate-800">{onlyPhanId ? (laSoTay ? 'Xem thử mục' : 'Xem thử phần') : laSoTay ? 'Xem & in sổ tay' : 'Xem & in đề thi'}</span>
        {onlyPhanId && <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[12px] font-medium text-indigo-700">{full?.phans.find((p) => p.id === onlyPhanId)?.tieu_de ?? 'Phần'}</span>}
        <div className="flex gap-0.5 rounded-lg bg-slate-100 p-0.5">
          <button onClick={() => setGv(false)} className={seg(!gv)}>{laSoTay ? 'Chỉ đề' : 'Bản học sinh'}</button>
          <button onClick={() => setGv(true)} className={seg(gv)}>{laSoTay ? 'Đề + lời giải' : 'Bản giáo viên'}</button>
        </div>
        <span className="text-[12px] text-slate-400">{rendering ? 'đang dựng trang…' : `${pages} trang`}</span>
        {dlErr && <span className="text-[12px] text-rose-600">{dlErr}</span>}
        <div className="ml-auto flex gap-2">
          <button onClick={() => printWithFilename(printFileName())} disabled={rendering} className="rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 disabled:opacity-40">🖨 In / Xuất PDF</button>
          <button onClick={onClose} className="rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100">Đóng</button>
        </div>
      </div>
      <div className="pv-scroll min-h-0 flex-1 overflow-auto py-6">
        {err ? <p className="text-center text-rose-600">Lỗi: {err}</p>
          : !full ? <p className="text-center text-slate-400">Đang tải…</p>
          : <div ref={dstRef} className="pv-pages" />}
      </div>
      <div ref={srcRef} className="pv-src" aria-hidden>{full && <DeThiDoc full={full} gv={gv} nguon={nguon} bl={bl} onlyPhanId={onlyPhanId} />}</div>
      <style>{CHROME_CSS}</style>
    </div>,
    document.body,
  )
}

// Cỡ ảnh IN theo câu (cau_hinh.anhMmByCau) — cùng context với giáo trình để <AnhDe> đọc được.
function DeThiDoc(props: { full: TaiLieuFull; gv: boolean; nguon?: Record<string, string> | null; bl?: Record<string, CdhBai>; onlyPhanId?: string }) {
  const tl = props.full.taiLieu
  return (
    <AnhMmCtx.Provider value={tl.cau_hinh?.anhMmByCau ?? {}}>
      <AnhPhaiCtx.Provider value={anhPhaiCua(tl.cau_hinh, tl.nhanh)}><DeThiDocInner {...props} /></AnhPhaiCtx.Provider>
    </AnhMmCtx.Provider>
  )
}
function DeThiDocInner({ full, gv, nguon, bl, onlyPhanId }: { full: TaiLieuFull; gv: boolean; nguon?: Record<string, string> | null; bl?: Record<string, CdhBai>; onlyPhanId?: string }) {
  const soTay = full.taiLieu.loai === 'so_tay'
  const ch = full.taiLieu.cau_hinh ?? {}
  // Như builder giáo trình (Thùy 19/10): mỗi câu chọn in 2 cột / chế độ hình riêng. Câu chưa đặt cột ⇒ theo kiểu của phần (cũ).
  const colByCau = ch.colByCau ?? {}
  const cheDoByCau: Record<string, CheDoHinh> = ch.hinhCheDoByCau ?? {}
  const dt = getMeta(full.taiLieu as any)
  const lines = ch.btvnLinesByCau ?? {}
  const nhanhByCau = (ch.nhanhByCau ?? {}) as Record<string, string>
  const deCuong = ((ch as { deThi?: { kieu?: string } }).deThi)?.kieu === 'de_cuong' // đề cương in "Bài N." (đúng đề gốc), đề thi in "Câu N."
  const phansGoc = full.phans.filter((p) => p.loai_phan === 'custom')
  const phans = soTay ? phansGoc : gopPhanTuLuan(phansGoc) // mỗi câu tự luận một dòng phần ⇒ in thành MỘT phần (Thùy 18/12)
  let no = 0
  const next = () => ++no
  // Nhóm BÀI: các câu kho đã tách ý (Bài 2a–2d) IN LẠI thành MỘT bài có đủ ý — đề giữ cấu trúc gốc (CEO 13/10); kho vẫn là câu riêng.
  const khongKe = deKhongKeDong(full.taiLieu as any) // đề thi + đề cương (Thùy 08/12) + sổ tay (Thùy 17/12): không dòng kẻ
  const dong = (x: any) => (gv ? 0 : dongCuaCauDe(khongKe, lines, x.ma_cau, x.loai_cau))
  return (
    <div className="pv-dethi" style={{ '--pv-accent': ch.mau || '#2D9CDB' } as CSSProperties}>
      <div className="pv-bt-head">
        <div className="pv-bt-titlewrap">
          <div className="pv-bt-eyebrow">{soTay ? `Sổ tay bài tập · ${full.taiLieu.mon} · Khối ${full.taiLieu.khoi}` : <>{[dt.nguon, dt.cap && (CAP_LABEL[dt.cap] ?? dt.cap), dt.nam].filter(Boolean).join(' · ')}{gv ? ' · Đáp án' : ''}</>}</div>
          <div className="pv-bt-title">{full.taiLieu.ten}</div>
          {!soTay && (dt.thoiGianPhut || dt.thangDiem) && (
            <div className="pv-dethi-meta">{dt.thoiGianPhut ? `Thời gian làm bài: ${dt.thoiGianPhut} phút` : ''}{dt.thoiGianPhut && dt.thangDiem ? ' · ' : ''}{dt.thangDiem ? `Thang điểm: ${dt.thangDiem}` : ''}</div>
          )}
        </div>
        {!gv && !soTay && (
          <div className="pv-bt-row">
            <div className="pv-bt-info">
              <div className="pv-bt-field"><span className="pv-bt-lbl">Họ và tên:</span><span className="pv-bt-fill" /></div>
              <div className="pv-bt-field"><span className="pv-bt-lbl">Lớp:</span><span className="pv-bt-fill" /></div>
              <div className="pv-bt-field"><span className="pv-bt-lbl">SBD:</span><span className="pv-bt-fill" /></div>
            </div>
            <div className="pv-bt-score"><div className="pv-bt-score-lbl">ĐIỂM</div><div className="pv-bt-score-box" /></div>
          </div>
        )}
      </div>

      {phans.map((p) => {
        // Đánh số cho MỌI phần (kể cả phần không hiện khi "Xem phần") để số câu khớp bản in cả đề.
        // Bài nhiều ý: đầu bài + từng ý, mỗi ý dòng kẻ/cột riêng (Thùy 25/10) — itemsTheoDe dùng chung với BTVN gán từ đề.
        const oTheoDe = {
          gv, dong, next, tienTo: deCuong || soTay ? 'Bài' : 'Câu', nguon: soTay ? (c: any) => nguon?.[c.ma_cau] : undefined,
          col: (c: any, laY: boolean) => colByCau[c.ma_cau] ?? (laY ? 1 : kieuCols(p.kieu)), cheDo: (c: any) => cheDoByCau[c.ma_cau],
        }
        // Sổ tay có bài Hình–Luyện (HLB…): đi theo THỨ TỰ DÒNG (p.maCaus) — câu kho liền nhau gom một CauFlow, bài Hình–Luyện in
        // bằng BaiHinhIn (khuôn chuyên đề Hình); số "Bài N." đếm liên tục chung một bộ đếm. Không có bài Hình–Luyện ⇒ y như cũ.
        const coBl = soTay && (p.maCaus ?? []).some((m) => nhanhByCau[m] === 'hinh_luyen')
        const khoi: ReactNode[] = []
        let soMuc = 0
        if (!coBl) {
          const items = itemsTheoDe(baiTheoDe(full.taiLieu as any, p.caus), oTheoDe)
          soMuc = items.length
          if (items.length) khoi.push(<CauFlow key="c" items={items} />)
        } else {
          const cauCua = new Map(p.caus.map((c) => [c.ma_cau, c]))
          let lo: typeof p.caus = []
          const xa = () => { if (!lo.length) return; const items = itemsTheoDe(baiTheoDe(full.taiLieu as any, lo), oTheoDe); soMuc += items.length; khoi.push(<CauFlow key={`c${khoi.length}`} items={items} />); lo = [] }
          for (const m of p.maCaus ?? []) {
            if (nhanhByCau[m] !== 'hinh_luyen') { const c = cauCua.get(m); if (c) lo.push(c); continue }
            xa()
            const b = bl?.[m]; if (!b) continue
            soMuc += 1
            khoi.push(<div key={m} className="pv-cdh"><BaiHinhIn b={b} no={next()} gv={gv} nguon={nguon?.[m]} lines={0} cheDo={cheDoByCau[m]} /></div>)
          }
          xa()
        }
        if (onlyPhanId && p.id !== onlyPhanId) return null
        return (
          <section key={p.id} className="pv-sec">
            <h2 className="pv-h-dang">{p.tieu_de}</h2>
            {soMuc === 0 ? <p className="pv-empty">{soTay ? 'Mục này chưa có bài.' : 'Phần này chưa có câu.'}</p> : khoi}
          </section>
        )
      })}
      {phans.length === 0 && <p className="pv-empty">{soTay ? 'Sổ tay chưa có mục nào.' : 'Đề thi chưa có phần nào.'}</p>}
    </div>
  )
}

const DETHI_CSS = `
.pv-dethi-meta{font-size:12px;color:#64748b;margin-top:4px}
.pv-dethi .pv-h-dang{border-bottom:none;padding-bottom:0}
.pv-empty{color:#8a9097;font-style:italic;margin-top:10px}
/* ⭐ 19/10 (Thùy: "tự sang trang khi chưa hết chỗ trống"): .pv-cau mặc định break-inside:avoid ⇒ bài nhiều ý + dòng kẻ
   (đo đề GKI Toán 7 Trưng Vương: Câu 5 cao 246mm, Câu 8 201mm, Câu 10 199mm) không vừa chỗ còn lại ⇒ CẢ CÂU nhảy trang,
   bỏ trống 120–257mm. Cho câu CHẢY qua trang như giáo trình/BTVN (.gtbk-card-body .pv-cau, .pv-btvn .pv-cau); phương án TN /
   dòng Đ-S / cặp dòng kẻ / hình tự giữ khối. ĐỪNG thêm ".pv-math:first-child{break-after:avoid}" như giáo trình: đo cùng đề,
   có dòng đó thì CẢ Phần 1 bị đẩy sang trang 2 (trang 1 chỉ còn đầu đề, trống 193mm); bỏ đi ⇒ 11 → 7 trang, mỗi trang dư ≤13mm. */
.pv-dethi .pv-cau{break-inside:auto}
.pv-dethi .pv-opts{break-inside:avoid}
`
