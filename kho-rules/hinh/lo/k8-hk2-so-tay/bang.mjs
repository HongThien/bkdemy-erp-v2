// Bảng hai cột trong khung lý thuyết: cột trái HÌNH, cột phải chữ (Thùy 19/12: phần tứ giác; dùng luôn cho ba mục "đề hỏi thẳng hàng / vuông góc / song song").
// Nguồn .md:  @@ <mã hình> | <tên dòng>   rồi các dòng:  "= a, b, c" (lưới không viền, in đậm) · "Nhãn :: chữ" · chữ thường;  kết thúc bảng bằng một dòng "@@" trơn.
// bang(md, chu) chạy TRƯỚC khi đổi công thức → mỗi dòng bảng thành một dòng có dấu riêng; veBang(html, HINH) chạy sau khi dựng → đổi thành <table>.
const [DAU, TEN, LU, NH, GI, CHU, HET] = ['\uE010', '\uE011', '\uE012', '\uE013', '\uE014', '\uE015', '\uE016']
export const hangBang = (md) => { // [{ id, ten, dong: [] }]
  const ra = []; let h = null
  for (const l of md.split('\n')) { if (/^@@/.test(l)) { const m = l.match(/^@@ ([a-z]+-\d+) \| (.+)$/); h = m ? { id: m[1], ten: m[2], dong: [] } : null; if (h) ra.push(h) } else if (h && l.trim()) h.dong.push(l) }
  return ra
}
export const MA = new Set()
export const bang = (md, chu) => md.replace(/^@@ [\s\S]*?^@@$/gm, (kh) => {
  const dau = kh.match(/^@@ ([^|\n-]+) \| (.+)$/m)
  return [`${DAU}${dau[1]}${TEN}${dau[2]}${HET}`, ...hangBang(kh).map((h) => { MA.add(h.id)
    return `${DAU}${h.id}${TEN}${chu(h.ten)}${h.dong.map((l) => {
      if (l.startsWith('= ')) return l.slice(2).split(', ').map((x) => LU + chu(x)).join('')
      const [a, b] = l.split(' :: '); if (b == null) return CHU + chu(l)
      return a === 'Viết' ? b.split(/ (?=⇒ )/).map((x, i) => (i ? CHU + x.split(', ').map(chu).join(', ') : NH + a + GI + chu(b.split(/ (?=⇒ )/)[0]))).join('') : NH + a + GI + chu(b)
    }).join('')}${HET}` })].join('\n')
})
export const veBang = (html, HINH) => html.replace(new RegExp(`(?:<p>${DAU}[^${HET}]*${HET}</p>)+`, 'g'), (t) => '<table class="bang">' + [...t.matchAll(new RegExp(`${DAU}([^${TEN}]*)${TEN}([^${HET}]*)${HET}`, 'g'))].map(([, id, nd], i) => {
  if (!i) return `<tr><th>${id}</th><th>${nd}</th></tr>`
  const k = nd.split(new RegExp(`(?=[${LU}${NH}${CHU}])`)), dong = [`<div class="b-ten">${k[0]}</div>`]; let lu = []
  const xa = () => { if (lu.length) { dong.push(`<div class="b-luoi">${lu.map((x) => `<b>${x}</b>`).join('')}</div>`); lu = [] } }
  for (const x of k.slice(1)) { if (x[0] === LU) { lu.push(x.slice(1)); continue } xa(); if (x[0] === NH) { const [a, b] = x.slice(1).split(GI); dong.push(`<div class="b-nh b-${{ 'Khi đề có': 'khi', Viết: 'viet', Câu: 'cau' }[a] ?? 'x'}"><i>${a}</i><span>${b}</span></div>`) } else dong.push(`<div class="b-chu">${x.slice(1)}</div>`) } xa()
  return `<tr><td class="b-hinh">${HINH[id]}</td><td>${dong.join('')}</td></tr>`
}).join('') + '</table>')
export const CSS_BANG = `table.bang{width:100%;border-collapse:collapse;margin:4px 0 6px}.bang th{text-align:left;font-size:.92em;color:#1f5f8b;padding:2px 10px 6px;border-bottom:1.5px solid #9cc4e0}
.bang td{vertical-align:middle;padding:10px;border-bottom:1px solid #cfe1ee}.bang tr:last-child td{border-bottom:0}.bang tr{break-inside:avoid;page-break-inside:avoid}.bang .b-hinh{width:31%;padding:8px 14px 8px 4px}.b-hinh svg{display:block;width:100%;height:auto;max-height:165px}
.b-ten{font-weight:bold;color:#1f3a5f;margin-bottom:5px}.b-luoi{display:grid;grid-template-columns:repeat(2,max-content);gap:9px 44px;margin:6px 0 2px}.b-luoi b,.b-luoi .katex *{font-weight:bold}
.b-nh{display:flex;gap:10px;margin:4px 0}.b-nh i{flex:none;width:72px;font-style:normal;color:#5b6b7b;font-size:.92em;padding-top:1px}.b-chu{margin:5px 0}.b-viet~.b-chu{margin:5px 0 5px 82px}.b-viet span,.b-viet~.b-chu{font-weight:bold}.b-viet .katex *,.b-viet~.b-chu .katex *{font-weight:bold}.b-viet .frac-line{border-bottom-width:.07em!important}.b-viet span{padding-bottom:2px}.b-cau span{color:#8a2f5c}
@media screen and (max-width:640px){.bang,.bang tbody,.bang tr,.bang td{display:block;width:auto}.bang tr:first-child{display:none}.bang td{padding:6px 0}.bang .b-hinh{width:72%;margin:6px auto 0;border:0;padding:0}.b-luoi{column-gap:18px}.b-nh{display:block}.b-nh i{display:block;width:auto}.b-viet~.b-chu{margin-left:0}}`
