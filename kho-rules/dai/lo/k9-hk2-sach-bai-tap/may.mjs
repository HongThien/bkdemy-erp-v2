// Máy thử cực trị cho Phần 5: tìm nhỏ nhất, lớn nhất bằng số, không dùng lời giải.
export const w = Math.sqrt, cbrt = Math.cbrt, gan = (a, b, e = 2e-4) => Math.abs(a - b) <= e * (1 + Math.abs(b)), cap = (x, y) => x.length === y.length && x.every((v, i) => gan(v, y[i]))
let hat = 7; export const ng = () => (hat = (hat * 16807) % 2147483647) / 2147483647
// một biến: quét lưới rồi thu hẹp quanh điểm tốt nhất
const tim = (f, a, b, d) => { let best = [a, Infinity]; for (let v = 0, l = a, r = b; v < 9; v++) { const n = 3000, h = (r - l) / n; for (let i = 0; i <= n; i++) { const x = l + h * i, y = d * f(x); if (Number.isFinite(y) && y < best[1]) best = [x, y] } l = Math.max(a, best[0] - 2 * h); r = Math.min(b, best[0] + 2 * h) } return d * best[1] }
export const mn = (f, a = -60, b = 60) => tim(f, a, b, 1), mx = (f, a = -60, b = 60) => tim(f, a, b, -1)
// nhiều biến: mau(u) đổi bộ số trong [0;1]^k thành bộ số thoả đề (null = không thoả); dò ngẫu nhiên rồi leo quanh điểm tốt nhất
const do2 = (k, mau, f, d) => { let b = null, v = Infinity; const thu = (u) => { const x = mau(u); if (!x) return; const y = d * f(...x); if (Number.isFinite(y) && y < v) { v = y; b = u } }
  for (let i = 0; i < 40000; i++) thu(Array.from({ length: k }, () => { const r = ng(); return r < 0.05 ? 0 : r > 0.95 ? 1 : r })); for (let s = 0.2, j = 0; j < 48; j++, s *= 0.72) for (let i = 0; i < 600; i++) thu(b.map((x) => Math.min(1, Math.max(0, x + s * (ng() * 2 - 1))))); return d * v }
export const nho = (k, m, f) => do2(k, m, f, 1), lon = (k, m, f) => do2(k, m, f, -1)
export const duong = (u) => u.map((x) => 12 * x + 1e-6), moi = (u) => u.map((x) => 20 * x - 10), cung = (r) => ([u]) => [r * Math.cos((u * Math.PI) / 2), r * Math.sin((u * Math.PI) / 2)]
export const tong = (s) => (u) => { const t = u.reduce((a, b) => a + b, 0); return t ? u.map((x) => (x * s) / t) : null }
// hai số nguyên từ a đến b thoả g: [nhỏ nhất, lớn nhất] của f
export const ng2 = (g, f, a = 0, b = 60) => { const v = []; for (let x = a; x <= b; x++) for (let y = a; y <= b; y++) if (g(x, y)) v.push(f(x, y)); return [Math.min(...v), Math.max(...v)] }
