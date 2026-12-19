// Hình vẽ bằng code cho SỔ TAY HÌNH HỌC KÌ 2 — TOÁN 9 · bốn bài toán bổ sung 19/12 (Thùy: "Bổ sung"): A7 (8 câu), B7 (7 câu), C6 (9 câu), D3 (9 câu).
// Mỗi ##VD một hình riêng, id = <mã bài toán chữ thường>-c<số thứ tự ##VD>. Điều phải chứng minh tô ĐỎ · đường kẻ thêm nét đứt đỏ · phần câu không dùng nét nhạt.
// Mọi điểm tính từ giả thiết; kiem(…) thử mọi điều phải chứng minh trên NHIỀU hình (thử ngẫu nhiên trong miền đề cho), sai là throw.
import { XANH, DO, giua, doiXung, chan, cat, kiem, ve, vien, keo } from '../../../../scripts/so-tay/ve-hinh.mjs'

const dai = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1])
const bang = (x, y) => Math.abs(x - y) < 1e-7 * Math.max(1, Math.abs(x), Math.abs(y))
const vgoc = (a, b, c, d) => bang(((b[0] - a[0]) * (d[0] - c[0]) + (b[1] - a[1]) * (d[1] - c[1])) / (dai(a, b) * dai(c, d)), 0)
const ssong = (a, b, c, d) => bang(((b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0])) / (dai(a, b) * dai(c, d)), 0)
const hang = (a, b, c) => ssong(a, b, a, c)
const trung = (p, q) => dai(p, q) < 1e-7 * Math.max(1, Math.hypot(...p))
const goc = (p, q, r) => { const u = [p[0] - q[0], p[1] - q[1]], v = [r[0] - q[0], r[1] - q[1]]; return Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))))) }
const giuaHai = (a, x, b) => hang(a, x, b) && dai(a, x) < dai(a, b) && dai(b, x) < dai(a, b)
const tam3 = (a, b, c) => {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])), f = (p) => p[0] ** 2 + p[1] ** 2
  return [(f(a) * (b[1] - c[1]) + f(b) * (c[1] - a[1]) + f(c) * (a[1] - b[1])) / d, (f(a) * (c[0] - b[0]) + f(b) * (a[0] - c[0]) + f(c) * (b[0] - a[0])) / d]
}
// Giao điểm thứ hai của đường thẳng XY (X thuộc đường tròn tâm o) với đường tròn.
const thu2 = (o, x, y) => { const u = [y[0] - x[0], y[1] - x[1]], t = -2 * ((x[0] - o[0]) * u[0] + (x[1] - o[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2); return [x[0] + t * u[0], x[1] + t * u[1]] }
// Hai giao điểm của đường thẳng pq với (o; r), xếp theo chiều p→q.
const giaoTron = (p, q, o, r) => {
  const d = [q[0] - p[0], q[1] - p[1]], f = [p[0] - o[0], p[1] - o[1]], a = d[0] ** 2 + d[1] ** 2, b = f[0] * d[0] + f[1] * d[1], c = f[0] ** 2 + f[1] ** 2 - r * r, dl = Math.sqrt(b * b - a * c)
  return [(-b - dl) / a, (-b + dl) / a].map((t) => [p[0] + d[0] * t, p[1] + d[1] * t])
}
const quay = (p, q) => [p[0] - (q[1] - p[1]), p[1] + (q[0] - p[0])]                       // điểm r: pr ⊥ pq
const cucD = (g, r = 1) => [r * Math.cos(g * Math.PI / 180), r * Math.sin(g * Math.PI / 180)]
const sub = (PT, ks) => Object.fromEntries(ks.split(' ').map((k) => { const [a, b] = k.split('='); return [b || a, PT[a]] }))
// Dãy số giả ngẫu nhiên cố định — lần nào chạy cũng thử đúng những hình ấy.
let hat = 20261219
const rd = (a, b) => { hat = (hat * 1103515245 + 12345) % 2147483648; return a + (b - a) * hat / 2147483648 }
const SO_LAN = 300

export const HINH_A7 = {}, HINH_B7 = {}, HINH_C6 = {}, HINH_D3 = {}

// ═════════ A7 — tam giác nhọn nội tiếp, ba đường cao, trung điểm M ═════════
{
  const dung = (a, b, c) => {                                                             // a, b, c: vị trí (độ) của A, B, C trên (O; 1)
    const O = [0, 0], A = cucD(a), B = cucD(b), C = cucD(c), D = chan(A, B, C), E = chan(B, A, C), F = chan(C, A, B), H = cat(A, D, B, E), M = giua(B, C)
    const L = thu2(O, A, D), O1 = doiXung(O, M), G = giua(A, M, 2 / 3), [P, Q] = giaoTron(F, E, O, 1), T = cat(E, F, B, C), N = thu2(O, A, T)
    const w = quay(H, M), X = cat(H, w, A, B), Y = cat(H, w, A, C), V = thu2(O, L, E), S = cat(B, V, E, F)
    return { O, A, B, C, D, E, F, H, M, L, O1, G, P, Q, T, N, X, Y, V, S }
  }
  const thu = (p) => {
    const { O, A, B, C, D, E, F, H, M, L, O1, G, P, Q, T, N, X, Y, V, S } = p
    for (const [x, y, z] of [[A, B, C], [B, C, A], [C, A, B]]) {
      kiem(bang(dai(x, H) ** 2 + dai(y, z) ** 2, 4), 'a7 c1 AH² + BC² = 4R²')
      kiem(bang(dai(tam3(H, y, z), H), 1), 'a7 c2 bán kính (HBC) = R')
    }
    kiem(trung(tam3(H, B, C), O1) && bang(dai(D, H), dai(D, L)), 'a7 c2 tâm (HBC) đối xứng O')
    kiem(giuaHai(H, G, O) && bang(dai(G, H), 2 * dai(G, O)), 'a7 c3 H, G, O')
    kiem(giuaHai(P, F, E) && bang(dai(A, P), dai(A, Q)) && bang(dai(A, P) ** 2, dai(A, F) * dai(A, B)) && bang(dai(A, P) ** 2, dai(A, H) * dai(A, D)), 'a7 c4 AP = AQ, AP² = AF·AB = AH·AD')
    kiem(giuaHai(T, B, D) && giuaHai(T, D, M) && giuaHai(D, M, C) && bang(dai(M, B) ** 2, dai(M, D) * dai(M, T)) && bang(dai(T, B) * dai(D, C), dai(T, C) * dai(D, B)), 'a7 c5')
    kiem(vgoc(T, H, A, M) && hang(N, H, M) && vgoc(A, N, N, H), 'a7 c6 TH ⊥ AM')
    kiem(bang(dai(H, X), dai(H, Y)) && bang(goc(A, H, Y), goc(B, M, H)) && bang(goc(A, H, X), goc(C, M, H)) && bang(goc(X, A, H), goc(M, C, H)) && bang(goc(Y, A, H), goc(M, B, H)), 'a7 c7 HX = HY')
    kiem(trung(S, giua(E, F)) && bang(goc(F, B, S), goc(H, L, E)) && bang(goc(B, F, E), goc(D, H, E)) && bang(goc(F, B, E), goc(H, D, E)), 'a7 c8 BV qua trung điểm EF')
  }
  for (let i = 0; i < SO_LAN; i++) { const a = rd(95, 130), b = rd(190, 225), c = rd(315, 350); const p = dung(a, b, c); if (Math.max(goc(p.A, p.B, p.C), goc(p.A, p.C, p.B), goc(p.B, p.A, p.C)) < 1.52 && dai(p.A, p.C) - dai(p.A, p.B) > 0.1) thu(p) }
  const PT = dung(112, 215, 325), P7 = dung(105, 205, 335); thu(PT); thu(P7)            // P7: hình riêng cho câu 7 (X nằm trên cạnh AB, XY tách khỏi BE)
  const { O, A, B, C, D, E, F, H, M, L, O1, G, P, Q, T, N, X, Y, V, S } = PT
  const nen = (ks, them = []) => ve(sub(PT, ks), { them: [...vien(O, 1), ...them], rong: 310, cao: 310 }).tron(O, 1)
  const tg = (b) => b.doan(A, B).doan(B, C).doan(C, A)

  HINH_A7['a7-c1'] = tg(nen('A B C D H M O')).doan(A, D).nhat(B, E).nhat(C, F).do(A, H).do(B, C).net(O, M).net(O, B).vuong(D, A, B).vuong(M, O, C, DO).gach(B, M, 1).gach(M, C, 1)
    .diem('A:100 B:210 C:-30 D:-110 H:200 M:-70 O:60').xong()
  HINH_A7['a7-c2'] = tg(nen("A B C D H L O O1=O'", vien(O1, 1))).doan(A, D).net(D, L).nhat(B, E).nhat(C, F).tronNet(O1, 1).net(O, B).net(O, L).net(O1, B).net(O1, H).gach(H, D, 1).gach(D, L, 1).vuong(D, A, B)
    .diem("A:100 B:210 C:-30 D:30 H:20 L:-120 O:60 O':-60").xong()
  HINH_A7['a7-c3'] = tg(nen('A B C D H M O G')).doan(A, D).doan(A, M).net(O, M).nhat(B, E).nhat(C, F).do(H, O).vuong(D, A, B).vuong(M, O, C, DO).goc(A, H, M, 1).goc(M, O, A, 1)
    .diem('A:100 B:210 C:-30 D:-110 H:200 M:-70 O:30 G!:70').xong()
  HINH_A7['a7-c4'] = tg(nen('A B C E F P Q O')).doan(P, Q).net(O, A).net(B, P).do(A, P).do(A, Q).goc(P, A, Q, 1, DO).goc(Q, A, P, 1, DO).goc(B, P, A, 1, DO)
    .diem('A:100 B:210 C:-30 E:50 F:140 P:170 Q:20 O:-60').xong()
  HINH_A7['a7-c5'] = tg(nen('A B C D E F M T')).doan(T, B).doan(T, E).doan(A, D).nhat(B, E).nhat(C, F).do(T, C).vuong(D, A, C).gach(B, M, 1).gach(M, C, 1)
    .diem('A:100 B:-110 C:-30 D:-90 M:-70 T:-90 E:50 F:130').xong()
  HINH_A7['a7-c6'] = tg(nen('A B C D E F H M T N')).doan(T, B).doan(T, E).doan(A, D).nhat(B, E).nhat(C, F).doan(A, M).net(A, T).net(M, N).do(T, H).do(H, chan(H, A, M)).vuong(D, A, C).vuong(N, A, M, DO).vuong(chan(H, A, M), A, H, DO)
    .diem('A:100 B:-110 C:-30 D:-90 M:-70 T:-90 E:50 F:130 H:40 N:150').xong()
  {
    const { A, B, C, D, E, F, H, M, X, Y } = P7
    HINH_A7['a7-c7'] = ve(sub(P7, 'A B C D H M X Y'), { them: vien(O, 1), rong: 310, cao: 310 }).tron(O, 1).doan(A, B).doan(B, C).doan(C, A).doan(A, D).nhat(B, E).nhat(C, F).doan(B, H).doan(C, H).doan(H, M).do(X, Y)
      .gach(X, H, 1, DO).gach(H, Y, 1, DO).gach(B, M, 2).gach(M, C, 2).vuong(H, M, Y, DO).vuong(D, A, C)
      .diem('A:100 B:200 C:-30 D:-110 H:120 M:-70 X!:170 Y!:40').xong()
  }
  HINH_A7['a7-c8'] = tg(nen('A B C D E F H L V S')).doan(A, L).doan(B, E).doan(C, F).doan(E, F).doan(L, V).do(B, V).gach(F, S, 1, DO).gach(S, E, 1, DO).goc(B, F, V, 1, DO, 20).goc(L, H, E, 1, DO, 20).vuong(D, A, B)
    .diem('A:100 B:210 C:-30 D:-120 E:0 F:150 H:-20 L:-100 V:40 S!:100').xong()
}

// ═════════ B7 — K điểm chính giữa cung BC không chứa A, KS đường kính, M trung điểm BC, D = AK ∩ BC ═════════
{
  const dung = (a, n) => {                                                               // a: vị trí A (độ); n: nửa số đo cung nhỏ BC
    const O = [0, 0], A = cucD(a), B = cucD(270 - n), C = cucD(270 + n), K = [0, -1], S = [0, 1], M = giua(B, C), D = cat(A, K, B, C)
    const H = chan(A, B, C), T = cat(A, quay(A, O), B, C), X = chan(K, A, B), Y = chan(K, A, C)
    return { O, A, B, C, K, S, M, D, H, T, X, Y, O1: tam3(A, B, D), O2: tam3(A, C, D) }
  }
  const thu = (p) => {
    const { O, A, B, C, K, S, M, D, H, T, X, Y, O1, O2 } = p
    const ab = dai(A, B), ac = dai(A, C)
    kiem(bang(goc(H, A, K), goc(K, A, O)) && bang(goc(B, A, K), goc(C, A, K)), 'b7 c1 AK phân giác góc HAO')
    kiem(bang(dai(T, A), dai(T, D)) && bang(dai(T, D) ** 2, dai(T, B) * dai(T, C)) && vgoc(T, A, O, A) && bang(goc(T, A, B), goc(A, C, B)), 'b7 c2')
    kiem(bang(dai(A, D) ** 2, ab * ac - dai(D, B) * dai(D, C)) && bang(dai(D, B) * dai(D, C), dai(D, A) * dai(D, K)), 'b7 c3')
    kiem(bang((ab + ac) * dai(K, B), dai(A, K) * dai(B, C)) && bang(ab / dai(A, K), dai(B, D) / dai(K, C)), 'b7 c4')
    kiem(ab + ac <= 2 * dai(S, B) + 1e-9, 'b7 c5 lớn nhất tại S')
    kiem(bang(dai(A, X), (ab + ac) / 2) && bang(dai(A, Y), (ab + ac) / 2) && giuaHai(A, B, X) && giuaHai(A, Y, C) && bang(dai(B, X), dai(C, Y)) && hang(X, M, Y), 'b7 c6')
    kiem(hang(S, B, O1) && hang(S, C, O2) && vgoc(K, B, B, O1), 'b7 c7')
  }
  for (let i = 0; i < SO_LAN; i++) { const n = rd(30, 120), a = rd(95, Math.min(170, 265 - n)); thu(dung(a, n)) }
  const PT = dung(118, 62); thu(PT)
  const { O, A, B, C, K, S, M, D, H, T, X, Y, O1, O2 } = PT
  const nen = (ks, them = []) => ve(sub(PT, ks), { them: [...vien(O, 1), ...them], rong: 310, cao: 310 }).tron(O, 1)
  const tg = (b) => b.doan(A, B).doan(B, C).doan(C, A)

  HINH_B7['b7-c1'] = tg(nen('A B C K O M D H')).doan(A, H).doan(O, K).doan(A, O).do(A, K).goc(A, H, K, 1, DO, 20).goc(A, K, O, 1, DO, 24).goc(K, A, O, 1, DO, 20).vuong(H, A, C).vuong(M, K, C)
    .diem('A:110 B:200 C:-20 K:-90 O:30 M:30 D:-120 H:-110').xong()
  HINH_B7['b7-c2'] = tg(nen('A B C K O M D T')).doan(T, B).doan(O, K).doan(A, O).doan(A, K).do(T, A).do(T, D).gach(T, A, 1, DO).gach(T, D, 1, DO).goc(A, T, D, 1, DO, 16).goc(D, T, A, 1, DO, 16).vuong(A, T, O).vuong(M, K, C)
    .diem('A:90 B:-110 C:-20 K:-90 O:30 M:30 D:-70 T:-90').xong()
  HINH_B7['b7-c3'] = tg(nen('A B C K D')).doan(A, K).net(K, C).do(A, D).goc(B, A, C, 1).goc(K, A, C, 1).diem('A:110 B:200 C:-20 K:-90 D:30').xong()
  HINH_B7['b7-c4'] = tg(nen('A B C K D')).do(A, B).do(A, C).doan(A, K).do(K, B).net(K, C).gach(K, B, 1).gach(K, C, 1).goc(A, B, K, 1, XANH, 18).goc(A, K, C, 1, XANH, 22)
    .diem('A:110 B:200 C:-20 K:-90 D:30').xong()
  HINH_B7['b7-c5'] = nen('A B C K S O').doan(B, C).do(A, B).do(A, C).doan(A, K).net(S, B).net(S, C).nhat(S, K).diem('A:120 B:200 C:-20 K:-90 S!:90 O:20').xong()
  HINH_B7['b7-c6'] = tg(nen('A B C K D X Y')).doan(B, X).doan(A, K).net(K, X).net(K, Y).net(K, B).net(K, C).do(A, X).do(A, Y).gach(K, X, 2).gach(K, Y, 2).gach(B, X, 1).gach(C, Y, 1).vuong(X, A, K, DO).vuong(Y, A, K, DO)
    .diem('A:110 B:170 C:-20 K:-90 D:30 X:200 Y:40').xong()
  HINH_B7['b7-c7'] = tg(nen('A B C K S O D O1=O₁ O2=O₂')).doan(A, K).doan(K, S).net(K, B).net(K, C).do(S, B).do(S, C).nhat(O1, A).nhat(O2, A).nhat(O1, D).nhat(O2, D).vuong(B, K, S, DO).vuong(C, K, S, DO)
    .diem('A:130 B:200 C:-20 K:-90 S:90 O:-30 D:-60 O₁!:170 O₂!:20').xong()
}

// ═════════ C6 — tiếp tuyến MA, MB, cát tuyến MCD; tiếp tuyến tại C cắt MA, MB tại P, Q ═════════
{
  const dung = (d, t) => {                                                               // d = MO; t ∈ (0; 1): cát tuyến lệch từ MO về phía MA
    const O = [0, 0], M = [0, d], s = Math.asin(1 / d), xa = t * s                        // nửa góc AMB
    const g = Math.acos(1 / d), A = [-Math.sin(g), Math.cos(g)], B = [Math.sin(g), Math.cos(g)], H = cat(A, B, M, O)
    const [C, D] = giaoTron(M, [M[0] - Math.sin(xa), M[1] - Math.cos(xa)], O, 1)
    const P = cat(C, quay(C, O), M, A), Q = cat(C, quay(C, O), M, B), X = cat(O, P, A, B), Y = cat(O, Q, A, B), E = cat(O, [1, 0], M, A), F = cat(O, [1, 0], M, B)
    const I = giua(C, D), K = cat(A, B, C, D), T = cat(C, quay(C, O), D, quay(D, O)), J = [0, 1]
    return { O, M, A, B, H, C, D, P, Q, X, Y, E, F, I, K, T, J }
  }
  const thu = (p) => {
    const { O, M, A, B, H, C, D, P, Q, X, Y, E, F, I, K, T } = p
    kiem(bang(dai(M, P) + dai(M, Q) + dai(P, Q), 2 * dai(M, A)) && giuaHai(M, P, A) && giuaHai(M, Q, B) && giuaHai(P, C, Q), 'c6 c1 chu vi')
    kiem(bang(goc(P, O, Q), goc(A, O, M)) && bang(2 * goc(P, O, Q), goc(A, O, B)), 'c6 c2')
    kiem(vgoc(Q, X, O, P) && vgoc(P, Y, O, Q) && giuaHai(O, Y, Q) && giuaHai(X, Y, B) && bang(goc(Y, Q, X), goc(Y, B, O)), 'c6 c3 QX ⊥ OP, PY ⊥ OQ')
    kiem(bang(dai(E, P) * dai(F, Q), dai(O, E) ** 2) && giuaHai(P, A, E) && giuaHai(Q, B, F) && bang(goc(E, O, P), goc(F, Q, O)), 'c6 c4')
    kiem(dai(P, Q) >= 2 * dai(O, E) - 2 * dai(E, A) - 1e-9, 'c6 c5')
    kiem(bang(dai(A, C) * dai(B, D), dai(A, D) * dai(B, C)), 'c6 c6')
    kiem(bang(dai(I, C) ** 2, dai(I, K) * dai(I, M)) && bang(dai(M, C) * dai(K, D), dai(M, D) * dai(K, C)) && giuaHai(C, K, I), 'c6 c7')
    kiem(hang(T, A, B) && hang(O, I, T) && bang(dai(O, I) * dai(O, T), 1), 'c6 c8')
    kiem(vgoc(O, K, M, T), 'c6 c9')
  }
  for (let i = 0; i < SO_LAN; i++) thu(dung(rd(1.2, 3.5), rd(0.08, 0.92)))
  { const o = dung(1.9, 1e-9); kiem(Math.abs(dai(o.P, o.Q) - (2 * dai(o.O, o.E) - 2 * dai(o.E, o.A))) < 1e-6, 'c6 c5 dấu bằng khi C thuộc MO') }
  const PT = dung(2.05, 0.55); thu(PT)
  const { O, M, A, B, H, C, D, P, Q, X, Y, E, F, I, K, T, J } = PT
  const nen = (ks, them = []) => ve(sub(PT, ks), { them: [...vien(O, 1), ...them], rong: 320, cao: 320 }).tron(O, 1)

  HINH_C6['c6-c1'] = nen('O M A B C P Q').doan(M, A).doan(M, B).do(M, P).do(M, Q).do(P, Q).gach(P, A, 1).gach(P, C, 1).gach(Q, C, 2).gach(Q, B, 2)
    .diem('O:-90 M:90 A:170 B:10 C:-60 P:150 Q:30').xong()
  HINH_C6['c6-c2'] = nen('O M A B C P Q').doan(M, A).doan(M, B).doan(P, Q).doan(M, O).doan(O, A).doan(O, B).doan(O, C).do(O, P).do(O, Q).goc(O, A, P, 1, XANH, 20).goc(O, P, C, 1, XANH, 24).goc(O, C, Q, 2, XANH, 15).goc(O, Q, B, 2, XANH, 18)
    .diem('O:-90 M:90 A:170 B:10 C:110 P:150 Q:30').xong()
  HINH_C6['c6-c3'] = nen('O M A B C H P Q X Y').doan(M, A).doan(M, B).doan(P, Q).doan(A, B).doan(M, O).doan(O, P).doan(O, Q).net(O, A).net(O, B).do(Q, X).vuong(X, O, Q, DO).goc(B, Y, Q, 1, DO, 13).goc(O, P, Q, 1, DO, 16)
    .diem('O:-90 M:90 A:170 B:10 C:110 H:-120 P:150 Q:30 X:-160 Y:-40').xong()
  HINH_C6['c6-c4'] = nen('O M A B C P Q E F').doan(M, E).doan(M, F).doan(E, F).doan(M, O).doan(P, Q).net(O, P).net(O, Q).do(E, P).do(F, Q).gach(E, O, 1).gach(O, F, 1).vuong(O, M, F).goc(E, O, P, 1, DO).goc(F, O, Q, 1, DO).goc(O, P, Q, 1, DO)
    .diem('O:-90 M:90 A:150 B:30 C:100 P:150 Q:30 E:-120 F:-60').xong()
  HINH_C6['c6-c5'] = nen('O M A B C P Q E F').doan(M, E).doan(M, F).doan(E, F).doan(M, O).do(P, Q).gach(E, A, 1).gach(F, B, 1).gach(P, A, 2).gach(P, C, 2).gach(Q, C, 3).gach(Q, B, 3).vuong(O, M, F)
    .diem('O:-90 M:90 A:150 B:30 C:100 P:150 Q:30 E:-120 F:-60').xong()
  HINH_C6['c6-c6'] = nen('O M A B C D').doan(M, A).doan(M, B).doan(M, D).do(A, C).do(B, D).do(A, D).do(B, C).goc(M, A, B, 1)
    .diem('O:0 M:90 A:170 B:10 C:60 D:-110').xong()
  HINH_C6['c6-c7'] = nen('O M A B C D K I').doan(M, A).doan(M, B).doan(M, D).doan(A, B).net(O, I).do(C, D).gach(C, I, 1, DO).gach(I, D, 1, DO).vuong(I, O, D, DO)
    .diem('O:-30 M:90 A:170 B:10 C:60 D:-110 K:-30 I:180').xong()
  HINH_C6['c6-c8'] = nen('O M A B C D H I T').doan(M, A).doan(M, B).doan(M, D).doan(M, O).net(O, C).net(O, D).net(O, T).doan(T, C).doan(T, D).do(T, B).vuong(I, O, D, DO).vuong(H, M, B).vuong(C, O, T).vuong(D, O, T)
    .diem('O:-60 M:90 A:110 B:10 C:60 D:-110 H:40 I:60 T!:180').xong()
  HINH_C6['c6-c9'] = nen('O M A B C D H I T K').nhat(M, A).nhat(M, B).doan(M, D).doan(M, O).net(O, T).doan(T, C).doan(T, D).doan(T, B).doan(M, T).do(O, K).do(K, chan(O, M, T)).vuong(I, O, D, DO).vuong(H, M, B).vuong(chan(O, M, T), O, T, DO)
    .diem('O:-60 M:90 A:60 B:10 C:60 D:-110 H:40 I:-30 T:180 K:60').xong()
}

// ═════════ D3 — nửa đường tròn đường kính AB, tiếp tuyến Ax, By, tiếp tuyến tại M cắt Ax, By tại C, D ═════════
{
  const dung = (th) => {
    const O = [0, 0], A = [-1, 0], B = [1, 0], M = cucD(th), C = [-1, (1 + M[0]) / M[1]], D = [1, (1 - M[0]) / M[1]], H = [M[0], 0]
    const N = cat(A, D, B, C), T = thu2(O, B, C), U = thu2(O, A, D)
    return { O, A, B, M, C, D, H, E: cat(O, C, A, M), F: cat(O, D, B, M), I: giua(C, D), N, N1: giua(O, M), T, U, Z: cat(A, T, B, U) }
  }
  const thu = (p) => {
    const { O, A, B, M, C, D, H, E, F, I, N, N1, T, U, Z } = p, ac = dai(A, C), bd = dai(B, D), cd = dai(C, D)
    kiem(bang(cd, ac + bd) && trung(E, giua(A, M)) && trung(F, giua(B, M)) && vgoc(O, C, A, M) && vgoc(O, D, B, M), 'd3 c1')
    kiem(vgoc(E, O, O, F) && vgoc(O, E, E, M) && vgoc(O, F, F, M) && ssong(E, F, A, B) && bang(dai(E, F), 1), 'd3 c2')
    kiem([E, F, H].every((q) => bang(dai(N1, q), 0.5)), 'd3 c3')
    kiem(bang(dai(I, O), cd / 2) && vgoc(I, O, A, B), 'd3 c4')
    kiem(bang(dai(M, H) * cd, 2) && bang(goc(M, A, O), goc(M, C, O)), 'd3 c5 MH·CD = 2R²')
    kiem(bang(goc(C, H, M), goc(M, H, D)) && bang(dai(H, A) / dai(H, B), ac / bd), 'd3 c6')
    kiem(trung(N, giua(M, H)) && bang(1 / ac + 1 / bd, 2 / dai(M, H)), 'd3 c7')
    kiem(hang(M, H, Z) && vgoc(A, T, B, C) && vgoc(B, U, A, D), 'd3 c8')
    kiem((ac + bd) >= 2 - 1e-9 && cd / 2 >= 1 - 1e-9, 'd3 c9')
  }
  for (let i = 0; i < SO_LAN; i++) { const t = rd(12, 168); if (Math.abs(t - 90) > 1) thu(dung(t)) }
  const PT = dung(64); thu(PT)
  const { O, A, B, M, C, D, H, E, F, I, N, N1, T, U, Z } = PT
  const nen = (ks, them = []) => ve(sub(PT, ks), { them: [[0, 1], ...them], rong: 320, cao: 320 }).cung(O, 1, 0, 180).doan(A, B).doan(A, C).doan(B, D).doan(C, D)

  HINH_D3['d3-c1'] = nen('A B O M C D E F').doan(O, M).do(O, C).do(O, D).doan(A, M).doan(B, M).vuong(E, O, M, DO).vuong(F, O, M, DO).gach(A, E, 1).gach(E, M, 1).gach(B, F, 2).gach(F, M, 2)
    .diem('A:200 B:-20 O:-90 M:60 C:150 D:20 E:170 F:10').xong()
  HINH_D3['d3-c2'] = nen('A B O M C D E F').nhat(O, C).nhat(O, D).doan(A, M).doan(B, M).do(O, E).do(E, M).do(M, F).do(F, O).do(E, F).vuong(M, A, B, DO).vuong(E, O, M, DO).vuong(F, O, M, DO)
    .diem('A:200 B:-20 O:-90 M:60 C:150 D:20 E:130 F:10').xong()
  HINH_D3['d3-c3'] = nen('A B O M C D E F H N1=N').doan(O, M).doan(O, C).doan(O, D).doan(A, M).doan(B, M).doan(M, H).tronNet(N1, 0.5).vuong(E, O, A).vuong(F, O, B).vuong(H, M, B)
    .diem('A:200 B:-20 O:-90 M:60 C:150 D:20 E!:130 F!:10 H!:-90 N:170').xong()
  HINH_D3['d3-c4'] = nen('A B O M C D I', vien(I, dai(I, C))).doan(O, C).doan(O, D).net(O, I).tronNet(I, dai(I, C)).do(A, B).gach(C, I, 1).gach(I, D, 1).vuong(O, I, B, DO).vuong(A, C, B).vuong(B, D, A)
    .diem('A:200 B:-20 O:-90 M:60 C:150 D:20 I:70').xong()
  HINH_D3['d3-c5'] = nen('A B O M C D H').do(C, D).do(M, H).doan(A, M).doan(B, M).doan(O, M).net(O, C).net(O, D).goc(A, M, O, 1, DO, 18).goc(C, M, O, 1, DO, 18).vuong(H, M, B)
    .diem('A:200 B:-20 O:-90 M:60 C:150 D:20 H:-90').xong()
  HINH_D3['d3-c6'] = nen('A B O M C D H').do(H, M).do(H, C).do(H, D).goc(H, C, M, 1, DO, 22).goc(H, M, D, 1, DO, 18).goc(H, A, C, 2, XANH, 14).goc(H, B, D, 2, XANH, 14).gach(C, A, 1).gach(C, M, 1).gach(D, B, 2).gach(D, M, 2)
    .diem('A:200 B:-20 O:-90 M:60 C:150 D:20 H:-90').xong()
  HINH_D3['d3-c7'] = nen('A B O M C D H N').doan(A, D).doan(B, C).do(M, H).gach(M, N, 1, DO).gach(N, H, 1, DO).vuong(H, M, B)
    .diem('A:200 B:-20 O:-90 M:60 C:150 D:20 H:-90 N!:180').xong()
  HINH_D3['d3-c8'] = nen('A B O M C D H N T U', [Z]).doan(A, D).doan(B, C).do(A, T).do(B, U).do(M, H).net(T, Z).net(U, Z).net(M, Z).vuong(T, A, B, DO).vuong(U, B, A, DO).vuong(H, M, B).diem('A:200 B:-20 O:-90 M:60 C:150 D:20 H:-90 N:110 T:150 U:60').xong()
  HINH_D3['d3-c9'] = nen('A B O M C D').vung([A, C, D, B]).do(C, D).doan(O, M).gach(C, A, 1).gach(C, M, 1).gach(D, B, 2).gach(D, M, 2).vuong(A, C, B).vuong(B, D, A).vuong(M, C, O)
    .diem('A:200 B:-20 O:-90 M:60 C:150 D:20').xong()
}
