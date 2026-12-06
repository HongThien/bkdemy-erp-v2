// Hình vẽ bằng code cho sổ tay khối 9 — Hình nâng cao, mô hình 9 (nửa đường tròn, hai tiếp tuyến song song Ax, By, tiếp tuyến tại C).
// Luật hình (Thùy 05/12):
//  · MỖI tổ hợp giả thiết (= một "Bài toán") một hình, chỉ vẽ đúng điều đề cho.
//  · Câu nào lời giải phải vẽ thêm điểm / đường ⇒ hình riêng đặt trên câu đó, phần vẽ thêm nét đứt màu đỏ.
//  · Tên điểm KHÔNG được đè lên đường: tên do bộ giải scripts/anh/nhan_khong_de.mjs tự chọn chỗ (không đặt tay).
//  · Chỗ vuông góc và các đoạn bằng nhau mà đề cho hoặc lời giải dùng đến thì KÝ HIỆU trên hình (dấu góc vuông, gạch bằng nhau).
//    Hình ĐỀ chỉ ký hiệu giả thiết + tính chất không phải kết luận của câu nào; điều phải chứng minh chỉ ký hiệu ở hình LỜI GIẢI của câu.
// Toạ độ tính từ hình học thật (C ở góc 112°, lệch hẳn khỏi điểm chính giữa) nên mọi giao điểm, trung điểm đúng vị trí.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const R = 95, O = [150, 205], GOC = 112 * Math.PI / 180
const A = [O[0] - R, O[1]], B = [O[0] + R, O[1]]
const C = [O[0] + R * Math.cos(GOC), O[1] - R * Math.sin(GOC)]
const D = [A[0], A[1] - R * Math.tan((Math.PI - GOC) / 2)]   // AD = R·tan(∠AOC / 2)
const E = [B[0], B[1] - R * Math.tan(GOC / 2)]               // BE = R·tan(∠BOC / 2)
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const cat = (p1, p2, p3, p4) => {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
  const a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0]
  return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d]
}
const M = giua(A, C), N = giua(B, C), H = [C[0], O[1]], I = giua(C, H)
const G = [O[0] + (C[0] - O[0]) / 3, O[1] + (C[1] - O[1]) / 3]
const IAE = cat(A, E, B, D)
const F = cat(B, C, A, [A[0], 0])          // BC cắt Ax
const F2 = cat(A, C, B, [B[0], 0])         // AC cắt By (F')
const K1 = [B[0], D[1]]                     // DK ⊥ By
const K2 = giua(D, E)                       // tâm đường tròn ngoại tiếp ODE
const rK2 = Math.hypot(D[0] - K2[0], D[1] - K2[1])
const S = cat(D, E, A, B)                   // DE cắt đường thẳng AB (C không là điểm chính giữa)
const P = giua(A, D), Q = giua(B, E)
const DO = '#d1495b', XANH = '#1f3a5f'

// ── ký hiệu ──
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
// Dấu góc vuông tại p giữa hai hướng p→q1, p→q2.
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 7
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.2 }).doan(b, c, { mau, day: 1.2 })
}
// n gạch nhỏ ở giữa đoạn pq (đánh dấu các đoạn bằng nhau: cùng số gạch = bằng nhau).
const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}

// ── khung chung ──
function dung(tren = 30) {
  const h = boHinh({ mau: XANH })
  h.cung(O, R, Math.PI, 2 * Math.PI)   // nửa đường tròn phía trên (y màn hình hướng xuống)
  h.doan(A, B, { day: 2 }).doan(A, [A[0], tren]).doan(B, [B[0], tren]).doan(D, E, { day: 2 })
  vuong(h, A, B, [A[0], tren]); vuong(h, B, A, [B[0], tren])
  h.ten([A[0], tren], 'x', { huong: 160 }).ten([B[0], tren], 'y', { huong: 20 })
  return h
}
function xong(h, tren = 30, trai = 18) {
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -20 }).diem(O, 'O', { huong: -90 }).diem(C, 'C', { huong: 100 })
    .diem(D, 'D', { huong: 180 }).diem(E, 'E', { huong: 0 })
  const y0 = tren - 16
  const rong = 288 - trai
  return h.svg([trai, y0, rong, 232 - y0], Math.round(380 * rong / 270), O, 15 * Math.max(1, rong / 270))   // tên điểm to theo bề rộng (Thùy 06/12)
}
// tren = đỉnh hai tiếp tuyến (kéo lên khi có điểm cao như T); trai = mép trái khung (kéo sang khi có S nằm ngoài AB).
const lop = (...buoc) => (tren = 30, trai = 18) => { const h = dung(tren); for (const b of buoc) b(h); return xong(h, tren, trai) }

// ── các lớp giả thiết / vẽ thêm ──
const tiepTuyenBang = (nD = 1, nE = 2, mau = XANH) => (h) => { gach(h, A, D, nD, mau); gach(h, D, C, nD, mau); gach(h, B, E, nE, mau); gach(h, E, C, nE, mau) }
const ODOE = (h) => { h.doan(O, D).doan(O, E) }
const OCdut = (h) => { h.doan(O, C, { dut: true }); vuong(h, C, O, E) }
const MNgt = (h) => { h.doan(O, D).doan(O, E).doan(A, C).doan(B, C); h.diem(M, 'M').diem(N, 'N') }
const vuongMN = (h) => { vuong(h, M, A, O); vuong(h, N, B, O); vuong(h, C, A, B) }
const CHgt = (h) => { h.doan(C, H); vuong(h, H, B, C); h.diem(H, 'H', { huong: -90 }) }
const diemI = (h) => h.diem(I, 'I', { huong: 0 })
const IgiuaCH = (n) => (h) => { gach(h, C, I, n); gach(h, I, H, n) }
const veF = (nD) => (h) => { h.doan(C, F, { mau: DO, dut: true }); h.diem(F, 'F', { mau: DO, huong: 180 }); gach(h, D, F, nD, DO); vuong(h, C, A, F, DO) }
const veF2 = (nE) => (h) => { h.doan(C, F2, { mau: DO, dut: true }); h.diem(F2, "F'", { mau: DO, huong: 0 }); gach(h, E, F2, nE, DO); vuong(h, C, B, F2, DO) }
const noi = (p, q) => (h) => h.doan(p, q, { mau: DO, dut: true })
const TREN_F2 = Math.min(30, F2[1] - 30)
// S nằm ngoài đoạn AB: kéo dài AB và DE tới S (đề cho).
const veS = (h) => { h.doan(S, A).doan(S, D); h.diem(S, 'S', { huong: -90 }) }
const TREN_K2 = Math.min(30, K2[1] - rK2 - 10)

// ⭐ Thùy 06/12: MỖI CÂU một hình riêng (id <bài>-c<k>) — câu không phải vẽ thêm thì hình = giả thiết của bài + ký hiệu đúng điều lời giải câu đó dùng
//    (góc vuông, đoạn bằng nhau; điều vừa chứng minh ở câu đó tô đỏ). Hình bài (<bài>) chỉ còn để đối chiếu, sổ tay không đặt ở đề bài nữa.
const BD = (h) => h.doan(B, D), AE = (h) => h.doan(A, E)
const vuongDo = (p, q1, q2) => (h) => vuong(h, p, q1, q2, DO)
// Trung điểm T của cạnh huyền pq + nối T với các đỉnh góc vuông (đỏ đứt) + đường tròn tâm T (đỏ đứt); gạch bằng nhau Tp = Tq.
const trungTuyen = (p, q, dinh, ten) => (h) => {
  const T = giua(p, q), r = Math.hypot(p[0] - q[0], p[1] - q[1]) / 2
  h.duongTron(T, r, { mau: DO, dut: true }); for (const d of dinh) h.doan(T, d, { mau: DO, dut: true })
  gach(h, p, T, 1, DO); gach(h, T, q, 1, DO); h.diem(T, ten, { mau: DO })
}
export const HINH_M9 = {
  // Bài toán 1: giả thiết gốc (+ OD, OE, OC xuất hiện trong câu hỏi); AD = CD, BE = CE dùng xuyên suốt.
  'm9-bt1': lop(ODOE, OCdut, tiepTuyenBang())(),
  // Câu 1 (A, C, D, O cùng đường tròn — cách trung tuyến ứng với cạnh huyền, Thùy 06/12): M trung điểm OD, MA = MC = MD = MO.
  'm9-bt1-c1': lop(ODOE, OCdut, trungTuyen(O, D, [A, C], 'M'))(),
  // Câu 2 (B, O, C, E): N trung điểm OE, NB = NC = NE = NO.
  'm9-bt1-c2': lop(ODOE, OCdut, trungTuyen(O, E, [B, C], 'N'))(TREN_K2),
  // Câu 3 (∠DOE = 90°): OD, OE phân giác ⇒ AD = CD, BE = CE; kết luận góc vuông tại O tô đỏ.
  'm9-bt1-c3': lop(ODOE, (h) => h.doan(O, C), tiepTuyenBang(), vuongDo(O, D, E))(),
  // Câu 4 (AD·BE = R²): △DOE vuông tại O, đường cao OC; AD = CD, BE = CE.
  'm9-bt1-c4': lop(ODOE, OCdut, tiepTuyenBang(), (h) => vuong(h, O, D, E))(),
  'm9-bt1-c5': lop(ODOE, OCdut, tiepTuyenBang(), (h) => { h.doan(D, K1, { mau: DO, dut: true }); vuong(h, K1, D, B, DO); h.diem(K1, 'K', { mau: DO, huong: 0 }) })(),
  // Câu 6 (diện tích ADEB nhỏ nhất): hình thang vuông ADEB (AD ∥ BE ⊥ AB), DE ≥ 2R; C chính giữa thì DE ∥ AB.
  'm9-bt1-c6': lop(tiepTuyenBang())(),
  'm9-bt1-c7': lop(ODOE, OCdut, (h) => {
    h.duongTron(K2, rK2, { mau: DO, dut: true }); h.doan(O, K2, { mau: DO, dut: true }); vuong(h, O, B, K2, DO)
    gach(h, D, K2, 1, DO); gach(h, K2, E, 1, DO); h.diem(K2, 'K', { mau: DO, huong: 90 })
  })(TREN_K2),
  // Bài toán 2: OD ∩ AC = M, OE ∩ BC = N.
  // Hình đề KHÔNG ký hiệu điều phải chứng minh (spec-giai-bai › Vẽ hình): góc vuông tại M, N, C và M, N trung điểm là kết luận câu 1 ⇒ chỉ ở hình lời giải.
  'm9-bt2': lop(MNgt, tiepTuyenBang())(),
  'm9-bt2-c1': lop(MNgt, tiepTuyenBang(), vuongMN, (h) => { gach(h, A, M, 3); gach(h, M, C, 3) })(),
  // Bài toán 3: OE ∩ BC = N, AN ∩ OC = G.
  // Bài 2 câu 2 (MO·MD + NO·NE): AM ⊥ OD, BN ⊥ OE, M, N trung điểm AC, BC, góc ACB vuông.
  'm9-bt2-c2': lop(MNgt, vuongMN, (h) => { gach(h, A, M, 3); gach(h, M, C, 3); gach(h, B, N, 2); gach(h, N, C, 2) })(),
  'm9-bt3': lop((h) => {
    h.doan(O, E).doan(B, C).doan(A, C, { dut: true }).doan(A, N).doan(O, C)
    gach(h, B, N, 2); gach(h, N, C, 2); gach(h, A, O, 1); gach(h, O, B, 1)
    h.diem(N, 'N').diem(G, 'G')
  })(),
  // Bài toán 4: M, N + CH ⊥ AB, BD ∩ CH = I.
  'm9-bt4': lop(MNgt, CHgt, (h) => h.doan(B, D), diemI)(),
  'm9-bt4-c1': lop(MNgt, CHgt, (h) => h.doan(B, D), diemI, (h) => { gach(h, A, D, 1, DO); gach(h, D, C, 1, DO) }, veF(1))(),
  // Câu A, I, E thẳng hàng: △AID ∽ △EIB (AD/BE = CD/CE = DI/BI) — nối AI, IE; ký hiệu AD = CD, BE = CE.
  'm9-bt4-c2': lop(MNgt, CHgt, (h) => h.doan(B, D), diemI, noi(A, I), noi(I, E), tiepTuyenBang(1, 2, DO))(),
  'm9-bt4-c3': lop(MNgt, CHgt, (h) => h.doan(B, D), diemI, noi(M, N), (h) => { gach(h, A, M, 1); gach(h, M, C, 1); gach(h, B, N, 2); gach(h, N, C, 2) })(),
  // Bài toán 5: M, N + CH ⊥ AB, I là trung điểm CH (gạch đơn).
  'm9-bt5': lop(MNgt, CHgt, diemI, IgiuaCH(1))(),
  'm9-bt5-c1': lop(MNgt, CHgt, diemI, IgiuaCH(1), noi(B, D), (h) => { gach(h, A, D, 2, DO); gach(h, D, C, 2, DO) }, veF(2))(),
  'm9-bt5-c2': lop(MNgt, CHgt, diemI, IgiuaCH(1), (h) => h.doan(B, D), noi(A, I), noi(I, E), tiepTuyenBang(2, 3, DO))(),
  'm9-bt5-c3': lop(MNgt, CHgt, diemI, IgiuaCH(1), noi(M, N), (h) => { gach(h, A, M, 2); gach(h, M, C, 2); gach(h, B, N, 3); gach(h, N, C, 3) })(),
  // Bài toán 6: AE ∩ BD = I, CI ∩ AB = H (lời giải dùng AD = CD, BE = CE).
  // Bài 5 câu 4 (AE, BD, CH, MN đồng quy tại I).
  'm9-bt5-c4': lop(MNgt, CHgt, diemI, IgiuaCH(1), BD, AE, (h) => h.doan(M, N))(),
  'm9-bt6': lop((h) => { h.doan(A, E).doan(B, D).doan(C, H); h.diem(IAE, 'I', { huong: 0 }).diem(H, 'H', { huong: -90 }) }, tiepTuyenBang())(),
  // Bài 6 câu 1 (CI ⊥ AB): AD ∥ BE, AD = CD, BE = CE ⇒ CI ∥ BE; kết luận CI ⊥ AB tô đỏ.
  'm9-bt6-c1': lop((h) => { AE(h); BD(h); h.doan(C, H); h.diem(IAE, 'I', { huong: 0 }).diem(H, 'H', { huong: -90 }) }, tiepTuyenBang(), vuongDo(H, B, C))(),
  // Bài 6 câu 2 (I trung điểm CH): CH ⊥ AB (câu 1); kết luận CI = IH tô đỏ.
  'm9-bt6-c2': lop((h) => { AE(h); BD(h); h.doan(C, H); vuong(h, H, B, C); h.diem(IAE, 'I', { huong: 0 }).diem(H, 'H', { huong: -90 }) }, tiepTuyenBang(), (h) => { gach(h, C, I, 3, DO); gach(h, I, H, 3, DO) })(),
  // Bài toán 7: DE cắt đường thẳng AB tại S (đề chung); mỗi câu một hình, không vẽ hình riêng của bài.
  'm9-bt7-c1': lop(veS, (h) => { gach(h, A, P, 1); gach(h, P, D, 1); gach(h, B, Q, 2); gach(h, Q, E, 2); h.diem(P, 'P').diem(Q, 'Q') },
    (h) => h.doan(S, Q, { mau: DO, dut: true }))(30, S[0] - 22),
  'm9-bt7-c2': lop(veS, (h) => { h.doan(B, F).doan(A, F2); h.diem(F, 'R', { huong: 180 }).diem(F2, 'T', { huong: 0 }) },
    (h) => { h.doan(O, D, { mau: DO, dut: true }).doan(O, E, { mau: DO, dut: true }); gach(h, A, D, 1, DO); gach(h, D, F, 1, DO); gach(h, B, E, 2, DO); gach(h, E, F2, 2, DO) },
    (h) => h.doan(S, F2, { mau: DO, dut: true }))(TREN_F2, S[0] - 22),
}

// Tự kiểm: giao AE ∩ BD phải là trung điểm CH (đúng mô hình) — lệch thì toạ độ sai.
if (Math.hypot(IAE[0] - I[0], IAE[1] - I[1]) > 1e-6) throw new Error('hinh-m9: AE ∩ BD không trùng trung điểm CH — toạ độ sai')
