// Hình vẽ bằng code cho sổ tay khối 9 — Hình nâng cao, mô hình 9 (nửa đường tròn, hai tiếp tuyến song song Ax, By, tiếp tuyến tại C).
// MỖI tổ hợp giả thiết (= một "Bài toán" trong sổ tay) MỘT hình, chỉ vẽ đúng những gì đề cho — không vẽ đường phụ của lời giải.
// Toạ độ tính từ hình học thật (C ở góc 112°, lệch hẳn khỏi điểm chính giữa) nên mọi điểm giao, trung điểm đều đúng vị trí.

const R = 95, O = [150, 205], GOC = 112 * Math.PI / 180
const A = [O[0] - R, O[1]], B = [O[0] + R, O[1]]
const C = [O[0] + R * Math.cos(GOC), O[1] - R * Math.sin(GOC)]
// D, E: tiếp tuyến tại C cắt Ax, By. AD = R·tan(∠AOC / 2), BE = R·tan(∠BOC / 2).
const D = [A[0], A[1] - R * Math.tan((Math.PI - GOC) / 2)]
const E = [B[0], B[1] - R * Math.tan(GOC / 2)]
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const cat = (p1, p2, p3, p4) => {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
  const a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0]
  return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d]
}
const M = giua(A, C), N = giua(B, C), H = [C[0], O[1]], I = giua(C, H)
const G = [O[0] + (C[0] - O[0]) / 3, O[1] + (C[1] - O[1]) / 3]
const IAE = cat(A, E, B, D)   // giao AE, BD (bằng I — kiểm ở cuối file)

const MAU = '#1f3a5f'
const f = (n) => n.toFixed(1)
const doan = (p, q, net = 'lien', w = 1.8) => `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="${MAU}" stroke-width="${w}"${net === 'dut' ? ' stroke-dasharray="5 4"' : ''}/>`
const diem = (p) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="2.8" fill="${MAU}"/>`
const chu = (p, t, dx, dy, nghieng = true) => `<text x="${f(p[0] + dx)}" y="${f(p[1] + dy)}" font-size="15" font-family="Times New Roman, serif"${nghieng ? ' font-style="italic"' : ''} fill="${MAU}">${t}</text>`
const vuong = (p, u, v, k = 7) => { // dấu góc vuông tại p, u v là hai hướng đơn vị
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  return `<polyline points="${f(a[0])},${f(a[1])} ${f(b[0])},${f(b[1])} ${f(c[0])},${f(c[1])}" fill="none" stroke="${MAU}" stroke-width="1.2"/>`
}

function nen(tren) {
  return `<path d="M ${A[0]} ${A[1]} A ${R} ${R} 0 0 1 ${B[0]} ${B[1]}" fill="none" stroke="${MAU}" stroke-width="2"/>`
    + doan(A, B, 'lien', 2) + doan(A, [A[0], tren]) + doan(B, [B[0], tren]) + doan(D, E, 'lien', 2)
    + chu([A[0], tren], 'x', -13, 6) + chu([B[0], tren], 'y', 6, 6)
}
function nhan() {
  return [A, B, O, C, D, E].map(diem).join('')
    + chu(A, 'A', -15, 6) + chu(B, 'B', 5, 6) + chu(O, 'O', -5, 17) + chu(C, 'C', -6, -8) + chu(D, 'D', -16, 2) + chu(E, 'E', 6, 0)
}
// tren = tung độ đỉnh của hai tiếp tuyến Ax, By (mặc định 30); hình có điểm vẽ thêm nằm cao (F') thì kéo lên.
const khung = (trong, tren = 30) => { const y0 = tren - 12, cao = 230 - y0; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 ${y0} 265 ${cao}" width="380">${nen(tren)}${trong}${nhan()}</svg>` }
const MN = () => doan(O, D) + doan(O, E) + doan(A, C) + doan(B, C) + diem(M) + diem(N) + chu(M, 'M', -3, 17) + chu(N, 'N', 4, -4)
const CH = () => doan(C, H) + diem(H) + chu(H, 'H', -4, 16) + vuong(H, [1, 0], [0, -1])

// ── ĐƯỜNG / ĐIỂM VẼ THÊM khi giải (màu đỏ, nét đứt) — hình riêng cho câu cần dựng thêm (Thùy 05/12) ──
const DO = '#d1495b'
const them = (p, q) => `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="${DO}" stroke-width="1.8" stroke-dasharray="6 4"/>`
const diemThem = (p) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="3" fill="${DO}"/>`
const chuThem = (p, t, dx, dy) => `<text x="${f(p[0] + dx)}" y="${f(p[1] + dy)}" font-size="15" font-family="Times New Roman, serif" font-style="italic" fill="${DO}">${t}</text>`
const F = cat(B, C, A, [A[0], 0])          // BC cắt Ax
const F2 = cat(A, C, B, [B[0], 0])         // AC cắt By (điểm F')
const K1 = [B[0], D[1]]                     // DK ⊥ By
const K2 = giua(D, E)                       // tâm đường tròn ngoại tiếp ODE
const veF = () => them(C, F) + diemThem(F) + chuThem(F, 'F', -16, 4)
const veF2 = () => them(C, F2) + diemThem(F2) + chuThem(F2, "F'", 6, 4)
const TREN_F2 = Math.min(30, F2[1] - 30)
const BT1 = () => doan(O, D) + doan(O, E) + doan(O, C, 'dut')
const BT4 = () => MN() + CH() + doan(B, D) + diem(I) + chu(I, 'I', 4, 4)
const BT5 = () => MN() + CH() + diem(I) + chu(I, 'I', 4, 4)

export const HINH_M9 = {
  // Bài toán 1: chỉ giả thiết gốc (+ OD, OE, OC xuất hiện trong câu hỏi).
  'm9-bt1': khung(BT1()),
  // Bài toán 2: OD ∩ AC = M, OE ∩ BC = N.
  'm9-bt2': khung(MN()),
  // Bài toán 3: OE ∩ BC = N, AN ∩ OC = G.
  'm9-bt3': khung(doan(O, E) + doan(B, C) + doan(A, C, 'dut') + doan(A, N) + doan(O, C) + diem(N) + diem(G) + chu(N, 'N', 4, -4) + chu(G, 'G', -15, 3)),
  // Bài toán 4: CH ⊥ AB, BD ∩ CH = I, cùng M, N.
  'm9-bt4': khung(BT4()),
  // Bài toán 5: CH ⊥ AB, I là trung điểm CH, cùng M, N.
  'm9-bt5': khung(BT5()),
  // Bài toán 6: AE ∩ BD = I, CI ∩ AB = H.
  'm9-bt6': khung(doan(A, E) + doan(B, D) + doan(C, H) + diem(IAE) + diem(H) + chu(IAE, 'I', 5, 13) + chu(H, 'H', -4, 16)),
  // Bài toán 7: CH ⊥ AB.
  'm9-bt7': khung(CH()),

  // ── Hình riêng cho câu cần vẽ thêm ──
  // BT1 câu 5: kẻ DK ⊥ By.
  'm9-bt1-c5': khung(BT1() + them(D, K1) + diemThem(K1) + chuThem(K1, 'K', 6, 4)),
  // BT1 câu 7: K trung điểm DE, đường tròn ngoại tiếp ODE, đoạn OK.
  'm9-bt1-c7': khung(BT1() + `<circle cx="${f(K2[0])}" cy="${f(K2[1])}" r="${f(Math.hypot(D[0] - K2[0], D[1] - K2[1]))}" fill="none" stroke="${DO}" stroke-width="1.5" stroke-dasharray="6 4"/>` + them(O, K2) + diemThem(K2) + chuThem(K2, 'K', 2, -8), Math.min(30, K2[1] - Math.hypot(D[0] - K2[0], D[1] - K2[1]) - 8)),
  // BT4 câu 1: F = BC ∩ Ax.
  'm9-bt4-c1': khung(BT4() + veF()),
  // BT4 câu 2: F' = AC ∩ By, nối AE.
  'm9-bt4-c2': khung(BT4() + veF2() + them(A, E), TREN_F2),
  // BT4 câu 3: nối MN.
  'm9-bt4-c3': khung(BT4() + them(M, N)),
  // BT5 câu 1: nối BD, F = BC ∩ Ax.
  'm9-bt5-c1': khung(BT5() + them(B, D) + veF()),
  // BT5 câu 2: nối AE, F' = AC ∩ By.
  'm9-bt5-c2': khung(BT5() + them(A, E) + veF2(), TREN_F2),
  // BT5 câu 3: nối MN.
  'm9-bt5-c3': khung(BT5() + them(M, N)),
  // BT7: nối BD, AE, dựng F, F'.
  'm9-bt7-c1': khung(CH() + them(B, D) + them(A, E) + veF() + veF2() + diem(I) + chu(I, 'I', 4, 4), TREN_F2),
}

// Tự kiểm: giao của AE và BD phải là trung điểm CH (đúng mô hình) — lệch thì hình vẽ sai toạ độ.
if (Math.hypot(IAE[0] - I[0], IAE[1] - I[1]) > 1e-6) throw new Error('hinh-m9: AE ∩ BD không trùng trung điểm CH — toạ độ sai')
