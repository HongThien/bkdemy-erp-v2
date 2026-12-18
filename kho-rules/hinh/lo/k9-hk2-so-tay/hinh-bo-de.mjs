// Hình Phần 1 "Các bổ đề hay dùng" — sổ tay Hình học kì 2 Toán 9 (viết lại 17/12 theo danh sách "Các loại bổ đề hình học" Thùy đưa).
// Mỗi bổ đề một hình, id bd<nhóm>-<số>. Luật hình như mọi câu (spec-so-tay-kien-thuc.md §4): điều phải chứng minh ĐỎ,
// đường kẻ thêm nét đứt đỏ. Mỗi hình có kiem(...) thử bằng số.
import { XANH, DO, giua, chan, cat, kiem, ve, vien } from '../../../../scripts/so-tay/ve-hinh.mjs'

const dai = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1])
const gan = (x, y) => Math.abs(x - y) < 1e-7
const tr = (o, r, d) => [o[0] + r * Math.cos(d * Math.PI / 180), o[1] + r * Math.sin(d * Math.PI / 180)]
const cong = (p, q) => [p[0] + q[0], p[1] + q[1]]
const tru = (p, q) => [p[0] - q[0], p[1] - q[1]]
const nhan = (p, k) => [p[0] * k, p[1] * k]
const don = (v) => nhan(v, 1 / Math.hypot(v[0], v[1]))
const doiXung = (p, a, b) => { const h = chan(p, a, b); return [2 * h[0] - p[0], 2 * h[1] - p[1]] }
const thang = (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])) < 1e-7
const vgoc = (p, q, r, s) => gan((q[0] - p[0]) * (s[0] - r[0]) + (q[1] - p[1]) * (s[1] - r[1]), 0)   // pq ⊥ rs
// Hai giao của đường thẳng qua p theo hướng tới q với đường tròn (o, r): [gần p, xa p].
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
// Chân phân giác trong kẻ từ a của tam giác abc (trên cạnh bc).
const chanPg = (a, b, c) => { const x = dai(a, b), y = dai(a, c); return [(y * b[0] + x * c[0]) / (x + y), (y * b[1] + x * c[1]) / (x + y)] }

export const HINH_BO_DE = {}
const H = HINH_BO_DE

// ── Nhóm 1. Trung tuyến – cạnh huyền ──
{
  const A = [0, 0], B = [0, 3], C = [4, 0], M = giua(B, C), D = [2 * M[0], 2 * M[1]]
  kiem(gan(dai(M, A), dai(B, C) / 2), 'bd1-1 MA = BC/2')
  H['bd1-1'] = ve({ A, B, C, M, D })
    .daGiac([A, B, C]).vuong(A, B, C).net(M, D).net(B, D).net(D, C)
    .do(A, M).gach(M, B).gach(M, C).gach(A, M, 1, DO)
    .diem('A:-135 B:135 C:-45 M:60 D:45').xong()
}
{
  const A = [0, 0], C = [4, 0], I = giua(A, C), B = tr(I, 2, 108), D = tr(I, 2, -142)
  kiem(gan(goc(A, B, C), 90) && gan(goc(A, D, C), 90), 'bd1-2 hai góc vuông')
  H['bd1-2'] = ve({ A, B, C, D, I }, { them: vien(I, 2) })
    .tronNet(I, 2).daGiac([A, B, C, D]).doan(A, C).vuong(B, A, C).vuong(D, A, C)
    .net(I, B).net(I, D).gach(I, A).gach(I, C).gach(I, B, 1, DO).gach(I, D, 1, DO)
    .diem('A:180 B:100 C:0 D:-135 I:-70').xong()
}
{
  const M = [0, 0], B = [-2, 0], C = [2, 0], A = tr(M, 2, 112)
  kiem(gan(goc(B, A, C), 90), 'bd1-3 góc BAC = 90')
  H['bd1-3'] = ve({ A, B, C, M })
    .daGiac([A, B, C]).doan(A, M).gach(M, A).gach(M, B).gach(M, C)
    .goc(A, M, B, 1, XANH, 16).goc(B, A, M, 1, XANH, 16).goc(A, M, C, 2, XANH, 20).goc(C, A, M, 2, XANH, 20)
    .vuong(A, B, C, DO, 9).diem('A:90 B:-150 C:-30 M:-90').xong()
}
{
  const A = [0, 0], B = [0, 3], C = [4, 0], M = giua(B, C)
  kiem(gan(dai(M, A), dai(M, B)) && gan(dai(M, C), dai(M, A)), 'bd1-4 MC = MA = MB')
  H['bd1-4'] = ve({ A, B, C, M })
    .daGiac([A, B, C]).vuong(A, B, C).doan(A, M).gach(M, A).gach(M, B).gach(M, C, 1, DO)
    .goc(A, B, M, 1, XANH, 18).goc(B, A, M, 1, XANH, 18).goc(A, M, C, 2, DO, 22).goc(C, A, M, 2, DO, 22)
    .diem('A:-135 B:135 C:-45 M:60').xong()
}

// ── Nhóm 2. Cặp trung điểm ──
{
  const A = [1.3, 3.2], B = [0, 0], C = [4.2, 0], M = giua(A, B, 0.5), N = giua(A, C, 0.5), D = giua(B, C), E = cat(A, D, M, N)
  kiem(gan(dai(E, M), dai(E, N)), 'bd2-1 E trung điểm MN')
  H['bd2-1'] = ve({ A, B, C, M, N, D, E })
    .daGiac([A, B, C]).doan(M, N).doan(A, D).gach(B, D).gach(D, C).gach(M, E, 2, DO).gach(E, N, 2, DO)
    .diem('A:90 B:-135 C:-45 M:150 N:30 D:-90 E!:60').xong()
}
{
  const A = [1.3, 3.2], B = [0, 0], C = [4.2, 0], M = giua(A, B, 0.5), N = giua(A, C, 0.5), D = giua(B, C), E = giua(M, N)
  kiem(thang(A, E, D), 'bd2-2 A, E, D thẳng hàng')
  H['bd2-2'] = ve({ A, B, C, M, N, D, E })
    .daGiac([A, B, C]).doan(M, N).do(A, D).gach(B, D).gach(D, C).gach(M, E, 2).gach(E, N, 2)
    .diem('A:90 B:-135 C:-45 M:150 N:30 D:-90 E:60').xong()
}
{
  const A = [1.5, 3.4], B = [0, 0], C = [4.2, 0], M = giua(B, A, 0.5), N = giua(C, A, 0.5), D = giua(B, C), E = giua(M, N)
  kiem(gan(dai(cat(B, M, D, E), A), 0), 'bd2-3 A = BM ∩ DE nằm trên NC')
  H['bd2-3'] = ve({ A, B, C, M, N, D, E })
    .dam(B, C).dam(M, N).doan(B, A).doan(D, A).do(A, N).do(N, C, { dut: false }).gach(B, D).gach(D, C).gach(M, E, 2).gach(E, N, 2)
    .diem('A:90 B:-135 C:-45 M:150 N:30 D:-90 E:150').xong()
}

// ── Nhóm 3. Hình thang ──
{
  const D = [0, 0], C = [5, 0], A = [1.5, 2], B = [3.3, 2]
  const I = cat(A, D, B, C), O = cat(A, C, B, D), M = cat(I, O, A, B), N = cat(I, O, C, D)
  kiem(gan(dai(M, A), dai(M, B)) && gan(dai(N, C), dai(N, D)), 'bd3-1 M, N trung điểm')
  const nen = () => ve({ A, B, C, D, I, O, M, N })
    .daGiac([A, B, C, D]).doan(A, C).doan(B, D).doan(I, A).doan(I, B)
  H['bd3-1'] = nen().doan(I, N).gach(A, M, 1, DO).gach(M, B, 1, DO).gach(D, N, 2, DO).gach(N, C, 2, DO)
    .diem('A:150 B:30 C:-30 D:-150 I:90 O:0 M:60 N:-90').xong()
  H['bd3-2'] = nen().do(I, N).gach(A, M).gach(M, B).gach(D, N, 2).gach(N, C, 2)
    .diem('A:150 B:30 C:-30 D:-150 I:90 O:0 M:60 N:-90').xong()
}
{
  const D = [0, 0], C = [5, 0], A = [1.5, 2], B = [3.3, 2], M = giua(A, B), N = giua(D, C), O = cat(M, N, A, C)
  kiem(thang(O, B, D), 'bd3-3 O, B, D thẳng hàng')
  H['bd3-3'] = ve({ A, B, C, D, M, N, O })
    .daGiac([A, B, C, D]).doan(A, C).doan(M, N).do(B, D).gach(A, M).gach(M, B).gach(D, N, 2).gach(N, C, 2)
    .diem('A:150 B:30 C:-30 D:-150 M:90 N:-90 O:0').xong()
}

// ── Nhóm 4. Phân giác ──
{
  const A = [0.3, 1.8], B = [0, 0], C = [4, 0], D = chanPg(A, B, C)
  const x = dai(A, B), y = dai(A, C), E = [(y * B[0] - x * C[0]) / (y - x), (y * B[1] - x * C[1]) / (y - x)]
  const u = tru(B, A), K = cat(A, D, C, cong(C, u)), L = cat(A, E, C, cong(C, u))
  kiem(gan(dai(D, B) / dai(D, C), x / y) && gan(dai(E, B) / dai(E, C), x / y) && vgoc(A, D, A, E), 'bd4-1 tỉ số phân giác')
  kiem(gan(dai(C, K), y) && gan(dai(C, L), y), 'bd4-1 CK = CL = CA')
  H['bd4-1'] = ve({ A, B, C, D, E, K, L })
    .dam(A, B).dam(A, C).doan(E, C).doan(A, D).doan(E, A).vuong(A, D, E)
    .net(D, K).net(A, L).net(K, L).goc(A, B, D, 1, XANH, 16).goc(A, D, C, 1, XANH, 20)
    .diem('A:120 B:-120 C:-30 D:-60 E:-90 K:-60 L:60').xong()
}
{
  const A = [0.9, 2.6], B = [0, 0], C = [4, 0], D = chanPg(A, B, C)
  kiem(gan(goc(B, A, D), goc(D, A, C)), 'bd4-2 AD phân giác')
  H['bd4-2'] = ve({ A, B, C, D })
    .daGiac([A, B, C]).do(A, D).goc(A, B, D, 1, DO, 18).goc(A, D, C, 1, DO, 22)
    .diem('A:90 B:-150 C:-30 D:-90').xong()
}
{
  const A = [0.9, 2.6], B = [0, 0], C = [4, 0], u = tru(C, A)
  const trong = cong(don(tru(B, A)), don(tru(C, A))), ngoai = tru(don(tru(B, A)), don(tru(C, A)))
  const N = cat(A, cong(A, trong), B, cong(B, u)), M = cat(A, cong(A, ngoai), B, cong(B, u))
  kiem(gan(dai(B, M), dai(B, N)) && vgoc(A, M, A, N), 'bd4-3 BM = BN')
  H['bd4-3'] = ve({ A, B, C, M, N })
    .daGiac([A, B, C]).doan(M, N).doan(A, N).doan(A, M).vuong(A, M, N)
    .goc(A, B, N, 1, XANH, 18).goc(A, N, C, 1, XANH, 22).gach(B, M, 1, DO).gach(B, N, 1, DO)
    .diem('A:90 B:180 C:-30 M:150 N:-60').xong()
}

// ── Nhóm 5. Phương tích ──
{
  const O = [0, 0], R = 2, A = tr(O, R, 150), B = tr(O, R, 70), C = tr(O, R, -20), D = tr(O, R, -120), I = cat(A, C, B, D)
  kiem(gan(dai(I, A) * dai(I, C), dai(I, B) * dai(I, D)) && gan(goc(I, A, B), goc(I, D, C)) && gan(goc(I, A, D), goc(I, B, C)), 'bd5-1 IA·IC = IB·ID, △IAD ∽ △IBC')
  const nen = () => ve({ A, B, C, D, I }, { them: vien(O, R) })
  H['bd5-1'] = nen().tron(O, R).dam(A, C).dam(B, D).net(A, B).net(D, C)
    .goc(A, B, C, 1, XANH, 20).goc(D, B, C, 1, XANH, 20)
    .diem('A:150 B:70 C:-20 D:-120 I:-90').xong()
  kiem(gan(goc(A, B, D), goc(A, C, D)) && gan(goc(A, C, B), goc(A, D, B)) && gan(goc(B, A, C), goc(B, D, C)) && gan(goc(C, A, D), goc(C, B, D)), 'bd5-3 bốn cặp góc')
  H['bd5-3'] = ve({ A, B, C, D }, { them: vien(O, R) }).tron(O, R, { mau: DO, dut: true, day: 1.4 }).daGiac([A, B, C, D]).doan(A, C).doan(B, D)
    .goc(B, A, D, 1, XANH, 20).goc(C, A, D, 1, XANH, 20)
    .diem('A:150 B:70 C:-20 D:-120').xong()
  H['bd5-4'] = nen().tron(O, R, { mau: DO, dut: true, day: 1.4 }).dam(A, C).dam(B, D).net(A, B).net(D, C)
    .goc(A, B, C, 1, XANH, 20).goc(D, B, C, 1, XANH, 20)
    .diem('A:150 B:70 C:-20 D:-120 I:-90').xong()
}
{
  const O = [0, 0], R = 2, A = tr(O, R, 110), B = tr(O, R, 60), C = tr(O, R, 10), D = tr(O, R, 240)
  const M = cat(A, D, B, C), N = cat(A, B, C, D)
  kiem(gan(dai(M, A) * dai(M, D), dai(M, B) * dai(M, C)) && gan(dai(N, A) * dai(N, B), dai(N, C) * dai(N, D)) && gan(goc(N, A, D), goc(N, C, B)), 'bd5-2 phương tích')
  kiem(dai(M, A) < dai(M, D) && dai(M, B) < dai(M, C), 'bd5-2 A giữa M, D; B giữa M, C')
  H['bd5-2'] = ve({ A, B, C, D, M, N }, { them: vien(O, R) })
    .tron(O, R).daGiac([A, B, C, D]).doan(M, A).doan(M, B).doan(N, B).doan(N, C)
    .goc(A, M, B, 1, XANH, 16).goc(C, B, D, 1, XANH, 20)
    .diem('A:150 B:60 C:-30 D:-120 M:90 N:0').xong()
  H['bd5-5'] = ve({ A, B, C, D, M }, { them: vien(O, R) })
    .tron(O, R, { mau: DO, dut: true, day: 1.4 }).daGiac([A, B, C, D]).doan(M, A).doan(M, B).net(A, C).net(B, D)
    .goc(C, A, B, 1, XANH, 24).goc(D, A, B, 1, XANH, 28)
    .diem('A:150 B:30 C:-30 D:-120 M:90').xong()
}

// ── Nhóm 6. Góc tạo bởi tiếp tuyến và dây ──
{
  const B = [0, 0], C = [4, 0], A = [1, 2.2], M = [dai(B, A) ** 2 / dai(B, C), 0]
  kiem(gan(goc(B, A, M), goc(A, C, B)), 'bd6-1 BAM = ACB')
  H['bd6-1'] = ve({ A, B, C, M })
    .vung([B, A, M], '#f9d5da').daGiac([A, B, C]).doan(A, M)
    .goc(A, B, M, 1, XANH, 18).goc(C, A, B, 1, XANH, 22).do(A, B)
    .diem('A:90 B:-150 C:-30 M:-90').xong()
  H['bd6-2'] = ve({ A, B, C, M })
    .daGiac([A, B, C]).doan(A, M)
    .goc(A, B, M, 1, DO, 18).goc(C, A, B, 1, DO, 22)
    .diem('A:90 B:-150 C:-30 M:-90').xong()
}
{
  const O = [0, 0], R = 2, A = [0, -2], M = [3, -2], X2 = [-1.2, -2], B = tr(O, R, 15), C = tr(O, R, 145), D = [0, 2]
  kiem(gan(goc(M, A, B), goc(A, C, B)) && gan(goc(M, A, B), goc(A, D, B)), 'bd6-3 MAB = ACB = ADB')
  const N = [-3, -2]
  kiem(gan(goc(N, A, C), goc(A, B, C)) && gan(goc(N, A, C), goc(A, D, C)), 'bd6-3 NAC = ABC = ADC')
  H['bd6-3'] = ve({ A, B, C, D, O, M, N }, { them: vien(O, R) })
    .tron(O, R).doan(N, M).goc(A, N, C, 2, DO, 18).goc(B, C, A, 2, DO, 18).doan(A, B).doan(A, C).doan(C, B).vuong(A, M, O)
    .net(A, D).net(D, B).vuong(B, A, D, DO)
    .goc(A, M, B, 1, DO, 22).goc(C, A, B, 1, DO, 22).goc(D, A, B, 1, XANH, 22)
    .diem('A:-90 B:10 C:150 D:90 O:180 M:-90 N:-90').xong()
  H['bd6-4'] = ve({ A, B, C, D, O, M }, { them: [...vien(O, R), X2] })
    .tron(O, R).do(X2, M).doan(A, B).doan(A, C).doan(C, B).vuong(A, M, O, DO)
    .net(A, D).net(D, B).vuong(B, A, D, DO)
    .goc(A, M, B, 1, XANH, 22).goc(C, A, B, 1, XANH, 22)
    .diem('A:-90 B:10 C:150 D:90 O:180 M:-90').xong()
}
{
  const O = [0, 0], R = 2, A = [0, 2], M = [-3.6, 2], [B, C] = giaoTron(M, tr(O, R, -20), O, R)
  kiem(gan(dai(M, A) ** 2, dai(M, B) * dai(M, C)) && gan(goc(M, A, B), goc(A, C, B)), 'bd6-5 MA² = MB·MC')
  H['bd6-5'] = ve({ M, A, B, C }, { them: vien(O, R) })
    .tron(O, R).dam(M, C).doan(A, B).doan(A, C).do(M, A)
    .goc(A, M, B, 1, XANH, 20).goc(C, A, B, 1, XANH, 26)
    .diem('M:150 A:90 B:-110 C:-20').xong()
}
{
  const O = [0, 0], R = 2, M = [-5, 0], A = [-0.8, Math.sqrt(4 - 0.64)], B = [-0.8, -Math.sqrt(4 - 0.64)], Hh = [-0.8, 0]
  const [C, D] = giaoTron(M, tr(O, R, 38), O, R), I = tamNgoai(C, Hh, O)
  kiem(gan(dai(M, A) ** 2, dai(M, C) * dai(M, D)) && gan(dai(M, A) ** 2, dai(M, Hh) * dai(M, O)) && gan(dai(I, D), dai(I, O)), 'bd6-6 CHOD nội tiếp')
  H['bd6-6'] = ve({ M, A, B, C, D, O, H: Hh }, { them: vien(O, R) })
    .tron(O, R).dam(M, A).dam(M, B).doan(A, B).doan(M, O).dam(M, D).vuong(A, M, O).vuong(Hh, M, A)
    .doan(Hh, C).doan(O, D).doan(O, C).tronNet(I, dai(I, O))
    .diem('M:180 A:100 B:-100 C:120 D:40 O:-40 H:-120').xong()
}

// ── Nhóm 7. Tam giác đồng dạng: đường tương ứng ──
{
  const B = [0, 0], C = [3.6, 0], A = [1.1, 2.6], k = 0.62, dx = 4.6
  const N = [dx, 0.3], P = [dx + k * C[0], 0.3], M = [dx + k * A[0], 0.3 + k * A[1]]
  const hai = (diemA, diemM, ten, mau) => ve({ A, B, C, M, N, P, [ten[0]]: diemA, [ten[1]]: diemM }, { rong: 340, cao: 200 })
    .vung([A, B, diemA], mau).vung([M, N, diemM], mau).daGiac([A, B, C]).daGiac([M, N, P]).doan(A, diemA).doan(M, diemM)
  {
    const D = chan(A, B, C), Hh = chan(M, N, P)
    kiem(gan(dai(A, D) / dai(M, Hh), dai(A, B) / dai(M, N)) && gan(dai(C, D) / dai(P, Hh), dai(A, C) / dai(M, P)), 'bd7-1 AD/MH = AB/MN, △ACD ∽ △MPH')
    H['bd7-1'] = hai(D, Hh, ['D', 'H'], '#f9d5da').vuong(D, A, C).vuong(Hh, M, P)
      .goc(B, A, C, 1, XANH, 16).goc(N, M, P, 1, XANH, 12)
      .diem('A:90 B:-150 C:-30 D:-90 M:90 N:-150 P:-30 H:-90').xong()
  }
  {
    const E = chanPg(A, B, C), I = chanPg(M, N, P)
    kiem(gan(goc(B, A, E), goc(N, M, I)) && gan(dai(A, E) / dai(M, I), dai(A, B) / dai(M, N)) && gan(dai(C, E) / dai(P, I), dai(A, C) / dai(M, P)), 'bd7-2 ABE ∽ MNI, ACE ∽ MPI')
    H['bd7-2'] = hai(E, I, ['E', 'I'], '#f9d5da').goc(A, B, E, 1, XANH, 16).goc(A, E, C, 1, XANH, 20).goc(M, N, I, 1, XANH, 12).goc(M, I, P, 1, XANH, 15)
      .goc(B, A, C, 2, XANH, 14).goc(N, M, P, 2, XANH, 10)
      .diem('A:90 B:-150 C:-30 E:-90 M:90 N:-150 P:-30 I:-90').xong()
  }
  {
    const F = giua(B, C), K = giua(N, P)
    kiem(gan(goc(B, A, F), goc(N, M, K)) && gan(dai(A, F) / dai(M, K), dai(A, B) / dai(M, N)) && gan(dai(C, F) / dai(P, K), dai(A, C) / dai(M, P)), 'bd7-3 ABF ∽ MNK, ACF ∽ MPK')
    H['bd7-3'] = hai(F, K, ['F', 'K'], '#f9d5da').gach(B, F).gach(F, C).gach(N, K, 2).gach(K, P, 2)
      .goc(B, A, C, 1, XANH, 16).goc(N, M, P, 1, XANH, 12)
      .diem('A:90 B:-150 C:-30 F:-90 M:90 N:-150 P:-30 K:-90').xong()
  }
}

// ── Nhóm 8. Tam giác xoay ──
{
  const quay = (p, d, k) => { const c = Math.cos(d * Math.PI / 180), s = Math.sin(d * Math.PI / 180); return [k * (p[0] * c - p[1] * s), k * (p[0] * s + p[1] * c)] }
  const A = [0, 0], B = [3.4, 0.3], C = [1.3, 2.4], D = quay(B, 48, 0.62), E = quay(C, 48, 0.62)
  kiem(gan(dai(A, B) / dai(A, C), dai(A, D) / dai(A, E)) && gan(goc(B, A, D), goc(C, A, E)) && gan(dai(B, D) / dai(C, E), dai(A, B) / dai(A, C)), 'bd8-1 ABD ∽ ACE')
  H['bd8-1'] = ve({ A, B, C, D, E })
    .vung([A, B, C], '#cfe3f7').vung([A, D, E], '#f9d5da').daGiac([A, B, C]).daGiac([A, D, E])
    .do(B, D).do(C, E).goc(A, B, D, 1, XANH, 26).goc(A, C, E, 1, XANH, 32)
    .diem('A:-120 B:-30 C:80 D:-10 E:150').xong()
}
{
  // Hình chung 8.2 – 8.6: D = gốc, BC trên trục hoành, A, H trên trục tung, DA·DH = DB·DC ⇒ △ABD ∽ △CHD (△CHD = △ABD quay 90° quanh D).
  const D = [0, 0], B = [-1.6, 0], C = [3, 0], A = [0, 3.2], Hh = [0, 1.5]
  kiem(gan(dai(D, A) / dai(D, C), dai(D, B) / dai(D, Hh)) && gan(goc(B, A, D), goc(Hh, C, D)), 'bd8 △ABD ∽ △CHD')
  const nen = (P) => ve({ A, B, C, D, H: Hh, ...P })
    .vung([A, B, D], '#cfe3f7').vung([C, Hh, D], '#f9d5da').dam(A, B).dam(B, C).dam(A, D).dam(C, Hh).vuong(D, C, A)
  {
    const M = giua(A, B), N = giua(C, Hh)
    kiem(vgoc(D, M, D, N), 'bd8-2 DM ⊥ DN')
    H['bd8-2'] = nen({ M, N }).do(D, M).do(D, N).gach(A, M).gach(M, B).gach(C, N, 2).gach(N, Hh, 2)
      .diem('A:90 B:-150 C:-30 D:-90 H:150 M:150 N:60').xong()
  }
  {
    const E = chan(D, A, B), F = chan(D, C, Hh)
    kiem(vgoc(D, E, D, F), 'bd8-3 DE ⊥ DF')
    H['bd8-3'] = nen({ E, F }).do(D, E).do(D, F).vuong(E, D, A).vuong(F, D, C)
      .diem('A:90 B:-150 C:-30 D:-90 H:150 E:150 F:60').xong()
  }
  {
    const I = giua(B, D), K = giua(Hh, D), L = cat(A, I, C, K)
    kiem(vgoc(A, I, C, K) && dai(C, L) > dai(C, K) && L[0] < 0 && L[0] > I[0], 'bd8-4 AI ⊥ CK, L ngoài đoạn CK')
    H['bd8-4'] = nen({ I, K, L }).do(A, I).do(C, L).gach(B, I).gach(I, D).gach(Hh, K, 2).gach(K, D, 2).vuong(L, A, C, DO)
      .diem('A:90 B:-150 C:-30 D:-90 H:30 I:-90 K:30 L:150').xong()
  }
  {
    // Hình riêng cho 8.5: góc BAD = HCD mở rộng (~36°) để nhìn rõ hai nửa góc.
    const A = [0, 2.8], B = [-2, 0], C = [2.9, 0], Hh = [0, 2 * 2.9 / 2.8]
    kiem(gan(goc(B, A, D), goc(Hh, C, D)) && goc(B, A, D) > 35, 'bd8-5 △ABD ∽ △CHD, góc mở')
    const I = chanPg(A, B, D), K = chanPg(C, Hh, D), L = cat(A, I, C, K)
    kiem(vgoc(A, I, C, K) && dai(C, L) > dai(C, K) && L[0] < 0, 'bd8-5 AI ⊥ CK (phân giác)')
    H['bd8-5'] = ve({ A, B, C, D, H: Hh, I, K, L })
      .vung([A, B, D], '#cfe3f7').vung([C, Hh, D], '#f9d5da').dam(A, B).dam(B, C).dam(A, D).dam(C, Hh).vuong(D, C, A)
      .do(A, I).do(C, L).goc(A, B, I, 1, XANH, 30).goc(A, I, D, 1, XANH, 36).goc(C, Hh, K, 1, XANH, 34).goc(C, K, D, 1, XANH, 40).vuong(L, A, C, DO)
      .diem('A:90 B:-150 C:-30 D:-90 H:30 I:-90 K:45 L:160').xong()
  }
  {
    const M = giua(A, B, 2 / 3), N = giua(C, Hh, 2 / 3)
    kiem(gan(dai(M, A), 2 * dai(M, B)) && gan(dai(N, C), 2 * dai(N, Hh)) && vgoc(D, M, D, N), 'bd8-6 DM ⊥ DN')
    H['bd8-6'] = nen({ M, N }).do(D, M).do(D, N).vuong(D, M, N, DO)
      .diem('A:90 B:-150 C:-30 D:-90 H:150 M:150 N:60').xong()
  }
}

// ── Nhóm 9. Đường kính và dây cung ──
{
  const O = [0, 0], R = 2, A = [-2, 0], B = [2, 0], Hh = [-0.8, 0], C = [-0.8, Math.sqrt(4 - 0.64)], D = [-0.8, -Math.sqrt(4 - 0.64)], E = tr(O, R, 20)
  kiem(gan(dai(Hh, C), dai(Hh, D)) && gan(goc(A, C, D), goc(A, E, C)) && gan(goc(A, E, C), goc(A, E, D)) && gan(goc(A, D, C), goc(A, E, C)) && gan(dai(B, C), dai(B, D)), 'bd9 HC = HD, ACD = AEC = AED')
  H['bd9-1'] = ve({ A, B, C, D, O, H: Hh }, { them: vien(O, R) })
    .tron(O, R).dam(A, B).dam(C, D).doan(O, C).doan(O, D).vuong(Hh, B, C).gach(Hh, C, 1, DO).gach(Hh, D, 1, DO)
    .diem('A:180 B:0 C:100 D:-100 O:-60 H:-140').xong()
  H['bd9-2'] = ve({ A, B, C, D, E, O, H: Hh }, { them: vien(O, R) })
    .tron(O, R).dam(A, B).dam(C, D).vuong(Hh, B, C).doan(A, C).doan(A, D).doan(E, A).doan(E, C).doan(E, D)
    .gach(A, C, 1, DO).gach(A, D, 1, DO).goc(C, A, D, 1, DO, 18).goc(E, C, A, 1, DO, 26).goc(E, A, D, 1, DO, 30)
    .diem('A:180 B:0 C:100 D:-100 E:20 O:-60 H:-140').xong()
}

// ── Nhóm 10. Trực tâm ──
{
  const O = [0, 0], R = 2, A = tr(O, R, 105), B = tr(O, R, 212), C = tr(O, R, 332)
  const Hh = [A[0] + B[0] + C[0], A[1] + B[1] + C[1]], K = [-A[0], -A[1]], M = giua(B, C)
  const D = chan(A, B, C), E = chan(B, A, C), F = chan(C, A, B), G = doiXung(Hh, B, C)
  kiem(gan(dai(A, Hh), 2 * dai(O, M)) && gan(dai(giua(Hh, K), M), 0) && gan(dai(O, G), R), 'bd10 trực tâm')
  H['bd10-1'] = ve({ A, B, C, H: Hh, K, M, O, E, F }, { them: vien(O, R) })
    .tron(O, R).daGiac([A, B, C]).doan(B, E).doan(C, F).vuong(E, B, C).vuong(F, C, A).net(A, K)
    .do(B, K).do(C, K).do(Hh, K).do(O, M).do(A, Hh).vuong(M, O, C, DO)
    .diem('A:100 B:210 C:-20 H:160 K:-80 M:-90 O:20 E:30 F:150').xong()
  const P = doiXung(Hh, A, C), Q = doiXung(Hh, A, B)
  kiem(gan(dai(O, P), R) && gan(dai(O, Q), R) && thang(B, E, P) && thang(C, F, Q) && gan(goc(P, C, A), goc(Hh, C, A)) && gan(goc(Q, A, B), goc(Hh, A, B)), 'bd10-2 P, Q đối xứng H qua CA, AB')
  H['bd10-2'] = ve({ A, B, C, H: Hh, D, E, F, G, P, Q }, { them: vien(O, R) })
    .tron(O, R).daGiac([A, B, C]).doan(A, G).doan(B, P).doan(C, Q).doan(B, G).vuong(D, C, A).vuong(E, B, C).vuong(F, C, A)
    .gach(E, Hh, 2, DO).gach(E, P, 2, DO).gach(F, Hh, 3, DO).gach(F, Q, 3, DO)
    .goc(B, C, Hh, 1, XANH, 26).goc(B, G, C, 1, XANH, 30).gach(D, Hh, 1, DO).gach(D, G, 1, DO)
    .diem('A:100 B:210 C:-20 H:160 D:-60 E:60 F:130 P!:40 Q!:150 G!:-90').xong()
}
{
  const O = [0, 0], R = 2, A = tr(O, R, 105), B = tr(O, R, 212), C = tr(O, R, 332), E = chan(B, A, C), F = chan(C, A, B)
  const K = [-A[0], -A[1]]
  kiem(gan((E[0] - F[0]) * A[0] + (E[1] - F[1]) * A[1], 0), 'bd10-3 OA ⊥ EF')
  const D = chan(A, B, C)
  kiem(vgoc(O, B, D, F) && vgoc(O, C, D, E), 'bd10-3 OB ⊥ DF, OC ⊥ DE')
  kiem(gan(goc(A, E, F), goc(A, B, C)) && gan(goc(A, B, C), goc(A, K, C)) && gan(goc(A, C, K), 90), 'bd10-3 góc AEF = ABC = AKC, ACK = 90')
  H['bd10-3'] = ve({ A, B, C, D, O, E, F, K }, { them: vien(O, R) })
    .tron(O, R).daGiac([A, B, C]).nhat(A, D).doan(B, E).doan(C, F).vuong(E, B, C).vuong(F, C, A).doan(E, F)
    .net(O, K).net(K, C).vuong(C, A, K, DO).do(O, A).goc(E, A, F, 1, XANH, 16).goc(B, A, C, 1, XANH, 20).goc(K, A, C, 1, XANH, 18)
    .diem('A:100 B:210 C:-20 D:-110 O:20 E:20 F:160 K:-80').xong()
}
