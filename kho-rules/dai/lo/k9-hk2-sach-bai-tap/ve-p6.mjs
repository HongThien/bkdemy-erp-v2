// Hình vẽ cho PHẦN 6 (bài thực tế tìm giá trị lớn nhất, nhỏ nhất): 5 hình vẽ bằng code theo đúng dữ kiện đề.
// ks19381.3 dùng lại hình rào chữ E của sổ tay (../k9-hk2-so-tay/hinh-thuc-te.mjs).
import { HINH_TT } from '../k9-hk2-so-tay/hinh-thuc-te.mjs'

const MUC = '#33404d', f = (x) => +x.toFixed(1)
const khung = (w, h, ten, trong) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ten}" style="display:block;width:100%;max-width:${w}px;height:auto;margin:8px auto;background:#fff;border-radius:8px" font-family="'Times New Roman',serif" font-size="16" fill="${MUC}"><rect width="${w}" height="${h}" rx="8" fill="#fff"/>${trong}</svg>`
const chu = (x, y, t, o = '') => `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" ${o}>${t}</text>`
const doan = (a, b, o = '') => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${MUC}" stroke-width="1.6" ${o}/>`
const da = (P, fill, o = '') => `<polygon points="${P.map((p) => p.map(f).join(',')).join(' ')}" fill="${fill}" stroke="${MUC}" stroke-width="1.6" ${o}/>`
const nd = 'stroke-dasharray="6 4"'

// 2664: miếng giấy hình vuông cạnh 20 cm, tâm O, bốn điểm cách O một khoảng x trên hai đường qua O song song các cạnh
const gap = (() => {
  const L = 40, T = 20, S = 300, O = [L + S / 2, T + S / 2], k = 105, // x vẽ minh hoạ = 7 cm (15 px mỗi cm)
    C = [[L, T], [L + S, T], [L + S, T + S], [L, T + S]], Mm = [O[0], O[1] - k], R = [O[0] + k, O[1]], B = [O[0], O[1] + k], Lt = [O[0] - k, O[1]]
  let s = `<rect x="${L}" y="${T}" width="${S}" height="${S}" fill="none" stroke="${MUC}" stroke-width="1.6"/>`
  s += da([C[1], Mm, R], '#c9d3dc') + da([C[2], R, B], '#c9d3dc') + da([C[3], B, Lt], '#c9d3dc') + da([C[0], Lt, Mm], '#c9d3dc')
  s += doan([O[0], T], [O[0], T + S], nd) + doan([L, O[1]], [L + S, O[1]], nd)
  s += `<circle cx="${O[0]}" cy="${O[1]}" r="3" fill="${MUC}"/>` + chu(O[0] + 12, O[1] + 18, 'O', 'font-style="italic"') + chu(O[0] + 12, Mm[1] - 6, 'M', 'font-style="italic"') + chu(O[0] - 11, O[1] - k / 2, 'x', 'font-style="italic"')
  s += chu(L + S / 2, T + S + 22, '20 cm', 'font-size="15"')
  return khung(380, 372, 'Miếng giấy hình vuông cắt theo phần tô đậm', s)
})()

// 2488: góc tường, hộp kỹ thuật 90 × 60 cm, tấm vách qua đỉnh ngoài của hộp
const vach = (() => {
  const k = 1.6, O = [50, 250], at = (x, y) => [O[0] + x * k, O[1] - y * k]
  const a = at(180, 0), b = at(0, 120), P = at(90, 60), X = at(90, 0), Y = at(0, 60)
  let s = da([X, a, P], '#c9d3dc') + da([Y, P, b], '#c9d3dc')
  s += `<rect x="${f(O[0])}" y="${f(P[1])}" width="${f(90 * k)}" height="${f(60 * k)}" fill="#f1f4f7" stroke="${MUC}" stroke-width="1.6"/>`
  s += `<line x1="${O[0]}" y1="${O[1]}" x2="${f(a[0] + 12)}" y2="${O[1]}" stroke="${MUC}" stroke-width="3.5"/><line x1="${O[0]}" y1="${O[1]}" x2="${O[0]}" y2="${f(b[1] - 12)}" stroke="${MUC}" stroke-width="3.5"/>`
  s += doan(a, b, 'stroke-width="2.4"')
  s += chu(O[0] + 45 * k, O[1] - 30 * k + 5, 'Hộp kỹ thuật', 'font-size="15"') + chu(O[0] + 45 * k, O[1] + 22, '90 cm', 'font-size="15"') + `<text x="${O[0] - 8}" y="${f(O[1] - 30 * k + 5)}" text-anchor="end" font-size="15">60 cm</text>`
  s += chu(P[0] + 62, P[1] - 30, 'tấm vách', 'font-size="15"')
  return khung(380, 285, 'Hộp kỹ thuật ở góc tường và tấm vách', s)
})()

// 3576: vườn hình vuông cạnh 20 m, đường tròn lớn nội tiếp, hai đường tròn nhỏ có đường kính nối nhau trên một đường kính
const vuon = (() => {
  const k = 16, L = 20, T = 20, S = 20 * k, c = [L + S / 2, T + S / 2], R = S / 2, r1 = 6 * k, r2 = 4 * k, x1 = c[0] - R + r1, x2 = c[0] + R - r2
  let s = `<path fill-rule="evenodd" fill="#c9d3dc" stroke="${MUC}" stroke-width="1.6" d="M${L} ${T}H${L + S}V${T + S}H${L}Z M${c[0] - R} ${c[1]}A${R} ${R} 0 1 0 ${c[0] + R} ${c[1]}A${R} ${R} 0 1 0 ${c[0] - R} ${c[1]}Z"/>`
  s += `<path fill="#c9d3dc" stroke="${MUC}" stroke-width="1.6" d="M${c[0] - R} ${c[1]}A${r1} ${r1} 0 0 0 ${c[0] - R + 2 * r1} ${c[1]}Z"/><path fill="#c9d3dc" stroke="${MUC}" stroke-width="1.6" d="M${c[0] + R - 2 * r2} ${c[1]}A${r2} ${r2} 0 0 1 ${c[0] + R} ${c[1]}Z"/>`
  s += `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="none" stroke="${MUC}" stroke-width="1.6"/><circle cx="${x1}" cy="${c[1]}" r="${r1}" fill="none" stroke="${MUC}" stroke-width="1.6"/><circle cx="${x2}" cy="${c[1]}" r="${r2}" fill="none" stroke="${MUC}" stroke-width="1.6"/>` + doan([c[0] - R, c[1]], [c[0] + R, c[1]])
  s += chu(48, 50, 'Cỏ') + chu(L + S - 28, 50, 'Cỏ') + chu(48, T + S - 18, 'Cỏ') + chu(L + S - 28, T + S - 18, 'Cỏ') + chu(c[0], 64, 'Hoa') + chu(c[0], T + S - 48, 'Hoa') + chu(x1, c[1] + 46, 'Cỏ') + chu(x2, c[1] - 34, 'Cỏ')
  return khung(360, 360, 'Khu vườn hình vuông với đường tròn lớn và hai đường tròn nhỏ', s)
})()

// 3754: họa tiết trên tấm bìa hình vuông ABCD cạnh 4 cm (vẽ với khoảng cách t = 0,8 cm)
const hoaTiet = (() => {
  const k = 80, L = 30, T = 30, S = 4 * k, t = 0.8 * k, c = L + S / 2, A = [L, T], B = [L + S, T], Cc = [L + S, T + S], D = [L, T + S]
  const top = [c, T + t], rt = [L + S - t, c], bt = [c, T + S - t], lf = [L + t, c]
  let s = da([top, rt, bt, lf], '#f3e1c4')
  s += da([[c - t, T], [c + t, T], top], '#e8aeae') + da([[c - t, T + S], [c + t, T + S], bt], '#e8aeae') + da([[L, c - t], [L, c + t], lf], '#b3bcec') + da([[L + S, c - t], [L + S, c + t], rt], '#b3bcec')
  s += `<rect x="${L}" y="${T}" width="${S}" height="${S}" fill="none" stroke="${MUC}" stroke-width="1.6"/>`
  s += doan([c - t, T], [L + S, c + t]) + doan([c + t, T], [L, c + t]) + doan([L, c - t], [c + t, T + S]) + doan([L + S, c - t], [c - t, T + S])
  s += chu(A[0] - 12, A[1] - 6, 'A', 'font-style="italic"') + chu(B[0] + 12, B[1] - 6, 'B', 'font-style="italic"') + chu(Cc[0] + 12, Cc[1] + 18, 'C', 'font-style="italic"') + chu(D[0] - 12, D[1] + 18, 'D', 'font-style="italic"')
  return khung(380, 390, 'Họa tiết gồm hình vuông nhỏ ở giữa và bốn tam giác cân', s)
})()

export const VE = { 'ks19381.3': HINH_TT.h3570, '2664': gap, '2488': vach, '3576': vuon, '3754': hoaTiet }
