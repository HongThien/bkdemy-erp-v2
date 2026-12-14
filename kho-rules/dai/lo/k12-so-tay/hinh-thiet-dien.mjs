// Hình cho bài THỂ TÍCH THEO THIẾT DIỆN (Thùy 14/12: "hình đề là hình thực tế, HS không hiểu — vẽ 3D có thiết diện + một hình 2D thiết diện và cách tính diện tích").
// Mỗi bài một dải ngang 3 hình: (1) vật thể 3D, thiết diện tô đỏ · (2) hình phẳng giải thích kích thước thiết diện · (3) thiết diện vẽ phẳng + công thức S.
// data-w="100" ⇒ dải hình full dòng phía trên lời giải. Nét khuất tính bằng tia từ điểm về phía người nhìn (khối lồi ⇒ viền ngoài = bao lồi).
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b', TO = '#cfe3f7', NHAT = '#9db4cc', HONG = '#f6d3d8'
const daySo = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n)
const chieu = (O, ux, dx, uz) => ([x, y, z]) => [O[0] + y * ux[0] + x * dx[0] + z * uz[0], O[1] + y * ux[1] + x * dx[1] + z * uz[1]]
const chu = (x, y, t, { co = 19, dam = false, mau = XANH, nghieng = false, giua = true } = {}) =>
  `<text x="${x}" y="${y}" font-size="${co}" font-family="Times New Roman, serif" stroke="#fff" stroke-width="4" paint-order="stroke"${nghieng ? ' font-style="italic"' : ''}${dam ? ' font-weight="bold"' : ''} fill="${mau}"${giua ? ' text-anchor="middle"' : ''}>${t}</text>`

// Câu 59 — vật có đáy là hình tròn x² + y² = 16, thiết diện vuông góc với Ox là tam giác đều
export function hinhC59() {
  const h = boHinh({ mau: XANH, co: 20 })
  const R = 4, x0 = 1.6, c0 = Math.sqrt(R * R - x0 * x0)
  const cao = (x) => Math.sqrt(3) * Math.sqrt(Math.max(0, R * R - x * x)) // chiều cao tam giác đều tại x
  // ── Hình 1: 3D (x sang phải, y chạy chéo ra sau–phải, z lên) ──
  const s1 = 27, q = 0.36 * s1
  const S = ([x, y, z]) => [150 + x * s1 + y * q, 245 - y * q - z * s1]
  const toiMat = [0.36, -1, 0.36] // hướng về phía người nhìn (S(toiMat) = 0, phía trước)
  const trong = ([x, y, z]) => Math.abs(x) < R && Math.abs(y) < Math.sqrt(R * R - x * x) && z > 0 && z < Math.sqrt(3) * (Math.sqrt(R * R - x * x) - Math.abs(y))
  const khuat = (p) => daySo(0.06, 14, 400).some((t) => trong([p[0] + t * toiMat[0], p[1] + t * toiMat[1], p[2] + t * toiMat[2]]))
  const veDuong3 = (ds, o = {}) => { // gộp các đoạn liền nhau cùng thấy / cùng khuất thành MỘT nét (nét đứt mới hiện đúng)
    let doan = [ds[0]], an = null
    const xa = () => { if (doan.length > 1) h.duong(doan.map(S), { ...o, dut: an, day: o.day ?? 1.6 }) }
    for (let i = 0; i + 1 < ds.length; i++) {
      const k = khuat(ds[i].map((v, j) => (v + ds[i + 1][j]) / 2))
      if (an !== null && k !== an) { xa(); doan = [ds[i]] }
      an = k; doan.push(ds[i + 1])
    }
    xa()
  }
  // viền ngoài của khối (khối lồi ⇒ viền = bao lồi các điểm chiếu)
  const baoLoi = (ps) => {
    ps = [...ps].sort((a, b) => a[0] - b[0] || a[1] - b[1])
    const cheo = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    const duoi = [], tren = []
    for (const p of ps) { while (duoi.length > 1 && cheo(duoi.at(-2), duoi.at(-1), p) <= 0) duoi.pop(); duoi.push(p) }
    for (const p of ps.reverse()) { while (tren.length > 1 && cheo(tren.at(-2), tren.at(-1), p) <= 0) tren.pop(); tren.push(p) }
    return [...duoi.slice(0, -1), ...tren.slice(0, -1)]
  }
  const day3 = daySo(0, 2 * Math.PI, 120).map((t) => [R * Math.cos(t), R * Math.sin(t), 0])
  h.vung(day3.map(S), { to: '#eaf2fb' })
  for (const x of [-3, -2, -1, 0, 3]) {
    const c = Math.sqrt(R * R - x * x)
    veDuong3([[x, -c, 0], [x, 0, cao(x)], [x, c, 0]], { mau: NHAT, day: 1.1 })
  }
  veDuong3(day3, { day: 1.6 })
  veDuong3(daySo(-R, R, 80).map((x) => [x, 0, cao(x)]), { day: 1.6 })
  h.duong(baoLoi([...day3, ...daySo(-R, R, 160).map((x) => [x, 0, cao(x)])].map(S)), { day: 1.9, kin: true })
  veDuong3(daySo(-R - 0.9, R + 1.0, 60).map((x) => [x, 0, 0]), { day: 1.2 }) // trục Ox: phần nằm dưới khối nét đứt
  h.mui(S([R + 0.9, 0, 0]), S([R + 1.5, 0, 0]), { day: 1.2, dau: 8 }).ten(S([R + 1.5, 0, 0]), 'x', { huong: -80 })
  const M = [x0, -c0, 0], N = [x0, c0, 0], A = [x0, 0, cao(x0)], H = [x0, 0, 0]
  h.vung([S(M), S(N), S(A)], { to: HONG, mo: 0.85 })
  h.duong([S(M), S(N), S(A)], { mau: DO, day: 2.2, kin: true })
  h.doan(S(A), S(H), { mau: DO, dut: true, day: 1.3 })
  h.diem(S([0, 0, 0]), 'O', { huong: -110 }).diem(S(H), 'H', { huong: -60 }).diem(S(M), 'M', { huong: -100 }).diem(S(N), 'N', { huong: 20 }).diem(S(A), 'A', { huong: 70 })
  // ── Hình 2: đáy nhìn từ trên (x sang phải, y lên) ──
  const k2 = 22, O2 = [455, 150], P2 = (x, y) => [O2[0] + x * k2, O2[1] - y * k2]
  h.vung(daySo(0, 2 * Math.PI, 96).map((t) => P2(R * Math.cos(t), R * Math.sin(t))), { to: '#eaf2fb' })
  h.duongTron(P2(0, 0), R * k2, { day: 1.6 })
  h.mui(P2(-R - 0.8, 0), P2(R + 1.2, 0), { day: 1.2, dau: 8 }).ten(P2(R + 1.2, 0), 'x', { huong: -60 })
  h.mui(P2(0, -R - 0.8), P2(0, R + 1.1), { day: 1.2, dau: 8 }).ten(P2(0, R + 1.1), 'y', { huong: 20 })
  h.doan(P2(x0, -c0), P2(x0, c0), { mau: DO, day: 2.4 })
  h.doan(P2(0, 0), P2(x0, -c0), { day: 1.3, dut: true })
  h.vuong(P2(x0, 0), [-1, 0], [0, 1], 7)
  h.diem(P2(0, 0), 'O', { huong: 135 }).diem(P2(x0, 0), 'H', { huong: 45 }).diem(P2(x0, -c0), 'M', { huong: -60 }).diem(P2(x0, c0), 'N', { huong: 60 })
  // ── Hình 3: thiết diện AMN vẽ phẳng ──
  const a3 = 150, M3 = [630, 190], N3 = [M3[0] + a3, M3[1]], H3 = [M3[0] + a3 / 2, M3[1]], A3 = [H3[0], M3[1] - a3 * Math.sqrt(3) / 2]
  h.vung([M3, N3, A3], { to: HONG })
  h.duong([M3, N3, A3], { mau: DO, day: 2.2, kin: true })
  h.doan(A3, H3, { dut: true, day: 1.4 })
  h.vuong(H3, [1, 0], [0, -1], 8)
  h.diem(M3, 'M', { huong: 210 }).diem(N3, 'N', { huong: -30 }).diem(A3, 'A', { huong: 90 }).diem(H3, 'H', { huong: -90 })
  const khung = [0, 0, 860, 352]
  let svg = h.svg(khung, 860, [430, 170])
  // số đo + chú thích: chữ thẳng, đặt tay
  const them = [
    // hình 2
    chu(P2(x0 / 2, 0)[0], P2(0, 0)[1] - 6, 'x', { nghieng: true }),
    chu(P2(x0 / 2, -c0 / 2)[0] - 14, P2(x0 / 2, -c0 / 2)[1] + 6, '4'),
    chu(P2(x0, -c0 / 2)[0] + 7, P2(x0, -c0 / 2)[1] + 6, '√(16 − x²)', { giua: false, co: 18 }),
    // hình 3
    chu(H3[0], H3[1] + 50, 'MN = 2√(16 − x²)'),
    chu(H3[0], H3[1] + 78, 'AH = (√3/2)·MN'),
    chu(H3[0], H3[1] + 108, 'S = ½·MN·AH = (√3/4)·MN²', { mau: DO, dam: true }),
    // chú thích dưới mỗi hình
    chu(150, 340, 'Hình 1. Vật thể, thiết diện AMN tại x', { co: 18, dam: true }),
    chu(455, 340, 'Hình 2. Đáy nhìn từ trên', { co: 18, dam: true }),
    chu(705, 340, 'Hình 3. Thiết diện AMN', { co: 18, dam: true }),
  ]
  svg = svg.replace('</svg>', them.join('') + '</svg>').replace('<svg ', '<svg data-w="100" ')
  return svg
}


// ═════════ BỘ CÔNG CỤ CHUNG cho các bài thiết diện (Thùy 14/12: duyệt mẫu Câu 59 ⇒ làm tiếp cả mục 2.5) ═════════
const cong = (a, b, k = 1) => a.map((v, i) => v + k * b[i])
const thang = (a, b, n = 40) => daySo(0, 1, n).map((t) => a.map((v, i) => v + (b[i] - v) * t)) // đoạn thẳng 3D chia nhỏ (để tính khuất từng khúc)
const baoLoi2 = (ps) => {
  ps = [...ps].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const cheo = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const duoi = [], tren = []
  for (const p of ps) { while (duoi.length > 1 && cheo(duoi.at(-2), duoi.at(-1), p) <= 0) duoi.pop(); duoi.push(p) }
  for (const p of ps.reverse()) { while (tren.length > 1 && cheo(tren.at(-2), tren.at(-1), p) <= 0) tren.pop(); tren.push(p) }
  return [...duoi.slice(0, -1), ...tren.slice(0, -1)]
}
// Phép chiếu xiên kiểu SGK: X sang phải, Y chạy chéo ra sau (hệ số k, góc g), Z lên.
const xien = (s, k = 0.36, g = 45) => ({ ex: [s, 0], ey: [s * k * Math.cos(g * Math.PI / 180), -s * k * Math.sin(g * Math.PI / 180)], ez: [0, -s] })
// Phép chiếu vuông góc: xoay quanh trục đứng góc psi rồi nhìn từ trên xuống góc theta (độ) — dùng cho khối tròn, lục giác, hình sao.
const xoay = (s, psi, theta) => {
  const p = psi * Math.PI / 180, t = theta * Math.PI / 180
  return { ex: [s * Math.cos(p), s * Math.sin(p) * Math.sin(t)], ey: [s * Math.sin(p), -s * Math.cos(p) * Math.sin(t)], ez: [0, -s * Math.cos(t)] }
}
// Không gian vẽ: S = chiếu điểm; ve = vẽ đường 3D, khúc khuất thành nét đứt (khuất tính bằng tia từ điểm về phía người nhìn, chạm `trong` ⇒ khuất).
function khong(h, { O, ex, ey, ez, trong = () => false, L = 1, sau = [0, 1, 0] }) {
  const S = (p) => [O[0] + p[0] * ex[0] + p[1] * ey[0] + p[2] * ez[0], O[1] + p[0] * ex[1] + p[1] * ey[1] + p[2] * ez[1]]
  const r1 = [ex[0], ey[0], ez[0]], r2 = [ex[1], ey[1], ez[1]]
  let d = [r1[1] * r2[2] - r1[2] * r2[1], r1[2] * r2[0] - r1[0] * r2[2], r1[0] * r2[1] - r1[1] * r2[0]]
  const n = Math.hypot(...d) * (d[0] * sau[0] + d[1] * sau[1] + d[2] * sau[2] > 0 ? -1 : 1)
  d = d.map((v) => v / n)
  const buoc = daySo(0.004 * L, 3 * L, 700)
  const khuat = (p, tr = trong) => buoc.some((t) => tr(cong(p, d, t)))
  const ve = (ds, o = {}) => {
    const tr = o.trong ?? trong
    let doan = [ds[0]], an = null
    const xa = () => { if (doan.length > 1 && !(an && o.boKhuat)) h.duong(doan.map(S), { mau: o.mau, day: o.day ?? 1.6, dut: an }) }
    for (let i = 0; i + 1 < ds.length; i++) {
      const k = o.thay ? false : khuat(ds[i].map((v, j) => (v + ds[i + 1][j]) / 2), tr)
      if (an !== null && k !== an) { xa(); doan = [ds[i]] }
      an = k; doan.push(ds[i + 1])
    }
    xa()
  }
  const vien = (ps, o = {}) => h.duong(baoLoi2(ps.map(S)), { day: 1.9, kin: true, ...o })
  // thiết diện: tô hồng + viền đỏ liền (đã "cắt" vật nên thiết diện luôn thấy)
  const thietDien = (ps) => { h.vung(ps.map(S), { to: HONG, mo: 0.82 }); h.duong(ps.map(S), { mau: DO, day: 2.2, kin: true }) }
  return { S, d, khuat, ve, vien, thietDien }
}
const tieuDe = (x, t, cao = 352) => chu(x, cao - 12, t, { co: 18, dam: true })
const mu = (t) => `<tspan dy="-8" font-size="14" font-style="italic">${t}</tspan><tspan dy="8"> </tspan>` // số mũ
function xuat(h, them, { cao = 352, tam = [430, 170] } = {}) {
  let svg = h.svg([0, 0, 860, cao], 860, tam)
  svg = svg.replace('</svg>', them.join('') + '</svg>').replace('<svg ', '<svg data-w="100" ')
  // cắt khoảng trắng phía trên: điểm cao nhất của mọi nét / chữ (chữ: đường chân − cỡ chữ)
  const ys = [...svg.matchAll(/\b(?:y|y1|y2|cy)="(-?[\d.]+)"/g)].map((m) => +m[1]), cs = [...svg.matchAll(/points="([^"]+)"/g)].flatMap((m) => m[1].trim().split(/\s+/).map((p) => +p.split(',')[1]))
  const tren = Math.max(0, Math.floor(Math.min(...ys, ...cs) - 26))
  return svg.replace(/viewBox="0 [\d.]+ 860 ([\d.]+)"/, (m, c) => `viewBox="0 ${tren} 860 ${(+c - tren).toFixed(1)}"`)
}
// mũi tên kích thước hai đầu
const kichThuoc = (h, a, b, o = {}) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; h.mui(m, a, { day: 1.1, dau: 7, ...o }).mui(m, b, { day: 1.1, dau: 7, ...o }) }

// Câu 55 — khối gỗ cao 2 m, mặt cắt ngang cách đất x là hình chữ nhật 5 × (0,5)^x
export function hinhC55() {
  const h = boHinh({ mau: XANH, co: 20 })
  const w = (z) => 0.5 ** z
  const trong = ([x, y, z]) => z > 0 && z < 2 && y > 0 && y < 5 && Math.abs(x) < w(z) / 2
  const K = khong(h, { O: [110, 292], ex: [100, 0], ey: [25, -15], ez: [0, -96], trong, L: 5 })
  const S = K.S
  h.vung([[-0.5, 0, 0], [0.5, 0, 0], [0.5, 5, 0], [-0.5, 5, 0]].map(S), { to: '#eaf2fb' })
  for (const sx of [-1, 1]) for (const y of [0, 5]) K.ve(daySo(0, 2, 60).map((z) => [sx * w(z) / 2, y, z]))
  for (const z of [0, 2]) {
    const c = w(z) / 2
    K.ve(thang([-c, 0, z], [c, 0, z])); K.ve(thang([-c, 5, z], [c, 5, z])); K.ve(thang([-c, 0, z], [-c, 5, z])); K.ve(thang([c, 0, z], [c, 5, z]))
  }
  const z0 = 0.8, c0 = w(z0) / 2
  K.thietDien([[-c0, 0, z0], [c0, 0, z0], [c0, 5, z0], [-c0, 5, z0]])
  const A = S([-0.85, 0, 0]), B = S([-0.85, 0, z0])
  kichThuoc(h, A, B); h.doan(S([-0.85, 0, z0]), S([-c0, 0, z0]), { day: 1, dut: true })
  const them = [
    chu(A[0] - 12, (A[1] + B[1]) / 2 + 6, 'x', { nghieng: true }),
    chu(S([0, 0, z0])[0], S([0, 0, z0])[1] + 22, '(0,5)' + mu('x'), { co: 17 }),
    chu(S([c0, 2.5, z0])[0] + 16, S([c0, 2.5, z0])[1] + 18, '5', { mau: DO }),
    // hình 2: mặt cắt vẽ phẳng
    chu(620, 112, '5'), chu(770, 162, '(0,5)' + mu('x'), { giua: false }),
    chu(620, 250, 'S(x) = dài × rộng = 5·(0,5)' + mu('x'), { mau: DO, dam: true }),
    tieuDe(165, 'Hình 1. Khối gỗ, mặt cắt ở độ cao x'), tieuDe(620, 'Hình 2. Mặt cắt là hình chữ nhật'),
  ]
  h.vung([[490, 125], [750, 125], [750, 200], [490, 200]], { to: HONG }); h.duong([[490, 125], [750, 125], [750, 200], [490, 200]], { mau: DO, day: 2.2, kin: true })
  return xuat(h, them)
}

// Câu 56 — lều: mặt cắt cách đáy x là hình chữ nhật x × √(9 − x²)
export function hinhC56() {
  const h = boHinh({ mau: XANH, co: 20 })
  const a = (z) => z, b = (z) => Math.sqrt(Math.max(0, 9 - z * z))
  const trong = ([x, y, z]) => z > 0 && z < 3 && Math.abs(x) < a(z) / 2 && Math.abs(y) < b(z) / 2
  const K = khong(h, { O: [165, 290], ...xien(62, 0.5, 40), trong, L: 3 })
  const goc = []
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const ds = daySo(0, 3, 80).map((z) => [sx * a(z) / 2, sy * b(z) / 2, z]); goc.push(...ds); K.ve(ds) }
  K.ve(thang([0, -1.5, 0], [0, 1.5, 0])); K.ve(thang([-1.5, 0, 3], [1.5, 0, 3]))
  K.vien(goc)
  const z0 = 1.7, ha = a(z0) / 2, hb = b(z0) / 2
  K.thietDien([[-ha, -hb, z0], [ha, -hb, z0], [ha, hb, z0], [-ha, hb, z0]])
  const A = S0(K, [0, 0, 0]), B = S0(K, [0, 0, z0])
  h.doan(A, B, { day: 1.2, dut: true }); h.diem(A, '', {}).diem(B, '', {})
  const them = [
    chu(A[0] - 12, (A[1] + B[1]) / 2 + 20, 'x', { nghieng: true }),
    chu(K.S([0, -hb, z0])[0], K.S([0, -hb, z0])[1] + 22, 'x', { nghieng: true, mau: DO }),
    chu(K.S([ha, 0, z0])[0] + 8, K.S([ha, 0, z0])[1] + 6, '√(9 − x²)', { giua: false, mau: DO }),
    chu(620, 112, 'x', { nghieng: true }), chu(712, 172, '√(9 − x²)', { giua: false }),
    chu(620, 250, 'S(x) = x·√(9 − x²)', { mau: DO, dam: true }),
    tieuDe(165, 'Hình 1. Lều, mặt cắt ở độ cao x'), tieuDe(620, 'Hình 2. Mặt cắt là hình chữ nhật'),
  ]
  h.vung([[540, 125], [700, 125], [700, 210], [540, 210]], { to: HONG }); h.duong([[540, 125], [700, 125], [700, 210], [540, 210]], { mau: DO, day: 2.2, kin: true })
  return xuat(h, them)
}
const S0 = (K, p) => K.S(p)

// Câu 57 — bình: mặt nước ở độ cao x là hình vuông cạnh √(2 + x²/4)
export function hinhC57() {
  const h = boHinh({ mau: XANH, co: 20 })
  const a = (z) => Math.sqrt(2 + z * z / 4)
  const trong = ([x, y, z]) => z > 0 && z < 4 && Math.abs(x) < a(z) / 2 && Math.abs(y) < a(z) / 2
  const K = khong(h, { O: [150, 292], ...xien(44, 0.42, 40), trong, L: 4 })
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) K.ve(daySo(0, 4, 80).map((z) => [sx * a(z) / 2, sy * a(z) / 2, z]))
  for (const z of [0, 4]) { const c = a(z) / 2; const q = [[-c, -c, z], [c, -c, z], [c, c, z], [-c, c, z]]; for (let i = 0; i < 4; i++) K.ve(thang(q[i], q[(i + 1) % 4])) }
  const z0 = 2.1, c0 = a(z0) / 2
  K.thietDien([[-c0, -c0, z0], [c0, -c0, z0], [c0, c0, z0], [-c0, c0, z0]])
  const A = K.S([-a(0) / 2 - 0.5, -a(0) / 2, 0]), B = K.S([-a(0) / 2 - 0.5, -a(0) / 2, z0])
  kichThuoc(h, A, B); h.doan(B, K.S([-c0, -c0, z0]), { day: 1, dut: true }); h.doan(A, K.S([-a(0) / 2, -a(0) / 2, 0]), { day: 1, dut: true })
  const them = [
    chu(A[0] - 12, (A[1] + B[1]) / 2 + 6, 'x', { nghieng: true }),
    chu(K.S([c0, 0, z0])[0] + 34, K.S([c0, 0, z0])[1] + 6, '√(2 + x²/4)', { mau: DO, co: 17, giua: false }),
    chu(620, 92, '√(2 + x²/4)'), chu(720, 172, '√(2 + x²/4)', { giua: false }),
    chu(620, 270, 'S(x) = (√(2 + x²/4))² = 2 + x²/4', { mau: DO, dam: true }),
    tieuDe(165, 'Hình 1. Bình, mặt nước ở độ cao x'), tieuDe(620, 'Hình 2. Mặt nước là hình vuông'),
  ]
  h.vung([[555, 105], [685, 105], [685, 235], [555, 235]], { to: HONG }); h.duong([[555, 105], [685, 105], [685, 235], [555, 235]], { mau: DO, day: 2.2, kin: true })
  return xuat(h, them)
}

// Câu 58 — đáy là miền dưới y = 3x + 2/x (1 ≤ x ≤ 2), thiết diện ⊥ Ox là tam giác đều
export function hinhC58() {
  const h = boHinh({ mau: XANH, co: 20 })
  const f = (x) => 3 * x + 2 / x, r3 = Math.sqrt(3)
  const trong = ([x, y, z]) => x > 1 && x < 2 && y > 0 && y < f(x) && z > 0 && z < r3 * Math.min(y, f(x) - y)
  // Thùy 14/12: tam giác phải RA tam giác đều, đáy phải khớp Hình 2, đường cong phải ghi hàm số.
  // ⇒ Oy nằm ngang, Oz thẳng đứng, CÙNG tỉ lệ ⇒ mặt phẳng x = const song song mặt giấy ⇒ mọi thiết diện hiện đúng là tam giác đều;
  // Ox chạy chéo ra sau (lên phải). f tăng trên [1; 2] nên tam giác sau to hơn tam giác trước, không bị che.
  const x0 = 1.5, f0 = f(x0)
  const K = khong(h, { O: [40, 296], ex: [34, -30], ey: [20, 0], ez: [0, -20], trong, L: 7, sau: [1, 0, 0] })
  const S = K.S, tg = (x) => [[x, 0, 0], [x, f(x), 0], [x, f(x) / 2, r3 * f(x) / 2]], vien3 = (p) => [...p, p[0]].flatMap((q, i, m) => (i ? thang(m[i - 1], q, 30) : []))
  h.vung([...daySo(1, 2, 30).map((x) => S([x, 0, 0])), ...daySo(2, 1, 30).map((x) => S([x, f(x), 0]))], { to: '#eaf2fb' })
  // trục Ox, Oy trên mặt đáy (như Hình 2)
  K.ve(thang([0, 0, 0], [2.4, 0, 0]), { day: 1.2 }); h.mui(S([2.3, 0, 0]), S([2.6, 0, 0]), { day: 1.2, dau: 8 })
  K.ve(thang([0, 0, 0], [0, 7.4, 0]), { day: 1.2 }); h.mui(S([0, 7.2, 0]), S([0, 7.7, 0]), { day: 1.2, dau: 8 }).ten(S([0, 7.7, 0]), 'y', { huong: -90 })
  // đường cong y = 3x + 2/x trên đáy; ngoài [1; 2] vẽ nhạt
  h.duong(daySo(0.62, 1, 20).map((x) => S([x, f(x), 0])), { mau: NHAT, day: 1.2 }).duong(daySo(2, 2.3, 12).map((x) => S([x, f(x), 0])), { mau: NHAT, day: 1.2 })
  for (const x of [1, 2]) K.ve(vien3(tg(x)))
  K.ve(daySo(1, 2, 40).map((x) => [x, f(x), 0]), { day: 2 }); K.ve(daySo(1, 2, 40).map((x) => [x, f(x) / 2, r3 * f(x) / 2]))
  K.thietDien(tg(x0))
  // cạnh đáy của thiết diện = đoạn đỏ của Hình 2; dấu ba cạnh bằng nhau
  h.doan(S([x0, 0, 0]), S([x0, f0, 0]), { mau: DO, day: 2.6 })
  const t3 = tg(x0).map(S)
  for (let i = 0; i < 3; i++) { const p = t3[i], q = t3[(i + 1) % 3], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / l * 6, (q[0] - p[0]) / l * 6]; h.doan([m[0] - n[0], m[1] - n[1]], [m[0] + n[0], m[1] + n[1]], { mau: DO, day: 1.6 }) }
  h.diem(S([0, 0, 0]), 'O', { huong: 180 }).diem(S([1, 0, 0]), '1', { huong: 180, nghieng: false }).diem(S([2, 0, 0]), '2', { huong: 180, nghieng: false }).diem(S([x0, 0, 0]), 'x', { huong: 180, mau: DO })
  // hình 2: đáy trong mặt phẳng Oxy
  const O2 = [378, 282], P = (x, y) => [O2[0] + x * 56, O2[1] - y * 25]
  h.vung([...daySo(1, 2, 30).map((x) => P(x, 0)), ...daySo(2, 1, 30).map((x) => P(x, f(x)))], { to: '#eaf2fb' })
  h.mui(P(-0.2, 0), P(2.7, 0), { day: 1.2, dau: 8 }).ten(P(2.7, 0), 'x', { huong: -60 })
  h.mui(P(0, -0.3), P(0, 9.6), { day: 1.2, dau: 8 }).ten(P(0, 9.6), 'y', { huong: 0 })
  h.duong(daySo(0.24, 2.6, 80).map((x) => P(x, f(x))).filter((p) => p[1] > P(0, 9.4)[1]), { day: 1.8 })
  h.doan(P(1, 0), P(1, f(1)), { day: 1.2, dut: true }).doan(P(2, 0), P(2, f(2)), { day: 1.2, dut: true })
  h.doan(P(x0, 0), P(x0, f0), { mau: DO, day: 2.6 })
  h.diem(P(0, 0), 'O', { huong: 225 }).diem(P(x0, 0), '', {})
  const them = [
    chu(P(1, 0)[0], P(1, 0)[1] + 20, '1'), chu(P(2, 0)[0], P(2, 0)[1] + 20, '2'), chu(P(x0, 0)[0], P(x0, 0)[1] + 20, 'x', { nghieng: true, mau: DO }),
    chu(P(x0, f0 / 2)[0] + 6, P(x0, f0 / 2)[1], '3x + 2/x', { giua: false, mau: DO, co: 17 }),
    chu(P(1.25, 8.6)[0] + 40, P(1.25, 8.6)[1], 'y = 3x + 2/x', { co: 17 }),
    chu(S([x0, f0 / 2, 0])[0] + 34, S([x0, f0 / 2, 0])[1] + 30, '3x + 2/x', { mau: DO, co: 16 }),
    chu(S([2.6, 0, 0])[0] - 26, S([2.6, 0, 0])[1] + 2, 'x', { nghieng: true }),
    chu(S([2, f(2), 0])[0] - 30, S([2, f(2), 0])[1] + 34, 'y = 3x + 2/x', { co: 16, giua: false }),
    tieuDe(165, 'Hình 1. Khối V, thiết diện tại x'), tieuDe(455, 'Hình 2. Đáy trong mặt phẳng Oxy'), tieuDe(718, 'Hình 3. Thiết diện'),
  ]
  const a3 = 150, M3 = [643, 190], N3 = [M3[0] + a3, M3[1]], H3 = [M3[0] + a3 / 2, M3[1]], A3 = [H3[0], M3[1] - a3 * r3 / 2]
  h.vung([M3, N3, A3], { to: HONG }); h.duong([M3, N3, A3], { mau: DO, day: 2.2, kin: true })
  them.push(chu(H3[0], H3[1] + 24, 'cạnh a = 3x + 2/x', { mau: DO }), chu(H3[0], H3[1] + 56, 'tam giác đều cạnh a:'), chu(H3[0], H3[1] + 86, 'S = (√3/4)·a²', { mau: DO, dam: true }),
    chu(H3[0], H3[1] + 114, '= (√3/4)(3x + 2/x)²', { mau: DO, dam: true }))
  return xuat(h, them)
}

// Câu 60 — giao của hai khối ¼ trụ bán kính a, trục vuông góc: thiết diện ⊥ Ox là hình vuông cạnh √(a² − x²)
export function hinhC60() {
  const h = boHinh({ mau: XANH, co: 20 })
  const a = 4, c = (x) => Math.sqrt(Math.max(0, a * a - x * x))
  const trong = ([x, y, z]) => x > 0 && y > 0 && z > 0 && x * x + y * y < a * a && x * x + z * z < a * a
  const K = khong(h, { O: [56, 256], ...xoay(44, 28, 22), trong, L: 4 })
  const S = K.S, cung = (f) => daySo(0, Math.PI / 2, 60).map(f)
  // hai khối ¼ trụ (mờ) để thấy "giao"
  const day = cung((t) => [a * Math.cos(t), a * Math.sin(t), 0]), truoc = cung((t) => [a * Math.cos(t), 0, a * Math.sin(t)]), song = daySo(0, a, 60).map((x) => [x, c(x), c(x)])
  K.ve(day); K.ve(truoc); K.ve(song)
  for (const [p, q] of [[[0, 0, 0], [a, 0, 0]], [[0, 0, 0], [0, a, 0]], [[0, 0, 0], [0, 0, a]], [[0, a, 0], [0, a, a]], [[0, 0, a], [0, a, a]]]) K.ve(thang(p, q))
  K.vien([...day, ...truoc, ...song, [0, a, a], [0, 0, 0]])
  const x0 = 1.9, c0 = c(x0)
  K.thietDien([[x0, 0, 0], [x0, c0, 0], [x0, c0, c0], [x0, 0, c0]])
  h.mui(S([a, 0, 0]), S([a + 0.9, 0, 0]), { day: 1.2, dau: 8 }).ten(S([a + 0.9, 0, 0]), 'x', { huong: 60 })
  h.mui(S([0, a, 0]), S([0, a + 1.3, 0]), { day: 1.2, dau: 8 }).ten(S([0, a + 1.3, 0]), 'y', { huong: 0 })
  h.mui(S([0, 0, a]), S([0, 0, a + 0.9]), { day: 1.2, dau: 8 }).ten(S([0, 0, a + 0.9]), 'z', { huong: 180 })
  h.diem(S([0, 0, 0]), 'O', { huong: 200 }).diem(S([x0, 0, 0]), 'x', { huong: -90, mau: DO }).diem(S([a, 0, 0]), 'a', { huong: -60 })
  // hình 2: đáy nhìn từ trên (mặt phẳng Oxy)
  const O2 = [385, 268], k2 = 40, P = (x, y) => [O2[0] + x * k2, O2[1] - y * k2]
  h.vung([P(0, 0), ...daySo(0, Math.PI / 2, 40).map((t) => P(a * Math.cos(t), a * Math.sin(t)))], { to: '#eaf2fb' })
  h.duong(daySo(0, Math.PI / 2, 60).map((t) => P(a * Math.cos(t), a * Math.sin(t))), { day: 1.8 })
  h.mui(P(-0.3, 0), P(a + 0.8, 0), { day: 1.2, dau: 8 }).ten(P(a + 0.8, 0), 'x', { huong: -70 })
  h.mui(P(0, -0.3), P(0, a + 0.7), { day: 1.2, dau: 8 }).ten(P(0, a + 0.7), 'y', { huong: 0 })
  h.doan(P(x0, 0), P(x0, c0), { mau: DO, day: 2.6 }).doan(P(0, 0), P(x0, c0), { day: 1.2, dut: true })
  h.vuong(P(x0, 0), [-1, 0], [0, -1], 7)
  h.diem(P(0, 0), 'O', { huong: 225 }).diem(P(x0, 0), '', {}).diem(P(x0, c0), '', {}).diem(P(a, 0), 'a', { huong: -60 })
  const them = [
    chu(P(x0 / 2, 0)[0], P(0, 0)[1] + 20, 'x', { nghieng: true }), chu(P(x0 / 2, c0 / 2)[0] - 14, P(x0 / 2, c0 / 2)[1], 'a', { nghieng: true }),
    chu(P(x0, c0 / 2)[0] + 7, P(x0, c0 / 2)[1] + 6, '√(a² − x²)', { giua: false, mau: DO, co: 18 }),
    tieuDe(160, 'Hình 1. Khối (H), thiết diện tại x'), tieuDe(470, 'Hình 2. Đáy nhìn từ trên'), tieuDe(735, 'Hình 3. Thiết diện'),
  ]
  const Q = [670, 60, 130]; const vq = [[Q[0], Q[1]], [Q[0] + Q[2], Q[1]], [Q[0] + Q[2], Q[1] + Q[2]], [Q[0], Q[1] + Q[2]]]
  h.vung(vq, { to: HONG }); h.duong(vq, { mau: DO, day: 2.2, kin: true })
  them.push(chu(Q[0] + Q[2] / 2, Q[1] + Q[2] + 26, 'cạnh √(a² − x²)', { mau: DO }), chu(Q[0] + Q[2] / 2, Q[1] + Q[2] + 66, 'S(x) = a² − x²', { mau: DO, dam: true }))
  return xuat(h, them)
}

// Câu 61 — cốc trụ r = 6, cao 10, nghiêng: nước là "cái nêm" trên nửa đáy; thiết diện ⊥ Ox là hình chữ nhật
export function hinhC61() {
  const h = boHinh({ mau: XANH, co: 20 })
  const r = 6, H = 10, cao = (x) => 5 * x / 3, c = (x) => Math.sqrt(Math.max(0, r * r - x * x))
  const nuoc = ([x, y, z]) => x > 0 && x * x + y * y < r * r && z > 0 && z < cao(x)
  const coc = ([x, y, z]) => x * x + y * y < r * r && z > 0 && z < H
  const K = khong(h, { O: [150, 262], ...xoay(15.5, -40, 22), trong: nuoc, L: 12 })
  const S = K.S, tron = (z) => daySo(0, 2 * Math.PI, 120).map((t) => [r * Math.cos(t), r * Math.sin(t), z])
  // cốc (thuỷ tinh, mờ): đáy, miệng, hai đường sinh viền
  K.ve(tron(0), { trong: coc, mau: NHAT, day: 1.3 }); K.ve(tron(H), { trong: coc, mau: NHAT, day: 1.3 })
  const phi = Math.atan2(-K.d[0], K.d[1])
  for (const p of [phi, phi + Math.PI]) h.doan(S([r * Math.cos(p), r * Math.sin(p), 0]), S([r * Math.cos(p), r * Math.sin(p), H]), { mau: NHAT, day: 1.3 })
  // nước
  const mat = daySo(-Math.PI / 2, Math.PI / 2, 80).map((t) => [r * Math.cos(t), r * Math.sin(t), cao(r * Math.cos(t))])
  h.vung(daySo(-Math.PI / 2, Math.PI / 2, 60).map((t) => S([r * Math.cos(t), r * Math.sin(t), 0])), { to: '#eaf2fb' })
  h.vung(mat.map(S), { to: '#d3e5f6', mo: 0.9 })
  K.ve(mat); K.ve(thang([0, -r, 0], [0, r, 0])); K.ve(daySo(-Math.PI / 2, Math.PI / 2, 80).map((t) => [r * Math.cos(t), r * Math.sin(t), 0]))
  const x0 = 3.2, c0 = c(x0), z0 = cao(x0)
  K.thietDien([[x0, -c0, 0], [x0, c0, 0], [x0, c0, z0], [x0, -c0, z0]])
  K.ve(thang([0, 0, 0], [r + 2.2, 0, 0]), { day: 1.2 }); h.mui(S([r + 1.6, 0, 0]), S([r + 2.6, 0, 0]), { day: 1.2, dau: 8 }).ten(S([r + 2.6, 0, 0]), 'x', { huong: -80 })
  h.diem(S([0, 0, 0]), 'O', { huong: 200 }).diem(S([x0, 0, 0]), '', {})
  // hình 2: đáy nhìn từ trên
  const O2 = [445, 168], k2 = 14, P = (x, y) => [O2[0] + x * k2, O2[1] - y * k2]
  h.vung(daySo(-Math.PI / 2, Math.PI / 2, 60).map((t) => P(r * Math.cos(t), r * Math.sin(t))), { to: '#d3e5f6' })
  h.duongTron(P(0, 0), r * k2, { day: 1.6 })
  h.doan(P(0, -r), P(0, r), { day: 1.4, dut: true })
  h.mui(P(-r - 0.6, 0), P(r + 1.6, 0), { day: 1.2, dau: 8 }).ten(P(r + 1.6, 0), 'x', { huong: -60 })
  h.doan(P(x0, -c0), P(x0, c0), { mau: DO, day: 2.6 }).doan(P(0, 0), P(x0, -c0), { day: 1.2, dut: true })
  h.vuong(P(x0, 0), [-1, 0], [0, 1], 7)
  h.diem(P(0, 0), 'O', { huong: 135 }).diem(P(x0, 0), '', {})
  const them = [
    chu(P(x0 / 2, 0)[0], P(0, 0)[1] - 7, 'x', { nghieng: true }), chu(P(x0 / 2, -c0 / 2)[0] - 12, P(x0 / 2, -c0 / 2)[1] + 6, '6'),
    chu(P(x0, c0 / 2)[0] + 7, P(x0, c0 / 2)[1] + 6, '2√(36 − x²)', { giua: false, mau: DO, co: 17 }),
    chu(S([x0, c0, z0 / 2])[0] + 8, S([x0, c0, z0 / 2])[1], '5x/3', { mau: DO, co: 17, giua: false }),
    tieuDe(160, 'Hình 1. Nước trong cốc nghiêng'), tieuDe(450, 'Hình 2. Đáy cốc nhìn từ trên'), tieuDe(730, 'Hình 3. Thiết diện'),
  ]
  const R3 = [660, 70, 140, 80]; const vr = [[R3[0], R3[1]], [R3[0] + R3[2], R3[1]], [R3[0] + R3[2], R3[1] + R3[3]], [R3[0], R3[1] + R3[3]]]
  h.vung(vr, { to: HONG }); h.duong(vr, { mau: DO, day: 2.2, kin: true })
  them.push(chu(R3[0] + R3[2] / 2, R3[1] + R3[3] + 24, '2√(36 − x²)', { mau: DO }), chu(R3[0] + R3[2] + 8, R3[1] + R3[3] / 2 + 6, '5x/3', { mau: DO, giua: false }),
    chu(730, 210, 'nước cao 10 khi x = 6,', { co: 17 }), chu(730, 234, 'cao tỉ lệ với x ⇒ z = 5x/3', { co: 17 }),
    chu(730, 274, 'S(x) = 2√(36 − x²) · 5x/3', { mau: DO, dam: true }))
  return xuat(h, them)
}

// Câu 62 — hồ bơi: mặt hồ là miền 0 ≤ y ≤ f(x), độ sâu h(x) = x/4 + 1; thiết diện ⊥ Ox là hình chữ nhật f(x) × h(x)
export function hinhC62() {
  const h = boHinh({ mau: XANH, co: 20 })
  const f = (x) => -x * x / 18 + 2 * x / 3 + 4, sau = (x) => x / 4 + 1
  const trong = ([x, y, z]) => x > 0 && x < 12 && y > 0 && y < f(x) && z < 0 && z > -sau(x)
  const K = khong(h, { O: [36, 160], ex: [20, 0], ey: [8.5, -8.5], ez: [0, -20], trong, L: 12 })
  const S = K.S
  h.vung([...daySo(0, 12, 40).map((x) => S([x, 0, 0])), ...daySo(12, 0, 40).map((x) => S([x, f(x), 0]))], { to: '#d3e5f6' })
  for (const z of [0, 1]) {
    const zz = (x) => (z ? -sau(x) : 0)
    K.ve(daySo(0, 12, 60).map((x) => [x, 0, zz(x)])); K.ve(daySo(0, 12, 60).map((x) => [x, f(x), zz(x)]))
    K.ve(thang([0, 0, zz(0)], [0, 4, zz(0)])); K.ve(thang([12, 0, zz(12)], [12, 4, zz(12)]))
  }
  for (const [x, y] of [[0, 0], [0, 4], [12, 0], [12, 4]]) K.ve(thang([x, y, 0], [x, y, -sau(x)]))
  const x0 = 7, f0 = f(x0), h0 = sau(x0)
  K.thietDien([[x0, 0, 0], [x0, f0, 0], [x0, f0, -h0], [x0, 0, -h0]])
  h.mui(S([12, 0, 0]), S([14.2, 0, 0]), { day: 1.2, dau: 8 }).ten(S([14.2, 0, 0]), 'x', { huong: -80 })
  h.diem(S([0, 0, 0]), 'O', { huong: 135 }).diem(S([12, 0, 0]), '12', { huong: 45, nghieng: false }).diem(S([x0, 0, 0]), 'x', { huong: 140, mau: DO })
  // hình 2: mặt hồ nhìn từ trên
  const O2 = [372, 250], k2 = 16.5, P = (x, y) => [O2[0] + x * k2, O2[1] - y * k2]
  h.vung([...daySo(0, 12, 40).map((x) => P(x, 0)), ...daySo(12, 0, 40).map((x) => P(x, f(x)))], { to: '#d3e5f6' })
  h.mui(P(-0.5, 0), P(13.3, 0), { day: 1.2, dau: 8 }).ten(P(13.3, 0), 'x', { huong: -70 })
  h.mui(P(0, -0.5), P(0, 8), { day: 1.2, dau: 8 }).ten(P(0, 8), 'y', { huong: 0 })
  h.duong(daySo(0, 12, 60).map((x) => P(x, f(x))), { day: 1.8 }).doan(P(12, 0), P(12, 4), { day: 1.6 })
  h.doan(P(x0, 0), P(x0, f0), { mau: DO, day: 2.6 })
  h.diem(P(0, 0), 'O', { huong: 225 }).diem(P(x0, 0), '', {}).diem(P(12, 0), '', {})
  const them = [
    chu(S([x0, f0 / 2, 0])[0] + 30, S([x0, f0 / 2, 0])[1] - 6, 'f(x)', { mau: DO, nghieng: true, co: 17 }),
    chu(S([x0, 0, -h0 * 0.72])[0] - 8, S([x0, 0, -h0 * 0.72])[1] + 6, 'h(x)', { mau: DO, nghieng: true, co: 17, giua: false }),
    chu(P(x0, 0)[0], P(x0, 0)[1] + 20, 'x', { nghieng: true, mau: DO }), chu(P(12, 0)[0], P(12, 0)[1] + 20, '12'),
    chu(P(x0, f0 / 2)[0] + 6, P(x0, f0 / 2)[1], 'f(x)', { giua: false, mau: DO, nghieng: true, co: 17 }),
    chu(P(6, 7.4)[0], P(6, 7.4)[1], 'y = f(x) = −x²/18 + 2x/3 + 4', { co: 15 }),
    tieuDe(165, 'Hình 1. Hồ bơi, thiết diện tại x'), tieuDe(480, 'Hình 2. Mặt hồ nhìn từ trên'), tieuDe(750, 'Hình 3. Thiết diện'),
  ]
  const R3 = [680, 60, 140, 90]; const vr = [[R3[0], R3[1]], [R3[0] + R3[2], R3[1]], [R3[0] + R3[2], R3[1] + R3[3]], [R3[0], R3[1] + R3[3]]]
  h.vung(vr, { to: HONG }); h.duong(vr, { mau: DO, day: 2.2, kin: true })
  them.push(chu(R3[0] + R3[2] / 2, R3[1] - 8, 'f(x)', { mau: DO, nghieng: true }), chu(R3[0] - 8, R3[1] + R3[3] / 2 + 6, 'h(x)', { mau: DO, nghieng: true, giua: false }).replace('x="672', 'text-anchor="end" x="672'),
    chu(750, 200, 'h(x) = x/4 + 1', { co: 17 }), chu(750, 250, 'S(x) = f(x)·h(x)', { mau: DO, dam: true }))
  return xuat(h, them)
}

// Câu 63 — gầu xúc: lăng trụ, mọi thiết diện ⊥ chiều dài là cùng một hình ACB ⇒ V = S_ACB · 120
export function hinhC63() {
  const h = boHinh({ mau: XANH, co: 20 })
  const day = (u) => (u <= 10 ? u * u / 40 : 2.5 + (u - 10) / 2)
  const trong = ([u, y, v]) => y > 0 && y < 120 && u > -30 && u < 50 && v < 22.5 && v > day(u)
  const K = khong(h, { O: [108, 262], ex: [2.55, 0], ey: [0.95, -0.72], ez: [0, -2.55], trong, L: 120 })
  const S = K.S, bien = (y) => [...daySo(-30, 50, 80).map((u) => [u, y, day(u)]), [-30, y, 22.5]]
  K.ve(bien(0)); K.ve(bien(120))
  for (const u of [-30, 50, 10]) K.ve(thang([u, 0, day(u)], [u, 120, day(u)]))
  K.vien([...bien(0), ...bien(120)])
  K.thietDien(bien(60))
  h.diem(S([-30, 0, 22.5]), 'A', { huong: 180 }).diem(S([50, 0, 22.5]), 'B', { huong: 0 }).diem(S([10, 0, 2.5]), 'C', { huong: -80 })
  const m = S([50, 60, 22.5])
  // hình 2: mặt cắt ACB trong hệ trục (gốc ở đáy cung AC)
  const O2 = [578, 226], k2 = 3.6, P = (u, v) => [O2[0] + u * k2, O2[1] - v * k2]
  h.vung([...daySo(-30, 50, 80).map((u) => P(u, day(u)))], { to: HONG })
  h.mui(P(-36, 0), P(58, 0), { day: 1.2, dau: 8 }).ten(P(58, 0), 'x', { huong: -70 })
  h.mui(P(0, -3), P(0, 32), { day: 1.2, dau: 8 }).ten(P(0, 32), 'y', { huong: 0 })
  h.duong(daySo(-30, 50, 80).map((u) => P(u, day(u))), { mau: DO, day: 2.2, kin: true })
  h.doan(P(10, 2.5), P(10, 22.5), { day: 1.1, dut: true }).doan(P(10, 2.5), P(10, 0), { day: 1, dut: true }).doan(P(-30, 22.5), P(-30, 0), { day: 1, dut: true }).doan(P(50, 22.5), P(50, 0), { day: 1, dut: true })
  h.diem(P(-30, 22.5), 'A', { huong: 135 }).diem(P(50, 22.5), 'B', { huong: 45 }).diem(P(10, 2.5), 'C', { huong: -45 }).diem(P(0, 0), 'O', { huong: 225 })
  const them = [
    chu(m[0] + 28, m[1] + 4, '120', { giua: false }),
    chu(P(-30, 0)[0], P(-30, 0)[1] + 20, '−30', { co: 16 }), chu(P(10, 0)[0], P(10, 0)[1] + 20, '10', { co: 16 }), chu(P(50, 0)[0], P(50, 0)[1] + 20, '50', { co: 16 }),
    chu(P(-30, 22.5)[0] - 6, P(-30, 22.5)[1] - 26, 'A(−30; 22,5)', { co: 15 }), chu(P(50, 22.5)[0] + 6, P(50, 22.5)[1] - 26, 'B(50; 22,5)', { co: 15 }),
    chu(P(-15, 8)[0] - 6, P(-15, 8)[1] + 26, 'y = x²/40', { co: 16, mau: DO }),
    chu(P(-30, 11)[0] - 6, P(-30, 11)[1] + 5, '22,5', { co: 15, giua: false }).replace('<text ', '<text text-anchor="end" '), chu(P(50, 12.5)[0] + 6, P(50, 12.5)[1] + 5, '20', { co: 15, giua: false }),
    chu(590, 288, 'S = ∫(22,5 − x²/40)dx + ½·40·20  (x từ −30 đến 10)', { co: 16, mau: DO, dam: true }),
    chu(590, 314, 'mọi thiết diện như nhau ⇒ V = S · 120', { co: 16 }),
    tieuDe(165, 'Hình 1. Gầu xúc (lăng trụ), thiết diện ACB'), tieuDe(590, 'Hình 2. Thiết diện ACB trong hệ trục'),
  ]
  return xuat(h, them, { cao: 372 })
}

// Câu 64 — mô hình "chóp lục giác cong": thiết diện ⊥ OO' là lục giác đều cạnh x, x² = 4 + y²/5
export function hinhC64() {
  const h = boHinh({ mau: XANH, co: 20 })
  const xc = (z) => Math.sqrt(4 + z * z / 5), r3 = Math.sqrt(3)
  const trongLuc = (X, Y, s) => [30, 90, 150].every((g) => Math.abs(X * Math.cos(g * Math.PI / 180) + Y * Math.sin(g * Math.PI / 180)) < s * r3 / 2)
  const trong = ([x, y, z]) => z > -5 && z < 5 && trongLuc(x, y, xc(z))
  const K = khong(h, { O: [150, 165], ...xoay(25, 18, 20), trong, L: 6 })
  const S = K.S, luc = (z, s = xc(z)) => daySo(0, 6, 6).map((k) => [s * Math.cos(k * Math.PI / 3), s * Math.sin(k * Math.PI / 3), z])
  for (let k = 0; k < 6; k++) K.ve(daySo(-5, 5, 60).map((z) => [xc(z) * Math.cos(k * Math.PI / 3), xc(z) * Math.sin(k * Math.PI / 3), z]))
  for (const z of [-5, 5]) { const p = luc(z); for (let i = 0; i < 6; i++) K.ve(thang(p[i], p[i + 1], 20)) }
  K.ve(thang([0, 0, -5], [0, 0, 5]), { day: 1.1 })
  const z0 = 2.4, p0 = luc(z0).slice(0, 6)
  K.thietDien(p0)
  h.doan(S([0, 0, z0]), S(p0[0]), { mau: DO, day: 1.2, dut: true })
  h.diem(S([0, 0, -5]), 'O', { huong: -90 }).diem(S([0, 0, 5]), "O'", { huong: 90 }).diem(S([0, 0, 0]), '', {}).diem(S([0, 0, z0]), '', {})
  // hình 2: mặt cắt dọc qua trục — nhánh hypebol
  const O2 = [455, 165], ky = 24, kx = 26, P = (x, y) => [O2[0] + x * kx, O2[1] - y * ky]
  h.duong(daySo(-5, 5, 60).map((y) => P(xc(y), y)), { day: 1.8 }).duong(daySo(-5, 5, 60).map((y) => P(-xc(y), y)), { mau: NHAT, day: 1.3 })
  h.mui(P(-3.6, 0), P(4.3, 0), { day: 1.2, dau: 8 }).ten(P(4.3, 0), 'x', { huong: -70 })
  h.mui(P(0, -5.6), P(0, 6.2), { day: 1.2, dau: 8 }).ten(P(0, 6.2), 'y', { huong: 0 })
  h.doan(P(0, 5), P(3, 5), { day: 1.1, dut: true }).doan(P(0, -5), P(3, -5), { day: 1.1, dut: true })
  h.doan(P(0, z0), P(xc(z0), z0), { mau: DO, day: 2.6 })
  h.diem(P(2, 0), '', {}).diem(P(3, 5), '', {}).diem(P(0, z0), '', {})
  const them = [
    chu(P(2, 0)[0] + 18, P(2, 0)[1] + 20, '(2; 0)', { co: 16 }), chu(P(3, 5)[0] + 30, P(3, 5)[1] + 4, '(3; 5)', { co: 16 }),
    chu(P(xc(z0) / 2, z0)[0], P(0, z0)[1] - 7, 'x', { nghieng: true, mau: DO }), chu(P(0, z0)[0] - 12, P(0, z0)[1] + 6, 'y', { nghieng: true }),
    chu(455, 310, 'x²/4 − y²/20 = 1', { co: 17 }),
    chu(S(p0[0])[0] + 14, S(p0[0])[1] + 14, 'x', { nghieng: true, mau: DO, giua: false }),
    tieuDe(150, 'Hình 1. Mô hình, thiết diện ở độ cao y'), tieuDe(455, 'Hình 2. Mặt cắt dọc qua OO′'), tieuDe(735, 'Hình 3. Thiết diện'),
  ]
  const T = [735, 118], s3 = 66, l3 = daySo(0, 6, 6).map((k) => [T[0] + s3 * Math.cos(k * Math.PI / 3), T[1] - s3 * Math.sin(k * Math.PI / 3)]).slice(0, 6)
  h.vung(l3, { to: HONG }); h.vung([T, l3[0], l3[1]], { to: '#eeaab4' }); h.duong(l3, { mau: DO, day: 2.2, kin: true })
  for (const p of l3) h.doan(T, p, { mau: DO, day: 1, dut: true })
  them.push(chu((l3[0][0] + l3[1][0]) / 2 + 12, (l3[0][1] + l3[1][1]) / 2 - 4, 'x', { nghieng: true, mau: DO, giua: false }),
    chu(735, 220, '6 tam giác đều cạnh x', { co: 17 }), chu(735, 254, 'S = 6·(√3/4)x² = (3√3/2)x²', { mau: DO, dam: true }), chu(735, 284, 'với x² = 4 + y²/5', { co: 17 }))
  return xuat(h, them)
}

// Câu 65 — chân đế: chóp cụt tứ giác đều bị khoét 4 mặt bên; mặt cắt ngang là "tứ giác cong" MNPQ
export function hinhC65() {
  const h = boHinh({ mau: XANH, co: 20 })
  const A = (z) => 16 - 0.8 * z
  const cong4 = (a, z, n = 24) => {
    const c = a / 2, p = (t) => t * t / a + a / 4
    return [...daySo(-c, c, n).map((t) => [t, p(t), z]), ...daySo(c, -c, n).map((t) => [p(t), t, z]), ...daySo(c, -c, n).map((t) => [t, -p(t), z]), ...daySo(-c, c, n).map((t) => [-p(t), t, z])]
  }
  const trong = ([x, y, z]) => { if (z <= 0 || z >= 10) return false; const a = A(z), c = a / 2; return Math.abs(x) < c && Math.abs(y) < c && Math.abs(y) < x * x / a + a / 4 && Math.abs(x) < y * y / a + a / 4 }
  const K = khong(h, { O: [158, 228], ...xoay(10.5, 22, 26), trong, L: 16 })
  const S = K.S
  for (const z of [0, 10]) { const c = A(z) / 2; h.duong([[-c, -c, z], [c, -c, z], [c, c, z], [-c, c, z]].map(S), { mau: NHAT, day: 1, kin: true }) }
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) K.ve(thang([sx * 8, sy * 8, 0], [sx * 4, sy * 4, 10]))
  K.ve(cong4(16, 0)); K.ve(cong4(8, 10))
  const z0 = 4.5, a0 = A(z0)
  K.thietDien(cong4(a0, z0))
  const c0 = a0 / 2
  h.diem(S([-c0, c0, z0]), 'M', { huong: 150 }).diem(S([c0, c0, z0]), 'N', { huong: 30 }).diem(S([c0, -c0, z0]), 'P', { huong: -20 }).diem(S([-c0, -c0, z0]), 'Q', { huong: 200 })
  // hình 2: hình vuông MNPQ, cung MN và phần bị khoét
  const T = [455, 165], k = 150, P = (x, y) => [T[0] + x * k, T[1] - y * k], pa = (t) => t * t + 0.25
  h.vung([...daySo(-0.5, 0.5, 30).map((t) => P(t, pa(t))), P(0.5, 0.5), P(-0.5, 0.5)], { to: HONG })
  h.duong([P(-0.5, 0.5), P(0.5, 0.5), P(0.5, -0.5), P(-0.5, -0.5)], { day: 1.3, dut: true, kin: true })
  h.doan(P(-0.5, 0.5), P(0.5, -0.5), { day: 1.1, dut: true }).doan(P(0.5, 0.5), P(-0.5, -0.5), { day: 1.1, dut: true })
  h.duong(daySo(-0.5, 0.5, 30).map((t) => P(t, pa(t))), { mau: DO, day: 2.2 })
  for (const f of [(t) => P(pa(t), t), (t) => P(t, -pa(t)), (t) => P(-pa(t), t)]) h.duong(daySo(-0.5, 0.5, 30).map(f), { day: 1.6 })
  h.diem(P(-0.5, 0.5), 'M', { huong: 135 }).diem(P(0.5, 0.5), 'N', { huong: 45 }).diem(P(0.5, -0.5), 'P', { huong: -45 }).diem(P(-0.5, -0.5), 'Q', { huong: 225 }).diem(P(0, 0), 'O', { huong: -90 })
  const them = [
    chu(P(0, 0.5)[0], P(0, 0.5)[1] - 10, 'a', { nghieng: true }),
    chu(455, 288, 'cung MN: y = x²/a + a/4', { co: 16 }), chu(455, 311, 'phần khoét (hồng) = ∫(a/4 − x²/a)dx = a²/6', { co: 16 }),
    chu(S([0, -8, 0])[0], S([0, -8, 0])[1] + 26, 'a = 16 − 0,8h', { co: 16, mau: DO }),
    tieuDe(158, 'Hình 1. Vật H, mặt cắt ở độ cao h'), tieuDe(455, 'Hình 2. Hình vuông MNPQ cạnh a'), tieuDe(738, 'Hình 3. Mặt cắt'),
  ].map((t, i) => (i === 3 ? t.replace(/y="(\d+(\.\d+)?)"/, (m, v) => `y="${Math.min(+v, 318)}"`) : t))
  const T3 = [738, 120], k3 = 115, P3 = (x, y) => [T3[0] + x * k3, T3[1] - y * k3]
  const q3 = cong4(1, 0).map(([x, y]) => P3(x, y))
  h.vung(q3, { to: HONG }); h.duong(q3, { mau: DO, day: 2.2, kin: true }); h.duong([P3(-0.5, 0.5), P3(0.5, 0.5), P3(0.5, -0.5), P3(-0.5, -0.5)], { mau: NHAT, day: 1, kin: true })
  them.push(chu(738, 228, 'S = a² − 4·a²/6 = a²/3', { mau: DO, dam: true }), chu(738, 256, '= (16 − 0,8h)²/3', { mau: DO, dam: true }))
  return xuat(h, them)
}

// Câu 66 — ngọn núi: chân núi elip, mặt cắt dọc AB là nửa đường tròn, mặt cắt ⊥ AB là parabol
export function hinhC66() {
  const h = boHinh({ mau: XANH, co: 20 })
  const R = 4, b = (x) => Math.sqrt(Math.max(0, R * R - x * x)) // b = bề rộng đáy = chiều cao (đơn vị 50 m)
  const trong = ([x, y, z]) => { const B = b(x); return B > 0 && Math.abs(y) < B / 2 && z > 0 && z < B * (1 - (2 * y / B) ** 2) }
  const K = khong(h, { O: [150, 262], ex: [27, 0], ey: [17, -13], ez: [0, -27], trong, L: 4 })
  const S = K.S, para = (x, n = 30) => daySo(-b(x) / 2, b(x) / 2, n).map((y) => [x, y, b(x) * (1 - (2 * y / b(x)) ** 2)])
  const elip = daySo(0, 2 * Math.PI, 120).map((t) => [R * Math.cos(t), R / 2 * Math.sin(t), 0]), dinh = daySo(-R, R, 80).map((x) => [x, 0, b(x)])
  h.vung(elip.map(S), { to: '#eaf2fb' })
  for (const x of [-3, -2, -1, 0, 3]) K.ve(para(x), { mau: NHAT, day: 1.1 })
  K.ve(elip); K.ve(dinh); K.vien([...elip, ...dinh])
  const x0 = 1.6, b0 = b(x0)
  K.thietDien([...para(x0, 40)])
  h.diem(S([-R, 0, 0]), 'A', { huong: 180 }).diem(S([R, 0, 0]), 'B', { huong: 0 }).diem(S([0, -R / 2, 0]), 'C', { huong: -90 }).diem(S([0, R / 2, 0]), 'D', { huong: 60 })
  h.diem(S([x0, -b0 / 2, 0]), 'M', { huong: -80 }).diem(S([x0, b0 / 2, 0]), 'N', { huong: 10 }).diem(S([x0, 0, b0]), 'E', { huong: 60 }).diem(S([x0, 0, 0]), 'H', { huong: -60 })
  h.doan(S([x0, 0, 0]), S([x0, 0, b0]), { mau: DO, dut: true, day: 1.3 })
  // hình 2: trên — chân núi nhìn từ trên; dưới — mặt cắt dọc AB
  const k2 = 25, T1 = [460, 92], P1 = (x, y) => [T1[0] + x * k2, T1[1] - y * k2], T2 = [460, 290], P2 = (x, z) => [T2[0] + x * k2, T2[1] - z * k2]
  h.vung(daySo(0, 2 * Math.PI, 80).map((t) => P1(R * Math.cos(t), R / 2 * Math.sin(t))), { to: '#eaf2fb' })
  h.duong(daySo(0, 2 * Math.PI, 80).map((t) => P1(R * Math.cos(t), R / 2 * Math.sin(t))), { day: 1.6, kin: true })
  h.doan(P1(-R, 0), P1(R, 0), { day: 1.1, dut: true }).doan(P1(x0, -b0 / 2), P1(x0, b0 / 2), { mau: DO, day: 2.6 })
  h.diem(P1(-R, 0), 'A', { huong: 180 }).diem(P1(R, 0), 'B', { huong: 0 }).diem(P1(x0, -b0 / 2), 'M', { huong: -70 }).diem(P1(x0, b0 / 2), 'N', { huong: 70 }).diem(P1(0, 0), 'O', { huong: 135 })
  h.vung(daySo(0, Math.PI, 60).map((t) => P2(R * Math.cos(t), R * Math.sin(t))), { to: '#eaf2fb' })
  h.duong(daySo(0, Math.PI, 60).map((t) => P2(R * Math.cos(t), R * Math.sin(t))), { day: 1.6 }).doan(P2(-R, 0), P2(R, 0), { day: 1.6 })
  h.doan(P2(x0, 0), P2(x0, b0), { mau: DO, day: 2.6 }).doan(P2(0, 0), P2(x0, b0), { day: 1.1, dut: true })
  h.diem(P2(-R, 0), 'A', { huong: 180 }).diem(P2(R, 0), 'B', { huong: 0 }).diem(P2(x0, b0), 'E', { huong: 45 }).diem(P2(x0, 0), 'H', { huong: -90 }).diem(P2(0, 0), 'O', { huong: -90 })
  const them = [
    chu(P1(x0, b0 / 2)[0] + 16, P1(x0, b0 / 2)[1] + 2, 'MN = √(200² − x²)', { giua: false, mau: DO, co: 15 }),
    chu(P2(x0, b0 / 2)[0] + 8, P2(x0, b0 / 2)[1] + 6, 'HE = √(200² − x²)', { giua: false, mau: DO, co: 15 }),
    chu(P2(x0 / 2, 0)[0], P2(0, 0)[1] + 20, 'x', { nghieng: true }),
    tieuDe(150, 'Hình 1. Ngọn núi, thiết diện tại x'), tieuDe(460, 'Hình 2. Chân núi (trên), cắt dọc AB (dưới)'),
  ]
  const W = 150, Hh = 150, M3 = [668, 215], para3 = daySo(-1, 1, 40).map((u) => [M3[0] + W / 2 + u * W / 2, M3[1] - Hh * (1 - u * u)])
  h.vung(para3, { to: HONG }); h.duong([...para3, M3], { mau: DO, day: 2.2, kin: true }).doan([M3[0] + W / 2, M3[1]], [M3[0] + W / 2, M3[1] - Hh], { day: 1.2, dut: true })
  h.diem(M3, 'M', { huong: 200 }).diem([M3[0] + W, M3[1]], 'N', { huong: -20 }).diem([M3[0] + W / 2, M3[1] - Hh], 'E', { huong: 90 }).diem([M3[0] + W / 2, M3[1]], 'H', { huong: -90 })
  them.push(tieuDe(745, 'Hình 3. Thiết diện parabol'), chu(745, 268, 'S = (2/3)·MN·HE', { mau: DO, dam: true }), chu(745, 296, '= (2/3)(200² − x²)', { mau: DO, dam: true }))
  return xuat(h, them)
}

// Câu 67 — lavabo: vành tròn r = 20, cắt dọc là nửa đường tròn, cắt ngang là parabol (đỉnh thuộc nửa đường tròn)
export function hinhC67() {
  const h = boHinh({ mau: XANH, co: 20 })
  const R = 4, c = (x) => Math.sqrt(Math.max(0, R * R - x * x)) // đơn vị 5 cm
  const trong = ([x, y, z]) => { const C = c(x); return C > 0 && Math.abs(y) < C && z < 0 && z > -C * (1 - (y / C) ** 2) }
  const K = khong(h, { O: [150, 140], ex: [27, 0], ey: [11.5, -11.5], ez: [0, -27], trong, L: 4 })
  const S = K.S, para = (x, n = 30) => daySo(-c(x), c(x), n).map((y) => [x, y, -c(x) * (1 - (y / c(x)) ** 2)])
  const vanh = daySo(0, 2 * Math.PI, 120).map((t) => [R * Math.cos(t), R * Math.sin(t), 0]), day = daySo(-R, R, 80).map((x) => [x, 0, -c(x)])
  h.vung(vanh.map(S), { to: '#d3e5f6' })
  for (const x of [-3, -2, -1, 0, 3]) K.ve(para(x), { mau: NHAT, day: 1.1 })
  K.ve(vanh, { thay: true }); K.ve(day); K.vien([...vanh, ...day])
  const x0 = 1.6, c0 = c(x0)
  K.thietDien(para(x0, 40))
  h.diem(S([x0, -c0, 0]), 'M', { huong: -100 }).diem(S([x0, c0, 0]), 'N', { huong: 30 }).diem(S([x0, 0, -c0]), 'E', { huong: -60 }).diem(S([x0, 0, 0]), 'H', { huong: 60 })
  h.doan(S([x0, 0, 0]), S([x0, 0, -c0]), { mau: DO, dut: true, day: 1.3 }).doan(S([-R, 0, 0]), S([R, 0, 0]), { day: 1, dut: true })
  h.diem(S([0, 0, 0]), 'O', { huong: 120 })
  const k2 = 17, T1 = [455, 86], P1 = (x, y) => [T1[0] + x * k2, T1[1] - y * k2], T2 = [455, 212], P2 = (x, z) => [T2[0] + x * k2, T2[1] - z * k2]
  h.vung(daySo(0, 2 * Math.PI, 80).map((t) => P1(R * Math.cos(t), R * Math.sin(t))), { to: '#d3e5f6' })
  h.duongTron(P1(0, 0), R * k2, { day: 1.6 }).doan(P1(-R, 0), P1(R, 0), { day: 1.1, dut: true }).doan(P1(x0, -c0), P1(x0, c0), { mau: DO, day: 2.6 })
  h.diem(P1(x0, -c0), 'M', { huong: -60 }).diem(P1(x0, c0), 'N', { huong: 60 }).diem(P1(0, 0), 'O', { huong: 135 })
  h.vung(daySo(Math.PI, 2 * Math.PI, 60).map((t) => P2(R * Math.cos(t), R * Math.sin(t))), { to: '#d3e5f6' })
  h.duong(daySo(Math.PI, 2 * Math.PI, 60).map((t) => P2(R * Math.cos(t), R * Math.sin(t))), { day: 1.6 }).doan(P2(-R, 0), P2(R, 0), { day: 1.6 })
  h.doan(P2(x0, 0), P2(x0, -c0), { mau: DO, day: 2.6 }).doan(P2(0, 0), P2(x0, -c0), { day: 1.1, dut: true })
  h.diem(P2(x0, -c0), 'E', { huong: -45 }).diem(P2(x0, 0), 'H', { huong: 90 }).diem(P2(0, 0), 'O', { huong: 90 })
  const them = [
    chu(P1(x0, c0 / 2)[0] + 8, P1(x0, c0 / 2)[1] + 6, 'MN = 2√(400 − x²)', { giua: false, mau: DO, co: 15 }),
    chu(P2(x0, -c0 / 2)[0] + 8, P2(x0, -c0 / 2)[1] + 6, 'HE = √(400 − x²)', { giua: false, mau: DO, co: 15 }),
    tieuDe(150, 'Hình 1. Lavabo, thiết diện tại x'), tieuDe(455, 'Hình 2. Vành (trên), cắt dọc (dưới)'),
  ]
  const W = 160, Hh = 80, M3 = [665, 95], para3 = daySo(-1, 1, 40).map((u) => [M3[0] + W / 2 + u * W / 2, M3[1] + Hh * (1 - u * u)])
  h.vung(para3, { to: HONG }); h.duong([...para3, [M3[0] + W, M3[1]]], { mau: DO, day: 2.2, kin: true }).doan([M3[0] + W / 2, M3[1]], [M3[0] + W / 2, M3[1] + Hh], { day: 1.2, dut: true })
  h.diem(M3, 'M', { huong: 160 }).diem([M3[0] + W, M3[1]], 'N', { huong: 20 }).diem([M3[0] + W / 2, M3[1] + Hh], 'E', { huong: -90 }).diem([M3[0] + W / 2, M3[1]], 'H', { huong: 90 })
  them.push(tieuDe(745, 'Hình 3. Thiết diện parabol'), chu(745, 240, 'S = (2/3)·MN·HE', { mau: DO, dam: true }), chu(745, 270, '= (4/3)(400 − x²)', { mau: DO, dam: true }))
  return xuat(h, them)
}

// Câu 68 — quả khế: thiết diện là hình sao 5 cánh, đỉnh nhọn cách tâm R(x), rãnh cách tâm r(x)
export function hinhC68() {
  const h = boHinh({ mau: XANH, co: 20 })
  const k = (x) => 1 - x * x / 81, Rr = (x) => 3.6 * k(x), rr = (x) => 2.25 * k(x), rad = Math.PI / 180
  const sao = (R, r, g0 = 90) => daySo(0, 9, 9).map((i) => { const g = (g0 + 36 * i) * rad, d = i % 2 ? r : R; return [d * Math.cos(g), d * Math.sin(g)] })
  const trongSao = (Y, Z, R, r) => {
    const g = ((Math.atan2(Z, Y) / rad - 90) % 72 + 72) % 72
    const [a, bb, da, db] = g < 36 ? [0, 36, R, r] : [36, 72, r, R]
    const T = [da * Math.cos((90 + a) * rad), da * Math.sin((90 + a) * rad)], G = [db * Math.cos((90 + bb) * rad), db * Math.sin((90 + bb) * rad)]
    const pY = Y, pZ = Z, gg = (90 + g) * rad, P = [Math.hypot(pY, pZ) * Math.cos(gg), Math.hypot(pY, pZ) * Math.sin(gg)]
    const cr = (o, p) => (G[0] - T[0]) * (p[1] - T[1]) - (G[1] - T[1]) * (p[0] - T[0])
    return Math.sign(cr(0, P)) === Math.sign(cr(0, [0, 0])) || cr(0, P) === 0
  }
  const trong = ([x, y, z]) => Math.abs(x) < 9 && trongSao(y, z, Rr(x), rr(x))
  const K = khong(h, { O: [158, 160], ...xoay(15, 48, 20), trong, L: 9 })
  const S = K.S, tat = []
  for (let i = 0; i < 10; i++) {
    const g = (90 + 36 * i) * rad, f = i % 2 ? rr : Rr, ds = daySo(-9, 9, 70).map((x) => [x, f(x) * Math.cos(g), f(x) * Math.sin(g)])
    tat.push(...ds); K.ve(ds, i % 2 ? { mau: NHAT, day: 1.1, boKhuat: true } : { day: 1.5, boKhuat: true })
  }
  h.vung(baoLoi2(tat.map(S)), { to: '#fbf1c9', mo: 0.55 })
  K.vien(tat)
  const x0 = -1.5, s0 = sao(Rr(x0), rr(x0)).map(([y, z]) => [x0, y, z])
  K.thietDien(s0)
  h.diem(S([x0, 0, 0]), '', {}).diem(S(s0[0]), 'A', { huong: 90 }).diem(S(s0[5]), 'B', { huong: -90 })
  K.ve(thang([-10.5, 0, 0], [10.5, 0, 0]), { day: 1, thay: true })
  // hình 2: mặt cắt dọc qua A, B
  const T = [455, 168], kx = 11.5, ky = 15, P = (x, y) => [T[0] + x * kx, T[1] - y * ky]
  h.vung([...daySo(-9, 9, 50).map((x) => P(x, Rr(x))), ...daySo(9, -9, 50).map((x) => P(x, -rr(x)))], { to: '#fbf1c9' })
  h.duong(daySo(-9, 9, 60).map((x) => P(x, Rr(x))), { day: 1.8 }).duong(daySo(-9, 9, 60).map((x) => P(x, -rr(x))), { day: 1.8 })
  h.mui(P(-10.5, 0), P(11, 0), { day: 1.1, dau: 8 }).ten(P(11, 0), 'x', { huong: -60 })
  h.doan(P(x0, 0), P(x0, Rr(x0)), { mau: DO, day: 2.4 }).doan(P(x0, 0), P(x0, -rr(x0)), { mau: DO, day: 2.4 })
  h.doan(P(0, 0), P(0, 3.6), { day: 1, dut: true }).doan(P(0, 0), P(0, -2.25), { day: 1, dut: true })
  h.diem(P(-9, 0), '', {}).diem(P(9, 0), '', {}).diem(P(x0, Rr(x0)), 'A', { huong: 120 }).diem(P(x0, -rr(x0)), 'B', { huong: -120 })
  const them = [
    chu(P(0, 3.6)[0] + 6, P(0, 3.6)[1] - 8, '3,6 = 18 : 5', { giua: false, co: 15 }), chu(P(0, -2.25)[0] + 6, P(0, -2.25)[1] + 18, '2,25 = 18 : 8', { giua: false, co: 15 }),
    chu(P(-9, 0)[0], P(-9, 0)[1] + 20, '−9', { co: 15 }), chu(P(9, 0)[0], P(9, 0)[1] + 20, '9', { co: 15 }),
    chu(455, 262, 'R(x) = 3,6(1 − x²/81) = OA', { co: 16, mau: DO }), chu(455, 286, 'r(x) = 2,25(1 − x²/81) = OB', { co: 16, mau: DO }),
    tieuDe(158, 'Hình 1. Quả khế, thiết diện tại x'), tieuDe(455, 'Hình 2. Cắt dọc qua A và B'),
  ]
  const C3 = [745, 120], k3 = 26, s3 = sao(3.6 * k3, 2.25 * k3).map(([y, z]) => [C3[0] + y, C3[1] - z])
  h.vung(s3, { to: HONG }); h.vung([C3, s3[0], s3[1]], { to: '#eeaab4' }); h.duong(s3, { mau: DO, day: 2.2, kin: true })
  h.doan(C3, s3[0], { day: 1.2 }).doan(C3, s3[1], { day: 1.2 })
  h.diem(C3, 'O', { huong: -90 }).diem(s3[0], 'A', { huong: 90 }).diem(s3[1], 'B', { huong: 160 })
  them.push(chu(C3[0] - 14, C3[1] - 22, '36°', { co: 14 }), chu(745, 238, '10 tam giác như OAB', { co: 16 }), chu(745, 268, 'S = 10·½·R·r·sin36°', { mau: DO, dam: true }), tieuDe(745, 'Hình 3. Thiết diện hình sao'))
  return xuat(h, them)
}

// Câu 69 — thanh trụ A (r = 1) và lăng trụ B (đáy vuông cạnh √2), hai trục cắt nhau góc 30°
export function hinhC69() {
  const h = boHinh({ mau: XANH, co: 20 })
  const L = 3, c3 = Math.cos(Math.PI / 6), s3 = Math.sin(Math.PI / 6)
  const trongA = ([x, y, z]) => Math.abs(x) < L && y * y + z * z < 1
  const tw = ([x, y]) => [x * c3 + y * s3, -x * s3 + y * c3]
  const trongB = (p) => { const [t, w] = tw(p); return Math.abs(t) < L && Math.abs(w) + Math.abs(p[2]) < 1 }
  const trong = (p) => trongA(p) || trongB(p)
  const K = khong(h, { O: [158, 165], ...xoay(40, 22, 48), trong, L: 3 })
  const S = K.S, B = (t, w, z) => [t * c3 - w * s3, t * s3 + w * c3, z]
  for (const x of [-L, L]) K.ve(daySo(0, 2 * Math.PI, 60).map((g) => [x, Math.cos(g), Math.sin(g)]))
  const phi = Math.atan2(-K.d[1], K.d[2])
  for (const g of [phi, phi + Math.PI]) K.ve(thang([-L, Math.cos(g), Math.sin(g)], [L, Math.cos(g), Math.sin(g)], 80))
  const goc = [[1, 0], [0, 1], [-1, 0], [0, -1]]
  for (const [w, z] of goc) K.ve(thang(B(-L, w, z), B(L, w, z), 80))
  for (const t of [-L, L]) K.ve([...goc, goc[0]].flatMap(([w, z], i, m) => (i ? thang(B(t, ...m[i - 1]), B(t, w, z), 10) : [])))
  const x0 = 0.4, a1 = Math.sqrt(1 - x0 * x0), a2 = 1 - x0
  h.ten(S([L, 0, 1]), 'A', { huong: 30, nghieng: false }).ten(S(B(L, 0, 1)), 'B', { huong: 90, nghieng: false })
  const hbh = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sy, sw]) => { const y = sy * a1, w = sw * a2; return [(y * c3 - w) / s3, y, x0] })
  K.thietDien([hbh[0], hbh[1], hbh[2], hbh[3]])
  // hình 2: hai tiết diện đầu thanh, cắt ở độ cao x
  const k2 = 46, TA = [430, 92], TB = [430, 222]
  h.duongTron(TA, k2, { day: 1.6 }).doan([TA[0] - k2 - 8, TA[1]], [TA[0] + k2 + 8, TA[1]], { day: 1, dut: true })
  h.doan([TA[0] - k2 * a1, TA[1] - k2 * x0], [TA[0] + k2 * a1, TA[1] - k2 * x0], { mau: DO, day: 2.6 }).doan(TA, [TA[0] + k2 * a1, TA[1] - k2 * x0], { day: 1.1, dut: true })
  const vB = [[TB[0] + k2, TB[1]], [TB[0], TB[1] - k2], [TB[0] - k2, TB[1]], [TB[0], TB[1] + k2]]
  h.duong(vB, { day: 1.6, kin: true }).doan([TB[0] - k2 - 8, TB[1]], [TB[0] + k2 + 8, TB[1]], { day: 1, dut: true }).doan(vB[1], vB[3], { day: 1, dut: true })
  h.doan([TB[0] - k2 * a2, TB[1] - k2 * x0], [TB[0] + k2 * a2, TB[1] - k2 * x0], { mau: DO, day: 2.6 })
  const them = [
    chu(TA[0] + k2 + 14, TA[1] - k2 * x0 + 4, '2√(1 − x²)', { giua: false, mau: DO, co: 16 }), chu(TA[0] - k2 - 30, TA[1] - 12, 'A', { dam: true }),
    chu(TB[0] + k2 * a2 + 16, TB[1] - k2 * x0 + 4, '2(1 − x)', { giua: false, mau: DO, co: 16 }), chu(TB[0] - k2 - 30, TB[1] - 12, 'B', { dam: true }),
    chu(TA[0] + 10, TA[1] - k2 * x0 / 2 + 6, 'x', { nghieng: true, giua: false, co: 16 }), chu(TA[0] + 20, TA[1] + 20, '1', { co: 16 }),
    chu(TB[0] - 12, TB[1] - k2 * x0 / 2 + 6, 'x', { nghieng: true, co: 16 }), chu(TB[0] + k2 / 2, TB[1] + 18, '1', { co: 16 }),
    tieuDe(158, 'Hình 1. Hai thanh gỗ, lát cắt cách x'), tieuDe(440, 'Hình 2. Hai tiết diện'),
  ]
  // hình 3: hai dải cắt nhau góc 30°
  const C3 = [742, 130], d1 = 40, d2 = 30, l = 125, u = [c3, -s3], n = [s3, c3]
  h.vung([[C3[0] - l, C3[1] - d1 / 2], [C3[0] + l, C3[1] - d1 / 2], [C3[0] + l, C3[1] + d1 / 2], [C3[0] - l, C3[1] + d1 / 2]], { to: '#dfeaf6' })
  h.vung([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [C3[0] + a * 105 * u[0] + b * d2 / 2 * n[0], C3[1] + a * 105 * u[1] + b * d2 / 2 * n[1]]), { to: '#dfeaf6', mo: 0.8 })
  const P3 = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sy, sw]) => { const y = sy * d1 / 2, w = sw * d2 / 2; const t = (w - y * c3) / s3; return [C3[0] + t * 0 + ((y * c3 - w) / s3), C3[1] - y] })
  h.vung(P3, { to: HONG }); h.duong(P3, { mau: DO, day: 2.2, kin: true })
  h.doan([C3[0] - l, C3[1]], [C3[0] + l, C3[1]], { day: 1, dut: true }).doan([C3[0] - 105 * u[0], C3[1] - 105 * u[1]], [C3[0] + 105 * u[0], C3[1] + 105 * u[1]], { day: 1, dut: true })
  them.push(chu(C3[0] + 70, C3[1] - 4, '30°', { co: 15 }), chu(742, 232, 'S = 2√(1 − x²)·2(1 − x) : sin30°', { mau: DO, dam: true, co: 17 }), chu(742, 262, '= 8(1 − x)√(1 − x²)   (0 ≤ x ≤ 1)', { mau: DO, dam: true, co: 17 }), tieuDe(742, 'Hình 3. Phần chung'))
  return xuat(h, them)
}

// Câu 70 — giao của khối nón (N) và khối trụ (T): cùng cao 4, bán kính 2, trục nón là một đường sinh của trụ
export function hinhC70() {
  const h = boHinh({ mau: XANH, co: 20 })
  const nonR = (z) => 2 - z / 2
  const trongN = ([x, y, z]) => z > 0 && z < 4 && x * x + y * y < nonR(z) ** 2
  const trongT = ([x, y, z]) => z > 0 && z < 4 && (x - 2) ** 2 + y * y < 4
  const K = khong(h, { O: [100, 262], ...xoay(34, 12, 22), trong: trongN, L: 5 })
  const S = K.S, tron = (cx, r, z) => daySo(0, 2 * Math.PI, 100).map((t) => [cx + r * Math.cos(t), r * Math.sin(t), z])
  // trụ (nét mờ đậm hơn một chút) và nón — mỗi khối tự tính nét khuất của nó, như vẽ thuỷ tinh
  K.ve(tron(2, 2, 0), { trong: trongT, mau: NHAT, day: 1.5 }); K.ve(tron(2, 2, 4), { thay: true, mau: NHAT, day: 1.5 })
  const phi = Math.atan2(-K.d[0], K.d[1])
  for (const g of [phi, phi + Math.PI]) h.doan(S([2 + 2 * Math.cos(g), 2 * Math.sin(g), 0]), S([2 + 2 * Math.cos(g), 2 * Math.sin(g), 4]), { mau: NHAT, day: 1.5 })
  K.ve(tron(0, 2, 0)); K.vien([...tron(0, 2, 0), [0, 0, 4]], { day: 1.8 })
  K.ve(thang([0, 0, 0], [0, 0, 4]), { day: 1, thay: true, mau: NHAT })
  const z0 = 1.0, p = nonR(z0), al = Math.acos(p / 4), be = Math.acos(1 - p * p / 8)
  const thau = [...daySo(-al, al, 30).map((t) => [p * Math.cos(t), p * Math.sin(t), z0]), ...daySo(Math.PI - be, Math.PI + be, 30).map((t) => [2 + 2 * Math.cos(t), 2 * Math.sin(t), z0])]
  h.duong(tron(0, p, z0).map(S), { mau: DO, day: 1, dut: true }).duong(tron(2, 2, z0).map(S), { mau: DO, day: 1, dut: true })
  K.thietDien(thau)
  h.diem(S([0, 0, 0]), 'O', { huong: -110 }).diem(S([0, 0, 4]), 'S', { huong: 90 }).diem(S([2, 0, 0]), "O'", { huong: -60 })
  // hình 2: lát cắt ở độ cao z nhìn từ trên
  const k2 = 52, O2 = [445, 172], P = (x, y) => [O2[0] + x * k2, O2[1] - y * k2]
  h.vung(thau.map(([x, y]) => P(x, y)), { to: HONG })
  h.duongTron(P(0, 0), p * k2, { mau: DO, day: 1.5 }).duongTron(P(2, 0), 2 * k2, { day: 1.6 })
  h.duong(thau.map(([x, y]) => P(x, y)), { mau: DO, day: 2.2, kin: true })
  const I = P(p * Math.cos(al), p * Math.sin(al))
  h.doan(P(0, 0), P(2, 0), { day: 1.3 }).doan(P(0, 0), I, { day: 1.1, dut: true }).doan(P(2, 0), I, { day: 1.1, dut: true })
  h.diem(P(0, 0), 'O', { huong: 200 }).diem(P(2, 0), "O'", { huong: -30 }).diem(I, '', {})
  const them = [
    chu((P(0, 0)[0] + I[0]) / 2 - 10, (P(0, 0)[1] + I[1]) / 2, 'ρ', { nghieng: true }), chu((P(2, 0)[0] + I[0]) / 2 + 12, (P(2, 0)[1] + I[1]) / 2 - 2, '2'),
    chu(P(1, 0)[0], P(1, 0)[1] + 20, '2'), chu(P(0, 0)[0] + 20, P(0, 0)[1] - 6, 'α', { nghieng: true, co: 16 }), chu(P(2, 0)[0] - 20, P(2, 0)[1] - 6, 'β', { nghieng: true, co: 16 }),
    tieuDe(150, 'Hình 1. Nón và trụ, lát cắt ở độ cao z'), tieuDe(470, 'Hình 2. Lát cắt nhìn từ trên'),
    chu(760, 70, 'bán kính lát nón:', { co: 16 }), chu(760, 94, 'ρ = 2 − z/2', { co: 17 }),
    chu(760, 132, 'cos α = ρ/4', { co: 17 }), chu(760, 160, 'cos β = 1 − ρ²/8', { co: 17 }),
    chu(760, 204, 'S = ρ²·α + 4·β', { mau: DO, dam: true, co: 17 }), chu(760, 230, '− (ρ/2)·√(16 − ρ²)', { mau: DO, dam: true, co: 17 }),
    chu(760, 270, '(α, β tính bằng radian)', { co: 15 }), tieuDe(760, 'Diện tích hình hồng'),
  ]
  return xuat(h, them)
}
