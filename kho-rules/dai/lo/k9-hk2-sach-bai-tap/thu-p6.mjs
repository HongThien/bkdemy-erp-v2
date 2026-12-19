// Thử PHẦN 6 (bài thực tế tìm giá trị lớn nhất, nhỏ nhất): với MỖI câu, dựng hàm mục tiêu thẳng từ lời ĐỀ rồi QUÉT lưới (số nguyên khi đề
// là số người, số xe, số lần…) để tìm điểm lớn nhất / nhỏ nhất, so với số trong `dap_an` của chon-p6.json.
// node kho-rules/dai/lo/k9-hk2-sach-bai-tap/thu-p6.mjs
import fs from 'node:fs'
const C = JSON.parse(fs.readFileSync(new URL('./chon-p6.json', import.meta.url), 'utf8'))
const PI = Math.PI, sq = Math.sqrt, r2 = (x) => +x.toFixed(2)
const ns = (s) => (String(s).replace(/\\(?:dfrac|frac|sqrt)/g, '').match(/-?\d+(?:[.,]\d+)?/g) ?? []).map((x) => +x.replace(',', '.'))
// quét x = lo, lo+st, … ≤ hi (đúng bước), trả [x tốt nhất, giá trị]; dau = 1 tìm lớn nhất, -1 tìm nhỏ nhất, ràng buộc ok(x)
const Q = (lo, hi, st, f, dau = 1, ok = () => true) => { let bx = null, bv = -Infinity; for (let i = Math.round(lo / st); i <= Math.round(hi / st); i++) { const x = i * st; if (!ok(x)) continue; const v = dau * f(x); if (v > bv + 1e-12) { bv = v; bx = x } } return [bx, dau * bv] }
// quét lưới hai biến
const Q2 = (a1, a2, sa, b1, b2, sb, f, dau, ok) => { let b = null, bv = -Infinity; for (let i = Math.round(a1 / sa); i <= Math.round(a2 / sa); i++) for (let j = Math.round(b1 / sb); j <= Math.round(b2 / sb); j++) { const x = i * sa, y = j * sb; if (!ok(x, y)) continue; const v = dau * f(x, y); if (v > bv + 1e-12) { bv = v; b = [x, y] } } return [...b, dau * bv] }
// quét ba biến nguyên
const Q3 = (A, B, Cc, f, dau, ok) => { let b = null, bv = -Infinity; for (let x = A[0]; x <= A[1]; x++) for (let y = B[0]; y <= B[1]; y++) for (let z = Cc[0]; z <= Cc[1]; z++) { if (!ok(x, y, z)) continue; const v = dau * f(x, y, z); if (v > bv + 1e-12) { bv = v; b = [x, y, z] } } return [...b, dau * bv] }
const heron = (a, b, c) => { const s = (a + b + c) / 2, t = s * (s - a) * (s - b) * (s - c); return t > 0 ? sq(t) : 0 }
const shoe = (P) => Math.abs(P.reduce((s, p, i) => s + p[0] * P[(i + 1) % P.length][1] - P[(i + 1) % P.length][0] * p[1], 0)) / 2
const gan = (x, y, e = 1e-3) => Math.abs(x - y) < e

const T = {
  // ── 6.1.1 Doanh thu lớn nhất. k = số lần tăng / giảm giá
  '3690': () => { const [k] = Q(0, 11, 1, (k) => (200 - 10 * k) * (28000 + 2000 * k)), a = 200 - 10 * k; return (95 < a && a < 105 ? 'A' : a < 95 ? 'B' : a > 165 ? 'C' : 'D') },
  '4097': () => { const [k] = Q(0, 50, 1, (k) => (2e6 + 5e4 * k) * (50 - k)); return [(2e6 + 5e4 * k) / 1e6] },
  '3913': () => { const [k] = Q(0, 20, 1, (k) => (500 + 50 * k) * (100 - 5 * k)); return [500 + 50 * k] },
  '3552': () => { const [k, v] = Q(0, 30, 1, (k) => (50000 + 5000 * k) * (300 - 10 * k)); return [5 * k, v / 1e6] },
  '3857': () => { const [k, v] = Q(1, 24, 1, (k) => (120000 - 5000 * k) * (30 + 5 * k)); return [k, v / 1e6] },
  '3729': () => { const [k, v] = Q(0, 20, 1, (k) => (800 - 20 * k) * (40 + 4 * k)); return [800 - 20 * k, v / 1000] },
  'ks19829.3': () => { const [k] = Q(0, 30, 1, (k) => (240 + 10 * k) * (600 - 20 * k) + 40 * 20 * k); return [240 + 10 * k] },
  'ks19902.3': () => { const [k, v] = Q(0, 50, 1, (k) => (2500 - 50 * k) * (30000 + 2000 * k) + 50 * k * 10000); return [v / 1e6] },
  '3582': () => { const [n, v] = Q(20, 40, 1, (n) => n * (700 - 10 * (n - 20))); return [n, v / 1000] },
  // ── 6.2.1 Lợi nhuận lớn nhất
  'dc22.26': () => { const [k] = Q(0, 18, 1, (k) => (25 - k - 7) * (200 + 20 * k)); return [25 - k] },
  '4089': () => { const [k, v] = Q(0, 24, 1, (k) => (600 + 10 * k - 400) * (120 - 5 * k)); return [600 + 10 * k, v / 1000] },
  '3836': () => { const [k, v] = Q(0, 40, 1, (k) => (4000 - 100 * k) * (600 + 20 * k)); return [(27000 - 100 * k) / 1000] },
  'ks15823.3': () => { const [k, v] = Q(0, 20, 1, (k) => (4000 - 200 * k) * (500 + 50 * k)); return [(22000 - 200 * k) / 1000, v / 1000] },
  'ks19343.3': () => { const [k] = Q(0, 3000, 1, (k) => (3000 + k) * (100000 - 30 * k)); return [k] },
  'ks19910.3': () => { const ok = (k) => (100 - (80 - k)) * (20 + 2 * k) - 1000 >= 408; const [k] = Q(0, 30, 1, (k) => (30 - k) * (20 + 2 * k), 1, ok); return [80 - k] },
  // ── 6.3.1 Chi phí thấp nhất theo số máy, tốc độ
  'ks19789.3': () => { const [n] = Q(1, 60, 1, (n) => 150 * n + 160 * (6000 / (100 * n)), -1); return [n] },
  'ks19870.3': () => { const c = 160 / 10 ** 2, [v] = Q(1, 60, 0.5, (v) => (360 + c * v * v) / v, -1); return [v] },
  '4117': () => { const [n] = Q(1, 100, 1, (n) => 400 * n + 300 * (12000 / (40 * n)), -1); return [n] },
  'ks18766.3': () => { const [n, v] = Q(1, 100, 1, (n) => 1e6 * n + 20000 * (135000 / (300 * n)), -1); return [n, v / 1e6] },
  // ── 6.4.1 Chu vi – diện tích (cho tổng, hỏi lớn nhất của tích)
  '4300': () => { const [a, v] = Q(0.5, 7.5, 0.5, (a) => a * (8 - a)); return [a, v] },
  'dc22.25': () => { const [x] = Q(1, 299, 1, (x) => x * (300 - x)); return [x] },
  '2689': () => { const [a, v] = Q(1, 106, 1, (a) => a * (213 - a)); return [a, 213 - a, v] },
  'ks18961.3': () => { const [, v] = Q(1, 39.5, 0.5, (x) => x * (80 - 2 * x)); return [v] },
  'dc15.36': () => { const [x, v] = Q(0.5, 11.5, 0.5, (x) => x * (24 - 2 * x)); return [x, 24 - 2 * x, v] },
  '3768': () => { const [x, v] = Q(1, 41, 0.5, (x) => x * (42 - x), 1, (x) => x <= 20 && 42 - x <= 30); return [x, v] },
  'ks19847.3': () => { const [, v] = Q(0.5, 19.5, 0.5, (a) => a * ((100 - 5 * a) / 4) / 2); return [v] },
  'ks19381.3': () => { const [, v] = Q(1, 99, 0.5, (x) => x * ((1.5e7 - 150000 * x) / 60000)); return [v] },
  '2584': () => { const [b, v] = Q(1, 99, 0.5, (b) => b * ((12e6 - 120000 * b) / 50000)); return [(12e6 - 120000 * b) / 50000, b, v] },
  'ks19849.3': () => { const [d, v] = Q(0.01, 0.89, 0.01, (d) => d * ((216 - 240 * d) / 90)); return [r2((216 - 240 * d) / 90), r2(d), r2(v)] },
  // ── 6.4.2 Cho tích – hỏi nhỏ nhất của tổng / lớn nhất phần còn lại
  'ks19940.3': () => { let m = 1e9; for (let a = 1; a <= 240; a++) if (240 % a === 0) m = Math.min(m, 2 * (a + 240 / a)); return [m] },
  'ks19143.3': () => { const [a, v] = Q(3, 399, 0.5, (a) => (a - 2) * (400 / a - 2), 1, (a) => 400 / a > 2); return [a, 400 / a, v] },
  '2542': () => { const [a, v] = Q(3.5, 863, 0.5, (a) => (a - 3) * (864 / a - 2), 1, (a) => 864 / a > 2); return [a, 864 / a, v] },
  'ks18752.3': () => { const [a] = Q(1, 600, 0.5, (a) => 550 * a + 275 * (a + 2 * (600 / a) - 1.4), -1); return [2 * (a + 600 / a)] },
  // ── 6.5.1 Hình hộp: biết thể tích, tìm kích thước tốn ít vật liệu nhất (quét cạnh đáy x bước 0,0001)
  'dc21.20': () => { const [x, v] = Q(0.5, 12, 0.001, (x) => 2 * x * x + 4 * x * (27 / (x * x)), -1); return [x, r2(v)] },
  '3797': () => { const [x] = Q(0.5, 20, 0.001, (x) => x * x + 4 * x * (32 / (x * x)), -1); return [x, r2(32 / (x * x))] },
  'ks16249.3': () => { const [x] = Q(0.5, 20, 0.001, (x) => x * x + 4 * x * (13.5 / (x * x)), -1); return [x] },
  '2590': () => { const [x] = Q(0.5, 20, 0.001, (x) => 100000 * x * x + 50000 * 4 * x * (8 / (x * x)), -1); return [x] },
  '4058': () => { const [x] = Q(0.5, 20, 0.001, (x) => 120000 * x * x + 90000 * 4 * x * (18 / (x * x)), -1); return [x, r2(18 / (x * x))] },
  'ks15985.3': () => { const [w] = Q(0.5, 20, 0.001, (w) => { const L = 27 / (w * w), h = w; return 2 * (L * w + L * h + w * h) }, -1); return [27 / (w * w), w] },
  '4172': () => { const [x] = Q(0.5, 20, 0.001, (x) => { const h = 18 / (3 * x * x); return 3 * x * x + 2 * (4 * x) * h }, -1); return [x, 3 * x, r2(18 / (3 * x * x))] },
  '2599': () => { const [a] = Q(0.2, 10, 0.001, (a) => { const h = 2.25 / (3 * a * a); return 3 * a * a + 2 * (4 * a) * h }, -1); return [a, 3 * a, r2(2.25 / (3 * a * a))] },
  '2473': () => { const [, v] = Q(1, 100, 0.001, (x) => { const h = 4500 / (2 * x * x); return 500000 * (2 * x * x + 2 * (3 * x) * h) }, -1); return [Math.round(v / 1e6)] },
  'ks19866.3': () => { const [, v] = Q(1, 50, 0.001, (x) => { const h = 400 / (4 * x * x); return 400000 * (4 * x * x + 2 * (5 * x) * h) }, -1); return [Math.round(v / 1e6)] },
  'dc18.8': () => { const [, v] = Q(0.5, 20, 0.001, (x) => { const h = 4 / (x * x); return 500000 * 2 * x * x + 1e6 * 4 * x * h }, -1); return [Math.round(v / 1e6)] },
  'ks19787.3': () => { const [, v] = Q(1, 50, 0.001, (x) => { const L = 2 * x, w = x, h = 576 / (L * w), S = 2 * (L * w + L * h + w * h); return 50 * S / 1e4 * 100000 }, -1); return [Math.round(v)] },
  'ks15757.2': () => { const [, v] = Q(0.3, 3, 0.0001, (w) => { const L = 2 * w, h = 1 / (L * w); return 500000 * L * w + 250000 * 2 * (L + w) * h }, -1); return [Math.round(v / 1000) * 1000] },
  // ── 6.6.1 Cắt, gấp tấm bìa
  'ks19229.3': () => { const [x, v] = Q(0.001, 2.999, 0.001, (x) => x * (6 - 2 * x) ** 2); return [r2(x), r2(v)] },
  'dc16.17': () => { const [x] = Q(0.001, 9.999, 0.001, (x) => x * (20 - 2 * x) ** 2); return gan(x, 10 / 3, 0.002) ? [10, 3] : [x] },
  'ks19918.3': () => { const [x, v] = Q(0.01, 14.99, 0.01, (x) => 2 * x * (50 - 2 * x) + 2 * x * (30 - 2 * x)); return [r2(x), r2(v)] },
  '3493': () => { const [x, v] = Q(0.01, 29.99, 0.01, (x) => 4 * x * (60 - 2 * x)); return [r2(x), r2(v)] },
  '2452': () => { const [, v] = Q(0.1, 29.9, 0.1, (a) => 20 * a * (30 - a)); return [r2(v)] },
  'ks18732.3': () => { const [, v] = Q(0.1, 44.9, 0.1, (a) => 24 * a * (45 - a)); return [r2(v)] },
  '4110': () => { const [x, v] = Q(0.01, 19.99, 0.01, (x) => 100 * x * (40 - 2 * x)); return [r2(x), r2(v)] },
  '4012': () => { const [x, v] = Q(0.01, 19.99, 0.01, (x) => x * (64 - 2 * x) * (40 - 2 * x), 1, (x) => 2500 * (64 * 40 - 4 * x * x) <= 4440000 + 1e-6); return [r2(x), r2(v)] },
  'dc11.33': () => { const [x, v] = Q(0.001, 5.999, 0.001, (x) => 10 * heron(3, 3, x)); return gan(x, 3 * sq(2), 0.002) ? [3, 2, r2(v)] : [x] },
  '2507': () => { const [x] = Q(3.001, 5.999, 0.001, (x) => 5 * heron(x, x, 12 - 2 * x)); return [r2(x)] },
  '3831': () => { const [x, v] = Q(0.01, 29.99, 0.01, (x) => 60 * x * (30 - x)); return [r2(x), r2(v)] },
  '2649': () => { const [, v] = Q(20.001, 39.999, 0.001, (x) => 50 * heron(x, x, 80 - 2 * x)); return [Math.round(v)] },
  '2664': () => { const [x] = Q(0.001, 9.999, 0.001, (x) => (1 / 3) * (2 * x * x) * sq(100 + (10 - x) ** 2 - x * x)); return [r2(x)] },
  // ── 6.7.1 Hình chữ nhật nội tiếp tam giác
  'ks16515.2': () => { const [, v] = Q(1, 79, 0.5, (d) => (d * sq(2)) * ((80 - d) / sq(2))); return [Math.round(v)] },
  '3635': () => { const [x] = Q(0.01, 4.99, 0.01, (x) => (10 - 2 * x) * (x * sq(3))); return [r2(x)] },
  'ks19103.3': () => { const [, v] = Q(0.01, 49.99, 0.01, (x) => (100 - 2 * x) * (x * sq(3))); return gan(v, 1250 * sq(3), 0.05) ? [1250, 3] : [v] },
  'ks16796.3': () => { for (const [b, h] of [[10, 6], [7, 4], [13, 9]]) { const [t] = Q(0.01, h - 0.01, 0.01, (t) => b * (1 - t / h) * t); if (!gan(t, h / 2, 0.011)) return [-1] } return [] },
  '2517': () => { for (const [a, b] of [[5, 5], [2, 12.5], [10, 2.5]]) { const [, v] = Q(0.01, a - 0.01, 0.01, (m) => m * b * (1 - m / a)); if (!gan(v, 6.25, 1e-3)) return [-1] } return [Math.round(6.25 * 70000)] },
  '2488': () => { const [a] = Q(90.01, 600, 0.01, (a) => a * (60 * a / (a - 90)) / 2 - 5400, -1); const b = 60 * a / (a - 90), L = Math.hypot(a, b); return gan(L, 60 * sq(13), 0.05) ? [60, 13] : [L] },
  // ── 6.8.1 Hình vuông nội tiếp hình vuông
  '3546': () => { const [, v] = Q(0.05, 7.95, 0.05, (t) => t * t + (8 - t) ** 2, -1); return [Math.round(v)] },
  '2669': () => { const [x] = Q(0.05, 9.95, 0.05, (x) => 4 * Math.hypot(x, 10 - x), -1); return [x] },
  '3576': () => { const [, v] = Q(0.05, 9.95, 0.05, (r) => 100 * PI - (PI / 2) * (r * r + (10 - r) ** 2)); const hoa = v, co = 400 - hoa; return [Math.round((120000 * co + 200000 * hoa) / 1000)] },
  // ── 6.9.1 Hình chữ nhật và hình tròn
  '4279': () => { const [a] = Q(1, 39, 0.001, (a) => a * sq(1600 - a * a)); return [Math.round(a), Math.round(sq(1600 - a * a))] },
  'ks15759.3': () => { const [, v] = Q(0.01, 9.99, 0.01, (x) => 2 * x * sq(100 - x * x)); return [Math.round(v)] },
  '2643': () => { const [, v] = Q(0.001, 0.999, 0.001, (x) => 2 * x * sq(1 - x * x)); return [r2(PI / 2 - v)] },
  'dc11.49': () => { const [a] = Q(1, 399, 0.5, (a) => a * a + (400 / a) ** 2, -1); return [a, 400 / a] },
  'dc11.21': () => { const [, v] = Q(1, 728, 0.5, (a) => 3.14 * (a * a + (729 / a) ** 2) / 4 - 729, -1); return [r2(v)] },
  '2605': () => { const [x] = Q(0.01, 3.5, 0.0005, (x) => { const y = (8 - x - PI * x / 2) / 2; return y > 0 ? x * y + PI * x * x / 8 : -1 }); return [r2(x), r2((8 - x - PI * x / 2) / 2)] },
  // ── 6.9.2 Đường đi ngắn nhất, nhanh nhất, rẻ nhất
  '3625': () => { const [x] = Q(0, 26, 0.001, (x) => sq(25 + x * x) / 12 + (26 - x) / 13, -1); return [r2(x)] },
  'ks19908.3': () => { const [x] = Q(0, 7, 0.001, (x) => sq(1 + x * x) / 12 + (7 - x) / 13, -1); return [r2(x)] },
  '4137': () => { const [x, v] = Q(0, 6, 0.001, (x) => 4000 * (6 - x) + 5000 * sq(16 + x * x), -1); return gan(x, 16 / 3, 0.002) && gan(v, 36000, 0.5) ? [16, 3, 36000] : [x, v] },
  '3879': () => { const [x, v] = Q(0, 4, 0.001, (x) => sq(4 + x * x) / 6 + (4 - x) / 10, -1); return [r2(x), Math.round(v * 60)] },
  '4051': () => { const [x] = Q(0, 30, 0.001, (x) => sq(225 + x * x) + sq(625 + (30 - x) ** 2), -1); return [r2(sq(225 + x * x))] },
  // ── 6.9.3 Các bài tối ưu khác
  '3692': () => { const [t] = Q(0.01, 3.99, 0.01, (t) => 2 * (2 * t) + 2 * (6.4 - 0.4 * t * t)); const m = 3 * (4 * t + 2 * (6.4 - 0.4 * t * t)); const L = [55.6, 54.2, 53.4, 52.6]; let k = 0; for (let i = 1; i < 4; i++) if (Math.abs(L[i] - m) < Math.abs(L[k] - m)) k = i; return 'ABCD'[k] },
  'T1080000001626': () => { const [a, v] = Q(0.01, 11.99, 0.01, (a) => 8 * a * (12 - a)); return [r2(a), r2(v)] },
  '4246': () => { const [r] = Q(0.2, 5, 0.0001, (r) => 2 * PI * r * r + 2 * PI * r * (25 / (PI * r * r)), -1); return [r2(25 / (PI * r * r))] },
  'dc16.19': () => { const [, v] = Q(0.001, 0.999, 0.001, (k) => 300 * k * (1 - k)); return [Math.round(v)] },
  'dc14.20': () => { const [a, b, c, v] = Q3([1, 58], [1, 58], [1, 58], (a, b, c) => (a / 4) ** 2 + (b / 4) ** 2 + (c / 4) ** 2, -1, (a, b, c) => a + b + c === 60); return [a, v] },
  'dc18.11': () => { let ok = true, mn = 9, am = null; for (let a = 1; a <= 98; a++) for (let b = 1; a + b <= 99; b++) { const c = 100 - a - b, s = (a * a + b * b + c * c) / 1e4; if (s >= 1) ok = false; if (s < mn) { mn = s; am = [a, b, c] } } return ok && am.every((v) => v >= 33 && v <= 34) ? [] : [-1] },
  'ks16848.3': () => { const [, v] = Q(0.01, 9.99, 0.01, (t) => shoe([[0, 10], [t, 0], [10, t]]), -1); return [r2(v)] },
  'ks16355.3': () => { const [r, v] = Q(1, 22, 1, (r) => PI / 4 * (r * r + (23 - r) ** 2)); return [Math.max(r, 23 - r), Math.min(r, 23 - r)] },
  'ks18750.3': () => { const [r] = Q(1, 24, 1, (r) => PI / 4 * (r * r + (25 - r) ** 2)); return [Math.max(r, 25 - r), Math.min(r, 25 - r)] },
  '3943': () => { const [p] = Q(0.01, 20, 0.001, (p) => { const m = (p * p + 400) / 40, n = (p * p + 400) / (2 * p); return Math.hypot(m, n) }, -1, (p) => (p * p + 400) / 40 <= 20 && (p * p + 400) / (2 * p) <= 30); const m = (p * p + 400) / 40, n = (p * p + 400) / (2 * p), L = Math.hypot(m, n); return gan(L, 15 * sq(3), 0.001) ? [15, 3] : [L] },
  '3754': () => { const S = (t) => shoe([[2, 4 - t], [4 - t, 2], [2, t], [t, 2]]) + 4 * t * t; const [, v] = Q(0.001, 1.999, 0.001, S, -1); return gan(v, 16 / 3, 1e-3) ? [16, 3] : [v] },
  'ks19421.3': () => { const [v1, v2, e] = Q2(0.05, 6, 0.05, 0.05, 6, 0.05, (a, b) => a + b + 6 / a + 24 / b, -1, (a, b) => a + b <= 6 + 1e-9); return [r2(v1), r2(v2), r2(e)] },
  'ks16627.2': () => { let bt = 0, bT = -1; for (let t = 1; t <= 99; t++) { const [x] = Q(0.25, 400, 0.25, (x) => 400 * x - x * x - (x * x + 280 * x + 10) - t * x); if (t * x > bT) { bT = t * x; bt = t } } const [x, L] = Q(0.25, 400, 0.25, (x) => 400 * x - x * x - (x * x + 280 * x + 10) - bt * x); return [bt, x, L] },
  'ks15578.3': () => { const pats = []; for (let a = 0; a <= 10; a++) { const b = Math.floor((74 - 7 * a) / 5); pats.push([a, b]) } let f = new Map([[0, 0]]); for (let n = 1; n <= 400; n++) { const g = new Map(); for (const [a, b] of f) for (const [pa, pb] of pats) { const na = Math.min(1000, a + pa), nb = Math.min(2000, b + pb); if ((g.get(na) ?? -1) < nb) g.set(na, nb) } f = g; if ((f.get(1000) ?? 0) >= 2000) return [n] } return [-1] },
  '4293': () => { const [, v] = Q(2, 20, 0.001, (d) => { const c = 1.1 * d, b = 1.25 * c, a = 1.8 * b; return a + b + c + d + 1 / d }, -1); return [r2(v * 1) === 12.4 ? 12.4 : v] },
  'dc05.4': () => { const A = [-sq(200 * 200 - 50 * 50), 0], B = [0, -50]; const [s, v] = Q(0.01, 300, 0.01, (s) => 10 * Math.hypot(s, 50) / (s - A[0]), -1); const u = [A[0] - B[0], A[1] - B[1]], w = [s - B[0], 0 - B[1]], ang = Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))) * 180 / PI; return [r2(v), Math.round(ang)] },
  '3955': () => { const [m, c, r, v] = (() => { let b = null, bv = 1e18; for (let m = 10; m <= 50; m++) for (let c = 1; c <= 20; c++) for (let r = 8; r <= 50; r++) { const M = m / 10, Cc = c / 10, R = r / 10; if (M + Cc + R > 5 + 1e-9 || 1200 * M + 5000 * Cc + 1000 * R < 4000 - 1e-9) continue; const v = 30000 * M + 200000 * Cc + 20000 * R; if (v < bv) { bv = v; b = [M, Cc, R] } } return [...b, bv] })(); return [m, c, r, Math.round(v)] },
  // ── 6.10.1 / 6.10.2 Tối ưu có miền điều kiện
  'ks19886.3': () => { const [a, b, v] = Q2(0, 6, 1, 0, 12, 1, (a, b) => 300 * a + 100 * b, 1, (a, b) => 2 * a + b <= 12 && a + b >= 8); return [a, b, v] },
  'ks18756.3': () => { const [a, b, v] = Q2(0, 100, 0.5, 0, 100, 0.5, (a, b) => 400000 * a + 300000 * b, 1, (a, b) => 2 * a + 4 * b <= 200 && 2 * a + b <= 80); return [a, b, v / 1e6] },
  'ks19860.3': () => { const [a, b, v] = Q2(0, 50, 1, 0, 20, 1, (a, b) => 50 * a + 110 * b, 1, (a, b) => 10 * a + 25 * b <= 500 && a + b <= 32); return [a, b, v] },
  'ks19793.3': () => { const [c, k, v] = Q2(0, 5, 0.5, 0, 5, 0.5, (c, k) => 50 * c + 75 * k, 1, (c, k) => c + k <= 5 && 3 * c + 5 * k <= 18); return [c, k, v] },
  '4165': () => { const [, , v] = Q2(0, 100, 1, 0, 60, 1, (x, y) => 35 * x + 60 * y, 1, (x, y) => 2 * x + 3 * y <= 165 && x + 2 * y <= 100); return [v] },
  '3595': () => { const [a, b, v] = Q2(0, 500, 1, 0, 400, 1, (a, b) => 90 * a + 70 * b, -1, (a, b) => a + b >= 300 && a >= b / 2 && b >= a / 2); return [a, b, v / 1000] },
  '3519': () => { const [a, b, v] = Q2(0, 200, 1, 0, 240, 1, (a, b) => 24 * a + 15 * b, 1, (a, b) => (2 * a + b) / 60 <= 8); return [a, b, v] },
  '2578': () => { const [a, b] = Q2(0, 16, 1, 0, 25, 1, (a, b) => 47 * a + 34 * b, -1, (a, b) => 15 * a + 12 * b >= 240 && 10 * a + 5 * b >= 130); return [a, b, 47 * a + 34 * b] },
  '2549': () => { const [a, b, v] = Q2(0, 10, 1, 0, 9, 1, (a, b) => 4 * a + 3 * b, -1, (a, b) => 4 * a + 2 * b >= 28 && 0.6 * a + 1.5 * b >= 9 - 1e-9); return [a, b, v] },
  '2524': () => { const [a, b, v] = Q2(0, 10, 1, 0, 12, 1, (a, b) => 4 * a + 3 * b, -1, (a, b) => 20 * a + 10 * b >= 160 && 2 * a + 4 * b >= 28); return [a, b, v] },
  'dc15.30': () => { const [x, y, v] = Q2(0, 8, 0.5, 0, 8, 0.5, (x, y) => 7 * x + 9 * y, 1, (x, y) => x + y <= 8 && 20 * x + 30 * y <= 180); return [x, y, v] },
  '4066': () => { const [a, b, v] = Q2(0, 22, 1, 0, 17, 1, (a, b) => 3.5 * a + 5.2 * b, -1, (a, b) => 35 * a + 45 * b === 750); return [a, 35, b, 45, r2(v)] },
  'ks19795.3': () => { const [a, b, v] = Q2(0, 44, 1, 0, 24, 1, (a, b) => 2.5 * a + 4.2 * b, -1, (a, b) => 25 * a + 45 * b === 1100); return [a, 25, b, 45, r2(v)] },
  'ks18971.3': () => { const [a, b, v] = Q2(0, 40, 1, 0, 20, 1, (a, b) => 3 * a + 5.5 * b, -1, (a, b) => 15 * a + 28 * b >= 325); return [r2(v)] },
  '4043': () => { const [x, y, z, v] = Q3([1, 10], [1, 10], [1, 10], (x, y, z) => 200 * x + 300 * y + 100 * z, 1, (x, y, z) => 100 * x + 200 * y + 100 * z <= 1000 && x + y >= 3); return [x, y, z, v] },
  'ks16905.1': () => { const [x, y, v] = Q2(0, 10, 1, 0, 4, 1, (x, y) => 220 * x + 630 * y, -1, (x, y) => x + 2 * y >= 14 && 0.4 * x + y >= 5 - 1e-9); return [x, y, v] },
}

let dat = 0, hong = [], thieu = [], chon = []
for (const l of Object.values(C.chon)) chon.push(...l); for (const l of Object.values(C.tong)) chon.push(...l)
for (const m of chon) {
  const f = T[m]; if (!f) { thieu.push(m); continue }
  let r; try { r = f() } catch (x) { hong.push(m + ' (lỗi ' + x.message + ')'); continue }
  if (r === true) { dat++; continue }
  if (typeof r === 'string') { if (String(C.dap_an[m]).trim()[0] === r) dat++; else hong.push(`${m}: thử ra phương án ${r} ≠ dap_an ${C.dap_an[m]}`); continue }
  const da = ns(C.dap_an[m]); if (r.length !== da.length || r.some((x, i) => Math.abs(x - da[i]) > 1e-6 * Math.max(1, Math.abs(x)))) hong.push(`${m}: thử ra [${r.map((x) => +(+x).toFixed(4))}] ≠ dap_an [${da}]`)
  else dat++
}
console.log(`đạt ${dat} / ${chon.length} câu chọn`)
if (hong.length) console.log('HỎNG:\n' + hong.join('\n'))
if (thieu.length) console.log('chưa có phép thử:', thieu.join(' '))
const thua = Object.keys(T).filter((m) => !chon.includes(m)); if (thua.length) console.log('phép thử thừa (không còn trong chọn):', thua.join(' '))
