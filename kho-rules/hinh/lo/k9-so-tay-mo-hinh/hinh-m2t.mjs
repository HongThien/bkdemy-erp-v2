// Hình vẽ bằng code cho sổ tay khối 9 — Hình nâng cao, mô hình HAI TIẾP TUYẾN (từ M ngoài (O) kẻ MA, MB; OM cắt AB tại H).
// Cùng luật với hinh-m9.mjs (Thùy 05/12): mỗi bài toán một hình chỉ vẽ giả thiết · câu phải vẽ thêm có hình riêng (nét đứt đỏ) ·
// bỏ hình bài toán khi câu đầu có hình riêng ngay sau · tên điểm do scripts/anh/nhan_khong_de.mjs đặt (không đè đường) ·
// ký hiệu góc vuông / đoạn bằng nhau mà đề cho hoặc lời giải dùng; hình đề không ký hiệu điều phải chứng minh.
// Khung hình TỰ TÍNH theo các điểm có mặt (điểm vẽ thêm có thể nằm xa, vd N = DB ∩ MA).
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

// R lớn so với cỡ chữ (15) để vùng chật quanh N, C, H còn chỗ đặt tên sát điểm (Thùy 05/12: tên N cách N hơi xa).
const R = 130, O = [160, 200], OM = 1.75 * R
// Thùy 05/12: M ở BÊN TRÁI, đường tròn bên phải.
const M = [O[0] - OM, O[1]]
const cs = R / OM, sn = Math.sqrt(1 - cs * cs)
const A = [O[0] - R * cs, O[1] - R * sn], B = [O[0] - R * cs, O[1] + R * sn]
const H = [A[0], O[1]], I = [O[0] - R, O[1]], J = [O[0] + R, O[1]]
const D = [2 * O[0] - A[0], 2 * O[1] - A[1]]
const sub = (p, q) => [p[0] - q[0], p[1] - q[1]], dot = (u, v) => u[0] * v[0] + u[1] * v[1]
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const cat = (p1, p2, p3, p4) => {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
  const a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0]
  return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d]
}
// Giao thứ hai của đường thẳng qua P (P trên đường tròn) theo hướng u.
const giao2 = (P, u) => { const p = sub(P, O), t = -2 * dot(p, u) / dot(u, u); return [P[0] + u[0] * t, P[1] + u[1] * t] }
const C = giao2(D, sub(M, D))
const chan = (P, a, b) => { const u = sub(b, a), t = dot(sub(P, a), u) / dot(u, u); return [a[0] + u[0] * t, a[1] + u[1] * t] }
const E9 = chan(B, A, D)                    // BE ⊥ AD (Bài toán 9)
const K = cat(M, D, B, E9)
const N9 = cat(D, B, M, A)                  // DB cắt MA (vẽ thêm câu cuối Bài toán 9)
const E12 = giao2(C, sub(H, C))             // CH cắt (O) tại E (Bài toán 12)
const P13 = cat(C, [C[0] + (D[0] - B[0]), C[1] + (D[1] - B[1])], M, B), Q13 = cat(C, [C[0] + (D[0] - B[0]), C[1] + (D[1] - B[1])], A, B)
const G13 = cat(M, D, A, B)
const F14 = giua(B, D), P14 = cat(O, F14, M, B)
const Q14 = cat(O, [O[0] - (D[1] - M[1]), O[1] + (D[0] - M[0])], A, B), N14 = cat(O, Q14, M, D)
const DO = '#d1495b', XANH = '#1f3a5f'

const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 7
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.2 }).doan(b, c, { mau, day: 1.2 })
}
const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}

// Hướng gợi ý tên điểm trong file viết theo bản cũ (M bên phải) ⇒ lật ngang khi M sang trái: góc h thành 180° − h.
const latNgang = (h) => { const d0 = h.diem, t0 = h.ten; h.diem = (p, ten, o = {}) => d0(p, ten, o.huong == null ? o : { ...o, huong: 180 - o.huong }); h.ten = (p, ten, o = {}) => t0(p, ten, o.huong == null ? o : { ...o, huong: 180 - o.huong }); return h }
// Dựng: đường tròn, hai tiếp tuyến, AB, OM; các lớp thêm vào; tên A, B, O, M, H cuối cùng. Khung = bao các điểm + lề.
function hinh(...lop) {
  const h = latNgang(boHinh({ mau: XANH })), diemDung = [O, M, A, B, H, [O[0] - R, O[1] - R], [O[0] + R, O[1] + R]]   // ôm trọn đường tròn
  const ghi = (...ps) => diemDung.push(...ps)
  h.duongTron(O, R, { day: 2 })
  h.doan(M, A, { day: 2 }).doan(M, B, { day: 2 }).doan(A, B).doan(O, M).doan(O, A).doan(O, B)
  vuong(h, A, O, M); vuong(h, B, O, M)
  for (const l of lop) l(h, ghi)
  h.diem(O, 'O', { huong: 225 }).diem(M, 'M', { huong: 0 }).diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: -90 }).diem(H, 'H', { huong: -45 })
  const xs = diemDung.map((p) => p[0]), ys = diemDung.map((p) => p[1])
  const x0 = Math.min(...xs) - 26, y0 = Math.min(...ys) - 24, w = Math.max(...xs) - x0 + 26, hh = Math.max(...ys) - y0 + 24
  // Tên điểm to theo bề rộng khung (mốc: hình Phần 6 rộng 270, chữ 15) ⇒ in cùng bề ngang thì tên điểm cùng cỡ mọi hình (Thùy 06/12: "tên điểm bé quá").
  return h.svg([x0, y0, w, hh], Math.min(560, Math.round(w * 1.2)), O, 15 * Math.max(1, w / 270))
}
const diemI = (h) => h.diem(I, 'I', { huong: 45 })
const vuongH = (h) => vuong(h, H, M, A)                 // MO ⊥ AB (đã chứng minh ở Bài toán 8) — dùng làm điều đã biết
const ADvaC = (h, ghi) => { h.doan(A, D).doan(M, D); vuong(h, C, A, D); h.doan(A, C, { dut: true }); h.diem(D, 'D', { huong: 225 }).diem(C, 'C', { huong: 100 }); ghi(D, C) }
const ADvaCgon = (h, ghi) => { h.doan(A, D).doan(M, D); h.diem(D, 'D', { huong: 225 }).diem(C, 'C', { huong: 100 }); ghi(D, C) }

// ⭐ Thùy 06/12: MỖI CÂU một hình riêng (id <bài>-c<k>), cùng luật như hinh-m9.mjs.
const tron = (p, q) => (h) => h.duongTron(giua(p, q), Math.hypot(p[0] - q[0], p[1] - q[1]) / 2, { mau: DO, dut: true })
export const HINH_M2T = {
  // Bài toán 8: giả thiết gốc — OM cắt AB tại H, cắt (O) tại I. Nối AI (câu c nhắc tới).
  'm2t-bt8': hinh(diemI, (h) => h.doan(A, I)),
  // Bài 8 câu 1 (M, A, O, B cùng đường tròn đường kính OM).
  // (Thùy 06/12: cách trung tuyến ứng với cạnh huyền) K trung điểm OM, KA = KB = KO = KM.
  'm2t-bt8-c1': hinh(diemI, tron(O, M), (h, ghi) => { const K = giua(O, M); h.doan(K, A, { mau: DO, dut: true }).doan(K, B, { mau: DO, dut: true }); h.diem(K, 'K', { mau: DO, huong: 90 }); ghi(K) }),
  // Câu 2 (MO ⊥ AB): MA = MB, OA = OB ⇒ MO trung trực AB; kết luận góc vuông tại H, AH = HB tô đỏ.
  'm2t-bt8-c2': hinh(diemI, (h) => { gach(h, M, A, 1); gach(h, M, B, 1); gach(h, O, A, 2); gach(h, O, B, 2); vuong(h, H, M, A, DO); gach(h, A, H, 3, DO); gach(h, H, B, 3, DO) }),
  // Câu 3 (AI phân giác ∠MAH): OA = OI, ∠OAM = 90°, AH ⊥ MO.
  'm2t-bt8-c3': hinh(diemI, vuongH, (h) => { h.doan(A, I); gach(h, O, A, 1); gach(h, O, I, 1) }),
  // Câu 4 (MI·OA = IH·MO): AI phân giác của △MAH (câu 3), △MAO vuông tại A đường cao AH.
  'm2t-bt8-c4': hinh(diemI, vuongH, (h) => h.doan(A, I, { mau: DO, dut: true })),
  // Bài toán 9: + đường kính AD, MD cắt (O) tại C, BE ⊥ AD, MD cắt BE tại K.
  'm2t-bt9': hinh(diemI, vuongH, ADvaCgon, (h, ghi) => {
    h.doan(B, E9).doan(B, D); vuong(h, E9, B, A); h.diem(E9, 'E', { huong: 180 }).diem(K, 'K', { huong: 0 }); ghi(E9, K)
  }),
  // Bài 9 câu 1 (BD ∥ MO): ∠ABD = 90° (chắn nửa đường tròn), MO ⊥ AB.
  'm2t-bt9-c1': hinh(diemI, vuongH, ADvaCgon, (h) => { h.doan(B, D, { mau: DO, dut: true }); vuong(h, B, A, D, DO) }),
  // Câu 2 (MC·MD = MA²): ∠ACD = 90°, △MAD vuông tại A, đường cao AC.
  'm2t-bt9-c2': hinh(diemI, ADvaC),
  // Câu 3 (MC·MD = MH·MO): thêm AH ⊥ MO trong △MAO vuông tại A.
  'm2t-bt9-c3': hinh(diemI, vuongH, ADvaC),
  'm2t-bt9-c4': hinh(diemI, vuongH, ADvaCgon, (h, ghi) => {
    h.doan(B, E9).doan(B, D); vuong(h, E9, B, A); h.diem(E9, 'E', { huong: 180 }).diem(K, 'K', { huong: 0 }); ghi(E9, K)
    h.doan(B, N9, { mau: DO, dut: true }).doan(M, N9, { mau: DO, dut: true }); h.diem(N9, 'N', { mau: DO, huong: -45 })
    gach(h, A, M, 1, DO); gach(h, M, N9, 1, DO); gach(h, B, K, 2, DO); gach(h, K, E9, 2, DO); ghi(N9)
  }),
  // Bài toán 10: OM cắt (O) tại I, J.
  'm2t-bt10': hinh((h, ghi) => { h.doan(J, O); diemI(h); h.diem(J, 'J', { huong: 180 }); ghi(J) }),
  // Bài toán 11: + đường kính AD, MD cắt (O) tại C; nối HC, HD.
  'm2t-bt11': hinh(diemI, vuongH, ADvaC, (h) => { h.doan(H, C).doan(H, D).doan(O, D) }),
  // Bài 11 câu 2 (HB phân giác ∠CHD): như câu 1 + OH·OM = OD² ⇒ △OHD ∽ △ODM; HB ⊥ MO.
  'm2t-bt11-c2': hinh(diemI, vuongH, ADvaCgon, (h) => { h.doan(H, C).doan(H, D).doan(O, D); gach(h, O, A, 1); gach(h, O, D, 1) }),
  // Bài toán 12: + CH cắt (O) tại E; nối DE.
  'm2t-bt12': hinh(diemI, vuongH, ADvaCgon, (h, ghi) => { h.doan(C, E12).doan(D, E12); h.diem(E12, 'E', { huong: 120 }); ghi(E12) }),
  // Bài toán 13 (một câu — chỉ hình của câu): qua C kẻ song song với BD cắt MB, AB tại P, Q; nối HC, HD (△CHQ ∽ △DHB, cách giải Thùy 05/12).
  'm2t-bt13-c1': hinh(diemI, vuongH, ADvaCgon, (h, ghi) => {
    h.doan(B, D).doan(P13, Q13); h.diem(P13, 'P', { huong: -60 }).diem(Q13, 'Q', { huong: 180 }); ghi(P13, Q13)
    h.doan(H, C, { mau: DO, dut: true }).doan(H, D, { mau: DO, dut: true }); vuong(h, Q13, H, C, DO); vuong(h, B, H, D, DO)
  }),
  // Bài toán 14 (một câu): F trung điểm BD, OF cắt MB tại P; qua O kẻ ⊥ MD cắt AB tại Q. Vẽ thêm N = OQ ∩ MD, nối DP, DQ.
  'm2t-bt14-c1': hinh(diemI, vuongH, ADvaCgon, (h, ghi) => {
    h.doan(B, D).doan(O, P14).doan(B, P14).doan(H, Q14).doan(O, Q14)
    gach(h, B, F14, 1); gach(h, F14, D, 1); vuong(h, N14, O, M)
    h.diem(F14, 'F', { huong: 90 }).diem(P14, 'P', { huong: -45 }).diem(Q14, 'Q', { huong: -90 }); ghi(F14, P14, Q14)
    h.doan(D, Q14, { mau: DO, dut: true }); h.diem(N14, 'N', { mau: DO, huong: 90 }); ghi(N14)
  }),
}

// ══ BỔ SUNG 13/12 — câu thêm vào Bài toán 12 và Bài toán 19 – 23 mới (Thùy duyệt đề xuất từ Chuyên đề nâng cao Hình 9 cuối kì 1) ══
// Hướng gợi ý tên điểm ở các lớp dùng hinh(...) vẫn theo quy ước lật ngang của file (góc h thành 180° − h).
const vg = (u) => [-u[1], u[0]]
const cong = (p, u) => [p[0] + u[0], p[1] + u[1]]
const dai = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1])
// Bài toán 12, câu 55: AP ⊥ MB, BQ ⊥ MA cắt nhau tại T.
const P55 = chan(A, M, B), Q55 = chan(B, M, A), T55 = cat(A, P55, B, Q55)
// Bài toán 19: T trung điểm MH, AT cắt (O) tại N.
const T19 = giua(M, H), N19 = giao2(A, sub(T19, A))
// Bài toán 20: đường vuông góc với AD tại O cắt MB tại N, cắt BD tại K; MK cắt OB tại Q.
const O20 = cong(O, vg(sub(A, O)))
const N20 = cat(O, O20, M, B), K20 = cat(O, O20, B, D), Q20 = cat(M, K20, O, B)
// Bài toán 21: tiếp tuyến tại D cắt AB tại K; MD cắt AB tại N; G = MD ∩ OK.
const K21 = cat(D, cong(D, vg(sub(D, O))), A, B), N21 = cat(M, D, A, B), G21 = cat(M, D, O, K21), X21 = cat(O, N21, M, K21)
// Bài toán 22: cát tuyến qua M (lệch 22° về phía A) cắt (O) tại E, F; T trung điểm EF; OT cắt AB tại K.
const g22 = 22 * Math.PI / 180, u22 = [Math.cos(g22), -Math.sin(g22)]
const T22 = chan(O, M, cong(M, u22)), nua22 = Math.sqrt(R * R - dai(O, T22) ** 2)
const E22 = [T22[0] - u22[0] * nua22, T22[1] - u22[1] * nua22], F22 = [T22[0] + u22[0] * nua22, T22[1] + u22[1] * nua22]
const K22 = cat(O, T22, A, B), HF = sub(F22, H)
const P22 = cat(E22, cong(E22, HF), O, M), Q22 = cat(E22, cong(E22, HF), A, B)

const bt19 = (h, ghi) => {
  h.doan(A, D).doan(A, T19); gach(h, M, T19, 2); gach(h, T19, H, 2)
  h.diem(D, 'D', { huong: 225 }).diem(T19, 'T', { huong: 90 }).diem(N19, 'N', { huong: 60 }); ghi(D)
}
const BDvuong = (h) => { h.doan(B, D); vuong(h, B, A, D) }
const bt20 = (h, ghi) => {
  h.doan(A, D).doan(D, K20).doan(O, K20).doan(M, K20); vuong(h, O, A, K20)
  h.diem(D, 'D', { huong: 225 }).diem(N20, 'N', { huong: 90 }).diem(K20, 'K', { huong: -60 }); ghi(D, K20)
}
const bt21 = (h, ghi) => {
  h.doan(A, D).doan(M, D).doan(D, K21).doan(B, K21); vuong(h, D, A, K21)
  h.diem(D, 'D', { huong: 200 }).diem(K21, 'K', { huong: -90 }).diem(N21, 'N', { huong: 180 }); ghi(D, K21)
}
const bt22a = (h, ghi) => {
  h.doan(M, F22).doan(O, T22); gach(h, E22, T22, 2); gach(h, T22, F22, 2)
  h.diem(E22, 'E', { huong: 60 }).diem(F22, 'F', { huong: 120 }).diem(T22, 'T', { huong: 90 }); ghi(F22)
}
const bt22 = (h, ghi) => { bt22a(h, ghi); h.doan(T22, K22).doan(A, K22); h.diem(K22, 'K', { huong: 90 }); ghi(K22) }
const vuongT = (h) => vuong(h, T22, O, M)

// Bài toán 23: tam giác nhọn ABC (AB < AC), đường cao BD, CE cắt nhau tại H; O trung điểm AH, M trung điểm BC. Hình riêng, không dùng (O; R) ở trên.
const A7 = [120, 40], B7 = [40, 270], C7 = [360, 270]
const D7 = chan(B7, A7, C7), E7 = chan(C7, A7, B7), H7 = cat(B7, D7, C7, E7), O7 = giua(A7, H7), M7 = giua(B7, C7), F7 = [A7[0], B7[1]]
const rO7 = dai(A7, H7) / 2, rM7 = dai(B7, C7) / 2
function hinh23(...lop) {
  const h = boHinh({ mau: XANH }), ds = [A7, B7, C7]
  h.doan(A7, B7, { day: 2 }).doan(B7, C7, { day: 2 }).doan(C7, A7, { day: 2 }).doan(B7, D7).doan(C7, E7).doan(A7, H7)
  vuong(h, D7, B7, A7); vuong(h, E7, C7, A7); gach(h, A7, O7, 1); gach(h, O7, H7, 1); gach(h, B7, M7, 2); gach(h, M7, C7, 2)
  for (const l of lop) l(h, (...ps) => ds.push(...ps))
  h.diem(A7, 'A', { huong: 90 }).diem(B7, 'B', { huong: 200 }).diem(C7, 'C', { huong: -20 }).diem(D7, 'D', { huong: 45 }).diem(E7, 'E', { huong: 160 })
    .diem(H7, 'H', { huong: -60 }).diem(O7, 'O', { huong: 180 }).diem(M7, 'M', { huong: -90 })
  const xs = ds.map((p) => p[0]), ys = ds.map((p) => p[1])
  const x0 = Math.min(...xs) - 26, y0 = Math.min(...ys) - 24, w = Math.max(...xs) - x0 + 26, hh = Math.max(...ys) - y0 + 26
  return h.svg([x0, y0, w, hh], Math.min(560, Math.round(w * 1.2)), H7, 15 * Math.max(1, w / 270))
}
const tronO7 = (mau, dut) => (h) => h.duongTron(O7, rO7, { mau, dut, day: 1.4 })
const cungM7 = (mau) => (h, ghi) => { h.cung(M7, rM7, Math.PI, 2 * Math.PI, { mau, day: 1.4 }); ghi([M7[0], M7[1] - rM7]) }
const noiDo = (...cap) => (h) => { for (const [p, q] of cap) h.doan(p, q, { mau: DO, dut: true }) }

Object.assign(HINH_M2T, {
  // Câu 55 (OATB hình thoi): OB ∥ AT (cùng ⊥ MB), OA ∥ BT (cùng ⊥ MA), OA = OB.
  'm2t-bt8-c5': hinh((h, ghi) => {
    h.doan(A, P55).doan(B, Q55); vuong(h, P55, A, M); vuong(h, Q55, B, M); gach(h, O, A, 1); gach(h, O, B, 1)
    h.diem(P55, 'P', { huong: -60 }).diem(Q55, 'Q', { huong: 60 }).diem(T55, 'T', { huong: 0 }); ghi(P55, Q55, T55)
  }),
  // Bài toán 19.
  'm2t-bt19-c1': hinh(vuongH, bt19, BDvuong),
  'm2t-bt19-c2': hinh(vuongH, bt19, BDvuong, (h) => { h.doan(D, H); gach(h, A, H, 1); gach(h, H, B, 1) }),
  'm2t-bt19-c3': hinh(vuongH, bt19, BDvuong, (h) => { h.doan(D, H); h.doan(H, N19, { mau: DO, dut: true }); vuong(h, N19, A, H, DO) }),
  // Bài toán 20.
  'm2t-bt20-c1': hinh((h, ghi) => {
    h.doan(A, D).doan(O, N20); vuong(h, O, A, N20); gach(h, N20, O, 2, DO); gach(h, N20, M, 2, DO)
    h.diem(D, 'D', { huong: 225 }).diem(N20, 'N', { huong: -90 }); ghi(D)
  }),
  'm2t-bt20-c2': hinh(bt20, (h) => { gach(h, N20, O, 2); gach(h, N20, M, 2); gach(h, N20, K20, 1, DO); gach(h, N20, B, 1, DO) }),
  'm2t-bt20-c3': hinh(bt20, (h, ghi) => {
    h.doan(K20, Q20).doan(B, Q20); h.doan(Q20, N20, { mau: DO, dut: true }); gach(h, N20, O, 2); gach(h, N20, M, 2)
    h.diem(Q20, 'Q', { huong: -90 }); ghi(Q20)
  }),
  // Bài toán 21.
  'm2t-bt21-c1': hinh(vuongH, bt21, (h) => { h.doan(B, D, { mau: DO, dut: true }).doan(O, K21); vuong(h, B, A, D, DO) }),
  'm2t-bt21-c2': hinh(vuongH, bt21, (h) => { h.doan(O, K21); vuong(h, G21, O, M, DO); h.diem(G21, 'G', { mau: DO, huong: 120 }) }),
  'm2t-bt21-c3': hinh(vuongH, bt21, (h) => { h.doan(O, K21).doan(M, K21); vuong(h, G21, O, M); h.doan(O, X21, { mau: DO, dut: true }); vuong(h, X21, O, M, DO) }),
  'm2t-bt21-c4': hinh(vuongH, bt21, (h) => { h.doan(O, K21); vuong(h, G21, O, M); h.diem(G21, 'G', { mau: DO, huong: 120 }) }),
  // Bài toán 22.
  'm2t-bt22-c1': hinh(bt22a, vuongT, tron(O, M), (h, ghi) => {
    const G = giua(O, M); for (const p of [A, B, T22]) h.doan(G, p, { mau: DO, dut: true }); h.diem(G, 'G', { mau: DO, huong: -90 }); ghi(G)
  }),
  'm2t-bt22-c2': hinh(vuongH, bt22a, vuongT, (h) => h.doan(O, E22)),
  'm2t-bt22-c3': hinh(vuongH, bt22, vuongT),
  'm2t-bt22-c4': hinh(bt22, vuongT, (h) => {
    h.doan(O, E22).doan(O, F22); h.doan(K22, E22, { mau: DO }).doan(K22, F22, { mau: DO }); vuong(h, E22, O, K22, DO); vuong(h, F22, O, K22, DO)
  }),
  'm2t-bt22-c5': hinh(vuongH, bt22a, (h) => { h.doan(H, E22).doan(O, F22) }),
  'm2t-bt22-c6': hinh(vuongH, bt22a, (h) => { h.doan(H, E22).doan(H, F22).doan(O, F22); gach(h, O, A, 1); gach(h, O, F22, 1) }),
  'm2t-bt22-c7': hinh(vuongH, bt22a, (h, ghi) => {
    h.doan(H, F22).doan(P22, Q22); h.doan(H, E22, { mau: DO, dut: true }); gach(h, E22, P22, 1, DO); gach(h, E22, Q22, 1, DO)
    h.diem(P22, 'P', { huong: 90 }).diem(Q22, 'Q', { huong: 0 }); ghi(P22, Q22)
  }),
  'm2t-bt22-c8': hinh(vuongH, bt22, vuongT),
  // Bài toán 23.
  'm2t-bt23-c1': hinh23(cungM7(DO), noiDo([M7, E7], [M7, D7])),
  'm2t-bt23-c2': hinh23(tronO7(DO, true), noiDo([O7, E7], [O7, D7])),
  'm2t-bt23-c3': hinh23(),
  'm2t-bt23-c4': hinh23((h) => h.doan(D7, E7)),
  'm2t-bt23-c5': hinh23(tronO7(XANH, false), (h) => {
    h.doan(H7, F7, { mau: DO, dut: true }); vuong(h, F7, A7, C7, DO); h.diem(F7, 'F', { mau: DO, huong: -90 })
    h.doan(O7, E7).doan(M7, E7); vuong(h, E7, O7, M7, DO)
  }),
  'm2t-bt23-c6': hinh23(cungM7(XANH), (h) => { h.doan(O7, E7).doan(M7, E7); vuong(h, E7, O7, M7) }),
  'm2t-bt23-c7': hinh23((h) => {
    h.doan(O7, E7).doan(M7, E7).doan(O7, D7).doan(M7, D7).doan(O7, M7); vuong(h, E7, O7, M7); vuong(h, D7, O7, M7)
    const G = giua(O7, M7); h.duongTron(G, dai(O7, M7) / 2, { mau: DO, dut: true }); h.diem(G, 'G', { mau: DO, huong: 0 })
  }),
  'm2t-bt23-c8': hinh23((h) => h.doan(D7, E7)),
})

// Tự kiểm phần bổ sung — lệch thì toạ độ sai.
const gan = (p, q, ten) => { if (dai(p, q) > 1e-6) throw new Error('hinh-m2t (bổ sung): ' + ten) }
gan(chan(N19, D, H), N19, 'Bài toán 19: D, H, N không thẳng hàng')
gan(chan(Q20, N20, [N20[0], N20[1] + 1]), Q20, 'Bài toán 20: QN không vuông góc với MO')
if (Math.abs(dot(sub(M, D), sub(K21, O))) > 1e-6) throw new Error('hinh-m2t (bổ sung): Bài toán 21 — MD không vuông góc với OK')
gan(E22, giua(P22, Q22), 'Bài toán 22: E không là trung điểm PQ')
if (Math.abs(dot(sub(K22, E22), sub(O, E22))) > 1e-6) throw new Error('hinh-m2t (bổ sung): Bài toán 22 — KE không là tiếp tuyến')
if (Math.abs(dot(sub(M7, E7), sub(O7, E7))) > 1e-6) throw new Error('hinh-m2t (bổ sung): Bài toán 23 — ME không vuông góc với OE')
