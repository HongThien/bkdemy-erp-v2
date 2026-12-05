// ============================================================================
// k4T-cts-kiem.mjs — KIỂM lô k4T-cts-sinh.mjs («Cấu tạo số» 4T, NCH00514) bằng đường ĐỘC LẬP với bộ sinh:
//   (1) đọc số liệu từ CHỮ CỦA ĐỀ rồi VÉT CẠN mọi số / mọi bộ chữ số thoả đề — KHÔNG dùng công thức hay tham số của bộ sinh;
//       đề phải có ĐÚNG MỘT đáp số (hoặc đúng tập đáp số khi đề hỏi "tất cả"), và trùng đáp án kho;
//   (2) mọi phép tính số `$a=b$` trong lời giải đúng (kiemPhepTinh) · (3) hình thức: card Phần 1, KaTeX, Phần 2, chữ "ước/bội".
//   node scripts/kho/clone/k4T-cts-kiem.mjs <lo.json>          — kiểm lô
//   node scripts/kho/clone/k4T-cts-kiem.mjs <lo.json> --dot-bien — tự thử: làm hỏng đáp án / số trong đề, bộ kiểm phải bắt
// ============================================================================
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { kiemP1 } from '../sach/kiem-p1-card.mjs'
import { kiemPhepTinh } from './k4T-tbc-kiem.mjs'
const katex = createRequire(fileURLToPath(new URL('../../../package.json', import.meta.url)))('katex')

const SO_CS = { hai: 2, ba: 3, bốn: 4, năm: 5 }
const day = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i)
const so1 = (s, re) => { const m = String(s).match(re); return m ? +m[1] : null }
const cs = (x) => String(x).split('').map(Number)
const nso = (s) => (String(s).replace(/\\overline\{[^}]*\}/g, ' ').match(/\d+/g) || []).map(Number)
const nCs = (nd) => { const m = nd.match(/có (hai|ba|bốn|năm) chữ số/); return m ? SO_CS[m[1]] : null }
const vet = (lo, hi, f) => { const r = []; for (let x = lo; x <= hi; x++) if (f(x)) r.push(x); return r }
const chon = (nd, ds) => (/bé nhất/.test(nd) ? ds.slice(0, 1) : /lớn nhất/.test(nd) ? ds.slice(-1) : ds)

// ---- biểu thức có chữ: \overline{...}, chữ, số, + − × : ( ) → hàm JS theo bảng gán chữ số ----
function bieuThuc(tex) {
  const chu = new Set(), dau = new Set(), ov = []
  let js = String(tex).replace(/\\overline\{([^}]*)\}/g, (_, s) => {
    const k = s.split(''); if (/[a-zA-Z]/.test(k[0])) dau.add(k[0])
    k.forEach((p) => /[a-zA-Z]/.test(p) && chu.add(p))
    ov.push('(' + k.map((p, i) => `${/\d/.test(p) ? p : `v.${p}`}*${10 ** (k.length - 1 - i)}`).join('+') + ')')
    return `#${ov.length - 1}#`
  })
  js = js.replace(/\\times/g, '*').replace(/:/g, '/').replace(/\\left|\\right|\\,|\\ /g, '').replace(/\s+/g, '')
  if (/\\/.test(js)) throw new Error('biểu thức lạ: ' + tex)
  js = js.replace(/[a-zA-Z]/g, (c) => { chu.add(c); return `v.${c}` }).replace(/#(\d+)#/g, (_, i) => ov[+i])
  if (!/^[\sv.\w+\-*/()]+$/.test(js)) throw new Error('biểu thức lạ: ' + tex)
  return { f: Function('v', `return (${js})`), chu, dau }
}
function* gan(chu, dau, khacNhau = false) {
  const ds = [...chu], v = {}
  function* di(i) {
    if (i === ds.length) { yield { ...v }; return }
    for (let d = dau.has(ds[i]) ? 1 : 0; d <= 9; d++) { if (khacNhau && ds.slice(0, i).some((c) => v[c] === d)) continue; v[ds[i]] = d; yield* di(i + 1) }
  }
  yield* di(0)
}
const toan = (nd) => [...nd.matchAll(/\$([^$]+)\$/g)].map((m) => m[1])

export const TINH = {}
const dk = (ten, f) => { for (const t of [].concat(ten)) TINH[t] = f }

// NDB01540 — viết thêm chữ số vào bên trái / bên phải
dk(['trai-gap-2cs', 'trai-gap-3cs'], (nd) => { const n = nCs(nd), c = so1(nd, /chữ số (\d) vào bên trái/), k = so1(nd, /gấp (\d+) lần/); return vet(10 ** (n - 1), 10 ** n - 1, (x) => +`${c}${x}` === k * x) })
dk(['trai-tong-2cs', 'trai-tong-3cs'], (nd) => { const n = nCs(nd), c = so1(nd, /một chữ số (\d)/), S = so1(nd, /là (\d+)\.$/); return vet(10 ** (n - 1), 10 ** n - 1, (x) => x + +`${c}${x}` === S) })
dk(['phai-tang-2cs', 'phai-tang-3cs'], (nd) => { const n = nCs(nd), c = so1(nd, /chữ số (\d) vào bên phải/), T = so1(nd, /tăng thêm (\d+) đơn vị/); return vet(10 ** (n - 1), 10 ** n - 1, (x) => +`${x}${c}` - x === T) })
dk(['phai-tong-2cs', 'phai-tong-3cs'], (nd) => { const n = nCs(nd), c = so1(nd, /chữ số (\d) vào bên phải/), S = so1(nd, /là (\d+)\.$/); return vet(10 ** (n - 1), 10 ** n - 1, (x) => +`${x}${c}` + x === S) })
dk(['trai-phai-hieu-2cs', 'trai-phai-hieu-3cs'], (nd) => {
  const n = nCs(nd), c = so1(nd, /chữ số (\d) vào bên trái/), c2 = so1(nd, /chữ số (\d) vào bên phải/); if (c !== c2) return null
  const h2 = so1(nd, /số thứ hai hơn số thứ nhất (\d+)/), h1 = so1(nd, /số thứ nhất hơn số thứ hai (\d+)/)
  return vet(10 ** (n - 1), 10 ** n - 1, (x) => { const t = +`${c}${x}`, p = +`${x}${c}`; return h2 != null ? p - t === h2 : t - p === h1 })
})
// NDB03478 — viết thêm chữ số vào giữa
const giua2 = (x, c) => { const s = String(x); return +`${s[0]}${c}${s[1]}` }
dk('giua-gap-2cs', (nd) => { const c = so1(nd, /chữ số (\d) vào giữa/), k = so1(nd, /bằng (\d+) lần/); return vet(10, 99, (x) => giua2(x, c) === k * x) })
dk('giua-tong-2cs', (nd) => { const c = so1(nd, /chữ số (\d) vào giữa/), S = so1(nd, /là (\d+)\.$/); return vet(10, 99, (x) => giua2(x, c) + x === S) })
dk('giua-hieu-tong-cs', (nd) => { const c = so1(nd, /chữ số (\d) vào giữa/), s = so1(nd, /tổng hai chữ số của số đó là (\d+)/), H = so1(nd, /hơn số phải tìm (\d+)/); return vet(10, 99, (x) => cs(x)[0] + cs(x)[1] === s && giua2(x, c) - x === H) })
dk('giua-gap-3cs', (nd) => { const c = so1(nd, /chữ số (\d) vào giữa chữ số hàng trăm và chữ số hàng chục/), k = so1(nd, /bằng (\d+) lần/); return vet(100, 999, (x) => { const s = String(x); return +`${s[0]}${c}${s.slice(1)}` === k * x }) })
// NDB03479 — xoá một chữ số
const MAX = 2_000_000
dk('xoa-dv-giam', (nd) => { const c = so1(nd, /xoá đi chữ số (\d) ở hàng đơn vị/), G = so1(nd, /giảm (\d+) đơn vị/); return vet(10, MAX, (x) => x % 10 === c && x - Math.floor(x / 10) === G) })
dk('xoa-dv-an', (nd) => { const G = so1(nd, /giảm đi (\d+) đơn vị/); return vet(10, MAX, (x) => x - Math.floor(x / 10) === G) })
dk(['xoa-dau-giam-lan-3cs', 'xoa-dau-giam-lan-4cs'], (nd) => {
  const n = nCs(nd), c = so1(nd, /xoá đi chữ số (\d) ở hàng (trăm|nghìn)/), k = so1(nd, /giảm đi (\d+) lần/)
  return vet(10 ** (n - 1), 10 ** n - 1, (x) => { const s = String(x); return +s[0] === c && x === k * +s.slice(1) })
})
dk('xoa-dv-tong', (nd) => { const c = so1(nd, /xoá đi chữ số (\d) ở hàng đơn vị/), S = so1(nd, /là (\d+)\.$/); return vet(10, MAX, (x) => x % 10 === c && x + Math.floor(x / 10) === S) })
// NDB03480 — gạch bỏ chữ số
dk('gach-tram-nhan', (nd) => { const k = so1(nd, /nhân số này với (\d+)/); return chon(nd, vet(100, 999, (x) => x % 100 >= 10 && x === k * (x % 100))) })
dk('gach-tram-chia-du', (nd) => { const q = so1(nd, /thương là (\d+)/), d = so1(nd, /dư (\d+)/); return vet(100, 999, (x) => { const y = x % 100; return y >= 10 && Math.floor(x / y) === q && x % y === d }) })
dk('gach-chuc-nhan', (nd) => { const k = so1(nd, /nhân số này với (\d+)/); return chon(nd, vet(100, 999, (x) => { const s = cs(x); return x === k * (s[0] * 10 + s[2]) })) })
// NDB03476 — chuyển chữ số cuối lên đầu
dk(['chuyen-hieu-3cs', 'chuyen-hieu-4cs', 'chuyen-hieu-5cs', 'chuyen-tong-3cs', 'chuyen-tong-4cs'], (nd) => {
  const n = nCs(nd), c = so1(nd, /chữ số hàng đơn vị là (\d)/), kem = so1(nd, /kém số ban đầu (\d+)/), hon = so1(nd, /hơn số ban đầu (\d+)/), S = so1(nd, /tổng của số mới và số ban đầu là (\d+)/)
  return vet(10 ** (n - 1), 10 ** n - 1, (x) => {
    if (x % 10 !== c) return false; const s = String(x), m = +`${s.at(-1)}${s.slice(0, -1)}`
    return kem != null ? x - m === kem : hon != null ? m - x === hon : m + x === S
  })
})
// NDB03477 — đổi chỗ hai chữ số
const doiCho = (x, i, j) => { const s = String(x).split(''); [s[i], s[j]] = [s[j], s[i]]; return +s.join('') }
const bienDoi = (nd, x, m) => { const g = so1(nd, /giảm đi (\d+) đơn vị/), t = so1(nd, /tăng thêm (\d+) đơn vị/); return g != null ? x - m === g : m - x === t }
// "chữ số hàng X gấp k lần chữ số hàng Y" — đọc cả hai chiều; chữ số hàng của số n chữ số: vị trí tính từ trái
const VT = (n) => Object.fromEntries((n === 2 ? ['chục', 'đơn vị'] : ['trăm', 'chục', 'đơn vị']).map((h, i) => [h, i]))
function gapLan(nd, n) {
  const m = nd.match(/chữ số hàng (trăm|chục|đơn vị) gấp (\d+) lần chữ số hàng (trăm|chục|đơn vị)/); if (!m) return null
  const vt = VT(n); return (d) => d[vt[m[1]]] === +m[2] * d[vt[m[3]]]
}
const coDinh = (nd, n) => { const m = nd.match(/có chữ số hàng (trăm|chục|đơn vị) là (\d)/); if (!m) return () => true; const vt = VT(n); return (d) => d[vt[m[1]]] === +m[2] }
function viTriDoi(nd, n) { const m = nd.match(/đổi chỗ chữ số hàng (trăm|chục|đơn vị) với chữ số hàng (trăm|chục|đơn vị)/); if (!m) return n === 2 ? [0, 1] : null; const vt = VT(n); return [vt[m[1]], vt[m[2]]] }
dk(['doi-gap', 'doi-chuc-dv-3cs', 'doi-tram-dv-3cs'], (nd) => {
  const n = nCs(nd), g = gapLan(nd, n), cd = coDinh(nd, n), dv = viTriDoi(nd, n); if (!g || !dv) return null
  return vet(10 ** (n - 1), 10 ** n - 1, (x) => { const d = cs(x); return g(d) && cd(d) && bienDoi(nd, x, doiCho(x, ...dv)) })
})
dk('doi-chia-du', (nd) => { const q = so1(nd, /thương là (\d+)/), d = so1(nd, /dư (\d+)/); return vet(10, 99, (x) => { const m = doiCho(x, 0, 1); return Math.floor(m / x) === q && m % x === d }) })
// NNB02278 — số và tổng, tích các chữ số
const tong = (x) => cs(x).reduce((s, d) => s + d, 0), tich = (x) => cs(x).reduce((s, d) => s * d, 1)
dk('k-lan-dv', (nd) => { const k = so1(nd, /bằng (\d+) lần chữ số hàng đơn vị/); return vet(1, 100_000, (x) => x === k * (x % 10)) })
dk(['chia-tong-2cs', 'chia-tong-3cs-11'], (nd) => {
  const n = nCs(nd), q = so1(nd, /thương là (\d+)/) ?? so1(nd, /bằng (\d+) lần tổng/), d = so1(nd, /dư (\d+)/) ?? so1(nd, /cộng thêm (\d+)/) ?? 0, chia = /chia cho tổng/.test(nd)
  return vet(10 ** (n - 1), 10 ** n - 1, (x) => (chia ? Math.floor(x / tong(x)) === q && x % tong(x) === d : x === q * tong(x) + d))
})
dk('k-lan-tich-2cs', (nd) => { const k = so1(nd, /gấp (\d+) lần tích/); return vet(10, 99, (x) => tich(x) > 0 && x === k * tich(x)) })
dk('chia-tich-2cs', (nd) => { const q = so1(nd, /thương là (\d+)/), d = so1(nd, /dư (\d+)/); return vet(10, 99, (x) => tich(x) > 0 && Math.floor(x / tich(x)) === q && x % tich(x) === d) })
dk('cong-tich-2cs', (nd) => {
  const hon = so1(nd, /hơn tích các chữ số của nó (\d+) đơn vị/), q = so1(nd, /bằng (\d+) lần tích/), d = so1(nd, /cộng thêm (\d+)/)
  return vet(10, 99, (x) => (hon != null ? x === tich(x) + hon : x === q * tich(x) + d))
})
// NNB02279 — phép tính với số viết bằng chữ
const timSo = (nd, khacNhau, them = () => true) => {      // đề: một đẳng thức trong $…$ + "Tìm số \overline{…}"
  const ct = toan(nd).find((t) => /=/.test(t) && !/^\\overline\{[a-z]+\}$/.test(t)); const hoi = (nd.match(/Tìm số \$\\overline\{([a-z]+)\}\$/) || [])[1]
  if (!ct || !hoi) return null
  const [l, r] = ct.split('='), L = bieuThuc(l), R = +r; const kq = new Set()
  for (const v of gan(L.chu, L.dau, khacNhau)) if (L.f(v) === R && them(v) && v[hoi[0]] !== 0) kq.add(+hoi.split('').map((c) => v[c]).join(''))
  return [...kq].sort((a, b) => a - b)
}
dk(['cong-hang-3cs', 'cong-hang-4cs', 'cong-hang-5cs'], (nd) => timSo(nd, false))
dk(['aa-bc', 'aaa-bc'], (nd) => timSo(nd, /các chữ số khác nhau/.test(nd)))
dk('aa-bb', (nd) => timSo(nd, false, (v) => (/\$a\$ bé hơn \$b\$/.test(nd) ? v.a < v.b : true)))
dk('a-ab', (nd) => timSo(nd, false))
dk(['ABC+BAC', 'ABC+ACB', 'AB+BC+CA', 'ABC+BCA+CAB', 'ABC-CBA', 'AB+BA'], (nd) => {
  const arr = (nd.match(/\\begin\{array\}\{r\}([\s\S]*?)\\end\{array\}/) || [])[1]; if (!arr) return null
  const [tren, duoi] = arr.split('\\hline'), hang = tren.split('\\\\').map((s) => s.replace(/\\ /g, '').trim()).filter(Boolean)
  const vt = bieuThuc(hang.join('')), KQ = +duoi.trim()
  const hoi = (nd.match(/Hãy tính (?:tổng các chữ số|hiệu) \$([^$]+)\$/) || [])[1]; if (!hoi) return null
  const H = bieuThuc(hoi), kq = new Set()
  for (const v of gan(vt.chu, vt.dau)) if (vt.f(v) === KQ) kq.add(H.f(v))
  return [...kq]
})
dk(Object.keys({ 'x:xx+x+c': 1, 'x:xxx-xx-x-c': 1, 'x:xxx+xx+x+x+x+c': 1, 'x:xxx+xx+x': 1, 'x:xxx+xx+c': 1, 'x:xxx-xx+c': 1, 'x:xxxx+xxx+xx+x': 1, 'x:xx+xx+x-c': 1, 'x:xxx-x-c': 1, 'x:xxxx-xxx+xx+c': 1, 'x:N-xxx-xx-x': 1 }), (nd) => {
  const ct = toan(nd).find((t) => t.includes('=')); if (!ct) return null
  const [l, r] = ct.split('='), L = bieuThuc(l), R = bieuThuc(r), kq = []
  for (const v of gan(new Set([...L.chu, ...R.chu]), new Set([...L.dau, ...R.dau]))) if (L.f(v) === R.f(v)) kq.push(v.x)
  return kq
})
dk(['ss-tach-hang', 'ss-lap-so'], (nd) => {
  const A = toan(nd).find((t) => t.startsWith('A=')), B = toan(nd).find((t) => t.startsWith('B=')); if (!A || !B) return null
  const fa = bieuThuc(A.slice(2)), fb = bieuThuc(B.slice(2)), kq = new Set()
  const khac0 = /khác \$0\$/.test(nd) ? new Set([...fa.chu, ...fb.chu]) : new Set()
  for (const v of gan(new Set([...fa.chu, ...fb.chu]), new Set([...fa.dau, ...fb.dau, ...khac0]))) { const a = fa.f(v), b = fb.f(v); kq.add(a > b ? '>' : a < b ? '<' : '=') }
  return [...kq]
})
dk(['abcd-dcba', 'abc-cba', 'abcde-edcba'], (nd) => {
  const ts = toan(nd), bt = ts.find((t) => t.includes('\\overline')), dks = ts.filter((t) => !t.includes('\\overline') && t.includes('='))
  if (!bt || !dks.length) return null
  const F = bieuThuc(bt), D = dks.map((t) => { const [l, r] = t.split('='); return [bieuThuc(l), +r] }), kq = new Set()
  for (const v of gan(F.chu, F.dau)) if (D.every(([f, r]) => f.f(v) === r)) kq.add(F.f(v))
  return [...kq]
})
dk('lien-tiep-viet-nguoc', (nd) => {
  const n = so1(nd, /số có (\d) chữ số/), b = /liên tiếp/.test(nd) ? 1 : so1(nd, /cách đều nhau (\d+) đơn vị/), tang = /tăng dần/.test(nd) ? 1 : /giảm dần/.test(nd) ? -1 : 0
  if (!n || !b || !tang || so1(nd, /là (\d) số tự nhiên/) !== n) return null
  const kq = new Set()
  for (let d0 = 1; d0 <= 9; d0++) { const ds = day(0, n - 1).map((i) => d0 + tang * b * i); if (ds.some((d) => d < 1 || d > 9)) continue; const x = +ds.join(''), y = +[...ds].reverse().join(''); kq.add(y - x) }
  return [...kq].map((h) => (h > 0 ? `Tăng $${h}$ đơn vị` : h < 0 ? `Giảm $${-h}$ đơn vị` : 'Không đổi'))
})

// ---- so đáp án ----
function soDapAn(c, ds) {
  if (ds == null || !ds.length) return 'bộ kiểm KHÔNG đọc được đề / không có nghiệm'
  const da = String(c.dap_an)
  if (['ss-tach-hang', 'ss-lap-so'].includes(c.mau)) return ds.length === 1 && da === `$A${ds[0]}B$` ? null : `đáp án lệch: kho ${da} · vét cạn {${ds}}`
  if (c.mau === 'lien-tiep-viet-nguoc') return ds.length === 1 && da === ds[0] ? null : `đáp án lệch: kho "${da}" · vét cạn {${ds}}`
  const co = nso(da)
  if (/tất cả/.test(c.noi_dung)) return ds.length >= 2 && ds.join() === co.join() ? null : `đáp án lệch: kho [${co}] · vét cạn [${ds}]`
  if (ds.length !== 1) return `đề có ${ds.length} đáp số [${ds.slice(0, 8)}${ds.length > 8 ? '…' : ''}] (phải đúng 1)`
  return co.length === 1 && co[0] === ds[0] ? null : `đáp án lệch: kho [${co}] · vét cạn [${ds}]`
}

export function kiemCau(c) {
  const loi = []
  if (!TINH[c.mau]) return [`chưa có hàm kiểm cho mẫu ${c.mau}`]
  let ds; try { ds = TINH[c.mau](c.noi_dung) } catch (e) { ds = null; loi.push('bộ kiểm lỗi: ' + e.message) }
  const l = soDapAn(c, ds); if (l) loi.push(l)
  if (c.loai_cau === 'tra_loi_ngan' && /tất cả/.test(c.noi_dung)) loi.push('đề hỏi "tất cả" mà loại câu trả lời ngắn')
  const [p1, p2] = String(c.loi_giai).split('\n\n**Phần 2. Trình bày**\n\n')
  if (!p2) loi.push('lời giải thiếu Phần 2'); else {
    for (const x of kiemP1(p1)) loi.push(`Phần 1: ${x}`)
    if (/[⇒⇔∈≤≥]|\\Rightarrow|\\Leftrightarrow|\\in\b|\\le\b|\\ge\b|\\leq|\\geq/.test(p2)) loi.push('Phần 2 có kí hiệu cấm (⇒ ⇔ ∈ ≤ ≥)')
    const dong = p2.split('\n\n'); if (dong.some((d) => !d.trim())) loi.push('Phần 2: có dòng trống thừa')
    const cuoi = dong.at(-1)
    if (!/^(Vậy |Đáp số: )/.test(cuoi)) loi.push('dòng cuối Phần 2 phải là "Vậy …" hoặc "Đáp số: …"')
    else if (!['ss-tach-hang', 'ss-lap-so', 'lien-tiep-viet-nguoc'].includes(c.mau) && nso(cuoi).join() !== nso(c.dap_an).join() && !/\\overline/.test(cuoi)) loi.push(`dòng cuối [${nso(cuoi)}] ≠ đáp án [${nso(c.dap_an)}]`)
  }
  for (const x of kiemPhepTinh(c.loi_giai)) loi.push(x)
  for (const k of ['noi_dung', 'loi_giai', 'dap_an']) {
    const s = String(c[k]); if ((s.match(/\$/g) || []).length % 2) loi.push(`${k}: số dấu $ lẻ`)
    for (const m of s.matchAll(/\$([^$]+)\$/g)) { try { katex.renderToString(m[1], { throwOnError: true, strict: 'ignore' }) } catch { loi.push(`${k}: công thức không render — ${m[1].slice(0, 50)}`) } }
    if (/undefined|NaN|\[object|null/.test(s)) loi.push(`${k}: có "undefined/NaN/null"`)
    if (/(?<![\p{L}])(ước|bội)(?![\p{L}])(?! lượng)/iu.test(s)) loi.push(`${k}: dùng ước/bội (lớp 6)`)
    for (const m of s.matchAll(/\$([^$]+)\$/g)) if (/[À-ỹ]/.test(m[1].replace(/\\text\{[^}]*\}/g, ''))) { loi.push(`${k}: có chữ tiếng Việt trong công thức`); break }
  }
  return loi
}

// ---- tự thử: làm hỏng từng câu theo 2 cách, bộ kiểm phải bắt được cả hai ----
function dotBien(c) {
  const hong = []
  const da = String(c.dap_an), nds = nso(da)
  if (nds.length) hong.push({ ...c, dap_an: da.replace(String(nds[0]), String(nds[0] + 1)) })
  else hong.push({ ...c, dap_an: da.includes('>') ? da.replace('>', '<') : da.replace(/<|=/, '>') })
  const m = c.noi_dung.match(/(\d+)(?!.*\d)/s)                             // số cuối cùng trong đề +1
  if (m) { const i = c.noi_dung.lastIndexOf(m[1]); hong.push({ ...c, noi_dung: c.noi_dung.slice(0, i) + (+m[1] + 1) + c.noi_dung.slice(i + m[1].length) }) }
  return hong
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const lo = JSON.parse(readFileSync(process.argv[2], 'utf8'))
  if (process.argv.includes('--dot-bien')) {
    // đột biến ĐÁP ÁN phải bị bắt 100%. Đột biến ĐỀ có thể "tương đương" (vd so sánh A, B: thêm 1 vào hằng số mà dấu không đổi) ⇒ chỉ thống kê theo mẫu.
    const dem = { da: [0, 0], de: [0, 0] }, deLot = {}
    for (const c of lo) dotBien(c).forEach((h, i) => {
      const loai = i === 0 ? 'da' : 'de', bat = kiemCau(h).some((x) => /lệch|đáp số|KHÔNG đọc|nghiệm/.test(x)); dem[loai][0]++
      if (!bat) { dem[loai][1]++; if (loai === 'de') deLot[c.mau] = (deLot[c.mau] || 0) + 1; else console.log(`LỌT ĐÁP ÁN #${c.id} ${c.mau} | ${h.dap_an}`) }
    })
    console.log(`đột biến đáp án: ${dem.da[0]} · lọt ${dem.da[1]}`); console.log(`đột biến đề: ${dem.de[0]} · lọt ${dem.de[1]}`, deLot); process.exit(dem.da[1] ? 1 : 0)
  }
  let hong = 0; const dem = {}
  for (const c of lo) { const l = kiemCau(c); dem[c.dang] ??= { dat: 0, hong: 0 }; if (l.length) { hong++; dem[c.dang].hong++; if (hong <= 40) console.log(`✘ #${c.id} ${c.mau} | ${c.noi_dung.slice(0, 90).replace(/\n/g, ' ')} | ${l.join(' · ')}`) } else dem[c.dang].dat++ }
  console.table(dem); console.log(hong ? `✘ ${hong}/${lo.length} câu không đạt` : `✔ ${lo.length}/${lo.length} câu đạt`)
  process.exit(hong ? 1 : 0)
}
