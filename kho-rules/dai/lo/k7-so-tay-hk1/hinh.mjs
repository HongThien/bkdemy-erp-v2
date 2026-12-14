// Hình vẽ bằng code cho SỔ TAY KIẾN THỨC LỚP 7 — phần Hình (6 mô hình, 43 câu — 14/12 tách câu 23 cũ thành câu 23 + 24, số dưới đây là số mới; 13/12 thêm câu 9, 28, 29, 43 từ đề cương ALPHA + Tây Mỗ 2026–2027; nguồn: 11 bài Hình của "Sổ tay lớp 7" + bổ sung từ "Chuyên đề tuyển tập Hình 7 — Cuối kì 1" trên ERP) — Thùy 13/12.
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

  const P = giua(F, C)
  kiem(thangHang(B, D, P), 'm1 B, D, P thẳng hàng')
  H7['k7-m1-c8'] = nen({ A, B, C, D, E, F, P })
    .daGiac([A, B, C]).doan(A, F).doan(E, F).doan(F, C).vuong(A, B, C).gach(B, F).gach(B, C)
    .do(B, P).gach(P, F, 2, DO).gach(P, C, 2, DO).goc(B, F, P, 1, DO, 26).goc(B, P, C, 1, DO, 31)
    .diem('A:200 B:90 C:-20 D:80 E:45 F:200 P:-60').xong()

  kiem(bang(dai(D, F), dai(D, C)) && songSong(A, E, F, C) && vuongGoc(B, P, F), 'm1 câu 9: DF = DC, AE ∥ FC')
  H7['k7-m1-c9'] = nen({ A, B, C, D, E, F, P })
    .daGiac([A, B, C]).doan(A, F).doan(E, F).doan(B, P).vuong(A, B, C).vuong(E, D, C).vuong(P, B, C).vuong(G, B, E)
    .do(A, E).do(F, C).gach(D, F, 2, DO).gach(D, C, 2, DO)
    .diem('A:200 B:90 C:-20 D:80 E:45 F:200 P:-60').xong()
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

  H7['k7-m2-c10'] = ve({ A, B, C, M, E, F })
    .nhat(M, E).nhat(M, F).daGiac([A, B, C]).gach(A, B).gach(A, C).gach(M, B, 2).gach(M, C, 2)
    .do(A, M).vuong(M, A, C, DO, 8).goc(A, B, M, 1, DO, 26).goc(A, M, C, 1, DO, 31)
    .diem('A:90 B:200 C:-20 M:-90 E:160 F:20').xong()

  H7['k7-m2-c11'] = ve({ A, B, C, M, E, F })
    .vung([M, E, B], LAM).vung([M, F, C], HONG)
    .daGiac([A, B, C]).doan(A, M).doan(M, E).doan(M, F).doan(E, F).vuong(E, M, A).vuong(F, M, A).gach(M, B, 2).gach(M, C, 2)
    .goc(B, E, M, 1, XANH, 20).goc(C, M, F, 1, XANH, 20)
    .gach(A, E, 1, DO).gach(A, F, 1, DO)
    .diem('A:90 B:200 C:-20 M:-90 E:160 F:20').xong()

  H7['k7-m2-c12'] = ve({ A, B, C, M, E, F, I })
    .daGiac([A, B, C]).doan(M, E).doan(M, F).vuong(E, M, A).vuong(F, M, A).vuong(M, A, C)
    .do(A, M).do(E, F).vuong(I, A, F, DO, 8).gach(I, E, 1, DO).gach(I, F, 1, DO)
    .diem('A:90 B:200 C:-20 M:-90 E:160 F:20 I:135').xong()

  H7['k7-m2-c13'] = ve({ A, B, C, M, E, F, N })
    .nhat(M, E).nhat(M, F).daGiac([A, B, C]).doan(B, N).doan(C, N).vuong(B, A, N).vuong(C, A, N).gach(A, B).gach(A, C)
    .do(A, N).goc(A, B, N, 1, DO, 26).goc(A, N, C, 1, DO, 31)
    .diem('A:90 B:200 C:-20 M:45 E:160 F:20 N:-90').xong()

  H7['k7-m2-c14'] = ve({ A, B, C, M, E, F, D, K }, { rong: 330 })
    .daGiac([A, B, C]).doan(M, E).doan(M, F).vuong(E, M, A).vuong(F, M, A).doan(M, K)
    .gach(D, F).gach(D, C).gach(D, M, 2).gach(D, K, 2)
    .do(E, K).goc(F, D, K, 1, DO, 16).goc(C, D, M, 1, DO, 16)
    .diem('A:90 B:200 C:-20 M:-90 E:160 F:100 D:20 K:20').xong()

  const G = giua(A, M, 0.42), H = doiXung(B, A)
  kiem(bang(dai(G, B), dai(G, C)) && songSong(C, H, A, M) && bang(dai(A, H), dai(A, B)), 'm2 GB = GC; CH ∥ AM, AH = AB')
  H7['k7-m2-c16'] = ve({ A, B, C, M, E, F, G })
    .nhat(M, E).nhat(M, F).daGiac([A, B, C]).doan(A, M).vuong(M, A, C).gach(M, B, 2).gach(M, C, 2)
    .do(G, B).do(G, C).gach(G, B, 1, DO).gach(G, C, 1, DO)
    .diem('A:90 B:200 C:-20 M:-90 E:160 F:20 G:45').xong()

  H7['k7-m2-c17'] = ve({ A, B, C, M, E, F, H }, { cao: 350 })
    .nhat(M, E).nhat(M, F).daGiac([A, B, C]).doan(A, M).doan(C, H)
    .goc(A, B, M, 1, XANH, 26).goc(A, M, C, 1, XANH, 31).goc(H, A, C, 1, DO, 26).goc(C, A, H, 1, DO, 26)
    .do(A, H).gach(A, B).gach(A, C).gach(A, H, 1, DO)
    .diem('A:180 B:200 C:-20 M:-90 E:160 F:-10 H:60').xong()
}
{
  const { A, B, C, M, E, F, P, Q } = m2(1.8, 4)
  H7['k7-m2-c15'] = ve({ A, B, C, M, E, F, P, Q }, { cao: 320 })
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
  kiem(thangHang(E, C, D) && bang(dai(C, E), dai(C, D)) && thangHang(E, A, F) && bang(dai(A, E), dai(A, F)), 'm3 E, C, D thẳng hàng; A trung điểm EF')

  H7['k7-m3-c18'] = ve({ A, B, C, M, D })
    .daGiac([A, B, C]).doan(A, D).gach(M, B).gach(M, C).gach(M, A, 2).gach(M, D, 2)
    .do(B, D).do(C, D).goc(A, M, C, 1, DO, 22).goc(D, M, B, 1, DO, 22).goc(A, B, M, 2, DO, 28).goc(D, C, M, 2, DO, 28)
    .diem('A:90 B:200 C:-20 M:-160 D:-90').xong()

  H7['k7-m3-c19'] = ve({ A, B, C, M, D, H, K })
    .daGiac([A, B, C]).doan(A, D).gach(M, A, 2).gach(M, D, 2)
    .do(A, H).do(D, K).vuong(H, A, M, DO, 8).vuong(K, D, M, DO, 8).gach(A, H, 1, DO).gach(D, K, 1, DO)
    .diem('A:90 B:200 C:-20 M:60 D:-90 H:-135 K:45').xong()

  H7['k7-m3-c20'] = ve({ A, B, C, M, D, P, Q })
    .daGiac([A, B, C]).doan(A, D).doan(B, D).vuong(P, M, A).vuong(Q, M, D).gach(M, A, 2).gach(M, D, 2)
    .goc(A, M, P, 1, XANH, 24).goc(D, M, Q, 1, XANH, 24)
    .do(P, Q)
    .diem('A:90 B:200 C:-20 M:-90 D:-90 P:30 Q:200').xong()

  H7['k7-m3-c21'] = ve({ A, B, C, M, D, I, E }, { cao: 320 })
    .daGiac([A, B, C]).doan(A, D).doan(B, E).gach(I, A).gach(I, C).gach(I, B, 2).gach(I, E, 2)
    .do(D, E).gach(C, D, 3, DO).gach(C, E, 3, DO)
    .diem('A:120 B:200 C:-10 M:-90 D:-90 I:80 E:20').xong()

  H7['k7-m3-c22'] = ve({ A, B, C, I, J, E, F }, { rong: 340 })
    .daGiac([A, B, C]).doan(B, E).doan(C, F).gach(I, A).gach(I, C).gach(J, A, 2).gach(J, B, 2).gach(I, B, 3).gach(I, E, 3).cheo(J, C).cheo(J, F)
    .do(F, E)
    .diem('A:90 B:200 C:-20 I:10 J:170 E:20 F:160').xong()

  const G = doiXung(A, H)
  kiem(bang(dai(B, D), dai(C, G)) && bang(dai(A, C), dai(C, G)) && songSong(D, G, B, C) && bang(dai(M, G), dai(M, D)), 'm3 BD = AC = CG, DG ∥ BC')
  H7['k7-m3-c27'] = ve({ A, B, C, M, D, H, G })
    .daGiac([A, B, C]).doan(A, D).doan(A, G).doan(B, D).doan(C, G).vuong(H, A, C).gach(H, A).gach(H, G).gach(M, A, 2).gach(M, giua(M, D), 2)
    // BD ∩ MG và CG ∩ MD đúng tại trung điểm (hai hình bình hành) ⇒ dấu gạch đặt ở 1/4 đoạn cho khỏi chồng lên giao điểm.
    .net(M, G).gach(B, giua(B, D), 3, DO).gach(A, C, 3, DO).gach(C, giua(C, G), 3, DO)
    .do(D, G)
    .diem('A:90 B:200 C:-20 M:45 D:-45 H:135 G:-135').xong()

  const O = cat(B, D, C, G), T = giua(D, G)
  kiem(bang(dai(O, B), dai(O, C)) && vuongGoc(O, M, B) && vuongGoc(M, T, D) && thangHang(M, O, T), 'm3 câu 28: M, O, T thẳng hàng')
  H7['k7-m3-c28'] = ve({ A, B, C, M, D, H, G, O, T }, { cao: 320 })
    .daGiac([A, B, C]).doan(A, D).doan(A, G).doan(B, D).doan(C, G).doan(D, G).vuong(H, A, C)
    .goc(B, C, O, 1, XANH, 22).goc(C, B, O, 1, XANH, 22).goc(C, A, B, 1, XANH, 30)
    .do(M, T).vuong(M, O, C, DO, 8).vuong(T, M, G, DO, 8).gach(T, D, 2, DO).gach(T, G, 2, DO)
    .diem('A:90 B:200 C:-20 M:45 D:-45 H:135 G:-135 O:0 T:-90').xong()

  const L = doiXung(M, I)
  kiem(songSong(M, I, A, B) && bang(2 * dai(M, I), dai(A, B)) && songSong(A, L, B, C) && bang(dai(A, L), dai(M, C)), 'm3 câu 29: MI ∥ AB, MI = AB : 2')
  H7['k7-m3-c29'] = ve({ A, B, C, M, I, L })
    .daGiac([A, B, C]).doan(A, M).gach(M, B).gach(M, C).gach(I, A, 2).gach(I, C, 2)
    .net(I, L).net(A, L).gach(I, L, 3, DO).gach(I, M, 3, DO)
    .do(M, I).do(A, B)
    .diem('A:120 B:200 C:-20 M:-90 I:-10 L:45').xong()
}
{
  // Câu 23, 24: thêm giả thiết tam giác vuông tại B (BA đứng, BC ngang). Thùy 14/12: một câu một điều chứng minh ⇒ tách câu 23 cũ thành hai câu.
  const B = [0, 0], A = [0, 3], C = [4, 0], M = giua(B, C), D = doiXung(A, M), N = cat(A, [A[0] + 1, A[1]], D, C)
  kiem(vuongGoc(D, C, B), 'm3 câu 23: CD ⊥ BC')
  kiem(bang(dai(C, N), dai(B, A)) && thangHang(D, C, N) && bang(dai(M, A), dai(M, N)), 'm3 câu 24: tam giác BAM = tam giác CNM')
  // Câu 23: CD ⊥ BC — hai tam giác AMB, DMC (câu 18) tô nền.
  H7['k7-m3-c23'] = ve({ A, B, C, M, D }, { cao: 320 })
    .vung([A, M, B], LAM).vung([D, M, C], HONG)
    .daGiac([A, B, C]).doan(A, D).vuong(B, A, C).gach(M, B).gach(M, C).gach(M, A, 2).gach(M, D, 2)
    .do(C, D).vuong(C, D, M, DO, 8)
    .diem('A:160 B:200 C:20 M:-90 D:-90').xong()
  // Câu 24: kẻ AN ∥ BC cắt tia DC tại N — tam giác BAM = tam giác CNM; góc vuông tại C đã có từ câu 23.
  H7['k7-m3-c24'] = ve({ A, B, C, M, D, N }, { cao: 320 })
    .vung([B, A, M], LAM).vung([C, N, M], HONG)
    .daGiac([A, B, C]).doan(A, D).doan(D, C).doan(A, N).vuong(B, A, C).vuong(C, N, M).gach(M, B).gach(M, C).gach(M, A, 2).gach(M, D, 2)
    .do(C, N).do(M, N)
    .diem('A:160 B:200 C:-20 M:-90 D:-90 N:20').xong()
}

{
  // Câu 25: thêm giả thiết tam giác vuông tại A (AB đứng, AC ngang).
  const A = [0, 0], B = [0, 3], C = [4, 0], M = giua(B, C), D = doiXung(A, M)
  kiem(vuongGoc(A, C, D) && bang(dai(B, C), 2 * dai(A, M)), 'm3 câu 25')
  H7['k7-m3-c25'] = ve({ A, B, C, M, D })
    .daGiac([A, B, C]).doan(A, D).vuong(A, B, C).gach(M, B).gach(M, C).gach(M, A, 2).gach(M, D, 2).gach(A, B, 3).gach(C, D, 3)
    .do(C, D).vuong(C, A, D, DO, 8)
    .diem('A:200 B:160 C:-20 M:90 D:20').xong()
}
{
  // Câu 26: tam giác lệch hơn để hai chân đường vuông góc R, S tách hẳn khỏi M.
  const A = [0.5, 3.1], B = [0, 0], C = [4.4, 0], M = giua(B, C), D = doiXung(A, M), R = chan(B, A, M), S = chan(C, A, M)
  kiem(bang(dai(M, R), dai(M, S)) && songSong(B, S, C, R) && songSong(B, R, C, S) && bang(dai(B, R), dai(C, S)), 'm3 BR ∥ CS, BR = CS, MR = MS, BS ∥ CR')
  H7['k7-m3-c26'] = ve({ A, B, C, M, D, R, S })
    .daGiac([A, B, C]).doan(A, D).doan(B, R).doan(C, S).vuong(R, B, A).vuong(S, C, D).gach(M, B).gach(M, C)
    .do(B, S).do(C, R).gach(M, R, 2, DO).gach(M, S, 2, DO).gach(B, R, 3, DO).gach(C, S, 3, DO)
    .diem('A:90 B:200 C:-20 M:70 D:-90 R:160 S:-20').xong()
}

// ───────── Bài toán 4 — tam giác ABC nhọn (AB < AC), I là giao điểm hai tia phân giác góc B, góc C; IM ⊥ BC, IN ⊥ AC, IP ⊥ AB ─────────
{
  const A = [1.4, 3.6], B = [0, 0], C = [4.6, 0], a = dai(B, C), b = dai(C, A), c = dai(A, B)
  const I = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)]
  const M = chan(I, B, C), N = chan(I, A, C), P = chan(I, A, B)
  kiem(c < b && bang(dai(I, M), dai(I, N)) && bang(dai(I, M), dai(I, P)) && bang(dai(B, P) + dai(C, N), a), 'm4 IM = IN = IP, BP + CN = BC')

  H7['k7-m4-c30'] = ve({ A, B, C, I, M, N, P })
    .daGiac([A, B, C]).doan(B, I).doan(C, I).doan(I, M).doan(I, N).doan(I, P).vuong(M, I, C).vuong(N, I, A).vuong(P, I, A)
    .goc(B, P, I, 1, XANH, 26).goc(B, I, M, 1, XANH, 31).goc(C, M, I, 2, XANH, 26).goc(C, I, N, 2, XANH, 26)
    .gach(B, M, 1, DO).gach(B, P, 1, DO).gach(I, M, 2, DO).gach(I, N, 2, DO).gach(C, M, 3, DO).gach(C, N, 3, DO)
    .diem('A:90 B:200 C:-20 I:90 M:-90 N:40 P:160').xong()

  H7['k7-m4-c31'] = ve({ A, B, C, I, M, N, P })
    .nhat(B, I).nhat(C, I).daGiac([A, B, C]).doan(I, M).doan(I, N).doan(I, P).vuong(M, I, C).vuong(N, I, A).vuong(P, I, A)
    .gach(I, M, 2).gach(I, N, 2).gach(I, P, 2)
    .do(A, I).goc(A, P, I, 1, DO, 26).goc(A, I, N, 1, DO, 31)
    .diem('A:90 B:200 C:-20 I:-45 M:-90 N:40 P:160').xong()
}

// ───────── Bài toán 5 — tam giác ABC (AB < AC), phân giác góc A cắt BC tại D, E ∈ AC: AE = AB ─────────
{
  const A = [1.3, 3.6], B = [0, 0], C = [5, 0], c = dai(A, B), b = dai(A, C)
  const D = giua(B, C, c / (b + c)), E = giua(A, C, c / b), O = cat(A, D, B, E), F = cat(E, D, A, B), H = giua(F, C)
  kiem(c < b && bang(dai(D, B), dai(D, E)) && vuongGoc(A, O, B) && bang(dai(O, B), dai(O, E)), 'm5 DB = DE, AD trung trực BE')
  kiem(bang(dai(A, F), b) && bang(dai(D, F), dai(D, C)) && bang(dai(B, F), dai(E, C)) && songSong(B, E, F, C) && thangHang(A, D, H), 'm5 AF = AC, BE ∥ FC; A, D, H thẳng hàng')

  H7['k7-m5-c32'] = ve({ A, B, C, D, E })
    .vung([A, B, D], LAM).vung([A, E, D], HONG)
    .daGiac([A, B, C]).doan(A, D).gach(A, B).gach(A, E).goc(A, B, D, 1, XANH, 26).goc(A, D, E, 1, XANH, 31)
    .do(D, E).gach(D, B, 2, DO).gach(D, E, 2, DO)
    .diem('A:90 B:200 C:-20 D:-90 E:45').xong()

  H7['k7-m5-c33'] = ve({ A, B, C, D, E, O })
    .daGiac([A, B, C]).doan(D, E).doan(B, E).gach(A, B).gach(A, E).goc(A, B, D, 1, XANH, 26).goc(A, D, E, 1, XANH, 31)
    .do(A, D).vuong(O, A, E, DO, 8).gach(O, B, 2, DO).gach(O, E, 2, DO)
    .diem('A:90 B:200 C:-20 D:-90 E:45 O:200').xong()

  H7['k7-m5-c34'] = ve({ A, B, C, D, E, F })
    .vung([D, B, F], LAM).vung([D, E, C], HONG)
    .daGiac([A, B, C]).doan(A, D).doan(B, F).doan(E, F).doan(F, C).gach(D, B).gach(D, E)
    .gach(D, F, 2, DO).gach(D, C, 2, DO).gach(B, F, 3, DO).gach(E, C, 3, DO)
    .diem('A:90 B:180 C:-10 D:90 E:45 F:200').xong()

  H7['k7-m5-c35'] = ve({ A, B, C, D, E, F, H })
    .daGiac([A, B, C]).doan(A, H).doan(B, F).doan(E, F).gach(A, B).gach(A, E)
    .do(B, E).do(F, C).goc(B, A, E, 1, DO, 18).goc(F, A, C, 1, DO, 18).vuong(H, A, C, DO, 8)
    .diem('A:90 B:180 C:-10 D:20 E:45 F:200').xong()

  H7['k7-m5-c36'] = ve({ A, B, C, D, E, F, H })
    .daGiac([A, B, C]).doan(B, F).doan(E, F).doan(F, C).doan(B, E).gach(A, F).gach(A, C)
    .do(A, H).gach(H, F, 2, DO).gach(H, C, 2, DO).goc(A, F, H, 1, DO, 28).goc(A, H, C, 1, DO, 33)
    .diem('A:90 B:180 C:-10 D:20 E:45 F:200 H:-90').xong()
}
{
  // Câu 37: thêm giả thiết góc B = 2 góc C (70° và 35°).
  const rad = Math.PI / 180, a = 4.8, c = a * Math.sin(35 * rad) / Math.sin(75 * rad), b = a * Math.sin(70 * rad) / Math.sin(75 * rad)
  const B = [0, 0], C = [a, 0], A = [c * Math.cos(70 * rad), c * Math.sin(70 * rad)], D = giua(B, C, c / (b + c)), E = giua(A, C, c / b)
  kiem(bang(dai(A, C), b) && bang(c + dai(B, D), b) && bang(dai(E, D), dai(E, C)), 'm5 câu 37: AB + BD = AC')
  H7['k7-m5-c37'] = ve({ A, B, C, D, E }, { rong: 320 })
    .daGiac([A, B, C]).doan(A, D).doan(D, E).gach(A, B).gach(A, E)
    .goc(B, A, C, 2, XANH, 15).goc(E, A, D, 2, XANH, 13).goc(C, A, B, 1, DO, 28).goc(D, E, C, 1, DO, 22)
    .gach(D, B, 2, DO).gach(D, E, 2, DO).gach(E, C, 2, DO)
    .diem('A:90 B:200 C:-20 D:-90 E:45').xong()
}

// ───────── Bài toán 6 — tam giác ABC cân tại A, M ∈ AB, N ∈ AC: AM = AN, H là giao điểm của BN và CM ─────────
{
  const A = [0, 3.8], B = [-2.2, 0], C = [2.2, 0], M = giua(A, B, 0.56), N = giua(A, C, 0.56), H = cat(B, N, C, M), I = cat(A, H, M, N), K = cat(A, H, B, C)
  kiem(bang(dai(B, N), dai(C, M)) && songSong(M, N, B, C) && bang(dai(H, B), dai(H, C)) && bang(dai(H, M), dai(H, N)), 'm6 BN = CM, MN ∥ BC, HB = HC, HM = HN')
  kiem(vuongGoc(A, I, M) && bang(dai(I, M), dai(I, N)) && vuongGoc(A, K, B) && bang(dai(K, B), dai(K, C)), 'm6 AH trung trực MN và BC')

  H7['k7-m6-c38'] = ve({ A, B, C, M, N, H })
    .vung([A, B, N], LAM, 0.5).vung([A, C, M], HONG, 0.5)
    .daGiac([A, B, C]).gach(A, M).gach(A, N)
    .do(B, N).do(C, M)
    .diem('A:90 B:200 C:-20 M:160 N:20 H:-90').xong()

  H7['k7-m6-c39'] = ve({ A, B, C, M, N, H })
    .daGiac([A, B, C]).doan(B, N).doan(C, M).gach(A, M).gach(A, N)
    .do(M, N).goc(M, A, N, 1, DO, 16).goc(B, A, C, 1, DO, 16)
    .diem('A:90 B:200 C:-20 M:160 N:20 H:-90').xong()

  H7['k7-m6-c40'] = ve({ A, B, C, M, N, H })
    .daGiac([A, B, C]).doan(B, N).doan(C, M).goc(B, H, C, 1, XANH, 30).goc(C, H, B, 1, XANH, 30)
    .gach(H, B, 2, DO).gach(H, C, 2, DO).gach(H, M, 1, DO).gach(H, N, 1, DO)
    .diem('A:90 B:200 C:-20 M:160 N:20 H:-90').xong()

  H7['k7-m6-c41'] = ve({ A, B, C, M, N, H, I })
    .daGiac([A, B, C]).doan(B, N).doan(C, M).doan(M, N)
    .do(A, H).vuong(I, A, N, DO, 8).gach(I, M, 1, DO).gach(I, N, 1, DO).goc(A, B, H, 1, DO, 28).goc(A, H, C, 1, DO, 33)
    .diem('A:90 B:200 C:-20 M:160 N:20 H:-90 I:45').xong()

  H7['k7-m6-c42'] = ve({ A, B, C, M, N, H, K })
    .daGiac([A, B, C]).doan(B, N).doan(C, M)
    .do(A, K).vuong(K, A, C, DO, 8).gach(K, B, 2, DO).gach(K, C, 2, DO)
    .diem('A:90 B:200 C:-20 M:160 N:20 H:15 K:-90').xong()
}
{
  // Câu 43: BN, CM là hai tia phân giác (một cách cho khác của AM = AN) — chân phân giác: AN / NC = AB / BC.
  const A = [0, 3.8], B = [-2.2, 0], C = [2.2, 0], t = dai(A, B) / (dai(A, B) + dai(B, C)), M = giua(A, B, t), N = giua(A, C, t), H = cat(B, N, C, M)
  kiem(bang(dai(A, M), dai(A, N)) && songSong(M, N, B, C) && bang(dai(B, M), dai(M, N)) && bang(dai(M, N), dai(N, C)), 'm6 câu 43: BM = MN = NC')
  H7['k7-m6-c43'] = ve({ A, B, C, M, N, H })
    .daGiac([A, B, C]).doan(B, N).doan(C, M)
    .goc(B, M, N, 1, XANH, 24).goc(B, N, C, 1, XANH, 29).goc(C, N, M, 1, XANH, 24).goc(C, M, B, 1, XANH, 29)
    .do(M, N).do(B, M).do(N, C).gach(B, M, 1, DO).gach(M, N, 1, DO).gach(N, C, 1, DO)
    .diem('A:90 B:200 C:-20 M:160 N:20 H:-90').xong()
}

export const HINH_K7 = H7

// Chạy thẳng file này = kiểm tên điểm đè đường (phải 0 lỗi).
if (process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('k7-so-tay-hk1/hinh.mjs')) {
  let loi = 0
  for (const [id, svg] of Object.entries(H7)) { const l = kiemSvg(svg); if (l.length) { loi += l.length; console.log(id, l) } }
  console.log(Object.keys(H7).length, 'hình ·', loi, 'lỗi nhãn')
}
