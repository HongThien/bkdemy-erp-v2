// ⭐ CỬA DUY NHẤT để dùng paged.js: mọi màn in import `Previewer` từ ĐÂY, không từ 'pagedjs' — để bản vá bên dưới áp cho MỌI loại tài liệu.
//
// BẢN VÁ "MẤT MỘT DÒNG Ở CHỖ NGẮT TRANG" (16/12 — Thùy: "hết bị ngắt trang nhưng lại bị mất 1 phần đáp án").
// Hiện tượng: dòng CUỐI của trang (thường một dòng lời giải `.mline`, có khi một hình) không in ra, trang sau cũng không có.
// DOM vẫn đủ chữ — dòng đó nằm ở CỘT ẨN bên phải vùng trang (paged.js dựng mỗi trang bằng CSS cột, cột thứ 2 trở đi bị cắt).
// Gốc (đo 16/12, Ôn thi nước rút Đại bản GV tr.4 "Vì x ≥ 0 ⇒ √x + 1 > 0 nên ta có:"):
//   1. paged.js đo lúc ngắt: dòng VỪA trang (đáy dòng 50123 < đáy trang 50151) ⇒ ngắt SAU dòng đó — đúng.
//   2. Cắt phần tràn xong, các hộp bọc bị xé vẫn còn đệm đáy (`.pv-loigiai` 9px · `.pv-caulist` 6px + viền 2 · `.gtbk-card-body` 10,6px ·
//      viền card 1px = 28,6px > 28px còn trống) ⇒ trình duyệt đẩy dòng cuối sang cột 2.
//   3. Dựng trang SAU, paged.js mới gắn `data-split-to` cho các hộp đó ở trang trước ⇒ CSS của paged.js gỡ đệm đáy ⇒ dòng đáng lẽ quay
//      về cột 1 — nhưng Chrome KHÔNG dàn lại phần chia cột của trang trước (bố cục cũ còn treo). Ẩn–hiện lại vùng trang ⇒ dòng về đúng chỗ.
//   Khi in (PDF), Chrome dùng lại bố cục treo đó ⇒ mất dòng trên giấy.
// Cách vá: dựng xong (hook `afterRendered` của paged.js) ⇒ ép dàn lại từng trang (display:none → '' rồi đọc offsetHeight).
// Kiểm: `node scripts/in/kiem-mat-loi-giai.mjs <tai_lieu_id> [buổi]` — so VỊ TRÍ chữ với vùng trang (so chữ không thấy lỗi này).
import { Previewer, Handler, registerHandlers } from 'pagedjs'

/** Ép trình duyệt dàn lại phần nội dung của từng trang paged.js (xoá bố cục cột còn treo). */
export function danLaiTrang(root: ParentNode) {
  const ds = [...root.querySelectorAll<HTMLElement>('.pagedjs_page_content')]
  ds.forEach((d) => { d.style.display = 'none' })
  void (root as HTMLElement).offsetHeight
  ds.forEach((d) => { d.style.display = '' })
  void (root as HTMLElement).offsetHeight
}

// ── LỖI THỨ HAI (đo 16/12, Ôn thi nước rút Hình bản GV): paged.js kiểm "còn vừa trang" chỉ bằng vị trí TỪNG MẨU (chữ / hình), không cộng
// viền + đệm ĐÁY của các hộp đóng lại ở cuối trang sau khi cắt. tr.4: dòng cuối chạm đúng đáy (1024/1024) + viền đáy card 1px ⇒ dòng sang
// cột ẩn. tr.17: hình kết thúc ~1000, khung lời giải (không bị xé) còn đệm đáy 9px + viền card ⇒ cả hình sang cột ẩn.
// Vá (hook `onOverflow`, chạy TRƯỚC khi paged.js cắt): tính đáy THẬT của phần giữ lại = đáy nội dung trước chỗ ngắt + viền đáy các hộp
// bị xé (đệm đáy của hộp bị xé paged.js tự gỡ qua `data-split-to`; lề dưới bị cắt ở chỗ ngắt theo chuẩn CSS). Vượt đáy trang ⇒ lùi chỗ
// ngắt lên trước mẩu cuối (dòng `.mline` / hình / khối nhỏ nhất), lặp tới khi vừa.
type Bounds = { bottom: number; right: number }
const NGUYEN_KHOI = /^(IMG|SVG|CANVAS|TABLE)$/i
const laNguyenKhoi = (el: Element) => NGUYEN_KHOI.test(el.tagName) || el.classList.contains('mline') || el.classList.contains('katex')
  || el.classList.contains('katex-display') || getComputedStyle(el).breakInside === 'avoid'
const coNoiDung = (n: Node) => n.nodeType === Node.ELEMENT_NODE || (n.nodeType === Node.TEXT_NODE && !!n.textContent?.trim())
/** Đáy của nút; có mảnh đã lọt sang CỘT TRÀN (bên phải vùng trang) ⇒ Infinity. Khung bao (getBoundingClientRect) của hộp bị chia cột
 *  vẫn trông như nằm trong trang (hợp các mảnh) ⇒ phải xét từng mảnh (getClientRects). */
function day(n: Node, phai: number, denOffset?: number): number {
  let rs: DOMRect[]
  if (n.nodeType === Node.TEXT_NODE) {
    const rg = document.createRange(); rg.setStart(n, 0); rg.setEnd(n, denOffset ?? (n.textContent?.length ?? 0)); rs = [...rg.getClientRects()]
  } else rs = [...(n as Element).getClientRects()]
  rs = rs.filter((r) => r.width > 0 || r.height > 0)
  if (rs.some((r) => r.left >= phai)) return Infinity
  return Math.max(0, ...rs.map((r) => r.bottom))
}
/** Đáy thật của phần còn lại trên trang nếu cắt từ (sc, so): đáy các nút đứng trước điểm cắt + viền đáy mọi hộp chứa điểm cắt. */
const px = (v: string) => parseFloat(v) || 0
/** Lề dưới "trượt" của hộp `e`: lề dưới của nó gộp với lề dưới con cuối (con cuối của con cuối…) khi giữa chúng không có đệm/viền đáy
 *  (gộp lề CSS). 16/12 Hình tr.17: `.pv-cau` lề dưới 12px trượt qua `.pv-caulist` / `.gtbk-card-body` tới viền đáy card ⇒ hình 227px
 *  "vừa" theo paged.js thành dư 5px ⇒ cả hình sang cột ẩn. */
function leTruot(e: Element): number {
  let m = 0
  for (let x: Element | null = e; x; ) {
    const s = getComputedStyle(x)
    if (s.display !== 'block' && s.display !== 'list-item') break
    m = Math.max(m, px(s.marginBottom))
    if (px(s.paddingBottom) > 0 || px(s.borderBottomWidth) > 0) break
    const con = [...x.childNodes].reverse().find(coNoiDung)
    x = con && con.nodeType === Node.ELEMENT_NODE ? con as Element : null
  }
  return m
}
function dayConLai(rendered: HTMLElement, sc: Node, so: number, phai: number): number {
  let max = 0, vien = 0
  let cuoi: Element | null = null   // hộp cuối cùng còn lại trên trang (để tính lề dưới trượt)
  let chan = false                  // có hộp bị xé mang viền đáy ⇒ lề dưới trượt bị chặn TRONG trang (không bị cắt ở chỗ ngắt)
  if (sc.nodeType === Node.TEXT_NODE) { if (so > 0) max = day(sc, phai, so); so = [...sc.parentNode!.childNodes].indexOf(sc as ChildNode); sc = sc.parentNode! }
  for (let p: Node | null = sc; p; p = p.parentNode) {
    const kids = [...p.childNodes]
    for (let i = 0; i < so && i < kids.length; i++) if (coNoiDung(kids[i])) max = Math.max(max, day(kids[i], phai))
    if (!cuoi) { const k = kids.slice(0, so).reverse().find(coNoiDung); if (k?.nodeType === Node.ELEMENT_NODE) cuoi = k as Element }
    if (p === rendered) break
    // Không còn gì của hộp này sau điểm cắt ⇒ hộp KHÔNG bị xé, ở nguyên trang này cùng đệm đáy ⇒ lấy đáy cả hộp.
    if (!kids.slice(so).some(coNoiDung)) { max = Math.max(max, day(p, phai)); cuoi = p as Element; chan = false }
    else { const b = px(getComputedStyle(p as Element).borderBottomWidth); vien += b; if (b > 0) chan = true }   // bị xé: đệm đáy paged.js gỡ, viền đáy vẫn vẽ
    so = [...p.parentNode!.childNodes].indexOf(p as ChildNode)
  }
  // Lề dưới trượt tới một viền đáy ⇒ nằm trong trang, cộng vào. Không gặp viền ⇒ lề chạm chỗ ngắt, CSS cắt bỏ ⇒ không cộng.
  const le = cuoi && chan ? leTruot(cuoi) : 0
  return max + le + vien
}
/** Nút sâu nhất, cuối cùng, đứng ngay trước điểm cắt — đơn vị nhỏ nhất được phép dời sang trang sau. */
function nutCuoiTruoc(rendered: HTMLElement, sc: Node, so: number): Node | null {
  if (sc.nodeType === Node.TEXT_NODE) { so = [...sc.parentNode!.childNodes].indexOf(sc as ChildNode); sc = sc.parentNode! }
  // leo lên tới tầng có anh em đứng trước điểm cắt
  let p: Node = sc, i = so
  while (p !== rendered && ![...p.childNodes].slice(0, i).some(coNoiDung)) { i = [...p.parentNode!.childNodes].indexOf(p as ChildNode); p = p.parentNode! }
  let n: Node | undefined = [...p.childNodes].slice(0, i).reverse().find(coNoiDung)
  if (!n) return null
  // đi xuống con cuối tới khi gặp đơn vị nguyên khối
  while (n && n.nodeType === Node.ELEMENT_NODE && !laNguyenKhoi(n as Element)) {
    const con: Node | undefined = [...n.childNodes].reverse().find(coNoiDung)
    if (!con) break
    n = con
  }
  // nằm trong khối không-xé ⇒ dời cả khối
  for (let a = n?.parentElement; a && a !== rendered; a = a.parentElement) if (getComputedStyle(a).breakInside === 'avoid') n = a
  return n ?? null
}

class SuaNgatTrang extends Handler {
  onOverflow(overflow: Range | undefined, rendered: HTMLElement, bounds: Bounds) {
    if (!overflow || !rendered) return
    try {
      const vEnd = bounds.bottom + 0.5
      let sc: Node = overflow.startContainer, so = overflow.startOffset, doi = false
      for (let lan = 0; lan < 6 && dayConLai(rendered, sc, so, bounds.right - 1) > vEnd; lan++) {
        const n = nutCuoiTruoc(rendered, sc, so)
        if (!n || !n.parentNode || n === rendered) return
        sc = n.parentNode; so = [...sc.childNodes].indexOf(n as ChildNode); doi = true
      }
      if (!doi) return
      if (!dayConLaiCoNoiDung(rendered, sc, so)) return   // dời hết ⇒ trang rỗng, lặp vô hạn ⇒ giữ chỗ ngắt của paged.js
      const range = document.createRange()
      range.setStart(sc, so); range.setEndAfter(rendered.lastChild!)
      console.info('[in] chỗ ngắt trang lùi lên (viền/đệm đáy đẩy nội dung ra ngoài trang):', (sc.childNodes[so]?.textContent || (sc.childNodes[so] as Element)?.tagName || '').trim().slice(0, 50))
      return range
    } catch { /* lỗi ⇒ giữ chỗ ngắt của paged.js */ }
  }
}
function dayConLaiCoNoiDung(rendered: HTMLElement, sc: Node, so: number): boolean {
  for (let p: Node | null = sc, i = so; p; ) {
    if ([...p.childNodes].slice(0, i).some((k) => coNoiDung(k) && (k.textContent?.trim() || (k as Element).querySelector?.('img,svg')))) return true
    if (p === rendered) return false
    i = [...p.parentNode!.childNodes].indexOf(p as ChildNode); p = p.parentNode
  }
  return false
}

class DanLaiSauKhiDung extends Handler {
  afterRendered(pages: { element: HTMLElement }[]) {
    const pg = pages?.[0]?.element?.closest('.pagedjs_pages')
    if (pg) danLaiTrang(pg)
  }
}
registerHandlers(SuaNgatTrang, DanLaiSauKhiDung)

export { Previewer }
