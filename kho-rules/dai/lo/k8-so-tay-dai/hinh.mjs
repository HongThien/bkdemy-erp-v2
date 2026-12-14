// KHÔNG CÒN DÙNG từ 14/12: Thùy bỏ phần toán thực tế khỏi sổ tay (xem.mjs không nhập file này nữa). Giữ lại cùng da-bo-toan-thuc-te.md để lấy lại được.
// Hình vẽ bằng code cho SỔ TAY NÂNG CAO ĐẠI SỐ 8 — bốn bài toán thực tế có hình (spec-so-tay-kien-thuc.md §4: không cắt ảnh sách).
// Hình minh hoạ cho bài tối ưu: kích thước ghi theo ẨN của lời giải (y, x, 180 − 2y…), không phải theo đáp số.
const XANH = '#1f3a5f', NHAT = '#9db4cc', DO = '#d1495b'
const NUOC = '#cfe3f7', DAT = '#e6f2df', CAT = '#fbe9c6', HONG = '#f9d5da'
const svg = (w, h, than, rong = 240) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${rong}">${than}</svg>`
const chu = (x, y, t, { nghieng = true, co = 17, mau = XANH, giua = false } = {}) =>
  `<text x="${x}" y="${y}" font-size="${co}" font-family="Times New Roman, serif"${nghieng ? ' font-style="italic"' : ''}${giua ? ' text-anchor="middle"' : ''} fill="${mau}">${t}</text>`
const diem = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="${XANH}"/>`
const doan = (x1, y1, x2, y2, { mau = XANH, day = 2, dut = false } = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${mau}" stroke-width="${day}"${dut ? ' stroke-dasharray="5 4"' : ''}/>`
const vung = (ds, to, vien = 'none', day = 0) => `<polygon points="${ds.map((p) => p.join(',')).join(' ')}" fill="${to}" stroke="${vien}" stroke-width="${day}" stroke-linejoin="round"/>`
const song = (x0, x1, y) => { let d = `M ${x0} ${y}`; for (let x = x0; x < x1; x += 16) d += ` q 4 -4 8 0 q 4 4 8 0`; return `<path d="${d}" stroke="#7fa8d1" stroke-width="1.2" fill="none"/>` }

// ── Câu 6: rào ba mặt khu đất hình chữ nhật ABCD, mặt CD giáp bờ sông không rào. Ẩn: BC = AD = y ⇒ AB = 180 − 2y.
const hangRao = svg(280, 205,
  vung([[0, 6], [280, 6], [280, 52], [0, 52]], NUOC) + song(8, 270, 22) + song(20, 262, 38)
  + chu(140, 34, 'Bờ sông', { nghieng: false, co: 15, giua: true })
  + vung([[50, 52], [230, 52], [230, 168], [50, 168]], DAT)
  + doan(50, 52, 230, 52, { mau: NHAT, day: 1.5, dut: true })                      // CD: không rào
  + doan(50, 52, 50, 168, { day: 2.6 }) + doan(50, 168, 230, 168, { day: 2.6 }) + doan(230, 168, 230, 52, { day: 2.6 })
  + diem(50, 52) + diem(230, 52) + diem(50, 168) + diem(230, 168)
  + chu(30, 70, 'D') + chu(237, 70, 'C') + chu(30, 186, 'A') + chu(237, 186, 'B')
  + chu(34, 118, 'y', { mau: DO }) + chu(238, 118, 'y', { mau: DO }) + chu(140, 190, '180 − 2y', { mau: DO, giua: true }))

// ── Câu 7: dây phao quây ba cạnh, bờ biển là cạnh thứ tư. Ẩn: cạnh vuông góc với bờ = x (x ≤ 20) ⇒ cạnh song song = 400 − 2x.
const phao = (x, y) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#fff" stroke="${DO}" stroke-width="1.6"/>`
const dayPhao = svg(280, 205,
  vung([[0, 6], [280, 6], [280, 150], [0, 150]], NUOC) + song(8, 270, 24) + song(20, 262, 44)
  + vung([[0, 150], [280, 150], [280, 199], [0, 199]], CAT)
  + chu(140, 180, 'Bờ biển', { nghieng: false, co: 15, giua: true })
  + vung([[40, 84], [240, 84], [240, 150], [40, 150]], '#e9f6ff')
  + doan(40, 150, 40, 84, { mau: DO, day: 2 }) + doan(40, 84, 240, 84, { mau: DO, day: 2 }) + doan(240, 84, 240, 150, { mau: DO, day: 2 })
  + doan(40, 150, 240, 150, { day: 2 })
  + [40, 80, 120, 160, 200, 240].map((x) => phao(x, 84)).join('') + phao(40, 117) + phao(240, 117)
  + chu(24, 122, 'x', { mau: DO }) + chu(248, 122, 'x', { mau: DO }) + chu(140, 76, '400 − 2x', { mau: DO, giua: true })
  + chu(140, 124, 'Khu vực tắm an toàn', { nghieng: false, co: 14, giua: true }))

// ── Câu 8: tam giác vuông cân ABC (BC = 20), nền nhà MNPQ là hình chữ nhật, BQ = PC = x. Hình đặt BC nằm ngang như hình của đề.
//    Tỉ lệ 12 đơn vị vẽ / 1 m, vẽ với x = 6 (không phải đáp số 5) để MNPQ không thành hai hình vuông ghép.
const nenNha = (() => {
  const B = [20, 184], C = [260, 184], A = [140, 64], Q = [92, 184], P = [188, 184], M = [92, 112], N = [188, 112]
  return svg(280, 210,
    vung([A, B, C], 'none', XANH, 2) + vung([M, N, P, Q], NUOC, XANH, 2)
    + doan(Q[0], Q[1] - 9, Q[0] + 9, Q[1] - 9, { day: 1.2 }) + doan(Q[0] + 9, Q[1] - 9, Q[0] + 9, Q[1], { day: 1.2 })      // góc vuông tại Q
    + doan(A[0] - 6.4, A[1] + 6.4, A[0], A[1] + 12.8, { day: 1.2 }) + doan(A[0], A[1] + 12.8, A[0] + 6.4, A[1] + 6.4, { day: 1.2 })   // góc vuông tại A
    + [A, B, C, M, N, P, Q].map((p) => diem(...p)).join('')
    + chu(134, 56, 'A') + chu(4, 198, 'B') + chu(264, 198, 'C') + chu(72, 108, 'M') + chu(194, 108, 'N') + chu(86, 203, 'Q') + chu(182, 203, 'P')
    + chu(56, 201, 'x', { mau: DO, giua: true }) + chu(224, 201, 'x', { mau: DO, giua: true }) + chu(101, 153, 'x', { mau: DO })
    + chu(140, 203, '20 − 2x', { mau: DO, giua: true }) + chu(42, 179, '45°', { nghieng: false, co: 13 }))
})()

// ── Câu 22: khối gỗ lập phương cạnh x, cắt ở một góc một hình hộp chữ nhật x × 1 × 1 (chạy suốt một cạnh). Vẽ với x = 5 ⇒ 1 dm = 24 đơn vị vẽ.
const khoiGo = (() => {
  const s = [50, -40]                                                            // hướng chiều sâu
  const lui = (p) => [p[0] + s[0], p[1] + s[1]]
  const T1 = [40, 74], T2 = [136, 74], K = [136, 98], R1 = [160, 98], R2 = [160, 194], L2 = [40, 194], G = [160, 74]      // mặt trước (G = góc bị cắt)
  const vien = (ds) => vung(ds, '#f4e3c8', XANH, 2)
  return svg(250, 215,
    vien([T1, T2, lui(T2), lui(T1)])                                             // mặt trên
    + vien([R1, R2, lui(R2), lui(R1)])                                           // mặt phải
    + vung([T2, K, lui(K), lui(T2)], '#e8cfa6', XANH, 2)                          // vách của rãnh cắt
    + vung([K, R1, lui(R1), lui(K)], '#f0dab8', XANH, 2)                          // đáy của rãnh cắt
    + vien([T1, T2, K, R1, R2, L2])                                              // mặt trước
    + vung([T2, G, R1, K], HONG, 'none') + vung([G, lui(G), lui(R1), R1], HONG, 'none') + vung([T2, G, lui(G), lui(T2)], HONG, 'none')   // phần cắt đi (tô nhạt)
    + [[T2, G], [G, R1], [G, lui(G)], [lui(T2), lui(G)], [lui(G), lui(R1)]].map(([p, q]) => doan(...p, ...q, { mau: DO, day: 1.5, dut: true })).join('')
    + doan(...T2, ...K) + doan(...K, ...R1) + doan(...T2, ...lui(T2)) + doan(...R1, ...lui(R1))
    + chu(100, 210, 'x', { mau: DO, giua: true }) + chu(24, 140, 'x', { mau: DO }) + chu(192, 184, 'x', { mau: DO })
    + chu(198, 27, '1', { nghieng: false, co: 15, mau: DO, giua: true }) + chu(216, 51, '1', { nghieng: false, co: 15, mau: DO }), 215)   // hai cạnh 1 dm ghi ở đầu xa của phần cắt, ngoài hình (không đè nét)
})()

export const HINH_K8_DAI = { 'hang-rao': hangRao, 'day-phao': dayPhao, 'nen-nha': nenNha, 'khoi-go': khoiGo }
