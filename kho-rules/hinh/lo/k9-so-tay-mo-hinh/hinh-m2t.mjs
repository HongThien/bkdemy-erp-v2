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
