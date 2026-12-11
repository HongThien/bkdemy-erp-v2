// Primitives UI gu SaaS — dùng chung cho mọi nhánh bản đồ (Đại / Hình).
import { Fragment, useState, type CSSProperties, type ReactNode } from 'react'
import katex from 'katex'
import { katexMacros } from '../../lib/math/macros'
import { fixAccentScript, widenSingleHat } from '../../lib/math/latex-fix'
import { parseLyThuyetBlocks, splitPhuongPhapBuoc, splitViDu, splitLoiGiaiLabel, laDauNhomBaiTap, type LyThuyetBlock, type TuyChonViDu } from '../../lib/lythuyetBlocks'
import { MON_CHU_THUONG } from '../../lib/mon'
import { tachChuoiBuoc, type LoiGiaiBuoc } from '../../lib/loiGiaiBuoc'
import { tachGiaThietCauHoi } from '../../lib/kho/giaThietY'

// Render text có LaTeX ($…$ inline, $$…$$ block) thành công thức đẹp.
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// Lưới an toàn: lệnh toán đứng TRẦN ngoài $…$ (AI quên bọc $) → đổi sang ký tự Unicode để vẫn hiện đúng.
// (Bên trong $…$ do KaTeX lo, hàm này CHỈ chạy trên phần text ngoài công thức.)
const UNI: [RegExp, string][] = [
  [/\\infty/g, '∞'], [/\\leq/g, '≤'], [/\\geq/g, '≥'], [/\\neq/g, '≠'], [/\\le\b/g, '≤'], [/\\ge\b/g, '≥'], [/\\ne\b/g, '≠'], [/\\approx/g, '≈'], [/\\equiv/g, '≡'],
  [/\\times/g, '×'], [/\\cdot/g, '·'], [/\\div/g, '÷'], [/\\pm/g, '±'], [/\\mp/g, '∓'], [/\\circ/g, '°'],
  [/\\Leftrightarrow/g, '⇔'], [/\\iff/g, '⇔'], [/\\implies/g, '⇒'], [/\\Rightarrow/g, '⇒'], [/\\rightarrow/g, '→'], [/\\to\b/g, '→'],
  [/\\cup/g, '∪'], [/\\cap/g, '∩'], [/\\subset/g, '⊂'], [/\\notin/g, '∉'], [/\\in\b/g, '∈'],
  [/\\forall/g, '∀'], [/\\exists/g, '∃'], [/\\varnothing/g, '∅'], [/\\emptyset/g, '∅'],
  [/\\ldots/g, '…'], [/\\cdots/g, '…'], [/\\dots/g, '…'],
  [/\\alpha/g, 'α'], [/\\beta/g, 'β'], [/\\gamma/g, 'γ'], [/\\pi/g, 'π'], [/\\Delta/g, 'Δ'],
]
// Đổi ký hiệu toán TRẦN (ngoài $…$) → Unicode. Chạy TRƯỚC bước cắt dòng để "\neq" trần không bị nuốt "\n".
const uni = (t: string) => { let s = t; for (const [re, u] of UNI) s = s.replace(re, u); return s }
// export: tool soạn thảo (src/soan/doc.ts) render từng công thức nguyên khối bằng ĐÚNG hàm này → soạn thấy sao, in ra vậy.
export const tex = (s: string, display: boolean) => {
  // \frac hiển thị bé (scriptstyle khi inline) → đổi sang \dfrac cho phân số to, đẹp.
  // \vec{AB} (vector 2 điểm) → mũi tên KHÔNG giãn hết bề rộng, chỉ phủ đúng 1 ký hiệu (đúng chuẩn LaTeX
  // của \vec) → nhìn như chỉ phủ mỗi chữ cuối. Vector 2 điểm (AB, PN, PM…) phải dùng \overrightarrow mới
  // giãn đúng; \vec{u}/\vec{n} (1 ký hiệu) vẫn đúng, GIỮ NGUYÊN. Tự sửa theo độ dài nội dung trong ngoặc.
  // fixAccentScript: \widehat{A_2} → \widehat{A}_2 (mũ trên chữ, chỉ số ngoài — cùng luật với lúc lưu, xem latex-fix.ts).
  // widenSingleHat: \widehat{A} → \widehat{{}A{}} chỉ lúc render — mũ cỡ 2 phủ đúng chữ thay vì mũ tí hon lệch phải.
  const fixed = widenSingleHat(fixAccentScript(s))
    .replace(/\\frac(?![a-zA-Z])/g, '\\dfrac')
    .replace(/\\vec\s*\{([A-Za-z][A-Za-z0-9']*)\}/g, (m, arg: string) => (arg.length >= 2 ? `\\overrightarrow{${arg}}` : m))
    // Phẩy THẬP PHÂN "1,46": KaTeX coi "," là dấu câu, chèn khoảng ⇒ hiện "1, 46" (HS báo "công thức lỗi" 10/10, ~1.800 câu
    // kho viết vậy) ⇒ bọc {,} cho KaTeX coi là ký tự thường. NHƯNG kho cũng có phẩy LIỆT KÊ ($7,11,13$, $BCNN(8,10,12)$,
    // ƯCLN(12,18), A(1,2) — ~350 câu) mà bọc thì dính liền như số thập phân. Nên chỉ bọc khi cụm số có ĐÚNG 1 phẩy và
    // không đứng ngay sau "tên(" (hàm / điểm). "(1,7)^2", "-0,35", "x_{1,2}" vẫn là thập phân/chỉ số ⇒ bọc.
    .replace(/\d+(?:,\d+)+/g, (cum: string, o: number, s: string) =>
      cum.split(',').length === 2 && !/[A-Za-zÀ-ỹ}]\($/.test(s.slice(Math.max(0, o - 2), o)) ? cum.replace(',', '{,}') : cum)
  // macros: CÙNG 1 file với ô nhập MathLive (lib/math/macros) → soạn thấy sao, in / test online ra vậy.
  // Bọc thêm span mang data-latex = nguồn LaTeX: để COPY từ vùng đã render trả về `$…$` (xem installTexCopy) —
  // output:'html' không có MathML annotation nên copy-tex của KaTeX không dùng được, tự gắn nguồn vào DOM.
  try { return `<span class="tex-src" data-latex="${attr(s)}"${display ? ' data-display="1"' : ''}>${katex.renderToString(fixed, { displayMode: display, throwOnError: false, output: 'html', macros: katexMacros() })}</span>` }
  catch { return esc(s) }
}
const attr = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// COPY từ vùng đã render KaTeX → clipboard nhận CHUỖI KHO (`$…$` / `$$…$$`) thay vì chữ vụn. KaTeX dựng công thức
// bằng bảng (vlist-t = inline-table, vlist-r = table-row) nên Chrome copy text/plain sẽ chèn xuống dòng/tab giữa các
// mảnh (mũ, mũ số, phân số…) → dán vào tool soạn thành "mỗi ký hiệu 1 dòng riêng" (Thùy 07/09 tối — fix chiều chỉ trim
// \n đầu/cuối nên vẫn lỗi vì \n nằm GIỮA). Cách làm = copy-tex của KaTeX nhưng đọc data-latex do tex() gắn.
// Chỉ can thiệp khi vùng bôi đen có công thức; bôi đen 1 PHẦN công thức vẫn ra cả công thức (clone giữ attribute).
// Cài 1 lần toàn tài liệu; vùng nào tự lo copy (RichMath) thì preventDefault trước → đây bỏ qua.
let texCopyOn = false
export function installTexCopy() {
  if (texCopyOn || typeof document === 'undefined') return
  texCopyOn = true
  document.addEventListener('copy', (e) => {
    if (e.defaultPrevented || !e.clipboardData) return
    const sel = window.getSelection(); if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return
    const rg = sel.getRangeAt(0)
    const anc = rg.commonAncestorContainer
    const ancEl = anc instanceof Element ? anc : anc.parentElement
    if (!ancEl || (!ancEl.closest('[data-latex]') && !ancEl.querySelector('[data-latex]'))) return
    const host = document.createElement('div')
    host.style.cssText = 'position:fixed;left:-9999px;top:0;white-space:pre-wrap'
    host.appendChild(rg.cloneContents())
    const fs = host.querySelectorAll<HTMLElement>('[data-latex]')
    if (!fs.length) return
    fs.forEach((el) => { const l = el.dataset.latex ?? ''; el.replaceWith(document.createTextNode(el.dataset.display === '1' ? `$$${l}$$` : `$${l}$`)) })
    document.body.appendChild(host)                  // innerText cần phần tử ĐANG render (br / div → xuống dòng)
    const text = host.innerText.replace(/​/g, '')   // ZW đệm sau công thức của tool soạn (doc.ts) — không đem theo
    host.remove()
    e.clipboardData.setData('text/plain', text)
    e.preventDefault()
  })
}
installTexCopy()
const MATH_RE = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g
// Liệt kê các công thức $…$ / $$…$$ trong raw (đúng regex + cân $ như lúc render) — MathTextarea dùng để
// map "click vào công thức thứ i trong preview" → đoạn [start,end) trong text gốc rồi mở lại để sửa.
export type MathSpan = { start: number; end: number; latex: string; display: boolean }
export function listMath(rawIn: string): MathSpan[] {
  const raw = balanceDollars(rawIn)
  const out: MathSpan[] = []
  let m: RegExpExecArray | null
  MATH_RE.lastIndex = 0
  while ((m = MATH_RE.exec(raw))) out.push({ start: m.index, end: Math.min(MATH_RE.lastIndex, rawIn.length), latex: (m[1] ?? m[2]) as string, display: m[1] != null })
  return out
}
// Tách raw thành các DÒNG html. Xuống dòng (\n thật, "\\n" literal, CRLF) CHỈ tính ở phần TEXT ngoài $…$.
// → KHÔNG bao giờ đụng lệnh LaTeX ("\neq", "\nabla"…) vì chúng nằm TRONG $…$. Hết mơ hồ "\neq" vs "\nVì".
// Render 1 phần TEXT (ngoài $…$): lệnh CÓ NGOẶC "\dfrac{6}{5}" (AI quên bọc $) → katex; phần còn lại esc.
// (lệnh KHÔNG ngoặc như "\neq" đã được uni() đổi Unicode trước đó; "\nVì" không có ngoặc nên không đụng.)
// Tự IN ĐẬM trong phần TEXT (đã esc, NGOÀI $…$ và lệnh latex → không đụng công thức):
//  ① cụm đặc biệt "Dấu hiệu" / "Dấu hiệu nhận biết"  ② MỌI từ VIẾT HOA (≥2 ký tự, kể cả dấu tiếng Việt).
// Bọc cụm trước → uppercase pass sau không khớp chữ trong thẻ <b> (toàn lowercase) nên không lồng thừa.
function boldify(s: string): string {
  return s
    .replace(/Dấu hiệu(?: nhận biết)?/gu, '<b>$&</b>')
    .replace(/\p{Lu}[\p{Lu}\p{Nd}]+/gu, '<b>$&</b>')
}
function renderInline(s: string): string {
  const re = /\\[a-zA-Z]+(?:\{[^{}]*\})+/g
  let out = '', last = 0, m: RegExpExecArray | null
  while ((m = re.exec(s))) { out += boldify(esc(s.slice(last, m.index))); out += tex(m[0], false); last = re.lastIndex }
  return out + boldify(esc(s.slice(last)))
}
// **đậm** (markdown) → <b>…</b>; phần còn lại render công thức trần + esc.
function renderBold(s: string): string {
  const re = /\*\*([^*]+?)\*\*/g
  let out = '', last = 0, m: RegExpExecArray | null
  while ((m = re.exec(s))) { out += renderInline(s.slice(last, m.index)); out += '<b>' + renderInline(m[1]) + '</b>'; last = re.lastIndex }
  return out + renderInline(s.slice(last))
}
// Ảnh markdown ![alt](url) → <img> (dùng cho hình cắt từ PDF chèn vào lý thuyết). Phần còn lại → renderBold.
function renderText(s: string): string {
  const re = /!\[[^\]]*\]\(([^)\s]+)\)/g
  let out = '', last = 0, m: RegExpExecArray | null
  while ((m = re.exec(s))) { out += renderBold(s.slice(last, m.index)); out += `<img src="${esc(m[1])}" alt="" class="mt-img" />`; last = re.lastIndex }
  return out + renderBold(s.slice(last))
}
// Nhãn đầu dòng (Ví dụ, Quy tắc, Lưu ý…) → tự bọc **…** để IN ĐẬM.
const LABEL_RE = /^(\s*)(Ví dụ|VD|Quy tắc|Lưu ý|Chú ý|Nhận xét|Định nghĩa|Định lí|Định lý|Tính chất|Hệ quả|Ghi nhớ|Phương pháp|Bài toán|Mẹo|Dấu hiệu|Cách giải|Kết luận|Bước \d+)(\s*\d*)(\s*[:.])/u
const autoBold = (line: string) => line.replace(LABEL_RE, (_m, sp: string, kw: string, num: string, p: string) => `${sp}**${kw}${num}${p}**`)
// Lưới an toàn: AI (nhất là CLONE) hay QUÊN dấu $ đóng ở cuối dòng cuối → $ mở lẻ làm công thức cuối VỠ.
// Đếm $ đơn KHÔNG escape (bỏ qua "\$"): nếu LẺ → thêm 1 $ đóng ở cuối để cặp lại. ($$…$$ luôn chẵn nên vô hại.)
// (Không dùng lookbehind regex vì Safari cũ <16.4 ném SyntaxError lúc parse module.)
function balanceDollars(s: string): string {
  let n = 0
  for (let i = 0; i < s.length; i++) if (s[i] === '$' && s[i - 1] !== '\\') n++
  return n % 2 ? s + '$' : s
}
// `editable`: bọc mỗi công thức $…$ trong <span class="mt-f" data-fi="i"> (i = thứ tự trong raw) để preview
// click-để-sửa (MathTextarea). Mặc định TẮT → trang in / test online / mọi chỗ khác HTML y như cũ.
// ⭐ 13/09 (Thùy: tab Câu chờ duyệt K12 Toán trắng màn) — 1 câu HGT có lua_chon lưu [{key,text}] thay vì
// mảng chuỗi ⇒ MathText nhận OBJECT, `.replace` nổ, React unmount CẢ màn. MathText là lá hiển thị dùng
// khắp app: dữ liệu bẩn 1 ô không được kéo sập cả trang ⇒ ép về chuỗi (object có `text` thì lấy text,
// còn lại JSON) rồi render như thường. Nguồn dữ liệu vẫn phải sửa (đã sửa câu đó + insertCauBatch chặn).
function epChuoi(v: unknown): string {
  if (typeof v === 'string') return v
  if (v == null) return ''
  if (typeof v === 'object') { const t = (v as { text?: unknown }).text; return typeof t === 'string' ? t : JSON.stringify(v) }
  return String(v)
}
function buildLines(rawIn0: unknown, editable = false): string[] {
  const rawIn = epChuoi(rawIn0)
  // ⭐ 11/09 (Thùy: "sao a) cứ xuống dòng, cách 1 dòng với b" — BT.08.257 phat_bieu="...cân.\n" ở DB dơ)
  // — TRIM outer whitespace TRƯỚC khi split: trailing \n biến "cân." thành 2 lines (["cân.", ""]) →
  // MathText đổi từ <span> inline sang <div> block + mline &nbsp; đẻ thêm dòng trống. Trim → 1 line, span
  // inline, nhãn "a) " ở TRƯỚC nằm cùng dòng. Áp cho MỌI MathText (universal fix, không phải per-caller).
  const raw = balanceDollars((rawIn ?? '').replace(/^[\s﻿\xA0]+|[\s﻿\xA0]+$/g, ''))
  const lines: string[] = ['']
  let fi = 0
  const pushText = (txt: string) => {
    const t = uni(txt.replace(/<br\s*\/?>/gi, '\n'))        // <br> → xuống dòng; ký hiệu trần → Unicode
    const parts = t.replace(/\\n|\r\n?|\n/g, '\n').split('\n') // rồi cắt mọi kiểu xuống dòng
    const curEmpty = lines[lines.length - 1] === ''           // chỉ auto-đậm khi ĐẦU dòng thật
    lines[lines.length - 1] += renderText(curEmpty ? autoBold(parts[0]) : parts[0])
    for (let i = 1; i < parts.length; i++) lines.push(renderText(autoBold(parts[i])))
  }
  let last = 0, m: RegExpExecArray | null
  MATH_RE.lastIndex = 0
  while ((m = MATH_RE.exec(raw))) {
    if (m.index > last) pushText(raw.slice(last, m.index))
    const html = m[1] != null ? tex(m[1], true) : tex(m[2]!, false)
    lines[lines.length - 1] += editable ? `<span class="mt-f" data-fi="${fi++}">${html}</span>` : html // math luôn nằm TRONG dòng hiện tại
    last = MATH_RE.lastIndex
  }
  if (last < raw.length) pushText(raw.slice(last))
  return lines
}
// ── LỜI GIẢI 2 PHẦN (kho-rules/README.md §3): "**Phần 1. Hướng dẫn**" … "**Phần 2. Trình bày**" …
// Thùy 09/10: "Chỗ hướng dẫn có đóng khung các bước, mỗi cái vào 1 card cho dễ nhìn" ⇒ Phần 1 hiện thành CARD, dữ liệu KHÔNG đổi:
//  · nhãn **Mấu chốt:** / **Vì sao nghĩ ra:** / **Chú ý:** … ⇒ mỗi nhãn 1 card; **Các bước:** A → B → C ⇒ mỗi bước 1 card đánh số;
//  · sơ đồ phân tích đi lên (k8.md §1.6: dòng "$\Uparrow$ (lý do)" nối các mệnh đề) ⇒ mỗi mệnh đề 1 card, mũi tên ⇑ + lý do giữa hai card,
//    card có ✓ (giả thiết/điều đã có) tô xanh, card đầu mỗi sơ đồ (điều phải chứng minh) tô đậm; **Nhánh ①:** ⇒ nhãn nhánh.
//  · ý a) b) … (đầu dòng) tách khối riêng. Phần 2 giữ nguyên từng dòng như cũ.
const P1_RE = /\*\*Phần 1\. Hướng dẫn\*\*/, P2_RE = /\*\*Phần 2\. Trình bày\*\*/
const Y_RE = /^\*{0,2}([a-h]|[1-9](?=\)\*{0,2}\s*$))\)\*{0,2}\s*/ // nhãn số 1) 2) chỉ khi đứng MỘT MÌNH trên dòng (câu gốc ghép từ ý, đề đánh số)
const MUI_RE = /^\$\s*\\Uparrow\s*\$\s*/
const NHANH_RE = /^\*\*(Nhánh[^*]*?):?\*\*\s*/
const NHAN_RE = /^\*\*([^*]{1,40}?):\*\*\s*|^(Mấu chốt|Vì sao nghĩ ra|Các bước|Chú ý|Lưu ý)\s*:\s*/ // "**Nhãn:**" hoặc nhãn quen KHÔNG in đậm (bản 4T/5T)
const LOAI_NHAN: Record<string, string> = { 'Mấu chốt': 'mc', 'Vì sao nghĩ ra': 'vs', 'Các bước': 'cb', 'Chú ý': 'cy', 'Lưu ý': 'cy' }
const htmlDoan = (t: string) => buildLines(t).join('<br>')
// tách "A → B → C" theo mũi tên NẰM NGOÀI công thức $…$
function tachBuoc(t: string): string[] {
  const out: string[] = []; let cur = '', trong = false
  for (let i = 0; i < t.length; i++) {
    if (t[i] === '$' && t[i - 1] !== '\\') trong = !trong
    if (!trong && t[i] === '→') { out.push(cur); cur = ''; continue }
    cur += t[i]
  }
  out.push(cur)
  return out.map((s) => s.trim()).filter(Boolean)
}
// Chuỗi "**Bước k.**" (README §3, CEO 09/10) ⇒ mỗi bước 1 card, mũi tên sang card kế. Mặc định xếp DỌC (mũi tên ↓);
// khung đủ rộng cho mỗi card ≥ ~240px thì xếp NGANG (mũi tên →) — container query theo data-n ở index.css (.lg-chuoi).
const htmlChuoiBuoc = (buoc: LoiGiaiBuoc[]) =>
  `<div class="lg-chuoi-khung"><div class="lg-chuoi" data-n="${buoc.length}">${buoc.map((b, i) =>
    `${i ? '<div class="lg-chuoi-mui" aria-hidden="true"><span>↓</span></div>' : ''}<div class="lg-cb"><div class="lg-cb-nhan">Bước ${b.so}</div><div class="lg-cb-than">${htmlDoan(b.noiDung)}</div></div>`).join('')}</div></div>`
function htmlPhan1(body: string): string {
  // Chuỗi bước tách theo ĐOẠN trước (dòng trống = ranh giới card), phần còn lại xử lý theo dòng như cũ.
  const khoi: { y: string | null; dong: (string | LoiGiaiBuoc[])[] }[] = [{ y: null, dong: [] }]
  for (const kh of tachChuoiBuoc(body)) {
    if (kh.loai === 'chuoi_buoc') { khoi[khoi.length - 1].dong.push(kh.buoc); continue }
    for (const l0 of kh.noiDung.split('\n')) {
      const l = l0.trim(); if (!l) continue
      const m = l.match(Y_RE)
      if (m) { khoi.push({ y: m[1], dong: [] }); const r = l.slice(m[0].length).trim(); if (r) khoi[khoi.length - 1].dong.push(r) } else khoi[khoi.length - 1].dong.push(l)
    }
  }
  return khoi.filter((k) => k.dong.length).map((k) => {
    const soDo = k.dong.some((d) => typeof d === 'string' && MUI_RE.test(d))
    let daCoDinh = false // card "điều phải chứng minh" = mệnh đề đầu tiên đứng ngay trên mũi tên ⇑ đầu tiên; câu dẫn trước nó để nền thường
    const items = k.dong.map((d, j) => {
      if (typeof d !== 'string') return htmlChuoiBuoc(d)
      if (MUI_RE.test(d)) { const ly = d.replace(MUI_RE, '').trim(); return `<div class="lg-mui"><span class="lg-mui-ky">⇑</span>${ly ? `<span class="lg-mui-ly">${htmlDoan(ly)}</span>` : ''}</div>` }
      const nh = d.match(NHANH_RE)
      if (nh) { daCoDinh = true; const r = d.slice(nh[0].length).trim(); return `<div class="lg-nhanh">${esc(nh[1])}</div>` + (r ? `<div class="lg-node${/✓/.test(r) ? ' lg-gt' : ''}">${htmlDoan(r)}</div>` : '') }
      const n = soDo ? null : d.match(NHAN_RE)
      if (n) {
        const ten = (n[1] ?? n[2]).trim(), loai = LOAI_NHAN[ten] ?? 'kh', r = d.slice(n[0].length).trim()
        const buoc = loai === 'cb' ? tachBuoc(r) : []
        const than = buoc.length > 1
          ? `<div class="lg-buoc">${buoc.map((b, i) => `${i ? '<div class="lg-buoc-noi">↓</div>' : ''}<div class="lg-buoc-the"><span class="lg-so">${i + 1}</span><div>${htmlDoan(b)}</div></div>`).join('')}</div>`
          : `<div class="lg-the-than">${htmlDoan(r)}</div>`
        return `<div class="lg-the lg-k-${loai}"><div class="lg-the-nhan">${esc(ten)}</div>${than}</div>`
      }
      if (soDo) {
        let cls = /✓/.test(d) ? ' lg-gt' : ''
        if (!daCoDinh) { const ke = k.dong[j + 1]; if (typeof ke === 'string' && MUI_RE.test(ke)) { cls = ' lg-dinh'; daCoDinh = true } else cls = ' lg-dan' }
        return `<div class="lg-node${cls}">${htmlDoan(d)}</div>`
      }
      return `<div class="lg-the"><div class="lg-the-than">${htmlDoan(d)}</div></div>`
    }).join('')
    return `<div class="lg-y">${k.y ? `<div class="lg-ynhan">${k.y})</div>` : ''}<div class="lg-ds${soDo ? ' lg-sodo' : ''}">${items}</div></div>`
  }).join('')
}
/** Trả HTML khi chuỗi là lời giải 2 phần, ngược lại null (để MathText render như cũ). */
function html2Phan(raw: string, hinhPhai = ''): string | null {
  const t = tach2Phan(raw)
  if (!t) return null
  return t.truoc_html
    + `<div class="lg-tieude">Phần 1. Hướng dẫn</div><div class="lg-p1">${t.p1_html}</div>`
    + `<div class="lg-tieude lg-tieude2">Phần 2. Trình bày</div>` + hinhPhai + t.p2_html
}
/** Lời giải cho BẢN IN: bỏ "Phần 1. Hướng dẫn" (sơ đồ hướng làm — chỉ để xem trên màn), giữ phần dẫn trước + "Phần 2. Trình bày" (Thùy 24/11:
 *  "bản pdf in chỉ có đáp án, không ghi sơ đồ hướng làm"). Chuỗi không có 2 phần ⇒ trả nguyên. */
export function loiGiaiBanIn(raw: string | null | undefined): string {
  const text = raw ?? ''
  const i1 = text.search(P1_RE), i2 = text.search(P2_RE)
  if (i1 < 0 || i2 < i1) return text
  const truoc = text.slice(0, i1).trim()
  const p2 = text.slice(i2).replace(P2_RE, '').replace(/^\s*\n/, '')
  return (truoc ? truoc + '\n' : '') + p2
}
/** Tách lời giải 2 phần thành 3 cụm HTML đã render (truoc / p1 Hướng dẫn / p2 Lời giải). */
export function tach2Phan(raw: unknown): { truoc_html: string; p1_html: string; p2_html: string } | null {
  const text = epChuoi(raw)
  const i1 = text.search(P1_RE), i2 = text.search(P2_RE)
  if (i1 < 0 || i2 < i1) return null
  const truoc = text.slice(0, i1).trim()
  const p1 = text.slice(i1, i2).replace(P1_RE, '')
  const p2 = text.slice(i2).replace(P2_RE, '').replace(/^\s*\n/, '')
  return {
    truoc_html: truoc ? htmlDongLienTiep(truoc) : '',
    p1_html: htmlPhan1(p1),
    p2_html: htmlPhan2(p2),
  }
}
// Toggle Lời giải / Hướng dẫn / Cả 2 — mặc định "Lời giải" (p2). Nhớ chọn tab qua localStorage theo người dùng.
// Dùng ở popup kho (BanDoMoi · PopupBai Hình). Trang in / list câu / BTVN... vẫn dùng MathText tự ghép cả 2 phần.
// Chuỗi KHÔNG có 2 phần (không có marker **Phần 1./2.**) → fallback MathText render như cũ.
type LoiGiaiTab = 'huong_dan' | 'loi_giai' | 'ca_hai'
const LS_LG_TAB = 'bk.loiGiaiXem.tab'
const docTab = (mac_dinh: LoiGiaiTab): LoiGiaiTab => {
  try {
    const s = localStorage.getItem(LS_LG_TAB)
    if (s === 'huong_dan' || s === 'loi_giai' || s === 'ca_hai') return s
  } catch { /* bỏ qua */ }
  return mac_dinh
}
// chiLoiGiai=true: ẨN hẳn Hướng dẫn, chỉ hiện Lời giải (Phần 2), không thanh tab — màn Duyệt không cần hướng dẫn (Thùy 22/11).
// caHai=false: chỉ 2 tab Lời giải · Hướng dẫn; nho=false: luôn mở đúng mac_dinh, không đọc/ghi lựa chọn đã nhớ
// hinh = ảnh lời giải (anh_dap_an): lời giải khuôn Bước ⇒ đặt góc trên phải lời giải, chữ chảy quanh (như sổ tay K9);
// lời giải kiểu cũ ⇒ ảnh nằm dưới lời giải như trước.
export function LoiGiaiXem({ raw, className, mac_dinh = 'loi_giai', caHai = true, nho = true, chiLoiGiai = false, hinh }: { raw: unknown; className?: string; mac_dinh?: LoiGiaiTab; caHai?: boolean; nho?: boolean; chiLoiGiai?: boolean; hinh?: string | null }) {
  const [tab, setTab] = useState<LoiGiaiTab>(() => (nho ? docTab(mac_dinh) : mac_dinh))
  const text = epChuoi(raw)
  const cls = `lg-dong ${className ?? ''}`   // giãn dòng lời giải = dòng đơn + 20% (index.css, Thùy 10/12)
  const anhDuoi = (url: string) => <img src={url} alt="" className="mt-2 max-h-64 rounded border border-slate-200 bg-white object-contain" />
  if (!text.trim()) return hinh ? anhDuoi(hinh) : null
  const buoc = coKhuonBuoc(text)
  const hinhDuoi = hinh && !buoc ? anhDuoi(hinh) : null
  const hinhPhai = hinh && buoc ? htmlHinhPhai(hinh) : ''
  const t = tach2Phan(text)
  if (!t) return buoc
    ? <div className={cls}><div className="katex-text lgb-khung" dangerouslySetInnerHTML={{ __html: hinhPhai + htmlKhuonBuoc(text) }} /></div>
    : <><MathText className={cls}>{text}</MathText>{hinhDuoi}</>
  if (chiLoiGiai) return <div className={cls}><div className="katex-text lgb-khung" dangerouslySetInnerHTML={{ __html: t.truoc_html + hinhPhai + t.p2_html }} />{hinhDuoi}</div>
  const chon = (k: LoiGiaiTab) => { setTab(k); if (nho) { try { localStorage.setItem(LS_LG_TAB, k) } catch { /* bỏ qua */ } } }
  const html = tab === 'huong_dan'
    ? t.truoc_html + `<div class="lg-tieude">Phần 1. Hướng dẫn</div><div class="lg-p1">${t.p1_html}</div>`
    : tab === 'loi_giai'
      ? t.truoc_html + `<div class="lg-tieude">Phần 2. Trình bày</div>${hinhPhai}${t.p2_html}`
      : t.truoc_html + `<div class="lg-tieude">Phần 1. Hướng dẫn</div><div class="lg-p1">${t.p1_html}</div><div class="lg-tieude lg-tieude2">Phần 2. Trình bày</div>${hinhPhai}${t.p2_html}`
  return (
    <div className={cls}>
      <div className="mb-1.5 flex w-fit gap-0.5 rounded-lg bg-slate-100 p-0.5 text-[11.5px]">
        {([['loi_giai', '📝 Lời giải'], ['huong_dan', '💡 Hướng dẫn'], ['ca_hai', '📑 Cả 2']] as [LoiGiaiTab, string][]).filter(([k]) => caHai || k !== 'ca_hai').map(([k, nhan]) => (
          <button key={k} type="button" onClick={() => chon(k)}
            className={`rounded px-2 py-0.5 font-semibold ${tab === k ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>{nhan}</button>
        ))}
      </div>
      <div className="katex-text lgb-khung" dangerouslySetInnerHTML={{ __html: html }} />
      {tab !== 'huong_dan' && hinhDuoi}
    </div>
  )
}
// Lời giải ở MÀN DUYỆT ĐỀ (Kho đề thi — Thùy 11/12: "Lời giải bài hình mặc định ko hiện phần hướng dẫn, và hình hiện trên cùng thay vì dưới cùng"):
// mặc định tab Lời giải (Hướng dẫn bấm mới xem, không nhớ lựa chọn) · hình lời giải ở TRÊN: khuôn Bước ⇒ góc trên phải (chữ chảy quanh),
// lời giải kiểu cũ ⇒ ảnh đặt trước lời giải. Môn chữ thường (registry MON_CHU_THUONG) ⇒ chữ thường, ảnh trên.
export function LoiGiaiDuyet({ mon, raw, hinh }: { mon: string | null | undefined; raw: string | null | undefined; hinh?: string | null }) {
  const anhTren = (url: string) => <img src={url} alt="" className="mb-2 max-h-72 rounded border border-slate-200 bg-white object-contain" />
  if (mon && MON_CHU_THUONG.includes(mon)) return <>{hinh && anhTren(hinh)}<TextAnh>{raw ?? ''}</TextAnh></>
  const buoc = coKhuonBuoc(raw)
  return <>{hinh && !buoc && anhTren(hinh)}<LoiGiaiXem raw={raw ?? ''} mac_dinh="loi_giai" nho={false} hinh={buoc ? hinh : null} /></>
}
// Thùy 09/10 (nhắc lại luật 07/10): Phần 2 KHÔNG hiện kiểu "mỗi dòng cách 1 dòng trống". Dòng trống trong dữ liệu (luật viết
// README §3) chỉ là ranh giới đoạn ⇒ hiện liền dòng; riêng dòng mở ý b) c) d)… thì chừa khoảng cách trước (lg-cach-y). Dữ liệu không đổi.
const Y_HTML_RE = /^[a-h]\)/
function htmlDongLienTiep(t: string): string {
  return buildLines(t).filter((l) => l !== '').map((l, i) =>
    `<div class="mline${i && Y_HTML_RE.test(l.replace(/<[^>]*>/g, '').trim()) ? ' lg-cach-y' : ''}">${l}</div>`).join('')
}

// ── KHUÔN BƯỚC của lời giải (Thùy 07/12, như sổ tay K9 — spec-so-tay-kien-thuc §3.2; mẫu kho Hình K8 HHB000941) ──
// Dữ liệu: dòng "Bước N: <đích của bước>" = tiêu đề bước (khung mờ) · các dòng sau = chi tiết · từ dòng "Vậy …" = kết luận (đậm, ⟹).
// Trong bước: dòng mở một mệnh đề có gạch ◆; dòng nối ("nên / và / hay / suy ra …") và các điều kiện sau dòng "… có:" thụt vào dưới gạch trước.
// Chữ + chữ cái/số trong công thức cùng phông Times (.lgb ở index.css). Lời giải không có dòng "Bước N:" ⇒ hiện như cũ.
const BUOC_DONG_RE = /^\s*(?:\*\*)?Bước\s*(\d+)\s*:\s*/
const NOI_DONG_RE = /^(nên|và|hay|suy ra)\s/i
export const coKhuonBuoc = (t: string | null | undefined): boolean => !!t && t.split(/\r?\n|\\n/).some((l) => BUOC_DONG_RE.test(l))
function htmlKhuonBuoc(t: string): string {
  const dong = epChuoi(t).split(/\r\n?|\n|\\n/).map((l) => l.trim()).filter(Boolean)
  let out = '', buoc = false, ul = false, ket = false, dieuKien = false
  const dongUl = () => { if (ul) { out += '</li></ul>'; ul = false } }
  const dongBuoc = () => { dongUl(); if (buoc) { out += '</div></div>'; buoc = false } }
  const dongKet = () => { if (ket) { out += '</div>'; ket = false } }
  for (const l of dong) {
    // ý mới (câu gộp nhiều ý: "a)", "b) …") ⇒ đóng hết khối của ý trước
    const my = l.match(/^\*{0,2}([a-h]|[1-9](?=\)\*{0,2}$))\)\*{0,2}\s*(.*)$/)
    if (my) {
      dongBuoc(); dongKet()
      out += `<div class="lgb-y"><span class="lg-ynhan">${my[1]})</span>${my[2] ? ` ${htmlDoan(my[2])}` : ''}</div>`
      continue
    }
    const mb = l.match(BUOC_DONG_RE)
    if (mb) {
      dongBuoc(); dongKet()
      const ten = l.slice(mb[0].length).replace(/^\*\*|\*\*$/g, '').trim()
      out += `<div class="lgb-buoc"><div class="lgb-dau"><span class="lgb-so">Bước ${mb[1]}</span><span class="lgb-ten">${htmlDoan(ten)}</span></div><div class="lgb-than">`
      buoc = true; dieuKien = false; continue
    }
    if (ket || /^Vậy\s/.test(l)) { if (!ket) { dongBuoc(); out += '<div class="lgb-ket">'; ket = true } out += `<div class="lgb-kd">${htmlDoan(l)}</div>`; continue }
    if (!buoc) { out += `<div class="lgb-mo">${htmlDoan(l)}</div>`; continue }
    if (dieuKien && /^(Do đó|Suy ra|Vì|Mà)\s/i.test(l)) dieuKien = false
    if (ul && (NOI_DONG_RE.test(l) || dieuKien)) out += `<span class="lgb-tiep">${htmlDoan(l)}</span>`
    else { out += ul ? '</li><li>' : '<ul class="lgb-gach"><li>'; ul = true; out += htmlDoan(l) }
    if (/có:\s*$/.test(l.replace(/\$[^$]*\$/g, ''))) dieuKien = true
  }
  dongBuoc(); dongKet()
  return `<div class="lgb">${out}</div>`
}
/** Phần 2 (hoặc lời giải không chia phần): khuôn Bước nếu có dòng "Bước N:", ngược lại các dòng liền như cũ. */
const htmlPhan2 = (t: string) => (coKhuonBuoc(t) ? htmlKhuonBuoc(t) : htmlDongLienTiep(t))
/** Hình riêng của lời giải đặt góc trên phải, chữ chảy quanh (như sổ tay K9). */
const htmlHinhPhai = (url: string) => `<img class="lgb-hinh" src="${esc(url)}" alt="Hình lời giải" />`

// `prefix` = HTML nhét vào ĐẦU dòng 1 (vd nhãn "Câu N.") → luôn cùng dòng với đề, kể cả đề nhiều dòng.
// hinh = ảnh lời giải (anh_dap_an) — Thùy 07/12: "hình hiện bên phải, lời giải bên trái". Lời giải khuôn Bước ⇒ ảnh góc trên phải, chữ chảy quanh
// (sau tiêu đề "Phần 2" nếu có); lời giải kiểu cũ ⇒ ảnh dưới lời giải như trước (ảnh kiểu cũ thường là hình của đề). hinhClassName/hinhStyle: kiểu ảnh dưới.
export function MathText({ children, className, prefix, editable, hinh, hinhClassName, hinhStyle }: { children: string | null | undefined; className?: string; prefix?: string; editable?: boolean; hinh?: string | null; hinhClassName?: string; hinhStyle?: CSSProperties }) {
  if (!hinh || editable || prefix) return <MathTextTho className={className} prefix={prefix} editable={editable}>{children}</MathTextTho>
  const raw = epChuoi(children)
  if (coKhuonBuoc(raw)) {
    const html = html2Phan(raw, htmlHinhPhai(hinh)) ?? htmlHinhPhai(hinh) + htmlKhuonBuoc(raw)
    return <div className={`katex-text lgb-khung ${className ?? ''}`} dangerouslySetInnerHTML={{ __html: html }} />
  }
  return <>{raw.trim() ? <MathTextTho className={className}>{children}</MathTextTho> : null}<img src={hinh} alt="" className={hinhClassName ?? 'mt-2 max-h-72 rounded border border-slate-200 bg-white'} style={hinhStyle} /></>
}

// ── TÊN NÚT BẢN ĐỒ có công thức (Thùy 09/12: "tên dạng có code latex thì hiển thị ở mọi nơi đều phải hiện preview công thức",
// cả builder lẫn bản in PDF). Tên dạng bài · nhóm · bài học… có thể chứa `$…$` (vd "Hằng đẳng thức $(a+b+c)^2$").
// Khác MathText: một dòng, không tự in đậm chữ HOA, không xuống dòng, không bọc khối — đặt được giữa câu / trong tiêu đề.
// Tên không có `$` ⇒ trả nguyên chữ (đã esc), không gọi KaTeX.
const MATH_TEN_RE = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g
/** HTML inline của một tên (dùng trong chuỗi HTML bản in). Chữ ngoài công thức được esc. */
export function tenHtml(ten: string | null | undefined): string {
  const s = ten ?? ''
  if (!s.includes('$')) return esc(s)
  const raw = balanceDollars(s)
  let out = '', last = 0, m: RegExpExecArray | null
  MATH_TEN_RE.lastIndex = 0
  while ((m = MATH_TEN_RE.exec(raw))) { out += esc(raw.slice(last, m.index)); out += tex((m[1] ?? m[2]) as string, false); last = MATH_TEN_RE.lastIndex }
  return out + esc(raw.slice(last))
}
/** Tên có công thức, dùng trong JSX (giữa câu, tiêu đề, chip, nút…). `ten` rỗng ⇒ `fallback`. */
export function TenCT({ ten, fallback = '', className }: { ten: string | null | undefined; fallback?: string; className?: string }) {
  const s = ten ?? fallback
  if (!s.includes('$')) return className ? <span className={className}>{s}</span> : <>{s}</>
  return <span className={className} dangerouslySetInnerHTML={{ __html: tenHtml(s) }} />
}
function MathTextTho({ children, className, prefix, editable }: { children: string | null | undefined; className?: string; prefix?: string; editable?: boolean }) {
  if (!editable && !prefix) {
    const h = html2Phan(epChuoi(children))
    if (h) return <div className={`katex-text ${className ?? ''}`} dangerouslySetInnerHTML={{ __html: h }} />
    // lời giải khuôn Bước không kèm "Phần 1/Phần 2" (bản in: loiGiaiBanIn đã bỏ Phần 1)
    if (coKhuonBuoc(epChuoi(children))) return <div className={`katex-text ${className ?? ''}`} dangerouslySetInnerHTML={{ __html: htmlKhuonBuoc(epChuoi(children)) }} />
  }
  const lines = buildLines(children ?? '', editable)
  const head = prefix ?? ''
  // 1 dòng → inline (căn baseline đẹp); nhiều dòng → block từng dòng (phân số không đè), nhãn ghép vào dòng đầu.
  if (lines.length <= 1) return <span className={`katex-text ${className ?? ''}`} dangerouslySetInnerHTML={{ __html: head + (lines[0] || '') }} />
  return <div className={`katex-text ${className ?? ''}`} dangerouslySetInnerHTML={{ __html: lines.map((l, i) => `<div class="mline">${(i === 0 ? head : '') + (l || '&nbsp;')}</div>`).join('') }} />
}

// GIẢ THIẾT của một ý (Hình–Học bài nhiều ý). Thùy 16/11: không ghi chữ "Đã biết", chỉ TÔ NỀN để phân biệt giả thiết với câu hỏi
// (cùng tông xanh của dải lời dẫn = giả thiết chung của bài). Một chỗ dùng chung cho thẻ kho bài nhiều ý · bộ chọn câu của builder Hình ·
// khối câu của builder giáo trình.
export function GiaThietY({ children, className, title = 'Giả thiết' }: { children: string | null | undefined; className?: string; title?: string }) {
  if (!children?.trim()) return null
  return <div title={title} className={`mb-1 rounded border-l-[3px] border-teal-500 bg-teal-50 px-2 py-0.5 text-teal-900 ${className ?? ''}`}><MathText>{children.trim()}</MathText></div>
}
// ĐỀ CỦA MỘT Ý = [giả thiết lấy từ ý trước (cột da_biet)] + đề riêng của ý, trong đó phần giả thiết riêng ("Vẽ CI ⊥ AT tại I. Gọi M…")
// cũng tô nền, phần yêu cầu ("Chứng minh…") để thường. Cách tách: lib/kho/giaThietY.ts (chỉ hiển thị).
export function DeY({ daBiet, cauHoi, className }: { daBiet?: string | null; cauHoi: string | null | undefined; className?: string }) {
  return (
    <>
      <GiaThietY className={className} title="Giả thiết (dựng ở ý trước)">{daBiet}</GiaThietY>
      {tachGiaThietCauHoi(cauHoi).map((k, i) => (k.gt
        ? <GiaThietY key={i} className={className} title="Giả thiết của ý">{k.text}</GiaThietY>
        : <MathText key={i} className={className}>{k.text}</MathText>))}
    </>
  )
}
// ── TIẾNG ANH: chữ THƯỜNG, không công thức. KHÔNG dùng MathText cho câu Anh: MathText tự in đậm từ VIẾT HOA ("NOT", "TV"),
// hiểu "$5 and $10" thành công thức và escape cả <u> (gạch chân là ĐỀ BÀI của câu phát âm). Ở đây: escape mọi thứ, chỉ
// thả lại đúng <u>…</u>, xuống dòng → <br>. MathText giữ nguyên (dùng khắp app, kể cả trang in).
export function TextAnh({ children, className }: { children: string | null | undefined; className?: string }) {
  const html = esc((children ?? '').trim())
    .replace(/&lt;u&gt;/g, '<u class="decoration-2 underline-offset-2">').replace(/&lt;\/u&gt;/g, '</u>')
    .replace(/\r\n?|\n/g, '<br>')
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
}
// Chữ của 1 câu theo MÔN — chọn bộ hiển thị qua registry `MON_CHU_THUONG` (lib/mon.ts), KHÔNG `if (mon === …)` ở màn (CLAUDE §1.6).
// Màn làm bài dùng chung mọi môn (app HS) gọi cái này thay MathText. mon chưa biết ⇒ MathText như cũ.
export function ChuMon({ mon, children, className, hinh, hinhClassName, hinhStyle }: { mon: string | null | undefined; children: string | null | undefined; className?: string; hinh?: string | null; hinhClassName?: string; hinhStyle?: CSSProperties }) {
  if (mon && MON_CHU_THUONG.includes(mon)) return <><TextAnh className={className}>{children}</TextAnh>{hinh && <img src={hinh} alt="" className={hinhClassName ?? 'mt-2 max-h-72 rounded border border-slate-200 bg-white'} style={hinhStyle} />}</>
  return <MathText className={className} hinh={hinh} hinhClassName={hinhClassName} hinhStyle={hinhStyle}>{children}</MathText>
}
// Khối NGỮ LIỆU (đoạn văn / thông báo / biển báo / tin nhắn / bài nghe) dùng chung cho nhiều câu — hiện phía trên đề.
const LOAI_NGU_LIEU: Record<string, string> = { doan_van: 'Đoạn văn', thong_bao: 'Thông báo', bien_bao: 'Biển báo', tin_nhan: 'Tin nhắn', hoi_thoai: 'Hội thoại', bai_nghe: 'Bài nghe' }
export function NguLieuBlock({ nl, thuTu, gon }: { nl: { ma_ngu_lieu: string; loai: string; tieu_de: string | null; noi_dung: string; anh: string | null; am_thanh?: string | null; transcript?: string | null }; thuTu?: number | null; gon?: boolean }) {
  return (
    <div className="mb-2 rounded-lg border border-sky-200 bg-sky-50/40 p-3">
      <div className="mb-1.5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-sky-700">
        {LOAI_NGU_LIEU[nl.loai] ?? nl.loai} <code className="font-normal normal-case text-sky-500">{nl.ma_ngu_lieu}</code>
        {thuTu ? <span className="font-normal normal-case text-slate-500">· chỗ trống / câu số {thuTu}</span> : null}
      </div>
      {nl.tieu_de && <div className="mb-1 text-[14px] font-semibold text-slate-800"><TextAnh>{nl.tieu_de}</TextAnh></div>}
      {nl.anh && <img src={nl.anh} alt={LOAI_NGU_LIEU[nl.loai] ?? 'ngữ liệu'} className="mb-2 max-h-48 w-auto rounded-md border border-slate-200 bg-white" />}
      {nl.noi_dung && (
        <div className={`text-[14px] leading-relaxed text-slate-700 ${gon ? 'max-h-48 overflow-auto' : ''}`}><TextAnh>{nl.noi_dung}</TextAnh></div>
      )}
      {nl.am_thanh && <audio controls src={nl.am_thanh} className="mt-2 h-8 w-full" />}
    </div>
  )
}

// ── spec-format-noidung.md — 6 khung lý thuyết (định lý/định nghĩa/chú ý/phương pháp/ví dụ/nhận xét) ──
// 1 NGUỒN CSS DÙNG CHUNG cho cả preview màn hình (LyThuyetModal, src/screens/kho/BanDo.tsx — tự inject
// qua <style>) VÀ PDF (LyThuyetBody, src/screens/tailieu/PrintView.tsx — nối vào chuỗi CSS paged.js) —
// để preview lúc soạn và bản in ra giống hệt nhau, đúng hướng CEO chốt 22/09. `break-inside:avoid` TUYỆT
// ĐỐI trên mọi khung (khác .pv-blk lý thuyết thường — cái đó CHO PHÉP xé để né mồ côi cuối trang; khung
// ở đây thà đẩy nguyên sang trang sau còn hơn vỡ giữa chừng, xem PrintView.tsx).
export const LT_CORE_CSS = `
.pv-lt-tag{font-size:12px;font-weight:800;letter-spacing:.04em}
.pv-lt-dinhnghia{border-left:5px solid #c89b52;background:#fdf9f1;padding:8px 14px 8px 18px;margin:14px 0;break-inside:avoid}
.pv-lt-dinhnghia .pv-lt-tag{color:#c89b52;display:block;margin-bottom:6px}
.pv-lt-dinhly{position:relative;border:2px solid #7c5cbf;background:#f6f2fb;border-radius:14px;padding:22px 18px 18px;margin:26px 0 20px;font-size:15px;line-height:1.65;break-inside:avoid}
.pv-lt-dinhly .pv-lt-tag{position:absolute;top:-14px;left:18px;background:#7c5cbf;color:#fff;padding:6px 16px;border-radius:8px;font-size:12px;box-shadow:0 3px 6px rgba(124,92,191,.28)}
.pv-lt-tinhchat{position:relative;border:2px solid #2D9CDB;background:#eaf6fd;border-radius:14px;padding:22px 18px 18px;margin:26px 0 20px;font-size:15px;line-height:1.65;break-inside:avoid}
.pv-lt-tinhchat .pv-lt-tag{position:absolute;top:-14px;left:18px;background:#2D9CDB;color:#fff;padding:6px 16px;border-radius:8px;font-size:12px;box-shadow:0 3px 6px rgba(45,156,219,.28)}
.pv-lt-chuy{display:flex;gap:12px;align-items:flex-start;border:2px dashed #c2673f;border-radius:12px;padding:14px 16px;margin:14px 0;background:#fdf6f2;break-inside:avoid}
.pv-lt-chuy .pv-lt-tag{color:#c2673f;display:block;margin-bottom:4px}
.pv-lt-chuy .pv-lt-body{font-weight:700;color:#8a3b1c}
.pv-lt-pp{margin:14px 0;break-inside:avoid}
.pv-lt-pp .pv-lt-tag{color:#525a6e;display:block;margin-bottom:8px}
.pv-lt-pp-row{display:flex;gap:10px}
.pv-lt-pp-num{display:flex;flex-direction:column;align-items:center;flex:0 0 auto}
.pv-lt-pp-circle{width:20px;height:20px;border-radius:50%;background:#525a6e;color:#fff;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;flex:0 0 auto}
.pv-lt-pp-line{width:2px;flex:1;background:#c9c9d6;margin:2px 0}
.pv-lt-pp-txt{padding-bottom:10px;font-size:14px}
.pv-lt-vd-wrap{margin:26px 0 18px;break-inside:avoid}
.pv-lt-vd{position:relative;border:2px solid #b23a72;background:#fbf0f5;border-radius:14px;padding:22px 18px 18px;font-size:15px;line-height:1.65}
.pv-lt-vd .pv-lt-tag{position:absolute;top:-14px;left:18px;background:#b23a72;color:#fff;padding:6px 16px;border-radius:8px;font-size:12px;box-shadow:0 3px 6px rgba(178,58,114,.28)}
.pv-lt-vd-giai{margin-top:8px;padding-left:2px;font-size:14px;color:#3a4356}
.pv-lt-vd-giai-nhan{text-align:center;font-weight:800;text-decoration:underline;text-underline-offset:3px;margin:8px 0 6px;color:#3a4356;break-after:avoid}
.pv-lt-nx{display:flex;gap:12px;margin:14px 0;break-inside:avoid}
.pv-lt-nx-quote{font-size:32px;line-height:.6;color:#2f9e6e;flex:0 0 auto;padding-top:6px}
.pv-lt-nx-body{padding-top:2px}
.pv-lt-nx .pv-lt-tag{color:#2f9e6e;display:block;margin-bottom:3px;font-size:11.5px}
.pv-lt-nx-txt{font-style:italic;color:#2c4b3c}
.pv-lt-bt-header{font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#4c6fff;margin:20px 0 10px;break-after:avoid}
.pv-lt-bt{position:relative;border:2px solid #4c6fff;background:#f5f7ff;border-radius:14px;padding:22px 18px 18px;margin:22px 0 18px;font-size:15px;line-height:1.65;break-inside:avoid}
.pv-lt-bt .pv-lt-tag{position:absolute;top:-14px;left:18px;background:#4c6fff;color:#fff;padding:6px 16px;border-radius:8px;font-size:12px;box-shadow:0 3px 6px rgba(76,111,255,.28)}
`

const LT_TIEU_DE_MAC_DINH: Record<LyThuyetBlock['loai'], string> = {
  text: '', dinh_ly: 'Định lý', dinh_nghia: 'Định nghĩa', tinh_chat: 'Kiến thức cần nhớ', chu_y: 'Chú ý',
  phuong_phap: 'Phương pháp giải', vi_du: 'Ví dụ', nhan_xet: 'Nhận xét', bai_tap: 'Bài tập', nhan_giai: 'Bài giải:',
}

// Render 1 khối ĐÃ có kí hiệu (loai !== 'text'). Khối 'text' (đoạn thường, không kí hiệu) do nơi gọi tự
// render — PDF cần chunk theo dòng để né bug paged.js (xem LyThuyetBody), preview thì không cần.
export function LyThuyetBlockView({ b }: { b: LyThuyetBlock }) {
  const tieuDe = b.tieuDe || LT_TIEU_DE_MAC_DINH[b.loai]
  switch (b.loai) {
    case 'dinh_nghia':
      return <div className="pv-lt-dinhnghia"><span className="pv-lt-tag"><TenCT ten={tieuDe} /></span><MathText>{b.noiDung}</MathText></div>
    case 'dinh_ly':
      return <div className="pv-lt-dinhly"><span className="pv-lt-tag"><TenCT ten={tieuDe} /></span><MathText>{b.noiDung}</MathText></div>
    case 'tinh_chat':
      return <div className="pv-lt-tinhchat"><span className="pv-lt-tag"><TenCT ten={tieuDe} /></span><MathText>{b.noiDung}</MathText></div>
    case 'chu_y':
      return <div className="pv-lt-chuy"><div><span className="pv-lt-tag"><TenCT ten={tieuDe} /></span><div className="pv-lt-body"><MathText>{b.noiDung}</MathText></div></div></div>
    case 'phuong_phap': {
      const buoc = splitPhuongPhapBuoc(b.noiDung)
      return (
        <div className="pv-lt-pp">
          <span className="pv-lt-tag"><TenCT ten={tieuDe} /></span>
          {buoc.map((dong, i) => (
            <div className="pv-lt-pp-row" key={i}>
              <div className="pv-lt-pp-num">
                <div className="pv-lt-pp-circle">{i + 1}</div>
                {i < buoc.length - 1 && <div className="pv-lt-pp-line" />}
              </div>
              <div className="pv-lt-pp-txt"><MathText>{dong}</MathText></div>
            </div>
          ))}
        </div>
      )
    }
    case 'vi_du': {
      const { de, loiGiai } = splitViDu(b.noiDung)
      const { nhan, than } = loiGiai ? splitLoiGiaiLabel(loiGiai) : { nhan: '', than: '' }
      return (
        <div className="pv-lt-vd-wrap">
          <div className="pv-lt-vd"><span className="pv-lt-tag"><TenCT ten={tieuDe} /></span><MathText>{de}</MathText></div>
          {loiGiai && (
            <div className="pv-lt-vd-giai">
              {nhan && <div className="pv-lt-vd-giai-nhan">{nhan}</div>}
              {than && <MathText>{than}</MathText>}
            </div>
          )}
        </div>
      )
    }
    case 'nhan_xet':
      return (
        <div className="pv-lt-nx">
          <div className="pv-lt-nx-quote">&ldquo;</div>
          <div className="pv-lt-nx-body"><span className="pv-lt-tag"><TenCT ten={tieuDe} /></span><div className="pv-lt-nx-txt"><MathText>{b.noiDung}</MathText></div></div>
        </div>
      )
    case 'bai_tap':
      return <div className="pv-lt-bt"><span className="pv-lt-tag"><TenCT ten={tieuDe} /></span><MathText>{b.noiDung}</MathText></div>
    case 'nhan_giai':
      return <div className="pv-lt-vd-giai-nhan">{tieuDe}</div>
    default:
      return null
  }
}

// "BÀI TẬP TỰ LUYỆN" — tiêu đề DÙNG CHUNG, hiện 1 LẦN trước NHÓM các khối bai_tap liên tiếp (CEO chốt
// 26/09: tách khỏi Ví dụ, không đóng khung màu riêng từng câu). Gọi ở cả 3 nơi render — xem lythuyetBlocks.ts.
export function BaiTapHeader() {
  return <div className="pv-lt-bt-header">Bài tập tự luyện</div>
}

// Preview MÀN HÌNH (LyThuyetModal) — không cần chunk theo dòng như bản PDF (không phân trang), nên đoạn
// 'text' render thẳng luôn.
export function LyThuyetBlocksPreview({ text, tuyChon }: { text: string; tuyChon?: TuyChonViDu }) {
  const blocks = parseLyThuyetBlocks(text, tuyChon)
  return <>{blocks.map((b, i) => (
    <Fragment key={i}>
      {laDauNhomBaiTap(blocks, i) && <BaiTapHeader />}
      {b.loai === 'text'
        ? <div className="mb-3 last:mb-0"><MathText>{b.noiDung}</MathText></div>
        : <LyThuyetBlockView b={b} />}
    </Fragment>
  ))}</>
}

export const inp = 'w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20'

// readClipboardImageFile ĐÃ DỜI sang src/lib/clipboard.ts (app OPS cần nó mà không cần katex của file
// này) — re-export giữ nguyên mọi chỗ import cũ.
export { readClipboardImageFile } from '../../lib/clipboard'

// Bậc lớp = ô vuông 1 chữ, MÀU ĐẶC riêng từng bậc (S/A/B/C đều có màu, không xám).
export function BacChip({ bac, size = 'md' }: { bac: string; size?: 'sm' | 'md' }) {
  const tone: Record<string, string> = {
    S: 'bg-violet-600', A: 'bg-blue-600', B: 'bg-teal-600', C: 'bg-amber-600',
  }
  const dim = size === 'sm' ? 'h-5 w-5 text-[11px]' : 'h-8 w-8 text-[15px]'
  return (
    <span className={`inline-flex ${dim} items-center justify-center rounded-lg font-bold text-white shadow-sm ${tone[bac] ?? 'bg-slate-500'}`}
      title={`Bậc ${bac} — từ lớp ${bac} trở lên học`}>
      {bac}
    </span>
  )
}

// Độ khó 1→5 = ramp ẤM (xanh lá → đỏ). Border + chip cùng hệ màu.
export const MUCDO_TONE: Record<number, { border: string; chip: string }> = {
  1: { border: 'border-emerald-300', chip: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  2: { border: 'border-lime-300', chip: 'bg-lime-50 text-lime-700 ring-lime-200' },
  3: { border: 'border-amber-300', chip: 'bg-amber-50 text-amber-700 ring-amber-200' },
  4: { border: 'border-orange-300', chip: 'bg-orange-50 text-orange-700 ring-orange-200' },
  5: { border: 'border-rose-300', chip: 'bg-rose-50 text-rose-700 ring-rose-200' },
}
export const mucDoTone = (m: number | null | undefined) =>
  (m != null && MUCDO_TONE[m]) || { border: 'border-slate-200', chip: 'bg-slate-50 text-slate-600 ring-slate-200' }

export const Code = ({ children }: { children: ReactNode }) => (
  <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[12px] text-slate-600">{children}</span>
)

// ⭐ 17/08 (Thùy): form nhập liệu KHÔNG được đóng khi lỡ tay click ra ngoài (mất data đang gõ) — chỉ đóng
// qua nút ✕ tường minh. Popup XEM/CHỌN (không có ô nhập) thì giữ click-ra-ngoài như cũ, không đụng ở đây.
// ⚠ stopPropagation ở CHÍNH backdrop này, không chỉ hộp trắng bên trong — Shell hay được mở LỒNG bên
// trong 1 popup xem khác (vd DetailBaiToan) mà KHÔNG qua createPortal riêng; React bubble sự kiện theo
// CÂY REACT chứ không theo cây DOM (kể cả khi có portal), nên thiếu dòng này thì click ra ngoài Shell vẫn
// nổi bong bóng lên tới onClick={onClose} của popup cha, đóng nhầm luôn cả 2 lớp.
export function Shell({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-sm" onClick={(e) => e.stopPropagation()}>
      <div className="max-h-[88vh] w-[680px] max-w-[94vw] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-7 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-5 flex items-center gap-3">
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          <button onClick={onClose} className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100">✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="mb-3 block">
      <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wider text-slate-600">{label}</span>
      {children}
    </label>
  )
}

export const Row = ({ children }: { children: ReactNode }) => <div className="flex items-center gap-2">{children}</div>

export function Seg<T extends string | number>({ options, value, onChange, render }: {
  options: T[]; value: T; onChange: (v: T) => void; render?: (o: T) => ReactNode
}) {
  return (
    <div className="flex gap-1.5">
      {options.map((o) => (
        <button key={String(o)} type="button" onClick={() => onChange(o)}
          className={`h-10 flex-1 rounded-lg border text-sm font-semibold transition ${
            value === o
              ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
              : 'border-slate-200 text-slate-600 hover:border-indigo-300 hover:bg-indigo-50/40'
          }`}>{render ? render(o) : o}</button>
      ))}
    </div>
  )
}

export function Ghost({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return <button onClick={onClick} className="shrink-0 rounded-md border border-slate-200 px-2 py-1.5 text-xs text-slate-500 hover:border-indigo-300 hover:text-indigo-700">{children}</button>
}

export function Actions({ onClose, onSave, disabled, saving, label }: { onClose: () => void; onSave: () => void; disabled: boolean; saving: boolean; label: string }) {
  return (
    <div className="mt-5 flex justify-end gap-2">
      <button onClick={onClose} className="rounded-md px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100">Huỷ</button>
      <button onClick={onSave} disabled={disabled} className="rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500 disabled:opacity-40">
        {saving ? 'Đang lưu…' : label}
      </button>
    </div>
  )
}
