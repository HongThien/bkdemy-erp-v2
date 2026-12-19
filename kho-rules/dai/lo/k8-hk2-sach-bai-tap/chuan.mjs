// Sửa cách gõ, không đổi đề: bảng viết bằng array thành bảng kẻ, bỏ dòng tả hình (hình vẽ ở sua.mjs), tên biến gõ ngoài công thức thì đưa vào công thức.
const o = (s) => { const c = s.trim(); if (!c) return ''; if (/\\text/.test(c)) return c.replace(/\\text\{([^{}]*)\}/g, '$1').replace(/\{,\}/g, ',').replace(/\^\\circ/g, '°').replace(/\\([%{}])/g, '$1').replace(/\\[;, ]/g, ' ').trim(); return /^[\d\w\s]*[A-Z]$|^\d+$/.test(c) ? c : `$${c}$` }
const bang = (m, s) => '\n' + s.replace(/\\hline/g, '').split(/\\\\/).map((r) => r.trim()).filter(Boolean).map((r) => '| ' + r.split('&').map(o).join(' | ') + ' |').join('\n') + '\n'
const TU = 'biến cố|tập hợp|điểm|biểu thức|phân thức|đa thức|thành phố|tỉnh|bến|quãng đường|từ|đến|về|và|của|hàm số|giá trị|với|khi|tìm|Tìm|theo|hiệu|tổng|tích|gọn|địa điểm|số|tại|để|lúc|đó|gọi|Gọi|là|mua|là:|trị|thức|kho|đội|kiểu|cách|lại|diễn|tốc|phố'
const ngoai = (s) => s
  .replace(/\((d[₁₂]?)([’']?)\)/g, (m, a, b) => `$(${a.replace('₁', '_1').replace('₂', '_2')}${b ? "'" : ''})$`)
  .replace(/(^|[\s(])([A-Z]) ?\((-?\d+); ?(-?\d+)\)/gm, (m, a, b, c, d) => `${a}$${b}(${c};${d})$`)
  .replace(/([a-zA-Z](?:\([a-z]\))?) ?= ?(−|-)? ?(\d+(?:[.,]\d+)?)/g, (m, a, d, n) => `$${a}=${d ? '-' : ''}${n}$`)
  .replace(/(^|[\s(])([a-z]) ?([<>]) ?(\d+)/gm, (m, a, b, c, d) => `${a}$${b}${c}${d}$`)
  .replace(new RegExp(`(?<=(?:^|[\\s(“"])(?:${TU}) )([xyzmnktSPQMNTABCDE]|AB|BC|[A-Z]\\([a-z]\\))(?=[\\s.,;:)?”"]|$)`, 'g'), '$$$1$$')
// Trong công thức: S.ABC không có khoảng cách, đơn vị là chữ đứng. "6m" chỉ là mét trong bài hình chóp, hình chữ nhật, chỗ khác m là ẩn.
export const trong = (p, chop) => p.replace(/\\cdots|…/g, '...').replace(/\bS\s*\\?\.\s*(?=[A-Z]{3})/g, 'S{.}').replace(/(\d|^)(?:\\[,; ]|\s|~)*(km\/h|m\/s|cm|dm|mm|km|kg)(?![a-z])/g, (m, a, b) => (a ? a + '\\text{ ' : '\\text{') + b + '}').replace(chop ? /(\d|^)(?:\\[,; ]|\s|~)*(m)(?![a-z])/g : /(?!)/g, (m, a, b) => (a ? a + '\\text{ ' : '\\text{') + b + '}')
const gocHinh = (s) => s.replace(/(?:ở |như |trong )?(?:hình vẽ bên|hình bên|hình vẽ dưới đây|hình dưới đây)(?= (?:mô tả|để|biểu|cho|là))/g, 'dưới đây').replace(/^Hình (?:bên|vẽ dưới đây|dưới đây|vẽ)(?= mô tả)/gm, 'Hình dưới đây').replace(/hình vẽ bên|hình bên/g, 'hình dưới đây')
export const chuan = (m, de, coHinh) => {
  let s = de.replace(/\$\\begin\{array\}\{[^}]*\}([\s\S]*?)\\end\{array\}\$/g, bang).replace(/\[Hình:[^\]]*\]/g, '').replace(/(\d)\.(\d{3})(?=\D)/g, '$1$2')
  s = s.split('$').map((p, i) => (i % 2 ? (/chữ nhật/.test(de) ? trong(p, true).replace(/\(m\)/g, '(\\text{m})') : trong(p, /hình chóp/.test(de))) : p.includes('|') ? p : ngoai(p))).join('$')
  s = s.replace(/\$(\d[A-Z]\d?)\$/g, '$1') // tên lớp không phải công thức
  if (!/^\s*\(?[a-h1-9][).]\s/m.test(s) && (s.match(/\$[^$]*\$/g) ?? []).length === 1) s = s.replace(/các (phép tính|phương trình|biểu thức) sau/, '$1 sau')
  if (coHinh) { s = gocHinh(s); if (!s.includes('[[0]]')) { const d = s.split('\n'), k = d.findIndex((x) => /^\(?([a-h]|[1-9])[).]\s/.test(x.trim())); d.splice(k > 0 ? k : d.length, 0, '[[0]]'); s = d.join('\n') } }
  return s
}
