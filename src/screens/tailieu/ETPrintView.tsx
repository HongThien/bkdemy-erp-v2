// In ET cho HS làm — engine paged.js (tái dùng từ PrintView). Phiếu: header Họ-tên/Lớp/Điểm + mã ET.
// 3 dạng, CÙNG 1 định dạng mặc định (đề + dòng kẻ, KHÔNG bảng — Thùy chốt 07-11): TRẮC NGHIỆM (CauItem
// có phương án) · TRẢ LỜI NGẮN (dòng kẻ ngắn) · TỰ LUẬN (dòng kẻ dài hơn, số dòng = cau_hinh.btvnLinesByCau).
// Bản GV = kèm đáp án/lời giải mặc định (đề rồi lời giải bên dưới), không tách bảng riêng.
// THỨ TỰ CÂU: đọc thẳng `thu_tu` của DB, KHÔNG sắp xếp lại ở đây — việc gom theo nhóm in đã làm
// từ lúc LƯU (sortETCaus, xem lib/tailieu.ts). Đừng thêm sort vào file này: giấy sẽ lệch với hệ.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Previewer } from '../../lib/paged'   // qua cửa chung: có bản vá mất chữ ở chỗ ngắt trang (src/lib/paged.ts)
import { getTaiLieuFull, fetchCausMaDe, etGroupOf, etFormOf, etDongCaBai, anhPhaiCua, type ETGroup, type TaiLieuFull, type CauHinh } from '../../lib/tailieu'
import { hsCoMatCuaBuoi } from '../../lib/gami'
import { BK_CSS, BK_PAGE_CSS, ETHeaderBK } from './bkPrint'
import { tachLoiDanY, type CauHoi } from '../../lib/kho/api'
import { MathText, LT_CORE_CSS } from '../kho/ui'
import { cauItemParts, CauFlow, OptGrid, GvAnswer, splitStem, questionOnlyContent, TLNTable, CHROME_CSS, buildPagedCss, uploadPagesAsLink, pageChrome, printWithFilename, pruneGhostBlankPages, AnhDe } from './PrintView'
import { AnhMmCtx, AnhPhaiCtx } from './anhMmCtx'
// ⭐ Thùy 08/11 "ET chưa chọn được hình luyện": ET BẢN ĐỒ MỚI in kèm bài HÌNH – LUYỆN của buổi (hinh_gt_buoi lớp+ngày,
//   phan='et' — đúng chỗ tab Chấm ET đọc) THÀNH 1 PHẦN sau các câu Đại, cùng mã đề với HS (hsMaDe của ET). Đánh số
//   "Bài 1, Bài 2…" riêng = khớp nhãn "Bài 1a" ở tab chấm. ET bản đồ cũ KHÔNG đụng (ET Hình cũ in riêng như trước).
import { loadLuoi } from '../../lib/kho/hinh'
// SoanTaiLieu nạp KHI CẦN (chỉ ET có bài Hình–Luyện): import tĩnh kéo cả màn soạn + useStore vào app TA ⇒ bundle TA 3,49 MB > 2 MiB precache PWA ⇒ build Vercel chết (08/11).
import { MucsBlock, HINH_CSS, type MucIn } from '../kho/hinh/HinhPrintView'
import { applyBanToPick, findHinhGtBuoi, loadBuoiPicksPhan, getHinhCauHinh, type CheDoHinh, type HinhBanRef } from '../../lib/kho/hinhGiaoTrinh'
import type { PickItem } from '../../store/useStore'

/** Bài Hình – Luyện của ET (đang soạn, hoặc đọc từ buổi Hình). maDe khoá = sigPickHinh(pick). */
export type EtHinh = { picks: PickItem[]; cheDo: Record<string, CheDoHinh>; soDong: Record<string, number>; maDe: Record<string, [HinhBanRef | null, HinhBanRef | null]>; anhMm?: Record<string, number>; anhPct?: Record<string, number> }
/** Khoá mã đề 2/3 của 1 bài Hình (khuôn sigHinh của MT): bài kho = 'bai:<id>', chuỗi = tập node đã sắp. */
export const sigPickHinh = (p: PickItem): string => (p.kind === 'bai' ? `bai:${p.baiId}` : [...p.nodeIds].sort().join(','))
type HinhDe = [MucIn[], MucIn[], MucIn[]]   // mã đề 1 / 2 / 3

const DEFAULT_TL_LINES = 4
const DEFAULT_TLN_LINES = 2

// headless = tự dựng ẩn → tải PDF → đóng (nút "⬇ Tải" ngay ở hàng Kho tài liệu, không mở preview).
// linkOnly (đi kèm headless) = CHỈ lấy link chia sẻ (upload + ghi file_url), KHÔNG tải file cục bộ —
// nút "🔗 Lấy link" riêng (KhoTaiLieuScreen), Thùy 07-11: "link phải có TRƯỚC khi bấm tải".
// onReady/onRenderErr (07-12, đời 2 server-gen): PrintJobPage (trang worker mở qua Puppeteer) cần biết
// paged.js dựng XONG hay LỖI để bấm nút "in ra PDF" đúng lúc — component tự bắn tín hiệu, worker không
// phải đoán mò qua DOM.
// perHS: in theo HÌNH THỨC MỖI HS 1 PHIẾU — mã đề đã gán + họ tên in sẵn (cau_hinh.hsMaDe). Truyền TỪ NGOÀI
// (ETScreen, đang soạn nháp) hoặc TỰ NẠP bên trong khi mở từ Kho tài liệu (nút "🖨 Cả lớp" ở thanh trên,
// giống hệt "🖨 Cả lớp" của BTVN ở PrintView.tsx — không còn phải vào ETScreen mới in cả lớp được nữa).
// Không perHS/không bật "Cả lớp" → in 3 mã đề tổng quát như cũ (ô tên trống).
// fullOverride/varCauOverride: render từ dữ liệu ĐANG SOẠN (in-memory) thay vì đọc bản đã lưu — cho phép
// PREVIEW ngay trong màn tạo ET, chưa cần lưu (Thùy 07-31).
// deRieng / nhanDe (Thùy 11/11, bổ trợ sau giờ "header giống ET, bản HS – GV như builder"): mỗi em 1 ĐỀ RIÊNG (câu khác nhau) in cùng khuôn ET.
export type DeRiengET = { id: string; hoTen: string; caus: CauHoi[]; ch?: CauHinh }   // ch = cấu hình in riêng của đề (dòng/cột/hình)
export default function ETPrintView({ id, onClose, headless, linkOnly, onFail, onReady, onRenderErr, perHS, fullOverride, varCauOverride, hinhOverride, deRieng, nhanDe }: { id: string; onClose: () => void; headless?: boolean; linkOnly?: boolean; onFail?: () => void; onReady?: () => void; onRenderErr?: (msg: string) => void; perHS?: { id: string; ho_ten: string; maDe: number }[]; fullOverride?: TaiLieuFull; varCauOverride?: Record<string, CauHoi>; hinhOverride?: EtHinh; deRieng?: DeRiengET[]; nhanDe?: { tieuDe: string; nhan: string; tlnTheoDong?: boolean; khongDcs?: boolean } }) {
  const [full, setFull] = useState<TaiLieuFull | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const [gv, setGv] = useState(false)
  const [pages, setPages] = useState(0)
  const [rendering, setRendering] = useState(true)
  const [, setDl] = useState(false) // "đang lấy link" — chỉ đọc trong headless linkOnly, nút "⬇ Tải PDF" đã bỏ
  const [dlErr, setDlErr] = useState<string | null>(null)
  const srcRef = useRef<HTMLDivElement>(null)
  const dstRef = useRef<HTMLDivElement>(null)
  // Container ĐANG HIỂN THỊ (run mới nhất đã resolve xong) — uploadPagesAsLink/window.print CHỈ đọc trang
  // từ container này, KHÔNG quét cả dstRef (có thể còn container cũ ẩn/treo — xem comment effect dưới).
  const activeContainerRef = useRef<HTMLElement | null>(null)
  // Câu của MÃ ĐỀ 2/3 (chỉ lưu ma_cau trong cau_hinh.etMaDe) — nạp nội dung để in. varReady chặn paged.js
  // dựng trang TRƯỚC khi có câu 2/3 (không thì đề 2/3 in RỖNG rồi headless tự in mất).
  const [varCau, setVarCau] = useState<Record<string, CauHoi>>({})
  const [varReady, setVarReady] = useState(false)
  // ⭐ "🖨 Cả lớp" TỰ ĐỨNG trong preview (giống PrintView.tsx của BTVN) — không cần vào ETScreen để bấm
  // "In cả lớp" nữa: mở thẳng từ Kho tài liệu, nạp HS có mặt của (lop_id, ngay) của CHÍNH doc, mã đề lấy
  // từ cau_hinh.hsMaDe đã lưu (mặc định mã 1 nếu HS chưa gán). Chỉ tự nạp khi `perHS` KHÔNG được truyền
  // từ ngoài (ETScreen tự quản roster riêng lúc đang soạn nháp — tránh 2 nguồn roster đá nhau).
  const [perHSOn, setPerHSOn] = useState(false)
  const [roster, setRoster] = useState<{ id: string; ho_ten: string; ma_hs: string | null }[]>([])
  useEffect(() => {
    if (perHS) { setRoster([]); return }
    const tl = full?.taiLieu as { lop_id?: string | null; ngay?: string | null } | undefined
    if (!tl?.lop_id || !tl.ngay) { setRoster([]); return }
    let alive = true
    hsCoMatCuaBuoi(tl.lop_id, tl.ngay).then((r) => { if (alive) setRoster(r) }).catch(() => { if (alive) setRoster([]) })
    return () => { alive = false }
  }, [full, perHS])
  const effPerHS = perHS ?? ((perHSOn && roster.length) ? roster.map((hs) => ({ id: hs.id, ho_ten: hs.ho_ten, maDe: full?.taiLieu.cau_hinh?.hsMaDe?.[hs.id] ?? 1 })) : undefined)
  // Khoá ỔN ĐỊNH cho dependency của effect dựng trang bên dưới: roster TỰ ĐỔI THAM CHIẾU ngay khi nạp
  // xong (dù đang ở "Bản trống", perHSOn=false) — nếu effect dựng trang phụ thuộc thẳng `roster` sẽ dựng
  // lại LẦN 2 vô ích ngay lúc roster vừa về (paged.js vốn đã nặng, 2 lượt dựng chồng lên nhau dễ vượt
  // watchdog 30s). Chỉ đổi khi TẬP HS thực sự đổi VÀ đang ở chế độ Cả lớp.
  const perHSDepKey = perHSOn ? roster.map((r) => r.id).join(',') : ''
  useEffect(() => { if (fullOverride) { setFull(fullOverride); return } getTaiLieuFull(id).then(setFull).catch((e) => setErr(e.message ?? String(e))) }, [id, fullOverride])
  useEffect(() => {
    if (!full) return
    setVarReady(false)
    if (varCauOverride) { setVarCau(varCauOverride); setVarReady(true); return }
    const ch = full.taiLieu.cau_hinh ?? {}
    const need = new Set<string>()
    for (const arr of Object.values(ch.etMaDe ?? {})) for (const m of arr) if (m) need.add(m)
    if (!need.size) { setVarCau({}); setVarReady(true); return }
    let alive = true
    fetchCausMaDe(full.taiLieu.mon, full.taiLieu.nhanh, [...need])
      .then((cs) => { if (alive) { setVarCau(Object.fromEntries(cs.map((c) => [c.ma_cau, c]))); setVarReady(true) } })
      .catch(() => { if (alive) setVarReady(true) })
    return () => { alive = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [full])
  // Bài HÌNH – LUYỆN (chỉ ET bản đồ mới): dựng MucIn cho mã đề 1/2/3 — chặn paged.js tới khi xong.
  const [hinhDe, setHinhDe] = useState<HinhDe | null>(null)
  const [hinhReady, setHinhReady] = useState(false)
  useEffect(() => {
    if (!full) return
    setHinhReady(false)
    const tl = full.taiLieu as { lop_id?: string | null; ngay?: string | null; ban_do?: string | null; khoi?: string | null; ten: string }
    if (!hinhOverride && (tl.ban_do !== 'moi' || !tl.lop_id || !tl.ngay)) { setHinhDe(null); setHinhReady(true); return }
    let alive = true
    ;(async () => {
      let h = hinhOverride ?? null
      if (!h) {
        const bid = await findHinhGtBuoi(tl.lop_id!, tl.ngay!)
        if (bid) { const [nhap, c2] = await Promise.all([loadBuoiPicksPhan(bid, 'et'), getHinhCauHinh(bid, 'et')]); h = { ...nhap, maDe: c2.maDe ?? {}, anhMm: c2.anhMm ?? {}, anhPct: c2.anhPct ?? {} } }
      }
      const picks = (h?.picks ?? []).filter((p) => p.phan === 'et')
      if (!h || !picks.length) { if (alive) { setHinhDe(null); setHinhReady(true) } return }
      const [L, { banInTheoMoHinh }] = await Promise.all([loadLuoi(tl.khoi ?? undefined), import('../kho/hinh/SoanTaiLieu')])
      const cho = (v: 0 | 1) => picks.map((p) => { const alt = h!.maDe[sigPickHinh(p)]?.[v]; return alt ? applyBanToPick(p, alt) : p })
      // dựng TỪNG bài (1 pick/lượt, khuôn MTPrintView) ⇒ biết chắc muc nào của bài nào để gắn cỡ ảnh — không đoán theo vị trí
      const dung = (ps: PickItem[]) => Promise.all(ps.map(async (p, i) => {
        const m = (await banInTheoMoHinh(tl.ten, 'et', [p], L, h!.cheDo, h!.soDong)).mucs.find((x) => x.kieu === 'de')
        const mm = h!.anhMm?.[sigPickHinh(picks[i])]
        return m && m.kieu === 'de' ? ({ ...m, anhMm: mm ?? null } as MucIn) : null
      })).then((ms) => ms.filter((m): m is MucIn => !!m))
      const [a, b, c] = await Promise.all([dung(picks), dung(cho(0)), dung(cho(1))])
      if (alive) { setHinhDe([a, b, c]); setHinhReady(true) }
    })().catch(() => { if (alive) { setHinhDe(null); setHinhReady(true) } })
    return () => { alive = false }
  }, [full, hinhOverride])

  useEffect(() => {
    if (!full || !varReady || !hinhReady || !srcRef.current || !dstRef.current) return
    let cancelled = false
    setRendering(true)
    const ch0 = full.taiLieu.cau_hinh ?? {}
    // Kiểu BK có thương hiệu riêng trong thân → BỎ cả dải header TRÊN lẫn footer DƯỚI của trang (khỏi trùng/lệch tông).
    // ET LUÔN kiểu BK (Thùy: bỏ hẳn header/footer cũ ở mọi chỗ, không tái dùng): bỏ chrome + accent xanh lam.
    const ch = { ...ch0, header: 'none' as const, footer: 'none' as const }
    const accent = '#3b5bd8'
    const css = buildPagedCss(full.taiLieu, ch, accent) + ET_CSS + BK_CSS + BK_PAGE_CSS + (hinhDe ? HINH_CSS + LT_CORE_CSS : '')
    const cssUrl = URL.createObjectURL(new Blob([css], { type: 'text/css' }))
    const html = srcRef.current.innerHTML
    // Race-safe: KHÔNG xoá DOM của container cũ — nếu Previewer của nó còn đang đo layout dở (paged.js
    // TREO không resolve, xem DEVLOG 07-11), rút container ra giữa chừng khiến nó sinh trang CHẠY LOẠN
    // (case thật: 1 tài liệu 2 trang tải ra 210 trang/20MB) — tệ hơn hẳn việc chỉ để nó tồn tại vô hại.
    // Thay vào đó: run mới luôn có container RIÊNG; khi resolve xong mới ẨN (display:none, không remove)
    // mọi container khác + cập nhật activeContainerRef trỏ đúng container hiện hành. Tải/in luôn theo
    // đúng activeContainerRef → không bao giờ dính trang của run cũ dù nó có settle hay không.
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
    // trắng + nội dung nhân đôi. Đồng bộ với PrintView.tsx (cùng lớp bug, cùng chỗ chờ font).
    ;(async () => {
      try { await (document as Document & { fonts?: { ready?: Promise<unknown> } }).fonts?.ready } catch { /* */ }
      if (settled || cancelled) return
      new Previewer().preview(html, [cssUrl], container)
        .then((flow: { total?: number }) => {
          if (settled) return
          settled = true; clearTimeout(watchdog)
          if (cancelled) { container.style.display = 'none'; return }
          pruneGhostBlankPages(container)
          Array.from(dst.children).forEach((c) => { if (c !== container) (c as HTMLElement).style.display = 'none' })
          activeContainerRef.current = container
          setPages(container.querySelectorAll('.pagedjs_page').length || (flow?.total ?? 0)); setRendering(false)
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
  }, [full, gv, varReady, hinhReady, hinhDe, perHSOn, perHSDepKey])

  const seg = (on: boolean) => `rounded-md px-3 py-1 text-[13px] font-medium transition ${on ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`
  const printFileName = () => `${full?.taiLieu.ten ?? ''}${gv ? ' - Bản GV' : ''}`
  // "🔗 Lấy link" — CHỈ dùng cho linkOnly (headless). "⬇ Tải PDF" cũ đã BỎ, giờ dùng NATIVE print
  // (window.print(), xem uploadPagesAsLink trong PrintView.tsx — quyết định kiến trúc 07-11).
  async function layLink(): Promise<boolean> {
    if (!activeContainerRef.current || !full) return false
    setDl(true); setDlErr(null)
    try {
      const ch0 = full.taiLieu.cau_hinh ?? {}
      const chChrome = { ...ch0, header: 'none' as const, footer: 'none' as const }  // ET luôn BK → bỏ header + footer
      await uploadPagesAsLink(activeContainerRef.current, printFileName(), pageChrome(full.taiLieu, chChrome), full.taiLieu.id); return true
    }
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
      <div ref={srcRef} className="pv-src" aria-hidden>{full && <ETAllDe full={full} gv={gv} varCau={varCau} perHS={effPerHS} hinhDe={hinhDe} />}</div>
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
        <span className="text-sm font-semibold text-slate-800">Xem &amp; in ET</span>
        <div className="flex gap-0.5 rounded-lg bg-slate-100 p-0.5">
          <button onClick={() => setGv(false)} className={seg(!gv)}>Bản học sinh</button>
          <button onClick={() => setGv(true)} className={seg(gv)}>Bản giáo viên</button>
        </div>
        {/* Không hiện khi ETScreen truyền perHS từ ngoài (đang soạn nháp, tự quản roster riêng). */}
        {!perHS && !deRieng && (
          <div className="flex gap-0.5 rounded-lg bg-slate-100 p-0.5" title={roster.length ? `${roster.length} HS có mặt — in mỗi HS 1 phiếu, tên + mã đề sẵn` : 'Chưa điểm danh có mặt (hoặc ET chưa gắn lớp/buổi) → chỉ in bản trống'}>
            <button onClick={() => setPerHSOn(false)} className={seg(!perHSOn)}>Bản trống</button>
            <button onClick={() => setPerHSOn(true)} disabled={!roster.length} className={`${seg(perHSOn)} disabled:opacity-40`}>🖨 Cả lớp{roster.length ? ` (${roster.length})` : ''}</button>
          </div>
        )}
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
      <div ref={srcRef} className="pv-src" aria-hidden>{full && <ETAllDe full={full} gv={gv} varCau={varCau} perHS={effPerHS} hinhDe={hinhDe} deRieng={deRieng} nhanDe={nhanDe} />}</div>
      <style>{CHROME_CSS}</style>
    </div>,
    document.body,
  )
}

// 3 MÃ ĐỀ (Thùy 07-31): đề gốc = câu phan 'custom'; đề 2/3 = thay từng câu bằng ma_cau trong etMaDe
// (neo theo CÂU GỐC, đúng thứ tự gốc → cùng nhóm form → in ra 3 phiếu cấu trúc y hệt, khác câu). ET cũ
// (không etMaDe / chưa đủ) → in 1 đề như trước (backward-compatible).
function ETAllDe({ full, gv, varCau, perHS, hinhDe, deRieng, nhanDe }: { full: TaiLieuFull; gv: boolean; varCau: Record<string, CauHoi>; perHS?: { id: string; ho_ten: string; maDe: number }[]; hinhDe?: HinhDe | null; deRieng?: DeRiengET[]; nhanDe?: { tieuDe: string; nhan: string; tlnTheoDong?: boolean; khongDcs?: boolean } }) {
  const ch = full.taiLieu.cau_hinh ?? {}
  if (deRieng) return <>{deRieng.map((d) => <div key={d.id} className="pv-de-recto"><ETDoc ten={full.taiLieu.ten} nhanh={full.taiLieu.nhanh} caus={d.caus} ch={{ ...ch, ...(d.ch ?? {}) }} gv={gv} hoTen={d.hoTen} nhanDe={nhanDe} /></div>)}</>
  const base = full.phans.find((p) => p.loai_phan === 'custom')?.caus ?? []
  const etMaDe = ch.etMaDe
  // Đủ 3 mã đề = Đại (nếu có) đủ etMaDe; bài Hình luôn có đề 2/3 (thiếu bản khác thì dùng lại bài gốc). ET chỉ có Hình cũng in 3 mã đề.
  const coHinh = !!hinhDe && hinhDe[0].length > 0
  const complete = (base.length > 0 || coHinh) && (base.length === 0 || (!!etMaDe && base.every((c) => { const a = etMaDe[c.ma_cau]; return a && a[0] && a[1] })))
  // Đề 2/3 map THEO VỊ TRÍ câu gốc (base): mỗi ô đề 2/3 là biến thể của ĐÚNG câu gốc cùng vị trí. KHÔNG
  // filter(Boolean) — mất 1 câu sẽ DỒN vị trí, lệch câu gốc giữa các mã đề; thiếu nội dung biến thể thì
  // FALLBACK về câu gốc (giữ vị trí + đúng dạng), không dồn.
  const build = (v: number) => (complete ? base.map((c) => varCau[etMaDe![c.ma_cau][v] as string] ?? c) : [])
  // Đề 2/3 KẾ THỪA số dòng (tự luận) của câu gốc: lines keyed theo ma_cau nên phải map ma_cau gốc → biến
  // thể lúc IN. Nguồn DUY NHẤT = btvnLinesByCau của câu gốc → đổi dòng đề 1 rồi lưu là đề 2/3 tự khớp.
  const chVar = (vIdx: number): CauHinh => {
    const lines = { ...(ch.btvnLinesByCau ?? {}) }
    const colByCau = { ...(ch.colByCau ?? {}) } // số cột (colByCau) cũng kế thừa câu gốc → đề 2/3 cùng bố cục cột
    // form (dòng kẻ tự luận / bảng trả lời ngắn / trắc nghiệm) LUÔN đọc lại từ câu gốc HIỆN TẠI lúc IN —
    // không dùng snapshot etFormByCau[variant] ghi lúc "Sinh mã đề" (made.ts). GV đổi form câu gốc SAU khi
    // đã sinh mã đề 2/3 mà không bấm sinh lại → snapshot cũ lệch với đề 1 → đề 2/3 in dòng kẻ khác đề 1.
    const formByCau = { ...(ch.etFormByCau ?? {}) }
    // chế độ in hình + cỡ ảnh (28/10, như builder giáo trình) cũng kế thừa câu gốc ⇒ 3 mã đề cùng bố cục hình
    const cheDo = { ...(ch.hinhCheDoByCau ?? {}) }, anhMm = { ...(ch.anhMmByCau ?? {}) }
    for (const bc of base) {
      const vm = etMaDe![bc.ma_cau][vIdx]; if (!vm) continue
      const bl = ch.btvnLinesByCau?.[bc.ma_cau]; if (bl != null) lines[vm] = bl
      const bc2 = ch.colByCau?.[bc.ma_cau]; if (bc2 != null) colByCau[vm] = bc2
      const cd = ch.hinhCheDoByCau?.[bc.ma_cau]; if (cd != null) cheDo[vm] = cd
      const mm = ch.anhMmByCau?.[bc.ma_cau]; if (mm != null) anhMm[vm] = mm
      formByCau[vm] = etFormOf(bc, ch)
    }
    return { ...ch, btvnLinesByCau: lines, colByCau, etFormByCau: formByCau, hinhCheDoByCau: cheDo, anhMmByCau: anhMm }
  }
  // Mã đề n → (câu, cấu hình dòng). Chưa đủ 3 mã đề thì mọi mã về đề gốc (an toàn).
  const deOf = (maDe: number) => (complete && maDe === 2) ? { caus: build(0), ch: chVar(0), hinh: hinhDe?.[1] }
    : (complete && maDe === 3) ? { caus: build(1), ch: chVar(1), hinh: hinhDe?.[2] } : { caus: base, ch, hinh: hinhDe?.[0] }
  // Chế độ IN THEO HS: mỗi HS 1 phiếu = mã đề đã gán + tên in sẵn.
  if (perHS) {
    return <>{perHS.map((hs) => { const d = deOf(hs.maDe)
      return <div key={hs.id} className="pv-de-recto"><ETDoc ten={full.taiLieu.ten} nhanh={full.taiLieu.nhanh} caus={d.caus} ch={d.ch} hinh={d.hinh} gv={gv} badge={`Mã đề ${hs.maDe}`} hoTen={hs.ho_ten} /></div> })}</>
  }
  const des = complete
    ? [{ label: 'Mã đề 1', caus: base, ch, hinh: hinhDe?.[0] }, { label: 'Mã đề 2', caus: build(0), ch: chVar(0), hinh: hinhDe?.[1] }, { label: 'Mã đề 3', caus: build(1), ch: chVar(1), hinh: hinhDe?.[2] }]
    : [{ label: '', caus: base, ch, hinh: hinhDe?.[0] }]
  return <>{des.map((d, i) => <div key={i} className="pv-de-recto"><ETDoc ten={full.taiLieu.ten} nhanh={full.taiLieu.nhanh} caus={d.caus} ch={d.ch} hinh={d.hinh} gv={gv} badge={d.label} /></div>)}</>
}

function ETDoc({ ten, nhanh, caus, ch, hinh, gv, badge, hoTen, nhanDe }: { ten: string; nhanh?: string | null; caus: CauHoi[]; ch: CauHinh; hinh?: MucIn[]; gv: boolean; badge?: string; hoTen?: string; nhanDe?: { tieuDe: string; nhan: string; tlnTheoDong?: boolean; khongDcs?: boolean } }) {
  const lines = ch.btvnLinesByCau ?? {}
  // ⭐ 07-20: KHÔNG gom lại theo loại ở đây nữa. Thứ tự in = ĐÚNG `thu_tu` của DB (đã gom theo nhóm
  // từ lúc LƯU — sortETCaus trong ETScreen.luu). Trước đây gom ở render nên "Câu 3" trên giấy khác
  // "Câu 3" ở bảng phiếu chấm / màn Chấm ET / ET online → chấm nhầm câu → sai ma_dang → bẩn mastery.
  // Heading "Phần …" giờ cắt theo KHÚC LIÊN TIẾP cùng nhóm: ET lưu từ nay ra đúng 3 phần; ET CŨ
  // (thu_tu chưa gom) vẫn in ĐÚNG THỨ TỰ — chỉ có thể nhiều khúc hơn, mở ra lưu lại 1 lần là gọn.
  const runs: { g: ETGroup; items: CauHoi[] }[] = []
  for (const c of caus) {
    const g = etGroupOf(c, ch)
    const last = runs[runs.length - 1]
    if (last && last.g === g) last.items.push(c)
    else runs.push({ g, items: [c] })
  }
  let no = 0
  const next = () => ++no
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']
  let sec = 0
  const part = () => { const i = sec++; return roman[i] ?? String(i + 1) }
  const GLBL = ['Trắc nghiệm', 'Trả lời ngắn', 'Tự luận']
  // "ET 6S1 · 31/07/2026" → tên đề "Đề kiểm tra cuối giờ lớp 6S1" + ngày riêng (mỗi thứ 1 dòng ở cột phải).
  const _dot = ten.indexOf(' · ')
  const rawName = _dot >= 0 ? ten.slice(0, _dot) : ten
  const tenDe = nhanDe?.tieuDe ?? rawName.replace(/^ET\s+/, 'Đề kiểm tra cuối giờ lớp ')
  const ngayDe = _dot >= 0 ? ten.slice(_dot + 3) : ''
  const tenLop = rawName.replace(/^ET\s+/, '')                    // "6S1"
  const made = badge ? badge.replace(/^Mã đề\s*/i, '') : ''       // "2" (từ "Mã đề 2")
  const cheDo = (c: CauHoi) => ch.hinhCheDoByCau?.[c.ma_cau] ?? 'hien'
  const soBaiHinh = (hinh ?? []).filter((m) => m.kieu === 'de').length
  // Phần trả lời ngắn bản HS = BẢNG. Riêng bổ trợ sau giờ (nhanDe.tlnTheoDong, Thùy 12/11 "câu trả lời ngắn có thể thêm dòng như tự luận"):
  // câu TLN người soạn đặt số dòng > 0 ⇒ in dòng kẻ như tự luận; còn lại vẫn bảng. Chia theo đoạn LIỀN NHAU để giữ thứ tự / số câu.
  const chiaTln = (g: number, items: CauHoi[]): { bang: boolean; items: CauHoi[] }[] => {
    if (gv || g !== 1) return [{ bang: false, items }]
    if (!nhanDe?.tlnTheoDong) return [{ bang: true, items }]
    const ra: { bang: boolean; items: CauHoi[] }[] = []
    for (const c of items) {
      const bang = !((lines[c.ma_cau] ?? 0) > 0)
      if (ra.length && ra[ra.length - 1].bang === bang) ra[ra.length - 1].items.push(c); else ra.push({ bang, items: [c] })
    }
    return ra
  }   // ô Đ/C/S đầu phiếu: mỗi bài Hình 1 ô (khuôn ET Hình cũ)
  return (
    <AnhMmCtx.Provider value={ch.anhMmByCau ?? {}}>
    <AnhPhaiCtx.Provider value={anhPhaiCua(ch, nhanh)}>
    <div className="pv-et pv-et-bk">
      <ETHeaderBK title={tenDe} ngay={ngayDe} lop={tenLop} made={made} hoTen={hoTen} soCau={caus.length + soBaiHinh} gv={gv} nhan={nhanDe?.nhan} khongDcs={nhanDe?.khongDcs} />
      {runs.map((run, ri) => (
        <section key={ri} className="pv-sec"><h2 className="pv-h-dang">Phần {part()} · {GLBL[run.g]}</h2>
          {chiaTln(run.g, run.items).map((k, ki) => k.bang ? (
            // Trả lời ngắn (bản HS, Thùy: "đưa về dạng bảng — cột 1 đề, cột 2 điền đáp án") — BẢNG thay
            // dòng-kẻ-viết-tay (DEFAULT_TLN_LINES không còn dùng ở đây, xem TLNTable/PrintView.tsx).
            <TLNTable key={ki} rows={k.items.map((c) => { const n = next(); return { key: c.ma_cau, content: questionOnlyContent(n, c, cheDo(c)) } })} />
          ) : (
            /* Số cột RIÊNG TỪNG CÂU (cau_hinh.colByCau) — CauFlow gom câu tag cột liền nhau; dòng kẻ chảy lấp trang. */
            <CauFlow key={ki} items={k.items.flatMap((c, i) => {
              const n = next()
              const cols = ch.colByCau?.[c.ma_cau] ?? 1
              if (run.g === 0) return [{ key: c.ma_cau, cols, ...cauItemParts({ no: n, c, gv, cheDoHinh: cheDo(c) }) }]
              const cd = cheDo(c)
              // Hình–Học bài nhiều ý (Thùy 09/11 "ET phải gom ý lại"): ≥2 ý CÙNG BÀI liền nhau (sortETCaus đã xếp lúc lưu) ⇒
              // lời dẫn + hình in 1 lần ở đầu (mang dải số "Câu n – m."), từng ý CHỈ in nhãn "a) …" — KHÔNG in "Câu n." trước ý
              // (Thùy 16/11 nhắc lại: "ET chỉ hiện ý a, không hiện cái Câu 1"; phiếu giáo trình vốn đã in vậy). Số câu vẫn 1 ý = 1 câu:
              // ý thứ t của khúc = Câu n + t trên bảng điểm / phiếu chấm / màn Chấm ET.
              const nhom = yCungBai(k.items, i)
              if (nhom) {
                const dau = k.items[nhom.dau], cdDau = cheDo(dau)
                // ⭐ Thùy 14/12 "dòng chung tổng cả 3 ý — hiện 3 ý rồi hiện dòng": MỘT khối dòng kẻ cho cả bài (= tổng dòng các ý), in sau ý cuối; các ý trước 0 dòng.
                const dongBai = gv ? 0 : etDongCaBai(ch, k.items.slice(nhom.dau, nhom.cuoi + 1).map((y) => y.ma_cau), run.g === 1 ? DEFAULT_TLN_LINES : DEFAULT_TL_LINES)
                const laCuoi = i === nhom.cuoi
                const ra: { key: string; cols: number; content: ReactNode; lines: number; hasImg: boolean }[] = []
                if (i === nhom.dau) ra.push({
                  key: `${c.bai_y}:dan`, cols: 1, lines: 0, hasImg: !!dau.anh_de && cdDau !== 'khong',
                  content: (<>
                    <div className="pv-math"><MathText prefix={`<span class="pv-cau-no">Câu ${n} – ${n + nhom.cuoi - nhom.dau}.</span> `}>{nhom.loiDan}</MathText></div>
                    {cdDau === 'khong' ? null : cdDau === 'o_trong' ? (gv && dau.anh_de ? <AnhDe ma={dau.ma_cau} src={dau.anh_de} /> : <div className="pv-vebox" />) : dau.anh_de && <AnhDe ma={dau.ma_cau} src={dau.anh_de} />}
                  </>),
                })
                ra.push({
                  key: c.ma_cau, cols, hasImg: false,
                  content: (<>
                    <div className="pv-math"><MathText prefix={`<span class="pv-cau-no">${c.nhan_y})</span> `}>{c.cau_hoi_y ?? ''}</MathText></div>
                    {gv && <GvAnswer c={c} />}
                  </>),
                  lines: laCuoi && cols <= 1 ? dongBai : 0,
                })
                // ý xếp 2 cột ⇒ khối dòng chung thành một mục RIÊNG trải hết bề ngang (không nằm nửa trang dưới ý cuối)
                if (laCuoi && cols > 1 && dongBai > 0) ra.push({ key: `${c.bai_y}:dong`, cols: 1, hasImg: false, content: null, lines: dongBai })
                return ra
              }
              const { stem, grid, emb } = splitStem(c)
              return [{
                key: c.ma_cau,
                cols,
                content: (<>
                  <div className="pv-math"><MathText prefix={`<span class="pv-cau-no">Câu ${n}.</span> `}>{stem}</MathText></div>
                  {grid && <OptGrid grid={grid} emb={emb} />}
                  {cd === 'khong' ? null : cd === 'o_trong' ? (gv && c.anh_de ? <AnhDe ma={c.ma_cau} src={c.anh_de} /> : <div className="pv-vebox" />) : c.anh_de && <AnhDe ma={c.ma_cau} src={c.anh_de} />}
                  {gv && <GvAnswer c={c} />}
                </>),
                // Cùng bug MT 04/09: `grid` (ý con a)/b) trong đề) từng chặn dòng kẻ của câu tự luận — bỏ điều kiện,
                // dòng theo ô "dòng" GV đặt. Bản GV vẫn 0 dòng.
                lines: gv ? 0 : (lines[c.ma_cau] ?? (run.g === 1 ? DEFAULT_TLN_LINES : DEFAULT_TL_LINES)),
                hasImg: !!c.anh_de && cd !== 'khong',
              }]
            })} />
          ))}
        </section>
      ))}
      {soBaiHinh > 0 && (
        <section className="pv-sec"><h2 className="pv-h-dang">Phần {part()} · Hình học</h2>
          <MucsBlock mucs={hinh!} gv={gv} />
        </section>
      )}
      {caus.length === 0 && soBaiHinh === 0 && <p className="pv-empty">ET chưa có câu nào.</p>}
    </div>
    </AnhPhaiCtx.Provider>
    </AnhMmCtx.Provider>
  )
}

// Khúc ≥2 ý CÙNG BÀI (bai_y) liền nhau chứa vị trí i ⇒ {dau, cuoi, loiDan}; không thì null (in câu như thường).
// Lời dẫn = noi_dung bỏ đuôi "\n[đã biết\n]câu hỏi ý" — đúng khuôn trigger _trg_hh_y_ghep ghép; lệch khuôn ⇒ không gom (an toàn).
export function yCungBai(items: CauHoi[], i: number): { dau: number; cuoi: number; loiDan: string } | null {
  const b = items[i].bai_y
  if (!b) return null
  let dau = i, cuoi = i
  while (dau > 0 && items[dau - 1].bai_y === b) dau--
  while (cuoi < items.length - 1 && items[cuoi + 1].bai_y === b) cuoi++
  if (cuoi === dau) return null
  const loiDan = tachLoiDanY(items[dau])
  return loiDan === null ? null : { dau, cuoi, loiDan }
}

// ETHeaderBK — đã chuyển sang bkPrint.tsx (dùng chung ET Đại + ET Hình).
const ET_CSS = `
/* Header 2 CỘT có VẠCH NGĂN giữa (viền phải cột trái). TRÁI = họ tên HS (tên to). PHẢI = tên đề · ngày ·
   mã đề, căn CHÍNH GIỮA cột 2. 2 cột CĂN TRÊN (lề trên ngang nhau). Chữ TÍM (accent) đồng bộ cả file. */
.pv-et-head2{display:flex;align-items:stretch;margin:2px 0 12px}
.pv-et-hs{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-start;padding-right:16px;border-right:1.5px solid #cbd5e1}
.pv-et-hs-lbl{font-size:12px;font-weight:600;color:var(--pv-accent,#7c3aed)}
.pv-et-hs-name{font-size:20px;font-weight:800;color:var(--pv-accent,#7c3aed);line-height:1.15;margin-top:1px;word-break:break-word}
.pv-et-hs-blank{border-bottom:1.5px dotted #9aa6b2;height:20px;margin-top:6px;max-width:70mm}
.pv-et-de{flex:1;min-width:0;padding-left:16px;text-align:center;display:flex;flex-direction:column;justify-content:flex-start}
.pv-et-de-ten{font-size:13.5px;font-weight:700;color:var(--pv-accent,#7c3aed);line-height:1.25}
.pv-et-de-sub{font-size:12px;color:var(--pv-accent,#7c3aed);margin-top:2px}
.pv-et-made{font-weight:700;color:var(--pv-accent,#7c3aed)}
/* Bảng điểm THEO CÂU: 2 hàng (Câu i / ô trống Đ-S), bao nhiêu câu bấy nhiêu cột.
   Cap rộng tối đa 60% (ít câu → ô to, nhiều câu → ô bé, nhưng KHÔNG quá rộng) · căn GIỮA. */
.pv-et-score{width:60%;margin:0 auto;border-collapse:collapse;table-layout:fixed}
.pv-et-score th{border:1px solid var(--pv-accent,#7c3aed);background:#f5f3ff;color:#6d28d9;font-weight:700;font-size:11.5px;padding:3px 1px;text-align:center}
.pv-et-score td{border:1px solid #9aa6b2;height:10mm}
.pv-empty{color:#8a9097;font-style:italic;margin-top:10px}
/* Heading "Phần …" KHÔNG gạch chân (gạch trông như dòng kẻ lạc — đã sửa ở BTVN hôm trước). */
.pv-et .pv-h-dang{border-bottom:none;padding-bottom:0;margin-bottom:6px}
/* Câu CHẢY liên tục: cho tách ngang trang thay vì nhảy cả câu → KHÔNG bỏ trống cuối trang. */
.pv-et .pv-cau{break-inside:auto}
.pv-et .pv-cau .pv-math:first-child{break-after:avoid}
/* Mỗi MÃ ĐỀ 1 trang mới (mỗi HS 1 phiếu riêng). */
.pv-de-break{break-before:page}
`

// CSS pv-bkh (đầu phiếu BK) + @page/footer BK dùng chung ở bkPrint.ts (BK_CSS + BK_PAGE_CSS).
