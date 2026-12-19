// BẢN THỬ "Sổ tay Hình 8 học kì 2" để Thùy duyệt mô hình: soạn đủ C1, C4, E1 (23 câu); 32 bài toán còn lại có đề, hình và danh sách câu lấy từ ../k8-hk2-mo-hinh.
// Chỉ đọc file, không đụng DB. Chạy từ gốc repo: node kho-rules/hinh/lo/k8-hk2-so-tay/xem.mjs → reports/so-tay-hinh-8-hk2-thu.html
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
import { ve, vuongGoc } from '../../../../scripts/so-tay/ve-hinh.mjs'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'
import { PHAN_1, PHAN_2 } from '../k8-hk2-mo-hinh/de-xuat.data.mjs'
import { dai } from '../k8-hk2-loc-trung/ket-qua.mjs'
import { MAU } from './hinh-mau.mjs'

const DAY = dirname(fileURLToPath(import.meta.url)), MO_HINH = [...PHAN_1, ...PHAN_2]
const SOAN = { C1: 'c1.md', C4: 'c4.md', E1: 'e1.md' }, BO = ['A4', 'A5', 'G1', 'G2', 'C9', 'C10'], GIU = ['C8.3', 'F2.3']
const so = (c) => new Set(c.de.map(dai)).size

// ── Hình tổng quan: nét của giả thiết. s = đoạn thẳng · v = góc vuông (đỉnh, hai hướng) · g = góc bằng nhau · b = đoạn bằng nhau · r = tham số hình
const TG = 'AB BC CA'
const NET = {
  A1: { s: 'DE' }, A2: { s: 'AM MD ME DE', g: 'MAD MDB 2MAE 2MEC', b: 'BM MC' }, A3: { s: 'AD', g: 'ABD ADC' }, A4: { s: 'AM', d: 'G', b: 'BM MC' }, A5: { s: 'MN', v: 'ABC', b: 'BM MC 2AN 2NC' },
  B1: { s: 'DE', g: 'DAE CAB' },
  C1: { s: 'AH', v: 'ABC HAC' }, C2: { s: 'AH HD HE', v: 'ABC HAC DHB EHC' }, C3: { s: 'AH AN BM', v: 'ABC HAC', b: 'AM MH 2HN 2NC' }, C4: { s: 'AH BD', v: 'ABC HAC', g: 'BAD BDC' }, C5: { s: 'AH HM CK', v: 'ABC HAC MHC', b: 'HI IM' },
  C6: { s: 'AH AE CE', v: 'ABC HAC EAC', b: 'BH HD' }, C7: { s: 'AH AD DM DN', v: 'ABC HAC MDB NDC', g: 'ABD ADC' }, C8: { s: 'AH HE HF', v: 'ABC HAC HEF' }, C9: { s: 'AH BD AK HI', v: 'ABC HAC KAB IHB', b: 'AD DC' }, C10: { s: 'AH BE CE', v: 'ABC HAC EBC' },
  D1: { s: 'MD AD', v: 'ABC MDC', d: 'I' }, D2: { s: 'BE CE', v: 'ABC EBC', g: 'BAD BDC', d: 'D' }, D3: { s: 'BE CE', v: 'ABC EBC', d: 'D' },
  E1: { s: 'BE CF', v: 'EBC FCB', d: 'H' }, E2: { s: 'AD BE CF', v: 'DAC EBC FCB', d: 'H' }, E3: { s: 'BE CF BK CK', v: 'EBC FCB BAK CAK', b: 'BM MC', d: 'H' }, E4: { s: 'BE CF EF AK', v: 'EBC FCB', g: 'ABK AKC', d: 'I H' }, E5: { s: 'AD BE CF DM DN', v: 'DAC EBC FCB MDB NDC', d: 'H' }, E6: { s: 'AD BE CF', v: 'DAC EBC FCB', b: 'BD DC', d: 'H' },
  F1: { s: 'AH HE HF', v: 'HAC EHB FHC' }, F2: { s: 'AH HE HF CK FI HK', v: 'HAC EHB FHC KCB' },
  G1: { s: 'AH AD DE DF', v: 'HAB EDB FDC', g: 'ABD ADC' }, G2: { s: 'AK BI CK', g: 'ABD ADC', d: 'D' },
  H1: { c: 'ABCD', s: 'BD AH', v: 'HAB ABD' }, H2: { c: 'ABCD', s: 'BD AE CE', v: 'HAB ABD', d: 'K H' }, H3: { c: 'ABCD', s: 'AC BD DE CE CH', v: 'DBE HCD', d: 'O' },
  I1: { c: 'ABCD', s: 'BD AG CG', d: 'E F' }, I2: { c: 'ABCD', s: 'AC BE CE DF CF BH', v: 'ECB FCD HBC' }, I3: { c: 'ABCD', s: 'AC BD', d: 'O' },
}
const R = { A1: 0.45, C6: 0.9, C7: 0.95, C2: 0.35, C9: 0.5, C10: 0.5, G1: 0.4, H1: 0.6, H2: 0.6 }
// Tam giác: quay (lật nếu cần) để BC nằm ngang, A ở trên.
const dung = (P) => { const { A, B, C } = P, l = Math.hypot(C[0] - B[0], C[1] - B[1]), u = [(C[0] - B[0]) / l, (C[1] - B[1]) / l], q = (p) => [(p[0] - B[0]) * u[0] + (p[1] - B[1]) * u[1], (p[1] - B[1]) * u[0] - (p[0] - B[0]) * u[1]], k = q(A)[1] < 0 ? -1 : 1; return Object.fromEntries(Object.entries(P).map(([t, p]) => { const x = q(p); return [t, [x[0], x[1] * k]] })) }
const HINH = { ...MAU }, loi = []
for (const m of MO_HINH) for (const bt of m.bt) {
  const n = NET[bt.id], goc = bt.h(() => R[bt.id] ?? 0.55), P0 = n.c ? goc : dung(goc)
  const s = [...(n.c ? n.c.split('').map((x, i) => x + n.c[(i + 1) % n.c.length]) : TG.split(' ')), ...n.s.split(' ')]
  const ten = [...new Set([...s.join(''), ...(n.d ?? '').replace(/ /g, ''), ...(n.b ?? '').replace(/[\d ]/g, ''), ...(n.g ?? '').replace(/[\d ]/g, '')])], P = Object.fromEntries(ten.map((t) => { if (!P0[t]) throw new Error(bt.id + ' thiếu điểm ' + t); return [t, P0[t]] }))
  const b = ve(P, { cao: 250 })
  s.forEach((x, i) => (i < (n.c ? 4 : 3) ? b.dam : b.doan)(P[x[0]], P[x[1]]))
  for (const x of (n.v ?? '').split(' ').filter(Boolean)) { for (const t of x) if (!P[t]) throw new Error(bt.id + ': góc ' + x + ' thiếu ' + t); if (!vuongGoc(P[x[1]], P[x[0]], P[x[2]])) loi.push(`${bt.id}: góc ${x} không vuông`); b.vuong(P[x[0]], P[x[1]], P[x[2]]) }
  for (const x of (n.g ?? '').split(' ').filter(Boolean)) { const [k, y] = /^\d/.test(x) ? [+x[0], x.slice(1)] : [1, x]; b.goc(P[y[0]], P[y[1]], P[y[2]], k, undefined, 16) }
  for (const x of (n.b ?? '').split(' ').filter(Boolean)) { const [k, y] = /^\d/.test(x) ? [+x[0], x.slice(1)] : [1, x]; b.gach(P[y[0]], P[y[1]], k) }
  HINH['tq-' + bt.id.toLowerCase()] = b.diem(ten.map((t) => ({ A: n.c ? 'A' : 'A:90', B: n.c ? 'B' : 'B:200', C: n.c ? 'C' : 'C:-20' })[t] ?? t).join(' ')).xong()
}
for (const [id, svg] of Object.entries(HINH)) { const l = kiemSvg(svg); if (l.length) loi.push(`${id}: ${JSON.stringify(l).slice(0, 160)}`) }

// Hình tổng quan cao mà hẹp: nới khung ngang cho khỏi bị phóng to khi trải hết cột.
for (const id of Object.keys(HINH)) if (id.startsWith('tq-')) HINH[id] = HINH[id].replace(/viewBox="([^"]*)"/, (m, v) => { const [x, y, w, h] = v.split(/[\s,]+/).map(Number), W = Math.max(w, 290, h * 1.15); return `viewBox="${x - (W - w) / 2} ${y} ${W} ${h}"` })

// ── Chữ thường của bảng đề xuất (△ ∠ ∽ ²) → công thức $…$
const TOK = /^(?=.*[A-Z0-9=∥⊥∽])\(?[△∠]?[A-Z0-9²³°/·+−=≤≥∥⊥∽()½]+[.,;:]*$/
const ct = (x) => {
  let y = x.replace(/S\(([A-Z]+)\)/g, 'S_{$1}').replace(/∠([A-Z]+)/g, '\\widehat{$1}').replace(/²/g, '^2').replace(/³/g, '^3').replace(/½/g, '\\dfrac12 ')
  const T1 = '(?:S_\\{[A-Z]+\\}|[A-Z0-9]+(?:\\^[23])?)'
  y = y.replace(new RegExp(`(${T1})/(${T1})`, 'g'), '\\dfrac{$1}{$2}').replace(/\(([^()]*)\)\/([A-Z0-9^]+)/g, '\\dfrac{$1}{$2}').replace(/\(([^()]*)\)\/\(([^()]*)\)/g, '\\dfrac{$1}{$2}').replace(/([A-Z0-9^]+)\/\(([^()]*)\)/g, '\\dfrac{$1}{$2}')
  if (y.includes('/')) loi.push('phân số chưa đổi: ' + x)
  return '$' + y.replace(/\((\\dfrac\{[^{}]*\}\{[^{}]*\})\)/g, '$1').replace(/△/g, '\\triangle ').replace(/∽/g, '\\backsim ').replace(/∥/g, '\\parallel ').replace(/⊥/g, '\\perp ').replace(/·/g, '\\cdot ').replace(/−/g, '-').replace(/≤/g, '\\le ').replace(/≥/g, '\\ge ').replace(/°/g, '^\\circ') + '$'
}
const toan = (s) => {
  const ra = []; let g = []
  const xa = () => { if (g.length) { const t = g.join(' '), m = t.match(/^(.*?)([.,;:]*)$/); let c = m[1], sau = m[2], mo = ''; const a = (c.match(/\(/g) ?? []).length, b = (c.match(/\)/g) ?? []).length; if (a > b) { const i = c.lastIndexOf('('); mo = (c.slice(0, i).trim() ? ct(c.slice(0, i).trim()) + ' ' : '') + '('; c = c.slice(i + 1) } else if (b > a && c.endsWith(')')) { c = c.slice(0, -1); sau = ')' + sau } ra.push(mo + ct(c) + sau); g = [] } }
  for (const w of s.split(' ')) { if (TOK.test(w) && !/^\d+[.,]?$/.test(w) || (g.length && /^\d+[.,]?$/.test(w))) { g.push(w); if (/[.,;:]$/.test(w)) xa() } else { xa(); ra.push(w) } }
  xa(); return ra.join(' ').replace(/(\$[^$]*)±/g, '$1')
}
const viet = (s) => toan(s.replace(/ {2,}/g, ' '))
let soCau = 0
const dong = (c, i) => `Câu ${i + 1}. ${c.nc ? '(Nâng cao) ' : ''}${viet(c.cm)} (${so(c)} bài)`
const phan = MO_HINH.map((m, i) => `# PHẦN ${i + 1}. MÔ HÌNH ${m.id} — ${m.ten.replace(/ \(mô hình mở đầu\)/, '').toUpperCase()}\n\n` + m.bt.map((b, j) => {
  const dau = `### ${i + 1}.${j + 1}. Bài toán ${b.id} — ${b.ten}`
  if (SOAN[b.id]) { soCau += b.cau.length; return `${dau} (đã soạn thử)\n\n[ĐẾM CÂU LẠI]\n\n${readFileSync(join(DAY, SOAN[b.id]), 'utf8').replace(/\r\n/g, '\n').trim()}\n\n##NX Số bài hình thật (từ 3 ý) có hỏi\n${b.cau.map((c, k) => `câu ${k + 1}: ${so(c)}`).join(' · ')}` }
  const bo = BO.includes(b.id), ds = b.cau.map((c, k) => [c, k]), sang = bo ? [] : ds.filter(([c, k]) => c.nc && so(c) === 1 && !GIU.includes(`${b.id}.${k + 1}`)), giu = ds.filter((x) => !sang.includes(x))
  if (!bo) soCau += giu.length
  const gt = /^Đổi giả thiết|^Bỏ AH/.test(b.them) ? `${b.them.startsWith('Bỏ') ? m.gt.replace(/ Kẻ AH.*$/, '') + b.them.replace('Bỏ AH.', '') : b.them.replace(/^Đổi giả thiết: /, 'Cho ')}` : /^\((không thêm|chỉ cần)/.test(b.them) ? m.gt : `${m.gt} ${b.them}`
  return `${dau}${bo ? ' (đề xuất để ở sách bài tập)' : ''}\n\n[HÌNH: tq-${b.id.toLowerCase()}]\n\n##TC Giả thiết và các câu\n${viet(gt)}\n${giu.map(([c, k]) => dong(c, k)).join('\n')}${sang.length ? `\n\n##NX Đề xuất chuyển sang sách bài tập (nâng cao, chỉ một bài hỏi)\n${sang.map(([c, k]) => dong(c, k)).join('\n')}` : ''}`
}).join('\n\n')).join('\n\n')
const CACH_DOC = `##CY Cách đọc bản thử
Đây là sổ tay theo đúng thứ tự sẽ làm. Ba bài toán C1, C4, E1 đã soạn đủ lời giải và hình; các bài toán khác mới có giả thiết, hình và danh sách câu.
Trên hình của câu đã soạn: điều phải chứng minh tô đỏ, đường kẻ thêm là nét đứt đỏ.
Số trong ngoặc sau mỗi câu là số bài hình thật có hỏi câu đó. Bài hình thật là bài tự luận từ 3 ý trở lên; bài 1–2 ý và câu trắc nghiệm không được tính. Câu "nâng cao, chỉ một đề hỏi" trong C1, C4, E1 được giải để Thùy xem có đáng giữ không.
Phần 10 lấy sáu bài trong đề thật, chỉ ra từng ý ứng với câu nào của sổ tay.`
dungSoTay({
  thuMuc: DAY, nguon: ['de-that.md'], suaNguon: (deThat) => [CACH_DOC, phan, deThat].join('\n\n'),
  ra: 'so-tay-hinh-8-hk2-thu.html', canh: 'so-tay-hinh-8-hk2-thu.html',
  title: 'Sổ tay Hình 8 học kì 2 (bản thử)', biaTieuDe: 'SỔ TAY HÌNH 8 — HỌC KÌ 2', biaPhu: 'Toán 8 · Tam giác đồng dạng và Pythagore · bản thử để duyệt mô hình', hinh: HINH, mucLuc: true,
})
console.log(`${Object.keys(HINH).length} hình · ${soCau} câu giữ trong sổ tay (tính cả câu nâng cao một đề đang soạn thử ở C1, C4, E1)`)
console.log(loi.length ? '⚠ LỖI:\n' + loi.join('\n') : 'hình và công thức: 0 lỗi')
