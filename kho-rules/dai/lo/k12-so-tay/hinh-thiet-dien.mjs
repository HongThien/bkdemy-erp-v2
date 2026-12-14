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

