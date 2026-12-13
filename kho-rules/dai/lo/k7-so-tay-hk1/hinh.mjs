// Hình vẽ bằng code cho SỔ TAY KIẾN THỨC LỚP 7 — phần Hình (4 mô hình, 21 câu; nguồn: 11 bài Hình của "Sổ tay lớp 7" trên ERP) — Thùy 13/12.
// Mỗi CÂU một hình riêng (spec-so-tay-kien-thuc.md §4): hình = đề bài gốc của mô hình + đúng phần câu đó dùng.
//  · điều phải chứng minh tô ĐỎ; đường kẻ thêm trong lời giải = nét đứt đỏ; phần của đề bài gốc mà câu không dùng = nét mảnh nhạt.
//  · hai tam giác bằng nhau cần chỉ ra thì tô nền (xanh nhạt – hồng nhạt).
// Bộ vẽ dùng chung: scripts/so-tay/ve-hinh.mjs. Mỗi mô hình có câu kiem(…) thử bằng số chính các điều phải chứng minh — sai dữ kiện là dừng.
// Tam giác vuông tại A: AB đứng, AC ngang (Thùy 23/10). Tam giác thường: lệch hẳn, không cân.
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
import { XANH, DO, giua, doiXung, chan, cat, vuongGoc, thangHang, kiem, ve } from '../../../../scripts/so-tay/ve-hinh.mjs'

const HONG = '#f9d5da', LAM = '#cfe3f7'
const dai = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1])
const bang = (x, y) => Math.abs(x - y) < 1e-9
const songSong = (a, b, c, d) => bang((b[0] - a[0]) * (d[1] - c[1]), (b[1] - a[1]) * (d[0] - c[0]))

const H7 = {}

// ───────── Bài toán 1 — tam giác ABC vuông tại A, phân giác góc B cắt AC tại D, E ∈ BC: BE = BA ─────────
{
  const A = [0, 0], B = [0, 3], C = [4, 0]
  const D = giua(A, C, dai(A, B) / (dai(A, B) + dai(B, C)))       // chân phân giác: AD / DC = AB / BC
  const E = giua(B, C, dai(A, B) / dai(B, C))
  const G = cat(B, D, A, E), M = cat(E, [E[0] + (E[1] - A[1]), E[1] - (E[0] - A[0])], A, C)   // EM ⊥ EA
  const F = cat(E, D, A, B), H = chan(E, A, C), K = chan(A, E, F), N = cat(A, K, E, H), I = chan(C, B, D)
  kiem(vuongGoc(D, E, B) && bang(dai(D, A), dai(D, E)), 'm1 DE ⊥ BC, DA = DE')
  kiem(vuongGoc(B, G, A) && bang(dai(G, A), dai(G, E)), 'm1 BD trung trực AE')
  kiem(songSong(E, M, B, D) && bang(dai(D, M), dai(D, E)), 'm1 EM ∥ BD, DM = DE')
  kiem(bang(dai(B, F), dai(B, C)) && bang(dai(A, F), dai(E, C)), 'm1 BF = BC, AF = EC')
  kiem(thangHang(B, D, N) && bang(dai(D, K), dai(D, H)), 'm1 B, D, N thẳng hàng')
  kiem(thangHang(C, I, F), 'm1 CF ⊥ BD')
  const nen = (P, o) => ve(P, o)

  H7['k7-m1-c1'] = nen({ A, B, C, D, E })
    .daGiac([A, B, C]).doan(B, D).doan(A, E).vuong(A, B, C).gach(B, A).gach(B, E).goc(B, A, D, 1, XANH, 24).goc(B, D, E, 1, XANH, 29)
    .do(D, E).vuong(E, D, B, DO, 8).gach(D, A, 2, DO).gach(D, E, 2, DO)
    .diem('A:200 B:90 C:-20 D:-90 E:45').xong()

  H7['k7-m1-c2'] = nen({ A, B, C, D, E, G })
    .daGiac([A, B, C]).doan(D, E).doan(A, E).vuong(A, B, C).gach(B, A).gach(B, E).goc(B, A, D, 1, XANH, 24).goc(B, D, E, 1, XANH, 29)
    .do(B, D).vuong(G, B, E, DO, 8).gach(G, A, 2, DO).gach(G, E, 2, DO)
    .diem('A:200 B:90 C:-20 D:-90 E:45 G:180').xong()

  H7['k7-m1-c3'] = nen({ A, B, C, D, E, M })
    .daGiac([A, B, C]).doan(A, E).doan(D, E).vuong(A, B, C).vuong(E, A, M)
    .do(B, D).do(E, M).gach(D, A, 2).gach(D, E, 2, DO).gach(D, M, 2, DO)
    .diem('A:200 B:90 C:-20 D:-90 E:45 M:-90').xong()

  H7['k7-m1-c4'] = nen({ A, B, C, D, E, F })
    .vung([A, B, C], LAM).vung([E, B, F], HONG, 0.6)
    .daGiac([A, B, C]).doan(B, D).vuong(A, B, C).gach(B, A).gach(B, E)
    .do(A, F).do(E, F).vuong(E, F, B, DO, 8)
    .diem('A:200 B:90 C:-20 D:-60 E:45 F:200').xong()

  H7['k7-m1-c5'] = nen({ A, B, C, D, E, F, H, K, N }, { cao: 330 })
    .daGiac([A, B, C]).doan(A, F).doan(E, F).doan(E, N).doan(A, N).vuong(A, B, C).vuong(H, E, C).vuong(K, A, D)
    .gach(D, A, 2).gach(D, E, 2)
    .do(B, N).goc(D, K, N, 1, DO, 17).goc(D, N, H, 1, DO, 21)
    .diem('A:200 B:90 C:-20 D:80 E:45 F:200 H:45 K:-150 N:-45').xong()

  H7['k7-m1-c6'] = nen({ A, B, C, D, E, F })
    .daGiac([A, B, C]).doan(B, D).doan(A, F).vuong(A, B, C).vuong(E, D, C).gach(A, F, 2).gach(C, E, 2)
    .do(F, E).gach(D, A).gach(D, E).goc(D, A, F, 1, DO, 20).goc(D, E, C, 1, DO, 20)
    .diem('A:200 B:90 C:-20 D:80 E:45 F:200').xong()

  H7['k7-m1-c7'] = nen({ A, B, C, D, E, F, I })
    .daGiac([A, B, C]).doan(B, I).doan(C, F).doan(A, F).vuong(A, B, C).vuong(I, B, C).gach(B, A).gach(B, E).goc(B, A, D, 1, XANH, 24).goc(B, D, E, 1, XANH, 29)
    .do(F, E).vuong(E, F, B, DO, 8)
    .diem('A:200 B:90 C:-20 D:80 E:45 F:200 I:-70').xong()
}

// ───────── Bài toán 2 — tam giác ABC cân tại A, M trung điểm BC, ME ⊥ AB, MF ⊥ AC ─────────
const m2 = (b, h) => {
  const A = [0, h], B = [-b, 0], C = [b, 0], M = [0, 0], E = chan(M, A, B), F = chan(M, A, C)
  const I = cat(A, M, E, F), N = cat(B, [B[0] + h, B[1] - b], C, [C[0] - h, C[1] - b])   // BN ⊥ AB, CN ⊥ AC
  const D = giua(F, C), K = doiXung(M, D), P = cat(F, M, A, B), Q = cat(E, M, A, C)
  kiem(vuongGoc(A, B, N) && vuongGoc(A, C, N) && thangHang(A, M, N), 'm2 A, M, N thẳng hàng')
  kiem(vuongGoc(A, I, E) && bang(dai(I, E), dai(I, F)) && songSong(E, F, B, C), 'm2 AM trung trực EF')
  kiem(thangHang(E, F, K), 'm2 E, F, K thẳng hàng')
  kiem(bang(dai(A, P), dai(A, Q)) && songSong(E, F, P, Q), 'm2 APQ cân, EF ∥ PQ')
  return { A, B, C, M, E, F, I, N, D, K, P, Q }
}
{
  const { A, B, C, M, E, F, I, N, D, K } = m2(2.1, 3.2)

  H7['k7-m2-c8'] = ve({ A, B, C, M, E, F })
    .nhat(M, E).nhat(M, F).daGiac([A, B, C]).gach(A, B).gach(A, C).gach(M, B, 2).gach(M, C, 2)
    .do(A, M).vuong(M, A, C, DO, 8).goc(A, B, M, 1, DO, 26).goc(A, M, C, 1, DO, 31)
    .diem('A:90 B:200 C:-20 M:-90 E:160 F:20').xong()

  H7['k7-m2-c9'] = ve({ A, B, C, M, E, F })
    .vung([M, E, B], LAM).vung([M, F, C], HONG)
    .daGiac([A, B, C]).doan(A, M).doan(M, E).doan(M, F).doan(E, F).vuong(E, M, A).vuong(F, M, A).gach(M, B, 2).gach(M, C, 2)
    .goc(B, E, M, 1, XANH, 20).goc(C, M, F, 1, XANH, 20)
    .gach(A, E, 1, DO).gach(A, F, 1, DO)
    .diem('A:90 B:200 C:-20 M:-90 E:160 F:20').xong()

  H7['k7-m2-c10'] = ve({ A, B, C, M, E, F, I })
    .daGiac([A, B, C]).doan(M, E).doan(M, F).vuong(E, M, A).vuong(F, M, A).vuong(M, A, C)
    .do(A, M).do(E, F).vuong(I, A, F, DO, 8).gach(I, E, 1, DO).gach(I, F, 1, DO)
    .diem('A:90 B:200 C:-20 M:-90 E:160 F:20 I:135').xong()

  H7['k7-m2-c11'] = ve({ A, B, C, M, E, F, N })
    .nhat(M, E).nhat(M, F).daGiac([A, B, C]).doan(B, N).doan(C, N).vuong(B, A, N).vuong(C, A, N).gach(A, B).gach(A, C)
    .do(A, N).goc(A, B, N, 1, DO, 26).goc(A, N, C, 1, DO, 31)
    .diem('A:90 B:200 C:-20 M:45 E:160 F:20 N:-90').xong()

  H7['k7-m2-c12'] = ve({ A, B, C, M, E, F, D, K }, { rong: 330 })
    .daGiac([A, B, C]).doan(M, E).doan(M, F).vuong(E, M, A).vuong(F, M, A).doan(M, K)
    .gach(D, F).gach(D, C).gach(D, M, 2).gach(D, K, 2)
    .do(E, K).goc(F, D, K, 1, DO, 16).goc(C, D, M, 1, DO, 16)
    .diem('A:90 B:200 C:-20 M:-90 E:160 F:100 D:20 K:20').xong()
}
{
  const { A, B, C, M, E, F, P, Q } = m2(1.8, 4)
  H7['k7-m2-c13'] = ve({ A, B, C, M, E, F, P, Q }, { cao: 320 })
    .vung([A, E, Q], LAM, 0.45).vung([A, F, P], HONG, 0.45)
    .daGiac([A, B, C]).doan(B, P).doan(C, Q).doan(F, P).doan(E, Q).vuong(E, M, A).vuong(F, M, A)
    .do(E, F).do(P, Q)
    .diem('A:90 B:180 C:0 M:-90 E:160 F:20 P:200 Q:-20').xong()
}

// ───────── Bài toán 3 — tam giác ABC, M trung điểm BC, D trên tia đối của tia MA: MD = MA ─────────
{
  const A = [1.1, 3.2], B = [0, 0], C = [4.4, 0], M = giua(B, C), D = doiXung(A, M)
  const H = chan(A, B, C), K = chan(D, B, C), P = chan(M, A, C), Q = chan(M, B, D)
  const I = giua(A, C), E = doiXung(B, I), J = giua(A, B), F = doiXung(C, J)
  kiem(songSong(A, C, B, D) && songSong(A, B, C, D), 'm3 AC ∥ BD, AB ∥ CD')
  kiem(bang(dai(A, H), dai(D, K)) && thangHang(P, M, Q), 'm3 AH = DK; P, M, Q thẳng hàng')
  kiem(thangHang(E, C, D) && thangHang(E, A, F) && bang(dai(A, E), dai(A, F)), 'm3 E, C, D thẳng hàng; A trung điểm EF')

  H7['k7-m3-c14'] = ve({ A, B, C, M, D })
    .daGiac([A, B, C]).doan(A, D).gach(M, B).gach(M, C).gach(M, A, 2).gach(M, D, 2)
    .do(B, D).do(C, D).goc(A, M, C, 1, DO, 22).goc(D, M, B, 1, DO, 22).goc(A, B, M, 2, DO, 28).goc(D, C, M, 2, DO, 28)
    .diem('A:90 B:200 C:-20 M:-160 D:-90').xong()

  H7['k7-m3-c15'] = ve({ A, B, C, M, D, H, K })
    .daGiac([A, B, C]).doan(A, D).gach(M, A, 2).gach(M, D, 2)
    .do(A, H).do(D, K).vuong(H, A, M, DO, 8).vuong(K, D, M, DO, 8).gach(A, H, 1, DO).gach(D, K, 1, DO)
    .diem('A:90 B:200 C:-20 M:60 D:-90 H:-135 K:45').xong()

  H7['k7-m3-c16'] = ve({ A, B, C, M, D, P, Q })
    .daGiac([A, B, C]).doan(A, D).doan(B, D).vuong(P, M, A).vuong(Q, M, D).gach(M, A, 2).gach(M, D, 2)
    .goc(A, M, P, 1, XANH, 24).goc(D, M, Q, 1, XANH, 24)
    .do(P, Q)
    .diem('A:90 B:200 C:-20 M:-90 D:-90 P:30 Q:200').xong()

  H7['k7-m3-c17'] = ve({ A, B, C, M, D, I, E }, { cao: 320 })
    .daGiac([A, B, C]).doan(A, D).doan(B, E).gach(I, A).gach(I, C).gach(I, B, 2).gach(I, E, 2)
    .do(D, E)
    .diem('A:120 B:200 C:-10 M:-90 D:-90 I:80 E:20').xong()

  H7['k7-m3-c18'] = ve({ A, B, C, I, J, E, F }, { rong: 340 })
    .daGiac([A, B, C]).doan(B, E).doan(C, F).gach(I, A).gach(I, C).gach(J, A, 2).gach(J, B, 2).gach(I, B, 3).gach(I, E, 3).cheo(J, C).cheo(J, F)
    .do(F, E)
    .diem('A:90 B:200 C:-20 I:10 J:170 E:20 F:160').xong()
}
{
  // Câu 19: thêm giả thiết tam giác vuông tại B (BA đứng, BC ngang).
  const B = [0, 0], A = [0, 3], C = [4, 0], M = giua(B, C), D = doiXung(A, M), N = cat(A, [A[0] + 1, A[1]], D, C)
  kiem(vuongGoc(D, C, B) && bang(dai(C, N), dai(B, A)) && thangHang(D, C, N), 'm3 câu 19')
  H7['k7-m3-c19'] = ve({ A, B, C, M, D, N }, { cao: 320 })
    .vung([B, A, M], LAM).vung([C, N, M], HONG)
    .daGiac([A, B, C]).doan(A, D).doan(D, C).doan(A, N).vuong(B, A, C).gach(M, B).gach(M, C).gach(M, A, 2).gach(M, D, 2)
    .do(C, N).do(M, N).vuong(C, D, M, DO, 8)
    .diem('A:160 B:200 C:-20 M:-90 D:-90 N:20').xong()
}

// ───────── Bài toán 4 — tam giác ABC nhọn (AB < AC), I là giao điểm hai tia phân giác góc B, góc C; IM ⊥ BC, IN ⊥ AC, IP ⊥ AB ─────────
{
  const A = [1.4, 3.6], B = [0, 0], C = [4.6, 0], a = dai(B, C), b = dai(C, A), c = dai(A, B)
  const I = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)]
  const M = chan(I, B, C), N = chan(I, A, C), P = chan(I, A, B)
  kiem(c < b && bang(dai(I, M), dai(I, N)) && bang(dai(I, M), dai(I, P)) && bang(dai(B, P) + dai(C, N), a), 'm4 IM = IN = IP, BP + CN = BC')

  H7['k7-m4-c20'] = ve({ A, B, C, I, M, N, P })
    .daGiac([A, B, C]).doan(B, I).doan(C, I).doan(I, M).doan(I, N).doan(I, P).vuong(M, I, C).vuong(N, I, A).vuong(P, I, A)
    .goc(B, P, I, 1, XANH, 26).goc(B, I, M, 1, XANH, 31).goc(C, M, I, 2, XANH, 26).goc(C, I, N, 2, XANH, 26)
    .gach(B, M, 1, DO).gach(B, P, 1, DO).gach(I, M, 2, DO).gach(I, N, 2, DO).gach(C, M, 3, DO).gach(C, N, 3, DO)
    .diem('A:90 B:200 C:-20 I:90 M:-90 N:40 P:160').xong()

  H7['k7-m4-c21'] = ve({ A, B, C, I, M, N, P })
    .nhat(B, I).nhat(C, I).daGiac([A, B, C]).doan(I, M).doan(I, N).doan(I, P).vuong(M, I, C).vuong(N, I, A).vuong(P, I, A)
    .gach(I, M, 2).gach(I, N, 2).gach(I, P, 2)
    .do(A, I).goc(A, P, I, 1, DO, 26).goc(A, I, N, 1, DO, 31)
    .diem('A:90 B:200 C:-20 I:-45 M:-90 N:40 P:160').xong()
}

export const HINH_K7 = H7

// Chạy thẳng file này = kiểm tên điểm đè đường (phải 0 lỗi).
if (process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('k7-so-tay-hk1/hinh.mjs')) {
  let loi = 0
  for (const [id, svg] of Object.entries(H7)) { const l = kiemSvg(svg); if (l.length) { loi += l.length; console.log(id, l) } }
  console.log(Object.keys(H7).length, 'hình ·', loi, 'lỗi nhãn')
}
