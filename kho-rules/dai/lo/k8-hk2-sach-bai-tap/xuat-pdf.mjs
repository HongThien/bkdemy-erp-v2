// Xuất PDF A4 sách bài tập Đại số 8 học kì 2 (BẢN HỌC SINH: ẩn mã dạng, mã câu, bảng phủ) từ reports/sach-bai-tap-dai-8-hk2.html, khung trang giống sổ tay.
// Chạy từ gốc repo: node kho-rules/dai/lo/k8-hk2-sach-bai-tap/xuat-pdf.mjs [tên file ra trong reports/]
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'

const dich = join('reports', process.argv[2] ?? 'Sach-bai-tap-Dai-so-8-hoc-ki-2.pdf'), tenPhan = []
let h = readFileSync('reports/sach-bai-tap-dai-8-hk2.html', 'utf8')
// Dạng chưa có bài: có câu nhiều ý ở dạng sau ⇒ giữ tiêu đề, in một dòng chỉ chỗ; đề Hà Nội chưa có câu nào ⇒ bỏ tiêu đề (bản duyệt vẫn ghi đủ).
h = h.replace(/<h4 class="dang"(?:(?!<h4|<article)[\s\S])*?<p class="ghi">Đề Hà Nội chưa có câu nào[^<]*<\/p>/g, '').replace(/<p class="ghi">Đề Hà Nội không hỏi riêng; dạng này nằm trong ([^<]*?)\.?<\/p>/g, '<p class="chi-cho">Luyện dạng này ở $1.</p>')
// Mục lục: Phần → nhóm → dạng, kèm số bài, số trang do xuatPdf điền (id phải có dạng m<số>).
let n = 0, ml = ''
const bai = (doan) => { const l = [...doan.matchAll(/class="so">Bài (\d+)\./g)].map((x) => +x[1]); return l.length ? `<em>Bài ${l[0]}${l.length > 1 ? ' – ' + l.at(-1) : ''}</em>` : '' }
const cap = { h1: 0, h3: 1, h4: 2 }, moc = [...h.matchAll(/<(h[134]) class="(phan|muc|muc th|dang)" id="[^"]+">([\s\S]*?)<\/\1>/g)]
moc.forEach((m, i) => {
  const ke = moc.slice(i + 1).find((x) => cap[x[1]] <= cap[m[1]]), b = bai(h.slice(m.index, ke?.index)), [, so, ten] = m[3].match(/^<span>([\s\S]*?)<\/span><b>([\s\S]*)<\/b>$/), id = 'm' + ++n, u = `<u data-trang="${id}"></u></a>`
  const mau = h.slice(0, m.index).match(/<section style="--m:([^"]+)">(?![\s\S]*<section)/)[1]
  if (m[1] === 'h1') { tenPhan.push(ten.charAt(0) + ten.slice(1).toLowerCase()); ml += `${n > 1 ? '</ol></div>' : ''}<div class="ml-phan"><a href="#${id}" class="ml-mau" style="--m:${mau}">${so}. ${ten}${u}<ol>` }
  else ml += `<li class="${m[1] === 'h3' ? 'ml-nhom' : 'ml-dang'}"><a href="#${id}"><i>${m[2] === 'muc th' ? '' : so + '.'}</i><span>${ten}${b}</span>${u}</li>`
})
n = 0; h = h.replace(/<(h[134]) class="(phan|muc|muc th|dang)" id="[^"]+">/g, (m, t, c) => `<${t} class="${c}" id="m${++n}">`)
h = h.replace(/<h1 class="bia">[\s\S]*?(?=<section )/, () => `<nav class="muc-luc"><b>MỤC LỤC</b><div class="ml-cot">${ml}</ol></div></div></nav>`).replace('<body>', '<body class="hs">').replace(/@page\{[^{}]*(\{[^{}]*\}[^{}]*)?\}/, '')
const tam = mkdtempSync(join(tmpdir(), 'sach8-'))
writeFileSync(join(tam, 'in.html'), h)
try {
  await xuatPdf({
    nguon: join(tam, 'in.html'), dich, mocCuoi: true, dauTrang: 'SÁCH BÀI TẬP ĐẠI SỐ 8  ·  HỌC KÌ 2', nhanPhan: 'Sách bài tập', tenPhan,
    cssThem: `body{line-height:1.5}.bd svg[viewBox^="0 0.0 "]{max-width:192px!important;margin:0 auto!important}.muc-luc>b{display:block}.bd svg{max-width:350px!important;margin:3px auto!important}.bd svg[viewBox="0 0 220 220"]{max-width:150px!important}.bd svg[viewBox^="0 0 440"]{max-width:290px!important}.bd{margin:2px 0}.sl td{padding:3px 9px;min-width:36px}.kb{padding-right:2px}.kb{margin:5px 0}.muc-luc ol{list-style:none;margin:0;padding:0}.ml-phan{break-inside:auto}.ml-phan>a{break-after:avoid}.ml-phan li{break-inside:avoid}
.ml-phan li a{display:flex;gap:6px;color:#22303f;text-decoration:none}.ml-phan li i{flex:none;font-style:normal;font-weight:bold;color:#1f5f8b;min-width:2.3em}.ml-phan li u{flex:none;text-decoration:none;color:#5b6b7b;margin-left:auto;padding-left:8px}.ml-phan li em{color:#6b7785;font-size:9pt;margin-left:8px;white-space:nowrap}
.ml-nhom>a{font-weight:bold}.ml-dang>a{margin-left:14px}.ml-phan>a.ml-mau{color:#fff;background:var(--m);border:0;border-radius:5px;padding:4px 10px;margin:4px 0 6px;text-decoration:none}.ml-phan>a.ml-mau u{color:#fff}
h3.muc{font-family:"Times New Roman",serif;font-size:15pt;color:var(--m);margin-top:8mm}h4.dang{margin:6mm 0 3mm;break-after:avoid;font-size:13.5pt}h3.muc+h4.dang,h3.muc+.phu-dang+h4.dang{margin-top:3mm}.bai{margin:0 0 5mm}.chi-cho{font-style:italic;color:#5b6b7b;margin:0 0 4mm}h1.phan{display:none}`,
  })
} finally { rmSync(tam, { recursive: true, force: true }) }

// Soát: trang đích của từng dòng mục lục phải bằng số in; đủ mọi bài, đúng thứ tự.
const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs')
const pdf = await getDocument({ data: new Uint8Array(readFileSync(dich)), verbosity: 0 }).promise
let dung = 0, sai = 0, ma = 0; const so = []
for (let i = 1; i <= pdf.numPages; i++) {
  const tr = await pdf.getPage(i), chu = (await tr.getTextContent()).items, sl = chu.filter((x) => /^\d{1,3}$/.test(x.str.trim())), chuoi = chu.map((x) => x.str).join('')
  if (chuoi.includes('MỤC LỤC') || !so.length) for (const a of (await tr.getAnnotations()).filter((a) => a.subtype === 'Link' && a.dest)) {
    const d = typeof a.dest === 'string' ? await pdf.getDestination(a.dest) : a.dest, that = (await pdf.getPageIndex(d[0])) + 1
    const s = sl.filter((x) => x.transform[4] > a.rect[0] && x.transform[4] < a.rect[2] + 2 && x.transform[5] >= a.rect[1] - 2 && x.transform[5] <= a.rect[3] + 2).sort((x, y) => x.transform[4] - y.transform[4]).at(-1)
    if (s && +s.str === that) dung++; else { sai++; console.log('⚠ mục lục ghi', s?.str, 'nhưng thật ở trang', that) }
  }
  so.push(...[...chuoi.matchAll(/Bài (\d+)\. *\(/g)].map((x) => +x[1])); if (/T108000|HHC\d/.test(chuoi)) ma++
}
const tong = [...h.matchAll(/<article class="bai"/g)].length, lech = so.findIndex((x, i) => x !== i + 1)
console.log(`Soát: mục lục ${dung} dòng đúng trang, ${sai} sai · ${so.length}/${tong} bài${lech < 0 ? ', đúng thứ tự' : ', LỆCH từ bài thứ ' + (lech + 1)} · ${ma} trang lộ mã câu · ${pdf.numPages} trang`)
if (sai || !dung || so.length !== tong || lech >= 0 || ma) process.exit(1)
