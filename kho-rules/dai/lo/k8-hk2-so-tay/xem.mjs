// Dựng SỔ TAY ĐẠI SỐ 8 HỌC KÌ 2 (spec-so-tay-kien-thuc.md §2b), đủ 5 chủ đề. Chỉ đọc file, không đụng DB.
// Chạy từ gốc repo: node kho-rules/dai/lo/k8-hk2-so-tay/xem.mjs → reports/so-tay-dai-8-hk2.html. Thử đáp số trước: node …/thu.mjs
// Ký hiệu riêng của nguồn .md: "#### 1.1.1. Tên" = dạng (tên nguyên văn bản đồ) · "> …" = dấu hiệu nhận ra · "@nguồn <mã>" = trường, năm của câu (4 số cuối của mã T108000000…, hoặc mã đầy đủ; "-" = ví dụ tự soạn) · "{mã}" = số thứ tự của câu có mã đó
// "## Tên" = chuyên đề · dòng riêng "[[H:ten]]" = hình trong hinh.mjs.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'
import { HINH } from './hinh.mjs'
import { dauPhan, CSS_PHAN } from '../../../hinh/lo/k8-hk2-so-tay/dau-phan.mjs'
const DAY = dirname(fileURLToPath(import.meta.url)), doc = (f) => JSON.parse(readFileSync(join(DAY, f), 'utf8'))
const CAU = new Map(doc('../k8-hk2-loc-trung/cau-loc.json').map((c) => [c.ma_cau, c])), DE = new Map(doc('../k8-hk2-ban-do/sach.json').de.map((d) => [d.de, d]))
const noiRa = (so) => {
  if (so === '-') return 'Ví dụ'
  const hop = CAU.get(so) ? [CAU.get(so)] : /^\d{4}$/.test(so) ? [...CAU.values()].filter((x) => x.ma_cau.startsWith('T1') && x.ma_cau.endsWith(so)) : [], c = hop.length === 1 ? hop[0] : null; if (!c) throw new Error('không có câu ' + so)
  const d = c.de_thi.map((x) => DE.get(x)).filter(Boolean).sort((a, b) => a.loai.startsWith('dc') - b.loai.startsWith('dc'))[0]
  const truong = d.ten.split(' — ').pop().replace(/^Đề .*? trường /, '').replace(/ – Hà Nội$/, '').replace('Bình Khiêm', 'Bỉnh Khiêm').replace(/\s*\(.*?\)/g, '').replace(/, (quận|phường|Long Biên|Hà Nội|Phòng).*$/, '').replace(/^Trường (?=THCS|THPT)/, '').trim()
  return `${truong} — ${d.loai.startsWith('dc') ? 'đề cương' : 'đề'} ${d.loai.endsWith('gk2') ? 'giữa' : 'cuối'} kì 2, ${d.ten.match(/(20\d\d)\s*[-–]\s*(20\d\d)/).slice(1).join(' – ')}`
}
const nguon = (tho) => {
  const s = tho.replace(/\r\n/g, '\n')
  const stt = {}; let n = 0
  for (const m of s.matchAll(/^##VD\n@nguồn (\S+)/gm)) { n++; stt[m[1]] ??= n }
  return s.replace(/\$\\begin\{array\}/g, () => '$\\def\\arraystretch{1.45}\\begin{array}').replace(/^## ([^\n]+)$/gm, '### [CĐ] $1').replace(/^#### /gm, '### ').replace(/^> (.*)$/gm, '##NX Dấu hiệu nhận ra\n$1')
    .replace(/\{(\d{4})\}/g, (m, k) => (stt[k] ? stt[k] : m))
    .replace(/^##VD\n@nguồn (\S+)\n/gm, (m, k) => `##VD\n[[${noiRa(k)}]]\n`)
}
const FILE = ['p1-phan-thuc.md', 'p2a-phuong-trinh.md', 'p2b-ham-so.md', 'p3-xac-suat.md', 'p4-hinh-chop.md', 'p5-du-lieu.md']
dungSoTay({ thuMuc: DAY, nguon: FILE, suaNguon: (...p) => nguon(p.join('\n\n')), ra: 'so-tay-dai-8-hk2.html', canh: 'so-tay-dai-8-hk2.html', title: 'Sổ tay Đại số 8 học kì 2', biaTieuDe: 'SỔ TAY ĐẠI SỐ 8 — HỌC KÌ 2', biaPhu: 'Toán 8 · Phân thức · Phương trình và hàm số bậc nhất · Xác suất · Hình chóp · Dữ liệu và biểu đồ', mucLuc: true })
const CSS = `${CSS_PHAN}
/* Tên dạng nằm trong card bo tròn, cùng màu với Phần (Thùy 19/12) */
h3.dang{display:flex;align-items:center;gap:12px;font-size:18.5px;line-height:1.35;color:#1f3a5f;background:color-mix(in srgb,var(--m) 10%,#fff);border:1.5px solid color-mix(in srgb,var(--m) 45%,#fff);border-radius:14px;padding:9px 16px 9px 10px;margin:38px 0 10px;break-after:avoid;page-break-after:avoid;break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h3.dang>span:first-child{flex:none;background:var(--m);color:#fff;border-radius:9px;padding:3px 11px;font-size:16px;-webkit-print-color-adjust:exact;print-color-adjust:exact}h3.dang>b{font-weight:bold;min-width:0}
h2.chuyen-de{display:flex;align-items:center;gap:14px;margin:46px 0 6px;font-size:21px;line-height:1.35;color:var(--m);break-after:avoid;page-break-after:avoid}h2.chuyen-de:after{content:"";flex:1;height:2px;background:color-mix(in srgb,var(--m) 45%,#fff)}h2.chuyen-de small{font-size:13px;font-weight:bold;letter-spacing:.08em;text-transform:uppercase;color:#fff;background:var(--m);border-radius:999px;padding:3px 12px;flex:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.bieu-do{break-inside:avoid;page-break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.khoi.vd .bieu-do svg{max-width:var(--rong,470px)}.loi-giai>:last-child{break-before:avoid;page-break-before:avoid}p.dau-hieu{break-inside:avoid;page-break-inside:avoid}
p.noi-ra{font:italic 13.5px/1.4 "Times New Roman",serif;color:#6b7785;margin:0 0 2px}
.kh{gap:12px 22px}.kh>span{min-width:0}ul.gach li{margin:9px 0 3px;padding-bottom:6px}.khoi p,.khoi li,.loi-giai p{padding-bottom:6px;margin-bottom:-2px}.loi-giai p{margin-top:8px}.khoi.pp li{margin:3px 0}
li.ml-cd{list-style:none;margin:12px 0 2px;font-style:italic}li.ml-cd>a{color:#6b4a12}li.ml-nhom>a{font-weight:bold}li.ml-dang>a{margin-left:14px}
p.dau-hieu{margin:8px 0 10px;padding-bottom:6px;break-after:avoid;page-break-after:avoid}p.dau-hieu b{color:#1fa58c}
.cau>.khoi.vd,.loi-giai>p:first-child{break-after:avoid;page-break-after:avoid}
@media screen and (max-width:640px){.kh{grid-template-columns:1fr;gap:2px}.kh>span:nth-child(even){margin-bottom:10px}}`
for (const f of [join(DAY, 'so-tay-dai-8-hk2.html'), join(DAY, '../../../../reports/so-tay-dai-8-hk2.html')]) {
  let mau = '#2f7d5b'
  const h = dauPhan(readFileSync(f, 'utf8')).replace(/<h1[^>]*style="--m:([^"]+)"|<h3( id="[^"]*")>(\d+\.\d+\.\d+)\.\s+([\s\S]*?)<\/h3>|<h3( id="[^"]*")>\[CĐ\] ([\s\S]*?)<\/h3>/g, (m, c, id, so, ten, id2, cd) => (c ? ((mau = c), m) : cd ? `<h2${id2} class="chuyen-de" style="--m:${mau}"><small>Chuyên đề</small><b>${cd}</b></h2>` : `<h3${id} class="dang" style="--m:${mau}"><span>${so}</span><b>${ten}</b></h3>`)).replace(/<p(?: class="thieu")?>\[\[H:([a-z0-9-]+)\]\]<\/p>/g, (m, k) => { if (!HINH[k]) throw new Error('không có hình ' + k); return `<div class="bieu-do">${HINH[k]}</div>` }).replace(/<p>\[\[([^\]]+)\]\]<\/p>/g, '<p class="noi-ra">$1</p>').replace(/<li>(?=<a href="#m\d+"><i>(\d+\.)+<\/i>)/g, (m, a, i, t) => `<li class="ml-${/^<li><a[^>]*><i>\d+\.\d+\.<\/i>/.test(t.slice(i, i + 80)) ? 'nhom' : 'dang'}">`).replace(/<div class="khoi nx"><span class="tag">Dấu hiệu nhận ra<\/span><p>([\s\S]*?)<\/p><\/div>/g, '<p class="dau-hieu"><b>Dấu hiệu nhận ra:</b> $1</p>').replace(/<p>(?=Vậy )/g, '<p class="ket">').replace(/<li(?: class="[^"]*")?>(<a href="#m\d+"><span>)\[CĐ\] /g, '<li class="ml-cd">$1')
  writeFileSync(f, h.replace('</head>', () => `<style>${CSS}</style></head>`))
}
