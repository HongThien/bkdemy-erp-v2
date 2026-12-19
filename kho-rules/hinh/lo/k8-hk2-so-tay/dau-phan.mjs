// Tiêu đề Phần nổi bật (Thùy 19/12: "mỗi phần có đề mục và header nổi bật"): dải màu chiếm cả bề ngang, mỗi Phần một màu, tiêu đề mục con cùng màu với Phần.
// dauPhan(html) chạy sau khi dựng: <h1>PHẦN n. TÊN</h1> → dải màu; h3 sau nó và dòng Phần trong mục lục nhận cùng màu.
const MAU = { 1: '#2f7d5b', 2: '#1f6fa8', 3: '#a03468', 4: '#b8650f', cuoi: '#5b4a8a' }, MO_HINH = '#1f3a5f'
export const dauPhan = (html) => {
  const n = [...html.matchAll(/<h1[^>]*>PHẦN (\d+)\./g)].map((m) => +m[1]), het = Math.max(...n), mau = (k) => MAU[k] ?? (k === het ? MAU.cuoi : MO_HINH), id = {}; let c = null
  const ra = html.replace(/<h1( id="[^"]*")?>PHẦN (\d+)\. ([\s\S]*?)<\/h1>|<h3( id="[^"]*")?( class="[^"]*")?>([\s\S]*?)<\/h3>/g, (m, i1, so, ten, i3, lop, t3) => {
    if (so) { c = mau(+so); if (i1) id[i1.match(/"([^"]*)"/)[1]] = [c, so, ten]; return `<h1${i1 ?? ''} class="phan" style="--m:${c}"><span>PHẦN ${so}</span><b>${ten}</b></h1>` }
    const s = t3.match(/^(\d+\.\d+)\.\s+([\s\S]*)$/); if (!c || !s) return m
    return `<h3${i3 ?? ''} class="muc" style="--m:${c}"><span>${s[1]}</span><b>${s[2]}</b></h3>` })
  return ra.replace(/<a href="#([^"]+)">PHẦN /g, (m, i) => (id[i] ? `<a href="#${i}" class="ml-mau" style="--m:${id[i][0]}">PHẦN ` : m))
}
export const CSS_PHAN = `h1.phan{display:flex;align-items:center;gap:18px;text-align:left;background:var(--m);color:#fff;border:0;border-radius:10px;padding:16px 22px;margin:64px 0 22px;font-size:25px;line-height:1.3;break-after:avoid;page-break-after:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1.phan span{flex:none;font-size:16px;font-weight:bold;letter-spacing:1px;background:#fff;color:var(--m);border-radius:6px;padding:5px 12px}h1.phan b{font-weight:bold;letter-spacing:.3px}
h3.muc{display:flex;align-items:center;gap:12px;color:var(--m);font-size:21px;border-bottom:2px solid var(--m);padding-bottom:6px;margin:38px 0 14px;break-after:avoid;page-break-after:avoid}
h3.muc span{flex:none;background:var(--m);color:#fff;border-radius:6px;padding:2px 10px;font-size:17px;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.ml-phan>a.ml-mau{color:#fff;background:var(--m);border:0;border-radius:5px;padding:4px 10px;margin:4px 0 6px;-webkit-print-color-adjust:exact;print-color-adjust:exact}.ml-phan>a.ml-mau:hover{color:#fff;opacity:.88}.ml-phan>a.ml-mau u{color:#fff}
@media screen and (max-width:640px){h1.phan{display:block;font-size:20px;padding:14px 16px;margin-top:48px}h1.phan span{display:inline-block;font-size:13px;margin-bottom:8px}h1.phan b{display:block}h3.muc{font-size:18px;align-items:flex-start}h3.muc span{font-size:15px}}
@media print{h1.phan{break-before:page;page-break-before:always;margin-top:0}}`
