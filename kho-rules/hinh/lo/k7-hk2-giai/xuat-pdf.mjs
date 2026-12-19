// Xuất PDF A4 quyển LỜI GIẢI sách bài tập Hình 7 học kì 2 từ reports/hinh-7-hk2-loi-giai.html (dựng bằng xem.mjs). Số bài trùng số trong sách.
// Chạy từ gốc repo: node kho-rules/hinh/lo/k7-hk2-giai/xuat-pdf.mjs [tệp ra]
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'
import { soatMucLuc } from '../../../dai/lo/k7-hk2-so-tay/soat-muc-luc.mjs'
import { TEN, CSS_ML_SACH, mucLuc } from '../k7-hk2-so-tay/ten-phan.mjs'
import { PHAN } from '../k7-hk2-so-tay/nhom.mjs'
const dich = process.argv[2] ?? 'reports/Loi-giai-sach-bai-tap-Hinh-hoc-7-hoc-ki-2.pdf'
let h = readFileSync('reports/hinh-7-hk2-loi-giai.html', 'utf8'), n = 0, mo = -1
const ml = []
h = h.replace(/<h2 id="([A-I]\d)">([A-H]\d)\. ([\s\S]*?)<\/h2>/g, (m, goc, ma, ten) => {
  const i = PHAN.findIndex((p) => p[2].toUpperCase().split(' ').includes(goc)); let ra = ''
  if (i !== mo) { mo = i; const id = 'm' + ++n; ml.push({ id, so: 'Phần ' + (i + 5), ten: TEN[i + 4], trong: [] }); ra = `<h1 id="${id}">${TEN[i + 4]}</h1>` }
  const id = 'm' + ++n; ml.at(-1).trong.push({ id, ma, ten }); return `${ra}<h2 id="${id}" class="nhom"><span>Nhóm ${ma}</span><b>${ten}</b></h2>`
})
ml.flatMap((p) => p.trong).forEach((g) => { const i = h.indexOf(`<h2 id="${g.id}"`), j = h.indexOf('<h2 id="', i + 5), l = [...h.slice(i, j < 0 ? undefined : j).matchAll(/class="so">Bài (\d+)\./g)].map((x) => +x[1]); g.bai = `Bài ${l[0]}${l.length > 1 ? ' – ' + l.at(-1) : ''}` })
h = h.replace(/<h1>HÌNH 7[\s\S]*?(?=<h1 id="m1")/, () => mucLuc(ml)).replace(/<i class="ma">[^<]*<\/i>/g, '')
// Ý ngắn giữ trọn trên một trang; ý dài được chảy, không cắt rời tên bước với dòng sau nó.
h = h.replace(/<section>(<p class="hoi">[\s\S]*?)<\/section>/g, (m, x) => ((x.match(/<p[ >]/g) ?? []).length <= 13 ? `<section class="tron">${x}</section>` : m))
h = h.replace(/minh Ba đường/g, 'minh ba đường').replace(/\(((?:<span class="nb">)?<span class="ct[^>]*><span class="katex"><span class="katex-html"[^>]*><span class="base"><span class="strut"[^>]*><\/span>)/g, '$1<span class="mopen">(</span>')
h = h.replace(/<p>(Xét (?:(?!<\/p>)[\s\S])* có:<\/p>)/g, '<p class="lien">$1')
// Buộc hình đi liền những dòng đầu của lời giải: hình không nhảy sang trang sau một mình.
h = h.replace(/(<div class="lg">)(<figure><svg[^>]*?data-tl="([\d.]+)"[\s\S]*?<\/figure>)((?:<p[ >][\s\S]*?<\/p>)+)/g, (m, mo, hinh, tl, chu) => {
  const p = chu.split(/(?<=<\/p>)/), k = Math.min(p.length, Math.ceil(50 * Math.min(+tl, 1.25) / 6.2) + 1)
  return mo + '<div class="cum">' + hinh + p.slice(0, k).join('') + '</div>' + p.slice(k).join('')
})
const tam = mkdtempSync(join(tmpdir(), 'giai7-')); writeFileSync(join(tam, 'in.html'), h)
try {
  await xuatPdf({
    nguon: join(tam, 'in.html'), dich, mocCuoi: true, dauTrang: 'LỜI GIẢI SÁCH BÀI TẬP HÌNH HỌC 7  ·  HỌC KÌ 2', nhanPhan: 'Lời giải', tenPhan: ml.map((p) => p.ten), nhanSo: ml.map((p) => +p.so.slice(5)),
    cssThem: `${CSS_ML_SACH}body{line-height:1.42;font-size:11pt}.katex{font-size:1.06em}p.lien{break-after:avoid}h2.nhom{display:flex;gap:10px;align-items:center;font-size:14pt;margin:8mm 0 4mm;padding:0 0 2mm;border:0;border-bottom:2px solid #1f3a5f;background:none;break-after:avoid}h2.nhom>span{flex:none;background:#1f3a5f;color:#fff;border-radius:6px;padding:2px 10px;font-size:11.5pt}
.bai{content-visibility:visible;margin:0 0 5mm}.bai>p{break-after:avoid;break-inside:avoid}.ng{font-size:10.5pt}.so{font-size:12pt}section{margin:2mm 0 0}section.tron{break-inside:avoid}.bai .hoi{break-after:avoid;break-inside:avoid;margin:1.5mm 0 1mm}.lg{overflow:visible;display:flow-root;padding:.5mm 0 .5mm 3.5mm}.lg figure{width:50mm;margin:0 0 2mm 4mm;break-inside:avoid}.lg p{break-inside:avoid;orphans:2;widows:2}.dau{break-after:avoid}.buoc-dau{break-after:avoid;break-inside:avoid;margin:1.5mm 0 1mm}.vay{break-before:avoid}.cum{break-inside:avoid}.lg figure svg{max-height:62mm}`,
  })
} finally { rmSync(tam, { recursive: true, force: true }) }
await soatMucLuc(dich)
