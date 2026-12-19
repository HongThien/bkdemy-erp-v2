// Xuất PDF A4 sổ tay dạng bài và sách bài tập theo dạng bài Hình 8 học kì 2 (dựng trước bằng xem.mjs, sach-xem.mjs), rồi soát mục lục và số bài trên bản in thật.
// Từ gốc repo: node kho-rules/hinh/lo/k8-hk2-dang-bai/xuat-pdf.mjs [so-tay|sach]
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'
import { PHAN } from './dang.mjs'
const tenPhan = PHAN.map((p) => p[0]), chi = process.argv[2]; let hong = 0
const CHUNG = `.muc-luc ol{list-style:none;margin:0;padding:0}.ml-phan{break-inside:auto;margin:0 0 4mm}.ml-phan>a{break-after:avoid}.ml-phan li{break-inside:avoid}.ml-phan li a{display:flex;gap:6px;color:#22303f;text-decoration:none}.ml-phan li i{flex:none;font-style:normal;font-weight:bold;color:#1f5f8b;min-width:2.3em}.ml-phan li em{color:#6b7785;font-size:9pt;margin-left:8px;white-space:nowrap}.ml-phan>a.ml-mau{color:#fff;background:var(--m);border:0;border-radius:5px;padding:4px 10px;margin:4px 0 5px;text-decoration:none}.ml-phan>a.ml-mau u{color:#fff}`
// Soát trên bản in: trang đích của mỗi dòng mục lục phải bằng số in cạnh nó; trả về số bài đọc được theo thứ tự
const soat = async (dich) => {
  const pdf = await getDocument({ data: new Uint8Array(readFileSync(dich)), verbosity: 0 }).promise, bai = []; let dung = 0, sai = 0, ngan = []
  for (let i = 1; i <= pdf.numPages; i++) {
    const tr = await pdf.getPage(i), chu = (await tr.getTextContent()).items, chuoi = chu.map((x) => x.str).join(''), so = chu.filter((x) => /^\d{1,3}$/.test(x.str.trim()))
    if (i <= 4) for (const a of (await tr.getAnnotations()).filter((a) => a.subtype === 'Link' && a.dest)) {
      const d = typeof a.dest === 'string' ? await pdf.getDestination(a.dest) : a.dest, that = (await pdf.getPageIndex(d[0])) + 1
      const s = so.filter((x) => x.transform[4] > a.rect[0] && x.transform[4] < a.rect[2] + 2 && x.transform[5] >= a.rect[1] - 2 && x.transform[5] <= a.rect[3] + 2).sort((x, y) => x.transform[4] - y.transform[4]).at(-1)
      if (!s) continue; if (+s.str === that) dung++; else { sai++; console.log('⚠ mục lục ghi', s.str, 'nhưng thật ở trang', that) }
    }
    bai.push(...[...chuoi.matchAll(/Bài (\d+)\. *\(/g)].map((x) => +x[1])); if (chuoi.length < 260) ngan.push(i)
  }
  if (sai || !dung) hong++
  console.log(`Soát ${dich}: mục lục ${dung} dòng đúng trang, ${sai} sai · ${pdf.numPages} trang${ngan.length ? ' · trang ít chữ: ' + ngan.join(', ') : ''}`); return bai
}
if (chi !== 'sach') {
  const dich = 'reports/So-tay-dang-bai-Hinh-8-hoc-ki-2.pdf'
  await xuatPdf({ nguon: 'reports/so-tay-dang-bai-hinh-8-hk2.html', dich, mocCuoi: true, dauTrang: 'SỔ TAY DẠNG BÀI HÌNH 8  ·  HỌC KÌ 2', nhanPhan: 'Sổ tay dạng bài', tenPhan,
    cssThem: `${CHUNG}.mh.dau{margin-top:9mm}body{line-height:1.5}p{margin:4px 0}.khoi{margin:3.5mm 0 2mm;padding:2.5mm 12px 5px}h3.muc{font-family:"Times New Roman",serif;font-size:14pt;margin:8mm 0 3mm}.loi-giai p{line-height:1.6;break-inside:avoid}.hinh-phai svg{max-height:270px}p.ket{break-before:avoid}.cau{margin-bottom:6mm}.loi-giai p:has(.mfrac){margin-top:0;padding-top:8px}` })
  await soat(dich)
}
if (chi !== 'so-tay') {
  const dich = 'reports/Sach-bai-tap-dang-bai-Hinh-8-hoc-ki-2.pdf'; let h = readFileSync('reports/sach-bai-tap-dang-bai-hinh-8-hk2.html', 'utf8'), n = 0, ml = '', mau = ''
  const bai = (d) => { const l = [...d.matchAll(/class="so">Bài (\d+)\./g)].map((x) => x[1]); return l.length ? `<em>Bài ${[...new Set([l[0], l.at(-1)])].join(' – ')}</em>` : '' }
  const RE = /<(h1|h4|h2) class="(phan|dang|cuoi)" id="([^"]+)">([\s\S]*?)<\/\1>/g, moc = [...h.matchAll(RE)]
  moc.forEach((m, i) => {
    const id = 'm' + ++n, u = `<u data-trang="${id}"></u></a>`, [, so, ten] = m[4].match(/^<span>([\s\S]*?)<\/span><b>([\s\S]*)<\/b>$/) ?? [, '', m[4]]
    if (m[1] === 'h4') ml += `<li><a href="#${id}"><i>${so}.</i><span>${ten}${bai(h.slice(m.index, moc[i + 1]?.index))}</span>${u}</li>`
    else { mau = [...h.slice(0, m.index).matchAll(/<section style="--m:([^"]+)">/g)].at(-1)[1]; ml += `${i ? '</ol></div>' : ''}<div class="ml-phan"><a href="#${id}" class="ml-mau" style="--m:${mau}">${so ? so + '. ' : ''}${ten}${u}<ol>` }
  })
  n = 0; h = h.replace(RE, (_, t, c, id, r) => `<${t} class="${c}" id="m${++n}">${r}</${t}>`)
  const dung = h.match(/<div class="cd">[\s\S]*?<\/div>/)[0]
  h = h.replace(/<h1 class="bia">[\s\S]*?(?=<section )/, () => `<nav class="muc-luc"><b>MỤC LỤC</b><div class="ml-cot">${ml}</ol></div></div>${dung}</nav>`)
  const tam = mkdtempSync(join(tmpdir(), 'hinh8-')); writeFileSync(join(tam, 'in.html'), h)
  try {
    await xuatPdf({ nguon: join(tam, 'in.html'), dich, mocCuoi: true, dauTrang: 'SÁCH BÀI TẬP DẠNG BÀI HÌNH 8  ·  HỌC KÌ 2', nhanPhan: 'Sách bài tập', tenPhan,
      cssThem: `${CHUNG}body{line-height:1.5}.muc-luc>b{display:block}h4.dang{font-size:13.5pt;margin:7mm 0 3.5mm}.bai{margin:0 0 5.5mm}.so{font-size:12pt}.ng,.h,.hinh figcaption{font-size:10pt}h2.cuoi{break-before:page;margin:0 0 6mm;font-size:17pt;border-radius:3mm}.hinh{display:block;font-size:0;break-inside:auto;break-after:auto}.hinh figure{display:inline-block;width:31.5%;margin:0 2.7% 5mm 0;vertical-align:top}.hinh figure:nth-child(3n){margin-right:0}.hinh svg{height:150px;max-height:none}.hinh figure.cao svg{height:215px}.hinh figure{margin-bottom:4mm}` })
  } finally { rmSync(tam, { recursive: true, force: true }) }
  const so = await soat(dich), tong = [...h.matchAll(/<article class="bai"/g)].length, lech = so.findIndex((x, i) => x !== i + 1)
  console.log(`${so.length}/${tong} bài${lech < 0 ? ', đúng thứ tự' : ', LỆCH từ bài thứ ' + (lech + 1)}`); if (so.length !== tong || lech >= 0) hong++
}
process.exitCode = hong ? 1 : 0
