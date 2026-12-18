// Máy vẽ hình ĐỀ cho lô 2 (Hình 9 HK2, các mô hình ngoài quyển trực tâm). Tổng quát hoá ../k9-hk2-vao-kho/hinh.mjs: đường tròn bất kỳ, nửa đường tròn, tiếp tuyến, tia, tên đường.
// Một hình = [ () => ({ tên: [x, y] }), nét, thử, đặt tên ]. Mọi điểm dựng từ giả thiết; `thử` = kết luận của bài, sai là dừng.
import { giua as mid, chan as ch, cat as gl, vien, ve } from '../../../../scripts/so-tay/ve-hinh.mjs'
export { mid, ch, gl }
export const s = (a, b) => [a[0] - b[0], a[1] - b[1]], p = (a, b) => [a[0] + b[0], a[1] + b[1]], k = (a, t) => [a[0] * t, a[1] * t]
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1], cr = (a, b) => a[0] * b[1] - a[1] * b[0], d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), per = (a) => [-a[1], a[0]]
export const tren = (a, b, t) => p(a, k(s(b, a), t))                                   // điểm trên đường ab: t=0 là a, t=1 là b, t>1 kéo dài
export const cung = (o, r, g) => [o[0] + r * Math.cos(g * Math.PI / 180), o[1] + r * Math.sin(g * Math.PI / 180)]   // điểm trên (o;r) ở góc g độ
export const cc = (a, b, c) => gl(mid(a, b), p(mid(a, b), per(s(b, a))), mid(a, c), p(mid(a, c), per(s(c, a))))     // tâm đường tròn ngoại tiếp
export const nt = (a, b, c) => { const x = d(b, c), y = d(c, a), z = d(a, b); return k(p(p(k(a, x), k(b, y)), k(c, z)), 1 / (x + y + z)) }   // tâm đường tròn nội tiếp
export const dx = (a, o) => s(k(o, 2), a), dxd = (p0, a, b) => dx(p0, ch(p0, a, b))    // đối xứng qua điểm · qua đường thẳng
export const lai = (a, b, o = [0, 0]) => s(k(ch(o, a, b), 2), a)                       // a nằm trên đường tròn tâm o: đường ab cắt lại đường tròn ấy tại
export const tia = (a, b, o, r) => { const h = ch(o, a, b), u = k(s(b, a), 1 / d(a, b)); return p(h, k(u, Math.sqrt(r * r - d(h, o) ** 2))) }  // giao điểm của đường ab với (o;r), lấy giao điểm nằm về phía a→b (đổi chỗ a, b thì được giao điểm kia)
export const song = (x, a, b) => p(x, s(b, a)), vg = (x, a, b) => p(x, per(s(b, a)))   // điểm thứ hai của đường qua x song song / vuông góc với ab
export const pg = (a, b, c) => p(b, p(k(s(a, b), 1 / d(a, b)), k(s(c, b), 1 / d(c, b))))   // điểm thứ hai của tia phân giác góc abc
export const tt = (a, o, r) => { const n = d(a, o), u = k(s(a, o), 1 / n), g = p(o, k(u, r * r / n)), w = k(per(u), Math.sqrt(r * r - (r * r / n) ** 2)); return [p(g, w), s(g, w)] }   // hai tiếp điểm kẻ từ a tới (o;r)
export const hai = (o1, r1, o2, r2) => { const n = d(o1, o2), x = (n * n + r1 * r1 - r2 * r2) / 2 / n, u = k(s(o2, o1), 1 / n), m = p(o1, k(u, x)), w = k(per(u), Math.sqrt(r1 * r1 - x * x)); return [p(m, w), s(m, w)] }   // hai giao điểm của hai đường tròn
const RAD = Math.PI / 180
// (O;1), BC nằm ngang, góc A = a độ, A ở góc ta trên đường tròn (ta > 90 ⇒ AB < AC; < 90 ⇒ AB > AC). Trả cả đường cao, trực tâm, K đối xứng A qua O, M trung điểm BC
export function tam(a = 62, ta = 112) {
  const O = [0, 0], B = [-Math.sin(a * RAD), -Math.cos(a * RAD)], C = [-B[0], B[1]], A = [Math.cos(ta * RAD), Math.sin(ta * RAD)]
  const D = ch(A, B, C), E = ch(B, A, C), F = ch(C, A, B), M = mid(B, C)
  return { O, A, B, C, D, E, F, H: gl(A, D, B, E), K: dx(A, O), M, T: gl(E, F, B, C), r: d(B, M) }
}
// ngoài: điểm A ở bên trái, (O;1) bên phải, OA = n; B trên, C dưới là hai tiếp điểm, H = AO ∩ BC
export function ngoai(n = 2.2) { const O = [0, 0], A = [-n, 0], [x, y] = tt(A, O, 1), [B, C] = x[1] > y[1] ? [x, y] : [y, x]; return { O, A, B, C, H: mid(B, C) } }

const E7 = 1e-7, goc = (a, b, c) => { const u = s(a, b), v = s(c, b); return Math.atan2(Math.abs(cr(u, v)), dot(u, v)) }
const THU = {
  nt: (a, b, c, ...r) => { const o = cc(a, b, c); return r.length && r.every((x) => Math.abs(d(o, x) - d(o, a)) < E7) },
  th: (a, b, c) => Math.abs(cr(s(b, a), s(c, a))) < E7, vg: (a, b, c, e) => Math.abs(dot(s(b, a), s(e, c))) < E7, ss: (a, b, c, e) => Math.abs(cr(s(b, a), s(e, c))) < E7,
  eq: (a, b, c, e) => Math.abs(d(a, b) - d(c, e)) < E7, md: (m, a, b) => d(m, mid(a, b)) < E7,
  dq: (a, b, c, e, f, g) => Math.abs(cr(s(gl(a, b, c, e), f), s(g, f))) < E7,   // dq:ABCDEF = ba đường AB, CD, EF đồng quy
  go: (a, b, c, e, f, g) => Math.abs(goc(a, b, c) - goc(e, f, g)) < E7,       // go:ABCDEF = góc ABC bằng góc DEF
  ti: (a, b, c, e, f, g, h, i) => Math.abs(d(a, b) * d(c, e) - d(f, g) * d(h, i)) < E7,   // ti:ABCDEFGH = AB·CD = EF·GH
}
const TEN = /[A-Z](?:[12](?!\d)|'|)|[a-z]/g, tach = (x) => x.match(TEN) ?? []
export function veBai(BAI, ma) {
  const [f, net, thu, dat = ''] = BAI[ma], P = f(), L = (ten) => tach(ten).map((c) => { if (!P[c]) throw new Error(`${ma}: chưa dựng điểm ${c} (${ten})`); return P[c] })
  for (const [c, q] of Object.entries(P)) if (!Array.isArray(q) || !q.every(Number.isFinite)) throw new Error(`${ma}: điểm ${c} không có toạ độ (${q})`)
  for (const t of [thu].flat()) {
    if (typeof t === 'function') { if (!t(P)) throw new Error(`${ma}: kết luận sai ${t}`); continue }
    for (const x of t.split(' ').filter(Boolean)) { const [kieu, ten] = x.split(':'); if (!THU[kieu]) throw new Error(`${ma}: kiểu thử lạ ${x}`); if (!THU[kieu](...L(ten))) throw new Error(`${ma}: kết luận sai ${x}`) }
  }
  const ds = net.split(' ').filter(Boolean), tron = [], keo = []
  for (const x of ds) {
    let m
    if ((m = x.match(/^\((.+):(.+)\)$/))) { const [o, a] = L(m[1] + m[2]); tron.push([o, d(o, a)]) }
    else if (x.startsWith('d:')) { const [a, b] = L(x.slice(2)); tron.push([mid(a, b), d(a, b) / 2]) }
    else if (x.startsWith('c:')) { const [a, b, c] = L(x.slice(2)), o = cc(a, b, c); tron.push([o, d(o, a)]) }
    else if (x.startsWith('i:')) { const [a, b, c] = L(x.slice(2)), o = nt(a, b, c); tron.push([o, d(o, ch(o, a, b))]) }
    else if (x.startsWith('n:')) { const [a, b, c] = L(x.slice(2)), o = mid(a, b), g = Math.atan2(b[1] - o[1], b[0] - o[0]) / RAD; tron.push([o, d(a, b) / 2, cr(s(b, a), s(c, a)) > 0 ? g : g + 180]) }
    else if ((m = x.match(/^(<?)([^:<>]+)>$/))) { const [a, b] = L(m[2]), u = k(s(b, a), 1 / d(a, b)); keo.push([a, b, u, !!m[1]]) }
  }
  const bien = tron.flatMap(([o, r, g]) => g == null ? vien(o, r) : Array.from({ length: 13 }, (_, i) => cung(o, r, g + i * 15)))
  const tat = [...Object.values(P), ...bien], co = Math.max(...tat.map((q) => q[0])) - Math.min(...tat.map((q) => q[0])), du = 0.09 * co
  for (const q of keo) { q[0] = q[3] ? s(q[0], k(q[2], du)) : q[0]; q[1] = p(q[1], k(q[2], du)) }
  const b = ve(P, { rong: 470, cao: 380, le: 34, them: [...bien, ...keo.flatMap((q) => [q[0], q[1]])] })
  tron.forEach(([o, r, g], i) => { const n = { day: i ? 1.2 : 1.6 }; if (g == null) b.tron(o, r, n); else b.cung(o, r, g, g + 180, n) })
  for (const x of ds) {
    if (x[0] === '(' || /^[dcin]:/.test(x)) continue
    if (x[0] === '*') b.daGiac(L(x.slice(1)))
    else if (x.startsWith('v:')) { const [o, u, v] = L(x.slice(2)); if (Math.abs(dot(s(u, o), s(v, o))) > 1e-7) throw new Error(`${ma}: ${x} không vuông`); b.vuong(o, u, v, undefined, 9) }
    else if (/^g\d:/.test(x)) b.goc(...L(x.slice(3)), +x[1], undefined, 20)
    else if (/^[123]:/.test(x)) { const g = x.slice(2).split(',').map(L); if (g.some(([u, v]) => Math.abs(d(u, v) - d(...g[0])) > 1e-7)) throw new Error(`${ma}: ${x} không bằng nhau`); for (const q of g) b.gach(...q, +x[0]) }
    else if (x.endsWith('>')) { const q = keo.shift(); b.doan(q[0], q[1]) }
    else if (x[0] === '-') { const [u, v] = L(x.slice(1)); b.doan(u, v, { dut: true }) }
    else { if (tach(x).length !== 2 || tach(x).join('') !== x) throw new Error(`${ma}: nét lạ ${x}`); b.doan(...L(x)) }
  }
  const huong = (c) => dat.split(' ').find((y) => y.startsWith(c + ':'))?.slice(c.length + 1).split('>')[0] || null
  const hoa = Object.keys(P).filter((c) => /^[A-Z]/.test(c)), thuong = Object.keys(P).filter((c) => !hoa.includes(c))
  b.diem(hoa.map((c) => huong(c) == null ? c : `${c}:${huong(c)}`).join(' '))
  for (const c of thuong) b.ten(P[c], c, huong(c) == null ? 45 : +huong(c))          // chữ thường = tên đường / tia: chỉ có chữ, không chấm
  let svg = b.xong().replaceAll('#1f3a5f', '#222')
  for (const y of dat.split(' ').filter((y) => y.includes('>'))) {                    // 'F:225>-2,5' = đẩy thêm tên F sang phải -2, xuống 5
    const [dx0, dy] = y.split('>')[1].split(',').map(Number), c = y.split(':')[0]
    svg = svg.replace(new RegExp(`<text x="([\\d.]+)" y="([\\d.]+)"([^>]*>${c}</text>)`), (_, a, e, r) => `<text x="${(+a + dx0).toFixed(1)}" y="${(+e + dy).toFixed(1)}"${r}`)
  }
  const cham = [...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)].map((m) => m.slice(1).map(Number)).filter((m) => m[2] < 5), RONG = { M: 13.5, I: 5.5, J: 7.5, S: 8 }
  svg = svg.replace(/<text x="([\d.]+)" y="([\d.]+)"([^>]*font-size="([\d.]+)"[^>]*>([A-Z][12']?)<)/g, (nguyen, tx, ty, sau, cc0, c) => {
    const w = (RONG[c] ?? 11) * cc0 / 15.7, q = cham[hoa.indexOf(c)], h = q[2] + 1.5
    if (q[1] + h < +ty - 11 || q[1] - h > +ty || q[0] + h < +tx || q[0] - h > +tx + w) return nguyen
    if (q[1] < +ty - 10 || q[1] > +ty - 1) return nguyen
    return `<text x="${(q[0] > +tx + w / 2 ? q[0] - h - w : q[0] + h).toFixed(1)}" y="${ty}"${sau}`
  })
  // soi: tên gần chấm khác hơn chấm của mình · điểm nằm sát mà không thuộc một đoạn đã vẽ · hai điểm dính nhau
  const soi = [], tx = new Map([...svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*>([A-Z][12']?)</g)].map((m) => [m[3], [+m[1] + 5, +m[2] - 5]]))
  hoa.forEach((c, i) => { const t = tx.get(c); if (!t) return; const q = cham.map((m) => d(m, t)), j = q.findIndex((v, n) => n !== i && v < q[i] + 3); if (j >= 0) soi.push(`tên ${c} gần ${hoa[j]}`); else if (q[i] > 24) soi.push(`tên ${c} xa chấm`) })
  hoa.forEach((c, i) => hoa.forEach((e, j) => { if (j > i) { const x = d(cham[i], cham[j]); if (x < 11) soi.push(`${c}, ${e} dính nhau (${x.toFixed(0)})`) } }))
  const doan = ds.flatMap((x) => x[0] === '*' ? tach(x).map((c, i, a) => [c, a[(i + 1) % a.length]]) : /^[<-]?[A-Z][^:]*$/.test(x) ? [tach(x)] : []).filter((x) => x.every((c) => hoa.includes(c)))
  for (const [a, e] of doan) { const [u, v] = [cham[hoa.indexOf(a)], cham[hoa.indexOf(e)]], l = d(u, v); hoa.forEach((c, i) => { if (c === a || c === e) return; const m = cham[i], t = dot(s(m, u), s(v, u)) / l / l, h = Math.abs(cr(s(m, u), s(v, u))) / l; if (t > 0.02 && t < 0.98 && h < 4.5 && Math.abs(cr(s(P[c], P[a]), s(P[e], P[a]))) > 1e-6) soi.push(`${c} sát đoạn ${a}${e}`) }) }
  return { svg: svg.replace(/>([A-Z])1</g, '>$1₁<').replace(/>([A-Z])2</g, '>$1₂<'), soi, diem: hoa }
}
