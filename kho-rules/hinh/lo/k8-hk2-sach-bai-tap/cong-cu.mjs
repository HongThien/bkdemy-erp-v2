// Công cụ của SÁCH BÀI TẬP Hình 8 HK2: khai báo một bài (mã nguồn · câu sổ tay từng ý · toạ độ · bản vẽ) và thử số mọi dữ kiện, mọi kết luận ngay trên hình đó.
// Nhãn từng ý (phân cách bằng |): C1.2 = đúng câu 2 bài toán C1 trong sổ tay · ~C1.2 = làm được từ câu đó · =chữ = kiến thức đã học · - = chỉ có ở sách · thêm * = ý nâng cao.
import { readFileSync } from 'node:fs'
import { bai, DIEM, tg } from '../k8-hk2-so-tay/cong-cu.mjs'
import { d, goc, dt, chan } from '../k8-hk2-mo-hinh/hinh.mjs'
export { tg }
const GOC = new URL('../k8-hk2-nguon/', import.meta.url)
const KHO = Object.fromEntries(JSON.parse(readFileSync(new URL('bai.json', GOC), 'utf8')).map((b) => [b.id, b]))
export const NHOM = [] // { id, bai: [{ id, gt, y:[{ chu, nhan, sao }], nc, hinh:[mã hình], thu }] }
let g = null, nc = false
export const loi = []
export const nhom = (id) => { g = { id, bai: [] }; nc = false; NHOM.push(g) }
export const nangCao = () => { nc = true }
// o: d (hướng tên điểm) · sua [[cũ, mới]] · y (thay danh sách ý) · bo (bỏ ý) · rieng { b: điểm khác để thử số ý b } · h2 [[mã vẽ, tuỳ chọn, ý đứng trước hình]]
export const B = (id, nhan, P, s, o = {}) => {
  const k = KHO[id]; if (!k) throw new Error('không có bài ' + id)
  let gt = k.gt, y = (o.y ?? k.y).map((x) => x.replace(/^[a-h]\)\.?\s*/, ''))
  if (o.bo != null) y = y.filter((_, i) => !o.bo.includes('abcdefgh'[i]))
  for (const [a, b] of o.sua ?? []) { let n = 0; const r = (x) => x.split(a).length > 1 ? (n++, x.split(a).join(b)) : x; gt = r(gt); y = y.map(r); if (!n) loi.push(`${id}: không thấy chỗ sửa "${a}"`) }
  const ten = nhan.split('|').map((x) => x.trim()); if (ten.length !== y.length) throw new Error(`${id}: ${y.length} ý mà ${ten.length} nhãn`)
  const hinh = [[s, {}, { d: o.d, cao: o.cao, md: o.md }], ...(o.h2 ?? []).map(([s2, o2 = {}]) => [s2, {}, o2])]
  // Điểm nào đề nhắc tới mà bản vẽ chưa có thì tự thêm chấm + tên; điểm chỉ nhắc trong ý có hình riêng thì để ở hình đó
  const dat = (o.h2 ?? []).map((x) => x[2]), chuCua = (ds) => new Set([...ds.join(' ').matchAll(/\$([^$]+)\$/g)].map((m) => m[1].replace(/\\[a-z]+/g, ' ').replace(/S_/g, ' ')).join('').match(/[A-Z]/g) ?? [])
  const can = [chuCua([gt, ...y.filter((_, i) => !dat.some((t) => t.includes('abcdefgh'[i])))]), ...dat.map((t) => chuCua([...t].map((z) => y['abcdefgh'.indexOf(z)])))]
  hinh.forEach((h, i) => { const co = new Set(h[0].replace(/\d|\W/g, '')); for (const c of can[i]) if (!co.has(c)) { if (!P[c]) loi.push(`${id}: hình thiếu điểm ${c}`); else h[0] += ' .' + c } })
  bai('b-' + id, P, '', hinh)
  g.bai.push({ id, k, nc, gt, P, rieng: o.rieng ?? {}, hinh: hinh.map((_, i) => `b-${id}-${i + 1}`), dat: (o.h2 ?? []).map((x) => x[2][0]),
    y: y.map((chu, i) => ({ ten: 'abcdefgh'[i], chu, sao: ten[i].includes('*'), nhan: ten[i].replace('*', '').split(',').map((x) => x.trim()).filter(Boolean) })) })
}
// ── Dựng nhanh
export const R = (c, b) => { const P = tg(c, b, Math.hypot(c, b)); return { ...P, H: chan(P.A, P.B, P.C) } } // vuông tại A, BC nằm ngang
export const CN = (w, h) => ({ A: [0, h], B: [w, h], C: [w, 0], D: [0, 0] })
export const doi = (P, s) => Object.fromEntries(s.split(' ').map((x) => [x[1], P[x[0]]])) // 'AM BN CP' : điểm A thành M…

// ── Thử số
export const chua = [], dem = { n: 0 }
const gan = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a), Math.abs(b))
const tron = (s) => { let t = s.replace(/\\left|\\right/g, '').replace(/\\(?:text|mathrm)\{\s*(cm|m|dm|ABC)\s*\}/g, ' $1').replace(/\\[,;]/g, ' ').replace(/\{,\}/g, '.').replace(/(\d),(\d)/g, '$1.$2').replace(/\\widehat\{\\?([A-Z]+)\}/g, '∠$1').replace(/\\triangle\s*/g, '△').replace(/\\backsim|\\sim/g, '∽').replace(/\\parallel/g, '∥').replace(/\\perp/g, '⊥').replace(/\\cdot/g, '·').replace(/\\le(q?)(?![a-z])/g, '≤').replace(/\\ge(q?)(?![a-z])/g, '≥').replace(/\^\{?\\circ\}?/g, '').replace(/S_\{?(?:△)?\s*([A-Z]+)\}?/g, 'S($1)')
  for (let i = 0; i < 4; i++) t = t.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/\\frac(\d)(\d)/g, '($1/$2)'); return t.replace(/\^\{?(\d)\}?/g, '^$1') }
const tinh = (bt, P) => { const s = bt.replace(/(cm|dm|m)(?![a-z])/g, '').replace(/S\(([A-Z]+)\)/g, (m, t) => `dt(${[...t].map((x) => `P.${x}`)})`).replace(/∠([A-Z])([A-Z])([A-Z])/g, 'goc(P.$1,P.$2,P.$3)').replace(/([A-Z][A-Z])\s*\.\s*(?=[A-Z][A-Z])/g, '$1*').replace(/(?<![.A-Z])([A-Z])([A-Z])(?![A-Z])/g, 'd(P.$1,P.$2)').replace(/\^(\d)/g, '**$1').replace(/·/g, '*').replace(/\s+/g, '').replace(/(?<=[\d)])(?=d\(|goc\(|dt\(|\()/g, (m, i, z) => (/[a-z*/+(-]$/.test(z.slice(0, i)) ? '' : /\*\*\d$/.test(z.slice(0, i)) || /[\d)]$/.test(z.slice(0, i)) ? '*' : '')); if (/[∈\\{}△]/.test(s)) throw new Error('lạ'); return Function('P', 'd', 'goc', 'dt', `return ${s}`)(P, d, goc, dt) }
const huong = (a, b, c, e) => { const u = [b[0] - a[0], b[1] - a[1]], v = [e[0] - c[0], e[1] - c[1]], n = Math.hypot(...u) * Math.hypot(...v); return [(u[0] * v[1] - u[1] * v[0]) / n, (u[0] * v[0] + u[1] * v[1]) / n] }
const thang = (ds) => ds.every((p, i) => i < 2 || Math.abs(huong(ds[0], ds[1], ds[0], p)[0]) < 1e-7)
export const thuCau = (ma, chu, P) => {
  let n = 0; const bao = (t, x = '') => loi.push(`${ma}: SAI "${t}" ${x}`), pt = (s) => { const v = [...s].map((c) => P[c]); if (v.some((x) => !x)) throw new Error('thiếu ' + [...s].filter((c) => !P[c])); return v }
  const thu = (t, f) => { try { n++; dem.n++; const r = f(); if (r !== true) bao(t, r || '') } catch (e) { n--; dem.n--; chua.push(`${ma}: "${t}" (${e.message.slice(0, 50)})`) } }
  const x = tron(chu).replace(/([A-Z]),(?=[A-Z])/g, '$1, ')
  for (const m of x.matchAll(/\$([^$]+)\$/g)) for (let t of m[1].split(/[;,](?![^(]*\))/).map((z) => z.trim().replace(/^\(([^()]*[<>=][^()]*)\)$/, '$1'))) {
    if (!/[=∽∥⊥≤≥]/.test(t)) { if (/[<>]/.test(t) && !/\\/.test(t)) thu(t, () => { const [a, b] = t.split(/[<>]/).map((z) => tinh(z, P)); return t.includes('<') ? a < b : a > b }); continue }
    let k
    if (t.includes('∽')) thu(t, () => { const v = t.split('∽').map((z) => pt(z.replace(/[△\s]/g, ''))), r = (a, b) => [0, 1, 2].map((i) => d(a[i], a[(i + 1) % 3]) / d(b[i], b[(i + 1) % 3])); return v.slice(1).every((w) => { const q = r(v[0], w); return gan(q[0], q[1]) && gan(q[1], q[2]) }) })
    else if ((k = t.match(/^([A-Z]{2})\s*∥\s*([A-Z]{2})$/))) thu(t, () => Math.abs(huong(...pt(k[1]), ...pt(k[2]))[0]) < 1e-7)
    else if ((k = t.match(/^([A-Z]{2})\s*⊥\s*([A-Z]{2})$/))) thu(t, () => Math.abs(huong(...pt(k[1]), ...pt(k[2]))[1]) < 1e-7)
    else thu(t, () => { const v = t.split(/=|≤|≥/), o = [...t.matchAll(/=|≤|≥/g)].map((z) => z[0]), s = v.map((z) => tinh(z, P)); return s.slice(1).every((b, i) => (o[i] === '=' ? gan(s[i], b) : o[i] === '≤' ? s[i] <= b + 1e-9 : s[i] >= b - 1e-9)) || s.map((z) => +z.toFixed(4)).join(' | ') })
  }
  // Câu chữ
  const z = x.replace(/\$/g, '').replace(/\s+/g, ' ')
  for (const m of z.matchAll(/(?<![A-Z](?:,| và) )([A-Z]) (?:lần lượt |theo thứ tự )?là trung điểm (?:của )?(?:cạnh |đoạn thẳng |đoạn )?([A-Z]{2})(?![A-Z])/g)) thu(m[0], () => { const [a, b, c] = pt(m[1] + m[2]); return gan(d(a, b) * 2, d(b, c)) && gan(d(a, c) * 2, d(b, c)) })
  for (const m of z.matchAll(/([A-Z])(?:,| và) ([A-Z])(?: theo thứ tự| lần lượt)+ là trung điểm (?:của )?(?:các )?(?:cạnh |đoạn thẳng |đoạn )?([A-Z]{2})(?:,| và) (?:của )?([A-Z]{2})/g)) thu(m[0], () => [[1, 3], [2, 4]].every(([i, j]) => { const [a, b, c] = pt(m[i] + m[j]); return gan(d(a, b) * 2, d(b, c)) && gan(d(a, c) * 2, d(b, c)) }))
  for (const m of z.matchAll(/([A-Z](?:, [A-Z])+(?: và [A-Z])?|[A-Z](?:, [A-Z])* và [A-Z]) thẳng hàng/g)) thu(m[0], () => thang(pt(m[1].replace(/[^A-Z]/g, ''))))
  for (const m of z.matchAll(/(?<![A-Z])([A-Z])([A-Z]) là (?:tia |đường )?(?:phân giác|trung trực)(?: trong)? (?:của )?(?:góc )?(∠?)([A-Z]{2,3})(?![A-Z])/g)) thu(m[0], () => { const [a, b] = pt(m[1] + m[2]), q = pt(m[4]); if (q.length === 2) return gan(d(a, q[0]), d(a, q[1])) && gan(d(b, q[0]), d(b, q[1])); const [u, v, w] = q, kia = d(v, a) < 1e-9 ? b : a; return (d(a, v) < 1e-9 || d(b, v) < 1e-9 || thang([a, b, v])) && (gan(goc(u, v, kia), goc(kia, v, w))) || [goc(u, v, kia), goc(kia, v, w)].join() })
  for (const m of z.matchAll(/([A-Z]{3}) (?:là tam giác )?(?:đều |)?(vuông cân|vuông|cân)(?: tại ([A-Z]))?/g)) if (!/HBA|HAC/.test(m[1])) thu(m[0], () => { const q = pt(m[1]), i = m[3] ? m[1].indexOf(m[3]) : -1, t = (j) => { const a = q[j], b = q[(j + 1) % 3], c = q[(j + 2) % 3]; return (!m[2].includes('vuông') || gan(goc(b, a, c), 90)) && (!m[2].includes('cân') || gan(d(a, b), d(a, c))) }; return i >= 0 ? t(i) : [0, 1, 2].some(t) })
  for (const m of z.matchAll(/(?:tứ giác )?([A-Z]{4}) là (hình [a-zà-ỹ]+(?: [a-zà-ỹ]+)?)/g)) thu(m[0], () => { const [a, b, c, e] = pt(m[1]), hb = gan(a[0] + c[0], b[0] + e[0]) && gan(a[1] + c[1], b[1] + e[1]), v = gan(goc(a, b, c), 90), c_ = gan(d(a, b), d(b, c)); return hb && (!/chữ nhật|vuông/.test(m[2]) || v) && (!/thoi|vuông/.test(m[2]) || c_) })
  for (const m of z.matchAll(/đồng dạng (?:với )?/g)) { const a = z.slice(0, m.index).match(/([A-Z]{3})\s*$/), b = z.slice(m.index + m[0].length).match(/^(?:tam giác )?△?([A-Z]{3})/); if (a && b) thu(`${a[1]} đồng dạng ${b[1]}`, () => { const u = pt(a[1]), v = pt(b[1]), q = [0, 1, 2].map((i) => d(u[i], u[(i + 1) % 3]) / d(v[i], v[(i + 1) % 3])); return gan(q[0], q[1]) && gan(q[1], q[2]) }) }
  for (const m of z.matchAll(/([A-Z]{2}) (?:vuông góc(?: với)?)(?: đường thẳng)? ([A-Z]{2})(?![A-Z])/g)) thu(m[0], () => Math.abs(huong(...pt(m[1]), ...pt(m[2]))[1]) < 1e-7)
  for (const m of z.matchAll(/([A-Z]{2}) song song(?: với)? ([A-Z]{2})(?![A-Z])/g)) thu(m[0], () => Math.abs(huong(...pt(m[1]), ...pt(m[2]))[0]) < 1e-7)
  return n
}
export { DIEM }
