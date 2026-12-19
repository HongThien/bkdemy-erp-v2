// Dựng SỔ TAY HÌNH 8 HỌC KÌ 2 (Kiến thức đã học – Kiến thức mới học – Bổ đề – Các dạng câu hỏi chính – Mô hình; 29 bài toán, 152 câu). Chỉ đọc file, không đụng DB.
// Chạy từ gốc repo: node kho-rules/hinh/lo/k8-hk2-so-tay/dung-ca-cuon.mjs → reports/so-tay-hinh-8-hk2.html. Thử số lời giải trước: node …/thu.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'
import { PHAN_1, PHAN_2 } from '../k8-hk2-mo-hinh/de-xuat.data.mjs'
import { MAU } from './hinh-mau.mjs'
import { HINH as H2, chu, loi } from './cong-cu.mjs'
import './hinh.mjs'
import './hinh-nen.mjs'
import { luoi, ve, CSS, dem as demLuoi } from './luoi-he-thuc.mjs'
import { dauPhan, CSS_PHAN } from './dau-phan.mjs'
import { bang, veBang, MA, CSS_BANG } from './bang.mjs'
const DAY = dirname(fileURLToPath(import.meta.url)), CU = ['C1', 'C4', 'E1'], BO = ['A4', 'A5', 'G1', 'G2', 'C9', 'C10'] // BO: Thùy duyệt 19/12 — chỉ để ở sách bài tập
const HINH = { ...MAU, ...H2 }, dung_ = new Set(); let soCau = 0, soBt = 0
const doc = (id) => {
  const s = readFileSync(join(DAY, id.toLowerCase() + '.md'), 'utf8').replace(/\r\n/g, '\n').trim(); soCau += (s.match(/^##VD$/gm) ?? []).length; soBt++
  if (CU.includes(id)) return s
  let i = 0; return s.split('\n').map((l) => (l === '##VD' ? `[HÌNH: ${id.toLowerCase()}-${++i}]\n\n##VD` : chu(l))).join('\n')
}
const MO_HINH = [...PHAN_1, ...PHAN_2].map((m) => ({ ...m, bt: m.bt.filter((b) => !BO.includes(b.id)) })).filter((m) => m.bt.length)
const nen = ['ly-thuyet.md', 'bo-de.md', 'cau-hoi.md'].map((f) => bang(readFileSync(join(DAY, f), 'utf8').replace(/\r\n/g, '\n').trim(), chu).split('\n').map((l) => (/^(#|\[|\uE010|$)/.test(l) && !/^##(TC|VD|CY|NX)/.test(l) ? l : chu(l))).join('\n')).join('\n\n')
const phan = luoi(nen + '\n\n' + MO_HINH.map((m, i) => `# PHẦN ${i + 5}. MÔ HÌNH ${m.id} — ${m.ten.replace(/ \(mô hình mở đầu\)/, '').toUpperCase()}\n\n` + m.bt.map((b, j) => `### ${i + 5}.${j + 1}. Bài toán ${b.id} — ${b.ten}\n\n[ĐẾM CÂU LẠI]\n\n${doc(b.id)}`).join('\n\n')).join('\n\n'))
for (const m of phan.matchAll(/\[HÌNH: ([^\]]+)\]/g)) { dung_.add(m[1]); if (!HINH[m[1]]) loi.push('thiếu hình ' + m[1]) }
for (const id of MA) { dung_.add(id); if (!HINH[id]) loi.push('thiếu hình ' + id) }
for (const id of dung_) { const l = kiemSvg(HINH[id] ?? ''); if (l.length) loi.push(`${id}: ${JSON.stringify(l).slice(0, 160)}`) }
dungSoTay({
  thuMuc: DAY, nguon: ['de-that.md'], suaNguon: (deThat) => [phan, deThat].join('\n\n'),
  ra: 'so-tay-hinh-8-hk2.html', canh: 'so-tay-hinh-8-hk2.html',
  title: 'Sổ tay Hình 8 học kì 2', biaTieuDe: 'SỔ TAY HÌNH 8 — HỌC KÌ 2', biaPhu: 'Toán 8 · Tam giác đồng dạng và định lí Pythagore', hinh: HINH, mucLuc: true,
})
// Phân số ở hai dòng liền nhau: giãn thêm cho khỏi chạm; đệm dưới 6px vì p, li có overflow-y:hidden cắt chân phân số
for (const f of [join(DAY, 'so-tay-hinh-8-hk2.html'), join(DAY, '../../../../reports/so-tay-hinh-8-hk2.html')]) writeFileSync(f, dauPhan(veBang(ve(readFileSync(f, 'utf8')), HINH)).replace('</head>', () => `<style>${CSS}${CSS_BANG}${CSS_PHAN}</style></head>`).replace('</head>', '<style>ul.gach li{margin:9px 0 3px;padding-bottom:6px}.tiep{margin-top:7px}.khoi p{padding-bottom:6px;margin-bottom:-2px}</style></head>'))
console.log(`${soBt} bài toán · ${soCau} câu · ${dung_.size} hình · ${demLuoi.luoi} chỗ kẻ lưới, ${demLuoi.dam} chỗ in đậm`)
console.log(loi.length ? '⚠ LỖI:\n' + loi.join('\n') : 'hình và công thức: 0 lỗi')
