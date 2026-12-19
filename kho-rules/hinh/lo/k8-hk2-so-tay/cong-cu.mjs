// Công cụ riêng của cuốn Hình 8 HK2: (1) bản vẽ ngắn gọn cho từng câu; (2) đổi lời giải gõ bằng ký hiệu thường (△ ∠ ∽ ∥ ⊥ ² AB/CD) sang công thức;
// (3) thử số MỌI khẳng định trong lời giải (đồng dạng, đẳng thức, song song, vuông góc) trên toạ độ của chính hình đó.
import { XANH, DO, ve } from '../../../../scripts/so-tay/ve-hinh.mjs'
import { d, goc, dt } from '../k8-hk2-mo-hinh/hinh.mjs'
export const LAM = '#cfe3f7', HONG = '#f9d5da', HINH = {}, DIEM = {}, VE = {}, loi = []
const gan = (a, b) => Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b))
// Tam giác theo ba cạnh c = AB, b = AC, a = BC; BC nằm ngang.
export const tg = (c, b, a) => { const x = (c * c + a * a - b * b) / 2 / a; return { B: [0, 0], C: [a, 0], A: [x, Math.sqrt(c * c - x * x)] } }

// ── (1) Bản vẽ. Mã: =AB cạnh chính · -AB đoạn · !AB đỏ (điều phải chứng minh) · ~AB nét đứt đỏ (kẻ thêm) · #ABC góc vuông đỉnh A · <ABC góc đỉnh A (2<, 3< số cung)
// · |AB gạch (2| 3|) · @ABC nền xanh · %ABC nền hồng · .A chỉ chấm điểm. Thêm ' sau mã ⇒ màu đỏ. /22 sau góc ⇒ bán kính.
export const bai = (ma, P0, nen, ds) => ds.forEach(([s, them = {}, o = {}], i) => {
  const id = `${ma}-${i + 1}`, P1 = { ...P0, ...them }; DIEM[id] = P1
  const tk = `${o.nen ?? nen} ${s}`.trim().split(/\s+/).map((x) => { const m = x.match(/^(\d?)([=\-!~#<|@%.])('?)([A-Z]+)(?:\/(\d+))?$/); if (!m) throw new Error(`${id}: mã lạ ${x}`); return { n: +(m[1] || 1), k: m[2], m: m[3] ? DO : XANH, p: m[4], r: +(m[5] ?? 0) } })
  const ten = [...new Set(tk.map((t) => t.p).join(''))], P = {}
  for (const t of ten) { if (!P1[t]) throw new Error(`${id}: thiếu điểm ${t}`); P[t] = P1[t] }
  VE[id] = { ten: new Set([...ten, ...Object.values(o.ten ?? {}).map((x) => [x].flat()[0]).join('').replace(/[^A-Z]/g, '')].filter((t) => t !== 'X')), doan: tk.filter((t) => '=-!~'.includes(t.k)).map((t) => [P[t.p[0]], P[t.p[1]]]), P: P1 } // X = điểm phụ để kẻ góc vuông, không ghi tên
  const b = ve(P, { cao: o.cao ?? 270, rong: 290 }), q = (t) => [...t.p].map((x) => P[x])
  const L = (k) => tk.filter((t) => t.k === k)
  L('@').forEach((t) => b.vung(q(t), LAM)); L('%').forEach((t) => b.vung(q(t), HONG))
  const do_ = new Set([...L('!'), ...L('~')].map((t) => [...t.p].sort().join('')))
  L('=').forEach((t) => do_.has([...t.p].sort().join('')) || b.dam(...q(t))); L('-').forEach((t) => do_.has([...t.p].sort().join('')) || b.doan(...q(t)))
  L('!').forEach((t) => b.do(...q(t))); L('~').forEach((t) => b.net(...q(t)))
  L('#').forEach((t) => { const [p, x, y] = q(t); if (!gan(goc(x, p, y), 90)) loi.push(`${id}: góc ${t.p} không vuông`); b.vuong(p, x, y, t.m) })
  const r0 = {}, nhomG = {}, nhomD = {}
  L('<').forEach((t) => { const [p, x, y] = q(t), k = t.p[0]; r0[k] = (r0[k] ?? 11) + 5; b.goc(p, x, y, t.n, t.m, t.r || r0[k]); const g = goc(x, p, y), z = t.n + t.m; if (nhomG[z] != null && !gan(nhomG[z], g)) loi.push(`${id}: góc ${t.p} đánh dấu bằng nhau nhưng ${g.toFixed(3)} ≠ ${nhomG[z].toFixed(3)}`); nhomG[z] = g })
  L('|').forEach((t) => { const [x, y] = q(t), g = d(x, y), z = t.n + t.m; b.gach(x, y, t.n, t.m); if (nhomD[z] != null && !gan(nhomD[z], g)) loi.push(`${id}: đoạn ${t.p} đánh dấu bằng nhau nhưng ${g.toFixed(3)} ≠ ${nhomD[z].toFixed(3)}`); nhomD[z] = g })
  const md = { A: 90, B: 200, C: -20, ...(o.md ?? {}) }; for (const x of (o.d ?? '').split(' ').filter(Boolean)) { const [t, g] = x.split(':'); md[t] = g }
  HINH[id] = b.diem(ten.filter((t) => t !== 'X').map((t) => md[t] != null ? `${t}:${md[t]}` : t).join(' ')).xong()
  for (const [t, moi] of Object.entries(o.ten ?? {})) { const [chuMoi, dx = 0, dy = 0] = [moi].flat(); HINH[id] = HINH[id].replace(new RegExp(`x="([\\d.]+)" y="([\\d.]+)"([^>]*)>${t}</text>`), (m, x, y, k) => `x="${+x + dx}" y="${+y + dy}"${k}>${chuMoi}</text>`) } // hai điểm trùng nhau: ghi cả hai tên, vd I ≡ I'
})

// ── (2) Chữ thường → công thức
const MU = { '²': '^2', '³': '^3', '⁴': '^4' }, OP = /^[=+−·/∽∥⊥≤≥<>∈⇒≠-]+$/
const laToan = (w) => /^[(]*[△∠½\dA-Z√(][△∠½\dA-Z√²³⁴°·/+−=().']*[.,;:)]*$/.test(w) || OP.test(w)
const TD = '(?:S_\\{[A-Z]+\\}|\\\\widehat\\{[A-Z]+\\}|(?:[A-Z]\'?)+(?:\\^\\d)?|\\d+(?:\\{,\\}\\d+)?(?:\\^\\d)?|\\([^()]*\\)(?:\\^\\d)?)'
const ct = (x) => {
  let y = x.replace(/(\d)\.(\d)/g, '$1{,}$2').replace(/S\(([A-Z]+)\)/g, 'S_{$1}').replace(/∠([A-Z]+)/g, '\\widehat{$1}').replace(/[²³⁴]/g, (c) => MU[c]).replace(/½/g, '\\dfrac12 ')
  const bo = (s) => /^\([^()]*\)$/.test(s) ? s.slice(1, -1) : s
  for (let i = 0; i < 4; i++) y = y.replace(new RegExp(`(${TD})/(${TD})`, 'g'), (m, a, b) => `\\dfrac{${bo(a)}}{${bo(b)}}`)
  if (y.includes('/')) loi.push('phân số chưa đổi: ' + x)
  y = y.replace(/\(([^()]*\\dfrac[^()]*)\)/g, '\\left($1\\right)')
  return '$' + y.replace(/(?<=[A-Z])'/g, "\\text{'}").replace(/√(\d+|[A-Z]+)/g, '\\sqrt{$1}').replace(/⇒\s*/g, '\\Rightarrow ').replace(/△/g, '\\triangle ').replace(/∽/g, '\\backsim ').replace(/∥/g, '\\parallel ').replace(/⊥/g, '\\perp ').replace(/·/g, '\\cdot ').replace(/−/g, '-').replace(/≤/g, '\\le ').replace(/≥/g, '\\ge ').replace(/∈/g, '\\in ').replace(/≠/g, '\\ne ').replace(/°/g, '^\\circ ').trim() + '$'
}
export const chu = (dong) => {
  if (/^(##|\[)/.test(dong)) return dong
  const m0 = dong.match(/^(- |Bước \d+: |Câu \d+\. )?(.*)$/), w = m0[2].split(/ +/), ra = []; let g = []
  const xa = () => {
    if (!g.length) return
    let t = g.join(' '), truoc = '', sau = t.match(/[.,;:]*$/)[0]; t = t.slice(0, t.length - sau.length)
    const dem = (c) => t.split(c).length - 1
    while (dem('(') > dem(')')) { if (t[0] !== '(') { const i = t.lastIndexOf('('); ra.push(ct(t.slice(0, i).trim())); truoc = '('; t = t.slice(i + 1); break } truoc += '('; t = t.slice(1) }
    while (dem(')') > dem('(') && t.endsWith(')')) { t = t.slice(0, -1); sau = ')' + sau }
    ra.push(truoc + ct(t) + sau); g = []
  }
  w.forEach((x, i) => {
    const thamChieu = /^\(?[A-I]\d,?$/.test(x) && /^câu/.test(w[i + 1] ?? ''), soDon = (/^\(?(câu|Bước|và|đề|Câu|lớp|Phần)$/.test(w[i - 1] ?? '') || /^\d,$/.test(w[i - 1] ?? '')) && /^\d+[.,;:)]*$/.test(x) || /^\(?\d+(\.\d+)?[.,;:)]*$/.test(x) && !g.length && !OP.test(w[i + 1] ?? '')
    if (laToan(x) && !thamChieu && !soDon) { if (x === '⇒' || (x[0] === '(' && g.length && !OP.test(g.at(-1)))) xa(); g.push(x); if (/[.,;:]$/.test(x) || (/\)$/.test(x) && !g.join(' ').includes('('))) xa() } else { xa(); ra.push(x) }
  })
  xa(); return (m0[1] ?? '') + ra.join(' ')
}

// ── (3) Thử số. Trả số khẳng định đã thử; sai thì đưa vào `loi`, thiếu điểm thì đưa vào `thieu`.
export const thieu = []; export const dem = { n: 0 }
const tinh = (bt, P) => {
  const s = bt.replace(/S\(([A-Z]+)\)/g, (m, t) => `dt(${[...t].map((x) => `P.${x}`)})`).replace(/∠([A-Z]{3})/g, (m, t) => `goc(P.${t[0]},P.${t[1]},P.${t[2]})`).replace(/(?<![.A-Z])([A-Z])([A-Z])(?![A-Z])/g, 'd(P.$1,P.$2)')
    .replace(/²/g, '**2').replace(/³/g, '**3').replace(/⁴/g, '**4').replace(/½·?/g, '0.5*').replace(/·/g, '*').replace(/−/g, '-').replace(/°/g, '').replace(/√(\d+)/g, 'Math.sqrt($1)')
  return Function('P', 'd', 'goc', 'dt', `return ${s}`)(P, d, goc, dt)
}
const gocD = (a, b, c, e) => { const u = [b[0] - a[0], b[1] - a[1]], v = [e[0] - c[0], e[1] - c[1]], n = Math.hypot(...u) * Math.hypot(...v); return [(u[0] * v[1] - u[1] * v[0]) / n, (u[0] * v[0] + u[1] * v[1]) / n] }
const boPhay = (dong) => dong.map((x) => x.replace(/(?<=[A-Z])'/g, '')) // I' trùng I nên thử số như I
export const thuLoi = (id, dong) => {
  dong = boPhay(dong)
  const P = DIEM[id]; if (!P) { loi.push(`${id}: chưa có hình`); return }
  for (const cau of dong) {
    const nhom = []; let g = []; const w = cau.replace(/^(- |Bước \d+: )/, '').split(/ +/)
    w.forEach((x, i) => { const y = x; if (laToan(x) && x !== '⇒' && !(/^\(?[A-I]\d,?$/.test(x) && /^câu/.test(w[i + 1] ?? ''))) { const c = /[,;:.]$/.test(y); if (y[0] === '(' && g.length && !OP.test(g.at(-1))) { nhom.push(g.join(' ')); g = [] } g.push(y.replace(/[,;:.]+$/, '')); if (c) { nhom.push(g.join(' ')); g = [] } } else { if (g.length) nhom.push(g.join(' ')); g = [] } })
    if (g.length) nhom.push(g.join(' '))
    for (let t of nhom) {
      if (!/[=∽∥⊥≤≥]/.test(t) || /^[=+·−]|[=+·−]$/.test(t)) { if (/[=∽∥⊥]/.test(t)) thieu.push(`${id}: không thử được "${t}"`); continue }
      const n1 = (t.match(/\(/g) ?? []).length, n2 = (t.match(/\)/g) ?? []).length; if (/^\([^()]*\)$/.test(t)) t = t.slice(1, -1); else if (n2 > n1) t = t.replace(/\)$/, ''); else if (n1 > n2) t = t[0] === '(' ? t.slice(1) : t.slice(0, t.lastIndexOf('(')).trim()
      const cac = [...new Set(t.replace(/S\(/g, '(').match(/[A-Z]/g) ?? [])], mat = cac.filter((x) => !P[x]); if (mat.length) { thieu.push(`${id}: thiếu ${mat} trong "${t}"`); continue }
      const bao = (x) => loi.push(`${id}: SAI "${t}" ${x ?? ''}`), pt = (s) => [...s].map((x) => P[x]); dem.n++
      let m
      if (/^△[A-Z]{3}(?: [∽=] △[A-Z]{3})+$/.test(t)) { const v = t.split(/[∽=]/).map((x) => x.trim().replace('△', '')), bang = t.includes('='); for (let i = 1; i < v.length; i++) { const [a, b, c] = pt(v[0]), [x, y, z] = pt(v[i]), r = [d(a, b) / d(x, y), d(b, c) / d(y, z), d(a, c) / d(x, z)]; if (!gan(r[0], r[1]) || !gan(r[0], r[2]) || (bang && !gan(r[0], 1))) bao(r.map((k) => k.toFixed(4))) } continue }
      if ((m = t.match(/^([A-Z]{2}(?: ∥ [A-Z]{2})+)$/))) { const v = t.split(' ∥ '); for (let i = 1; i < v.length; i++) if (Math.abs(gocD(...pt(v[0]), ...pt(v[i]))[0]) > 1e-7) bao(); continue }
      if ((m = t.match(/^([A-Z]{2}) ⊥ ([A-Z]{2})$/))) { if (Math.abs(gocD(...pt(m[1]), ...pt(m[2]))[1]) > 1e-7) bao(); continue }
      try { const v = t.split(/ (?:=|≤|≥) /), o = [...t.matchAll(/ (=|≤|≥) /g)].map((x) => x[1]), s = v.map((x) => tinh(x, P)); for (let i = 1; i < s.length; i++) if (o[i - 1] === '=' ? !gan(s[i - 1], s[i]) : o[i - 1] === '≤' ? s[i - 1] > s[i] + 1e-9 : s[i - 1] < s[i] - 1e-9) { bao(s.map((k) => +k.toFixed(4)).join(' | ')); break } } catch (e) { thieu.push(`${id}: không tính được "${t}" (${e.message.slice(0, 40)})`) }
    }
  }
}

// (4) Điểm và đoạn mà câu hỏi + lời giải nhắc tới nhưng hình không có
const tren_ = (p, [a, b]) => Math.abs(d(a, p) + d(p, b) - d(a, b)) < 1e-6
export const soHinh = (id, dong) => {
  const v = VE[id]; if (!v) return []; const x = boPhay(dong).join(' ').replace(/Bước|Câu|Trong|Thalès|Pythagore|Biết|Gọi|Kẻ|Chu vi/g, ''), thieu = []
  const hoa = [...x.matchAll(/(?<![A-Za-zÀ-ỹ])[A-Z]+(?![a-zà-ỹ])/g)].map((m) => m[0]), diem = new Set(hoa.join('').replace(/[^A-Z]/g, ''))
  for (const c of hoa.filter((c) => /^[A-I]$/.test(c))) if (!v.P[c]) diem.delete(c)
  for (const c of diem) if (v.P[c] ? !v.ten.has(c) : c !== 'S') thieu.push(c)
  const doan = new Set(); for (const c of hoa) if (c.length === 2) doan.add(c); for (const m of x.matchAll(/△([A-Z]{3})/g)) [m[1].slice(0, 2), m[1].slice(1), m[1][0] + m[1][2]].forEach((y) => doan.add(y))
  for (const c of doan) { const [a, b] = [...c].map((y) => v.P[y]); if (!a || !b) continue; if (![0.02, 0.2, 0.4, 0.6, 0.8, 0.98].every((k) => v.doan.some((y) => tren_([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], y)))) thieu.push(c) }
  return thieu
}
