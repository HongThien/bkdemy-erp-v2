// Máy vẽ hình LỜI GIẢI từng ý. Dựng trên hình gốc của bài (goc.mjs) + điểm phụ; cách ghi nét như ../k9-hk2-vao-kho-2/may.mjs, thêm:
//   g1:ABC,DEF = dấu góc ABC, DEF bằng nhau (đỉnh GIỮA, đúng tên góc) · v:EBC = vuông tại E (đỉnh TRƯỚC, như hình đề) · *ABC · AB · -AB · (O:A) · d:BC · c:ABC · 1:AM,MB
//   `=` đầu chuỗi: lấy mọi nét hình đề · `/nét` bỏ một nét của hình đề · `!nét` tô ĐỎ (điều ý này chứng minh; trùng nét cũ thì đè lên)
//   `~nét` đường phụ kẻ thêm: đỏ nét đứt (đoạn, d:, c:, (O:A)) · `.X` chỉ hiện điểm X · điểm không nét nào nhắc tới thì KHÔNG hiện
import { vien, ve, XANH, DO } from '../../../../scripts/so-tay/ve-hinh.mjs'
import { mid, ch, s, p, k, dot, cr, d, cc, nt, cung } from '../k9-hk2-vao-kho-2/may.mjs'
export * from '../k9-hk2-vao-kho-2/may.mjs'
const RAD = Math.PI / 180, TEN = /[A-Z](?:[12](?!\d)|'|)|[a-z]/g, tach = (x) => x.match(TEN) ?? []
const sua = (net) => net.split(' ').filter(Boolean).map((x) => x === '(O)' ? '(O:)' : x)
const dinhGiua = (x) => /^g\d:/.test(x) ? x.slice(0, 3) + (([o, a, b]) => a + o + b)(tach(x.slice(3))) : x   // nét góc của hình ĐỀ ghi đỉnh trước; ở đây ghi như tên góc (đỉnh GIỮA)
export function diemY(goc, them) { const P = { ...goc[0]() }; for (const v of Object.keys(P)) if (!Array.isArray(P[v])) delete P[v]; for (const [v, q] of Object.entries(them?.(P) ?? {})) if (Array.isArray(q)) P[v] = q; return P }
export function netY(goc, net) {
  let ds = sua(net)
  if (ds.includes('=')) { const bo = new Set(ds.filter((x) => x[0] === '/').map((x) => x.slice(1))), g = sua(goc[1]).map(dinhGiua); for (const b of bo) if (!g.includes(b)) throw new Error('bỏ nét không có: ' + b); ds = [...g.filter((x) => !bo.has(x)), ...ds.filter((x) => x !== '=' && x[0] !== '/')] }
  return ds
}
export function veY(goc, [net, them, dat = '']) {
  const TAT = diemY(goc, them), ds = netY(goc, net), L = (t) => tach(t).map((c) => { if (!TAT[c]) throw new Error(`chưa dựng điểm ${c} (${t})`); return TAT[c] })
  for (const [c, q] of Object.entries(TAT)) if (!q.every(Number.isFinite)) throw new Error(`điểm ${c} không có toạ độ`)
  const tron = [], keo = [], dung = new Set()
  const nx = ds.map((x0) => {
    const kieu = /^[!~]/.test(x0) ? x0[0] : '', x = kieu ? x0.slice(1) : x0
    if (x[0] === '.') { tach(x.slice(1)).forEach((c) => dung.add(c)); L(x.slice(1)); return null }
    const chu = x === '(O:)' ? ['O'] : tach(x.replace(/^(?:[a-z]|[123]|g\d):/, '').replace(/[^A-Za-z0-9']/g, ' ')); chu.forEach((c) => dung.add(c)); L(chu.join(''))
    let m
    if (x === '(O:)') tron.push([TAT.O, 1, null, kieu])
    else if ((m = x.match(/^\((.+):(.+)\)$/))) { const [o, a] = L(m[1] + m[2]); tron.push([o, d(o, a), null, kieu]) }
    else if (x.startsWith('d:')) { const [a, b] = L(x.slice(2)); tron.push([mid(a, b), d(a, b) / 2, null, kieu]) }
    else if (x.startsWith('c:')) { const [a, b, c] = L(x.slice(2)), o = cc(a, b, c); tron.push([o, d(o, a), null, kieu]) }
    else if (x.startsWith('i:')) { const [a, b, c] = L(x.slice(2)), o = nt(a, b, c); tron.push([o, d(o, ch(o, a, b)), null, kieu]) }
    else if (x.startsWith('n:')) { const [a, b, c] = L(x.slice(2)), o = mid(a, b), g = Math.atan2(b[1] - o[1], b[0] - o[0]) / RAD; tron.push([o, d(a, b) / 2, cr(s(b, a), s(c, a)) > 0 ? g : g + 180, kieu]) }
    else if ((m = x.match(/^(<?)([^:<>]+)>$/))) { const [a, b] = L(m[2]); keo.push([a, b, k(s(b, a), 1 / d(a, b)), !!m[1]]) }
    return [kieu, x]
  }).filter(Boolean)
  const P = Object.fromEntries(Object.entries(TAT).filter(([c]) => dung.has(c))), bien = tron.flatMap(([o, r, g]) => g == null ? vien(o, r) : Array.from({ length: 13 }, (_, i) => cung(o, r, g + i * 15)))
  const tat = [...Object.values(P), ...bien], du = 0.09 * (Math.max(...tat.map((q) => q[0])) - Math.min(...tat.map((q) => q[0])))
  for (const q of keo) { q[0] = q[3] ? s(q[0], k(q[2], du)) : q[0]; q[1] = p(q[1], k(q[2], du)) }
  const b = ve(P, { rong: 470, cao: 380, le: 34, them: [...bien, ...keo.flatMap((q) => [q[0], q[1]])] })
  const MAU = { '': {}, '!': { mau: DO }, '~': { mau: DO, dut: true } }
  tron.forEach(([o, r, g, t], i) => { const n = { day: i ? 1.2 : 1.6, ...MAU[t], ...(t ? { day: 1.6 } : {}) }; if (g == null) b.tron(o, r, n); else b.cung(o, r, g, g + 180, n) })
  const thu = [...nx.filter((x) => !x[0]), ...nx.filter((x) => x[0] === '~'), ...nx.filter((x) => x[0] === '!')], doK = new Map(nx.filter(([, x]) => /^<?[^:]+>$/.test(x)).map((x, i) => [x, keo[i]]))
  for (const o of thu) {
    const [t, x] = o, mau = t ? DO : XANH, n = { ...MAU[t], ...(t ? { day: t === '!' ? 2 : 1.5 } : {}) }
    if (x[0] === '(' || /^[dcin]:/.test(x)) continue
    if (x[0] === '*') b.daGiac(L(x.slice(1)), n)
    else if (x.startsWith('v:')) { const [q, u, v] = L(x.slice(2)); if (Math.abs(dot(s(u, q), s(v, q))) > 1e-7) throw new Error(`${x} không vuông`); b.vuong(q, u, v, mau, 9) }
    else if (/^g\d:/.test(x)) for (const g of x.slice(3).split(',')) { const [u, o, v] = L(g); b.goc(o, u, v, +x[1], mau, 20) }
    else if (/^[123]:/.test(x)) { const g = x.slice(2).split(',').map(L); if (g.some(([u, v]) => Math.abs(d(u, v) - d(...g[0])) > 1e-7)) throw new Error(`${x} không bằng nhau`); for (const q of g) b.gach(...q, +x[0], mau) }
    else if (x.endsWith('>')) { const q = doK.get(o); b.doan(q[0], q[1], n) }
    else if (x[0] === '.') { const [u, v] = L(x.slice(1)); b.doan(u, v, { dut: true, ...n }) }
    else { if (tach(x).length !== 2 || tach(x).join('') !== x) throw new Error(`nét lạ ${x}`); b.doan(...L(x), n) }
  }
  const dd = dat + ' ' + goc[2], huong = (c) => dd.split(' ').find((y) => y.startsWith(c + ':'))?.slice(c.length + 1).split('>')[0] || null
  const hoa = Object.keys(P).filter((c) => /^[A-Z]/.test(c)), thuong = Object.keys(P).filter((c) => !hoa.includes(c))
  b.diem(hoa.map((c) => huong(c) == null ? c : `${c}:${huong(c)}`).join(' '))
  for (const c of thuong) b.ten(P[c], c, huong(c) == null ? 45 : +huong(c))
  let svg = b.xong()
  const day = new Map(dd.split(' ').filter((y) => y.includes('>')).reverse().map((y) => [y.split(':')[0], y.split('>')[1].split(',').map(Number)]))
  for (const [c, [dx0, dy]] of day) svg = svg.replace(new RegExp(`<text x="([\\d.]+)" y="([\\d.]+)"([^>]*>${c}</text>)`), (_, a, e, r) => `<text x="${(+a + dx0).toFixed(1)}" y="${(+e + dy).toFixed(1)}"${r}`)
  const cham = [...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)].map((m) => m.slice(1).map(Number)).filter((m) => m[2] < 5), RONG = { M: 13.5, I: 5.5, J: 7.5, S: 8 }
  svg = svg.replace(/<text x="([\d.]+)" y="([\d.]+)"([^>]*font-size="([\d.]+)"[^>]*>([A-Z][12']?)<)/g, (nguyen, tx, ty, sau, co, c) => {
    const w = (RONG[c] ?? 11) * co / 15.7, q = cham[hoa.indexOf(c)]; if (!q) return nguyen
    const h = q[2] + 1.5
    if (q[1] + h < +ty - 11 || q[1] - h > +ty || q[0] + h < +tx || q[0] - h > +tx + w || q[1] < +ty - 10 || q[1] > +ty - 1) return nguyen
    return `<text x="${(q[0] > +tx + w / 2 ? q[0] - h - w : q[0] + h).toFixed(1)}" y="${ty}"${sau}`
  })
  const soi = [], tx = new Map([...svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*>([A-Z][12']?)</g)].map((m) => [m[3], [+m[1] + 5, +m[2] - 5]]))
  hoa.forEach((c, i) => { const t = tx.get(c); if (!t) return; const q = cham.map((m) => d(m, t)), j = q.findIndex((v, n) => n !== i && v < q[i] + 1); if (j >= 0) soi.push(`tên ${c} gần ${hoa[j]}`); else if (q[i] > 26) soi.push(`tên ${c} xa chấm`) })
  hoa.forEach((c, i) => hoa.forEach((e, j) => { if (j > i) { const x = d(cham[i], cham[j]); if (x < 8) soi.push(`${c}, ${e} dính nhau (${x.toFixed(0)})`) } }))
  return { svg: svg.replace(/>([A-Z])1</g, '>$1₁<').replace(/>([A-Z])2</g, '>$1₂<'), soi, diem: hoa, P: TAT, coDo: ds.some((x) => x[0] === '!') }
}
