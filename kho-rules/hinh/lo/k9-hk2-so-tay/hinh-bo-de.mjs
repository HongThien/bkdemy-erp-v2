// Hình Phần 1 "Các bổ đề hay dùng" — sổ tay Hình học kì 2 Toán 9 (16/12). Mỗi bổ đề một hình (hình chứng minh), id bd<k>[-dao].
// Luật hình như mọi câu (spec-so-tay-kien-thuc.md §4): điều phải chứng minh ĐỎ, đường kẻ thêm nét đứt đỏ. Mỗi hình có kiem(...) thử bằng số.
import { XANH, DO, giua, chan, cat, kiem, ve, vien } from '../../../../scripts/so-tay/ve-hinh.mjs'

const dai = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1])
const gan = (x, y) => Math.abs(x - y) < 1e-7
const tr = (o, r, d) => [o[0] + r * Math.cos(d * Math.PI / 180), o[1] + r * Math.sin(d * Math.PI / 180)]
const doiXung = (p, a, b) => { const h = chan(p, a, b); return [2 * h[0] - p[0], 2 * h[1] - p[1]] }
// Giao thứ hai của đường thẳng qua p (nằm trên đường tròn hoặc ngoài) theo hướng tới q với đường tròn (o, r): trả hai giao [gần, xa].
const giaoTron = (p, q, o, r) => {
  const d = [q[0] - p[0], q[1] - p[1]], f = [p[0] - o[0], p[1] - o[1]]
  const a = d[0] ** 2 + d[1] ** 2, b = 2 * (f[0] * d[0] + f[1] * d[1]), c = f[0] ** 2 + f[1] ** 2 - r * r, D = Math.sqrt(b * b - 4 * a * c)
  const t1 = (-b - D) / (2 * a), t2 = (-b + D) / (2 * a)
  return [[p[0] + d[0] * t1, p[1] + d[1] * t1], [p[0] + d[0] * t2, p[1] + d[1] * t2]]
}
const tamNgoai = (a, b, c) => {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]))
  const s = (p) => p[0] ** 2 + p[1] ** 2
  return [(s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / d, (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / d]
}
const goc = (p, q, r) => { const a = Math.atan2(p[1] - q[1], p[0] - q[0]) - Math.atan2(r[1] - q[1], r[0] - q[0]); let x = Math.abs(a) * 180 / Math.PI; return x > 180 ? 360 - x : x }

export const HINH_BO_DE = {}
const H = HINH_BO_DE

// Bổ đề 1 — trung tuyến ứng với cạnh huyền
{
  const A = [0, 0], C = [4, 0], I = giua(A, C), B = tr(I, 2, 118), D = tr(I, 2, -55)
  kiem(gan(goc(A, B, C), 90) && gan(goc(A, D, C), 90), 'bd1 hai góc vuông')
  H['bd1'] = ve({ A, B, C, D, I }, { them: vien(I, 2) })
    .tronNet(I, 2).daGiac([A, B, C, D]).doan(A, C).vuong(B, A, C).vuong(D, A, C)
    .do(I, B).do(I, D).gach(I, A).gach(I, C).gach(I, B, 1, DO).gach(I, D, 1, DO)
    .diem('A:180 B:100 C:0 D:-80 I!:-100').xong()
}
// Bổ đề 2 — hai đỉnh kề cùng nhìn một cạnh dưới hai góc bằng nhau
{
  const O = [0, 0], R = 2, A = tr(O, R, 150), B = tr(O, R, 60), C = tr(O, R, -30), D = tr(O, R, -125), M = cat(A, C, B, D)
  kiem(gan(goc(C, A, D), goc(C, B, D)), 'bd2 góc CAD = CBD')
  H['bd2'] = ve({ A, B, C, D, M }, { them: vien(O, R) })
    .tron(O, R, { mau: DO, dut: true, day: 1.4 }).daGiac([A, B, C, D]).doan(A, C).doan(B, D)
    .goc(A, C, D, 1, XANH, 20).goc(B, C, D, 1, XANH, 20)
    .diem('A:150 B:60 C:-30 D:-125 M:180').xong()
}
// Bổ đề 3 — góc tạo bởi tiếp tuyến và dây
{
  const O = [0, 0], R = 2, A = [0, -2], X = [3, -2], X2 = [-3, -2], B = tr(O, R, 15), C = tr(O, R, 145), D = [0, 2]
  kiem(gan(goc(X, A, B), goc(A, C, B)) && gan(goc(X, A, B), goc(A, D, B)), 'bd3 góc xAB = ACB = ADB')
  H['bd3'] = ve({ A, B, C, D, O }, { them: [...vien(O, R), X, X2] })
    .tron(O, R).doan(X2, X).doan(A, B).doan(A, C).doan(C, B).vuong(A, X, O)
    .net(A, D).net(D, B).vuong(B, A, D, DO)
    .goc(A, X, B, 1, DO, 22).goc(C, A, B, 1, DO, 22).goc(D, A, B, 1, XANH, 22)
    .ten(X, 'x', 0).diem('A:-90 B:10 C:150 D:90 O:180').xong()
}
// Bổ đề 4 — mẹ con (đảo: AB² = AD·AC ⇒ AB là tiếp tuyến của (BCD))
{
  const O = [0, 0], R = 2, B = [0, 2], A = [-3.6, 2], [D, C] = giaoTron(A, tr(O, R, -20), O, R), E = [0, -2]
  kiem(gan(dai(A, B) ** 2, dai(A, D) * dai(A, C)) && gan(goc(A, B, D), goc(A, C, B)), 'bd4 AB² = AD·AC')
  kiem(gan(goc(B, E, D), goc(B, C, D)), 'bd4 góc BED = BCD')
  H['bd4'] = ve({ A, B, C, D, E, O }, { them: vien(O, R) })
    .tron(O, R).dam(A, C).doan(B, C).doan(B, D).do(A, B).vuong(B, A, O, DO)
    .net(B, E).net(D, E).vuong(D, B, E, DO)
    .goc(B, A, D, 1, XANH, 20).goc(C, A, B, 1, XANH, 26).goc(E, B, D, 2, XANH, 20)
    .diem('A:150 B:90 C:-20 D:-110 E:-90 O:0').xong()
}
// Bổ đề 5 — phương tích (M ngoài đường tròn) · thuận và đảo
{
  const O = [0, 0], R = 2, M = [-4.6, 0.7], [A, B] = giaoTron(M, tr(O, R, 70), O, R), [C, D] = giaoTron(M, tr(O, R, -45), O, R)
  kiem(gan(dai(M, A) * dai(M, B), dai(M, C) * dai(M, D)) && gan(goc(M, D, A), goc(M, B, C)), 'bd5 MA·MB = MC·MD')
  const nen = () => ve({ M, A, B, C, D }, { them: vien(O, R) })
  H['bd5'] = nen().tron(O, R).dam(M, B).dam(M, D).net(A, D).net(C, B)
    .goc(D, M, A, 1, DO, 22).goc(B, M, C, 1, DO, 22).goc(M, A, D, 2, XANH, 18).goc(M, C, B, 2, XANH, 18)
    .diem('M:180 A:110 B:60 C:-110 D:-45').xong()
  H['bd5-dao'] = nen().tron(O, R, { mau: DO, dut: true, day: 1.4 }).dam(M, B).dam(M, D).net(A, D).net(C, B)
    .goc(D, M, A, 1, XANH, 22).goc(B, M, C, 1, XANH, 22)
    .diem('M:180 A:110 B:60 C:-110 D:-45').xong()
}
// Bổ đề 6 — tam giác xoay
{
  const quay = (p, d, k) => { const c = Math.cos(d * Math.PI / 180), s = Math.sin(d * Math.PI / 180); return [k * (p[0] * c - p[1] * s), k * (p[0] * s + p[1] * c)] }
  const A = [0, 0], B = [3.4, 0.3], C = [1.3, 2.4], D = quay(B, 48, 0.62), E = quay(C, 48, 0.62)
  kiem(gan(dai(A, B) / dai(A, C), dai(A, D) / dai(A, E)) && gan(goc(B, A, D), goc(C, A, E)) && gan(dai(B, D) / dai(C, E), dai(A, B) / dai(A, C)), 'bd6 ABD ∽ ACE')
  H['bd6'] = ve({ A, B, C, D, E })
    .vung([A, B, C], '#cfe3f7').vung([A, D, E], '#f9d5da').daGiac([A, B, C]).daGiac([A, D, E])
    .do(B, D).do(C, E).goc(B, A, D, 1, DO, 26).goc(C, A, E, 1, DO, 32)
    .diem('A:-120 B:-30 C:80 D:-10 E:150').xong()
}
// Bổ đề 7 — cặp trung điểm
{
  const A = [0, 0], B = [3.6, 0], C = [1.1, 2.6], k = 0.62, dx = 4.6
  const A2 = [dx, 0.3], B2 = [dx + k * B[0], 0.3], C2 = [dx + k * C[0], 0.3 + k * C[1]], M = giua(B, C), M2 = giua(B2, C2)
  kiem(gan(goc(B, A, M), goc(B2, A2, M2)) && gan(dai(A, M) / dai(A2, M2), dai(A, B) / dai(A2, B2)), 'bd7 ABM ∽ A\'B\'M\'')
  H['bd7'] = ve({ A, B, C, M, "A'": A2, "B'": B2, "C'": C2, "M'": M2 }, { rong: 340, cao: 200 })
    .vung([A, B, M], '#f9d5da').vung([A2, B2, M2], '#f9d5da').daGiac([A, B, C]).daGiac([A2, B2, C2])
    .do(A, M).do(A2, M2).gach(B, M).gach(M, C).gach(B2, M2, 2).gach(M2, C2, 2).goc(B, A, M, 1, DO, 22).goc(B2, A2, M2, 1, DO, 18)
    .diem("A:-140 B:-40 C:90 M:30 A':-140 B':-40 C':90 M':30").xong()
}
// Bổ đề 8 — đường kính vuông góc với dây · điểm chính giữa cung
{
  const O = [0, 0], R = 2, A = [-2, 0], B = [2, 0], Hh = [-0.8, 0], C = [-0.8, Math.sqrt(4 - 0.64)], D = [-0.8, -Math.sqrt(4 - 0.64)], E = tr(O, R, 35)
  kiem(gan(dai(Hh, C), dai(Hh, D)) && gan(goc(A, C, D), goc(A, E, C)), 'bd8 HC = HD, ACD = AEC')
  H['bd8'] = ve({ A, B, C, D, E, O, H: Hh }, { them: vien(O, R) })
    .tron(O, R).dam(A, B).dam(C, D).doan(O, C).doan(O, D).vuong(Hh, B, C)
    .doan(A, C).doan(A, E).doan(C, E).gach(Hh, C, 1, DO).gach(Hh, D, 1, DO).goc(C, A, D, 1, DO, 18).goc(E, A, C, 1, DO, 22)
    .diem('A:180 B:0 C:100 D:-100 E:30 O:-60 H:-140').xong()
}
// Bổ đề 9 — tiếp tuyến – cát tuyến: CHOD nội tiếp
{
  const O = [0, 0], R = 2, M = [-5, 0], A = [-0.8, Math.sqrt(4 - 0.64)], B = [-0.8, -Math.sqrt(4 - 0.64)], Hh = [-0.8, 0]
  const [C, D] = giaoTron(M, tr(O, R, 38), O, R), I = tamNgoai(C, Hh, O)
  kiem(gan(dai(M, A) ** 2, dai(M, C) * dai(M, D)) && gan(dai(M, A) ** 2, dai(M, Hh) * dai(M, O)) && gan(dai(I, D), dai(I, O)), 'bd9 CHOD nội tiếp')
  H['bd9'] = ve({ M, A, B, C, D, O, H: Hh }, { them: vien(O, R) })
    .tron(O, R).dam(M, A).dam(M, B).doan(A, B).doan(M, O).dam(M, D).vuong(A, M, O).vuong(Hh, M, A)
    .doan(Hh, C).doan(O, D).doan(O, C).tronNet(I, dai(I, O))
    .diem('M:180 A:100 B:-100 C:120 D:40 O:-40 H:-120').xong()
}
// Bổ đề 10 — trực tâm: BHCK là hình bình hành, AH = 2·OM · điểm đối xứng của H qua BC thuộc (O)
{
  const O = [0, 0], R = 2, A = tr(O, R, 105), B = tr(O, R, 212), C = tr(O, R, 332)
  const Hh = [A[0] + B[0] + C[0], A[1] + B[1] + C[1]], K = [-A[0], -A[1]], M = giua(B, C)
  const D = chan(A, B, C), E = chan(B, A, C), F = chan(C, A, B), G = doiXung(Hh, B, C)
  kiem(gan(dai(A, Hh), 2 * dai(O, M)) && gan(dai(giua(Hh, K), M), 0) && gan(dai(O, G), R), 'bd10 trực tâm')
  H['bd10'] = ve({ A, B, C, H: Hh, K, M, O, E, F }, { them: vien(O, R) })
    .tron(O, R).daGiac([A, B, C]).doan(B, E).doan(C, F).vuong(E, B, C).vuong(F, C, A).net(A, K)
    .do(B, K).do(C, K).do(Hh, K).do(O, M).vuong(M, O, C, DO)
    .diem('A:100 B:210 C:-20 H:160 K:-80 M:-90 O:20 E:30 F:150').xong()
  H['bd10-dx'] = ve({ A, B, C, H: Hh, D, G }, { them: vien(O, R) })
    .tron(O, R).daGiac([A, B, C]).doan(A, G).doan(B, Hh).vuong(D, C, A)
    .do(B, G).goc(C, B, Hh, 1, XANH, 26).goc(G, B, C, 1, XANH, 30).gach(D, Hh, 1, DO).gach(D, G, 1, DO)
    .diem('A:100 B:210 C:-20 H:160 D:-60 G!:-90').xong()
}
// Bổ đề 11 — OA ⊥ EF
{
  const O = [0, 0], R = 2, A = tr(O, R, 105), B = tr(O, R, 212), C = tr(O, R, 332), E = chan(B, A, C), F = chan(C, A, B)
  const u = [-A[1], A[0]], X = [A[0] + 0.75 * u[0], A[1] + 0.75 * u[1]], Y = [A[0] - 0.75 * u[0], A[1] - 0.75 * u[1]]
  kiem(gan((E[0] - F[0]) * A[0] + (E[1] - F[1]) * A[1], 0), 'bd11 OA ⊥ EF')
  const [Xb, Xc] = gan(goc(Y, A, B), goc(A, C, B)) ? [Y, X] : [X, Y]   // Xb: đầu tiếp tuyến phía B
  kiem(gan(goc(Xb, A, B), goc(A, C, B)) && gan(goc(Xb, A, F), goc(A, F, E)), 'bd11 góc xAB = ACB = AFE')
  H['bd11'] = ve({ A, B, C, O, E, F }, { them: [...vien(O, R), X, Y] })
    .tron(O, R).daGiac([A, B, C]).doan(B, E).doan(C, F).vuong(E, B, C).vuong(F, C, A).doan(E, F)
    .net(Xb, Xc).do(O, A).goc(F, A, Xb, 1, XANH, 18).goc(A, F, E, 1, XANH, 18).goc(B, C, A, 1, XANH, 20)
    .ten(Xb, 'x', 180).diem('A:100 B:210 C:-20 O:-60 E:20 F:160').xong()
}
