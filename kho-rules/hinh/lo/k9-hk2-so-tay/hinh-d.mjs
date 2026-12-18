// Hình vẽ bằng code cho SỔ TAY HÌNH HỌC KÌ 2 — TOÁN 9, MÔ HÌNH D (Hai tiếp tuyến + đường kính qua một tiếp điểm): bài toán D1 (15 câu) và D2 (6 câu).
// Mỗi câu một hình riêng, id = <mã bài toán chữ thường>-c<số thứ tự ##VD>. Điều phải chứng minh tô ĐỎ; đường kẻ thêm nét đứt đỏ; phần đề câu không dùng vẽ nhạt.
// Toạ độ tính từ giả thiết; mỗi bài toán có khối kiem(…) thử bằng số mọi điều phải chứng minh (sai là throw).
import { XANH, DO, giua, doiXung, chan, cat, vuongGoc, thangHang, kiem, ve, vien, keo } from '../../../../scripts/so-tay/ve-hinh.mjs'

export const HINH_D = {}

const dai = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1])
const bang = (x, y) => Math.abs(x - y) < 1e-9 * Math.max(1, Math.abs(x), Math.abs(y))
const songSong = (a, b, c, d) => bang((b[0] - a[0]) * (d[1] - c[1]), (b[1] - a[1]) * (d[0] - c[0]))
const vgoc = (a, b, c, d) => Math.abs((b[0] - a[0]) * (d[0] - c[0]) + (b[1] - a[1]) * (d[1] - c[1])) < 1e-9   // đường thẳng ab ⊥ cd
const goc = (p, q, r) => { const u = [p[0] - q[0], p[1] - q[1]], v = [r[0] - q[0], r[1] - q[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) }
const tam3 = (p, q, r) => {
  const d = 2 * (p[0] * (q[1] - r[1]) + q[0] * (r[1] - p[1]) + r[0] * (p[1] - q[1])), f = (a) => a[0] * a[0] + a[1] * a[1]
  return [(f(p) * (q[1] - r[1]) + f(q) * (r[1] - p[1]) + f(r) * (p[1] - q[1])) / d, (f(p) * (r[0] - q[0]) + f(q) * (p[0] - r[0]) + f(r) * (q[0] - p[0])) / d]
}
const cungTron = (p, q, r, s) => { const t = tam3(p, q, r); return bang(dai(t, p), dai(t, s)) }
// Giao của đường thẳng pq với đường tròn (o, r) — lấy giao điểm xa điểm `loai` hơn.
const giaoTron = (p, q, o, r, loai) => {
  const d = [q[0] - p[0], q[1] - p[1]], f = [p[0] - o[0], p[1] - o[1]]
  const a = d[0] * d[0] + d[1] * d[1], b = 2 * (f[0] * d[0] + f[1] * d[1]), c = f[0] * f[0] + f[1] * f[1] - r * r
  const dl = Math.sqrt(b * b - 4 * a * c)
  const ts = [(-b - dl) / (2 * a), (-b + dl) / (2 * a)].map((t) => [p[0] + d[0] * t, p[1] + d[1] * t])
  return dai(ts[0], loai) > dai(ts[1], loai) ? ts[0] : ts[1]
}
// Chọn điểm cho hình: 'A B Ik=I' — `khoá=tên hiển thị` khi cùng một chữ dùng cho hai điểm khác nhau trong cả bài toán.
const sub = (PT, ks) => Object.fromEntries(ks.split(' ').map((k) => { const [a, b] = k.split('='); return [b || a, PT[a]] }))

// ═════════ Bài toán D1 — M ngoài (O), tiếp tuyến MA, MB, đường kính BD, E = MD ∩ (O), H = MO ∩ AB ═════════
{
  const O = [0, 0], B = [-1, 0], D = [1, 0], M = [-1, 1.3]
  const H = chan(B, O, M), A = doiXung(B, H), E = giaoTron(M, D, O, 1, D)
  const K = chan(A, B, D), I = cat(M, D, A, K), N = cat(A, D, O, [0, 1])
  const X = giaoTron(E, H, O, 1, E)
  const Pt = [M[0] / dai(O, M), M[1] / dai(O, M)]                                          // P = tia OM ∩ (O)
  const S = keo(B, A, 0.5), L = chan(S, M, B), Y = giua(S, L)
  const F = cat(B, E, M, O), G = chan(F, B, D)
  const J = cat(M, D, A, B), T = giua(E, B), Q = cat(O, T, A, B)
  const pv = [-(D[1] - M[1]), D[0] - M[0]], U = cat(J, [J[0] + pv[0], J[1] + pv[1]], B, D)
  const W = giua(M, H), Z = giaoTron(B, W, O, 1, B)
  const V = [A[0], -A[1]], Ik = chan(V, D, H), Ck = chan(K, D, A), Yd = cat(D, H, B, W)
  const Sm = giua(M, O), tam = tam3(H, E, D), tamF = giua(B, F), tamJ = giua(F, J)
  const PT = { O, B, D, M, H, A, E, K, I, N, X, P: Pt, S, L, Y, F, G, J, T, Q, U, W, Z, V, Ik, Ck, Yd, Sm }
  const g = (a, b, c) => goc(a, b, c)

  // ── kiểm bằng số: mọi điều phải chứng minh + các bước trung gian trong lời giải ──
  kiem(cungTron(M, A, O, B) && bang(dai(Sm, A), dai(Sm, B)), 'd1 c1 MAOB nội tiếp')
  kiem(songSong(O, M, A, D) && vgoc(O, M, A, B), 'd1 c1 OM ∥ AD, OM ⊥ AB')
  kiem(bang(dai(M, B) ** 2, dai(M, E) * dai(M, D)) && bang(dai(M, B) ** 2, dai(M, H) * dai(M, O)), 'd1 c2 MB² = ME·MD = MH·MO')
  kiem(cungTron(H, E, D, O) && vuongGoc(B, E, D) && bang(g(M, H, E), g(M, D, O)), 'd1 c2 HEDO nội tiếp')
  kiem(bang(g(M, B, E), g(B, D, E)) && bang(dai(D, K) ** 2, dai(D, Ck) * dai(D, A)) && bang(dai(D, Ck) / dai(D, H), dai(D, Ik) / dai(D, A)) && vuongGoc(D, Ik, Ck), 'd1 c10 ∠MBE = ∠BDE; c15 DC·DA = DI·DH, ∠DIC = 90°')
  kiem(bang(g(M, H, E), g(O, D, E)) && bang(g(H, D, O), g(H, B, E)), 'd1 c3 ∠MHE = ∠ODE, ∠HDO = ∠HBE')
  kiem(bang(g(H, D, O), g(O, M, D)) && bang(g(O, M, D), g(A, D, M)) && bang(g(A, D, E), g(A, B, E)), 'd1 c3 bước trung gian')
  kiem(vgoc(A, K, B, D) && bang(dai(A, K) * dai(O, A), dai(M, A) * dai(K, D)), 'd1 c4 AK·OA = MA·KD')
  kiem(bang(g(A, D, K), g(M, O, B)), 'd1 c4 ∠ADK = ∠MOB')
  kiem(bang(dai(A, I), dai(I, K)) && thangHang(A, I, K), 'd1 c5 I trung điểm AK')
  kiem(songSong(H, I, B, D) && vgoc(H, I, M, B), 'd1 c6 HI ∥ BD, HI ⊥ MB')
  kiem(vgoc(O, N, B, D) && thangHang(A, D, N) && bang(M[0] + D[0], N[0] + O[0]) && bang(M[1] + D[1], N[1] + O[1]), 'd1 c7 MNDO hình bình hành')
  kiem(thangHang(E, H, X) && thangHang(A, O, X), 'd1 c8 A, O, X thẳng hàng')
  kiem(bang(g(B, X, E), g(O, D, E)) && songSong(X, B, O, H), 'd1 c8 bước trung gian')
  kiem(bang(dai(Pt, H) * dai(Pt, O), dai(Pt, M) * dai(O, H)), 'd1 c9 PH·PO = PM·OH')
  kiem(thangHang(A, B, S) && vgoc(S, L, M, B) && thangHang(B, E, Y), 'd1 c10 BE qua trung điểm SL')
  kiem(bang(g(L, B, Y), g(B, D, M)) && bang(g(M, B, E), g(B, D, M)), 'd1 c10 bước trung gian')
  kiem(cungTron(B, G, F, H) && bang(g(B, H, G), g(B, F, G)) && vuongGoc(G, H, D), 'd1 c11 ∠BHG = ∠BFG, HG ⊥ HD')
  kiem(bang(g(H, G, F), g(H, B, F)) && bang(g(H, B, E), g(H, D, G)), 'd1 c11 bước trung gian')
  kiem(songSong(O, T, E, D) && bang(dai(Q, J), dai(Q, B)) && thangHang(J, Q, B), 'd1 c12 OT ∥ ED, Q trung điểm JB')
  kiem(thangHang(F, Q, U) && bang(dai(Q, F), dai(Q, U)), 'd1 c13 F, Q, U thẳng hàng')
  kiem(cungTron(F, E, H, J) && bang(g(E, H, J), g(D, B, E)) && songSong(F, J, B, D), 'd1 c13 bước trung gian')
  kiem(vgoc(D, H, B, Z), 'd1 c14 DH ⊥ BZ')
  kiem(bang(dai(A, D), 2 * dai(O, H)) && bang(g(A, D, H), g(H, B, W)), 'd1 c14 bước trung gian')
  kiem(thangHang(Ck, Ik, V), 'd1 c15 C, I, V thẳng hàng')
  kiem(bang(dai(D, K) ** 2, dai(D, Ik) * dai(D, H)) && bang(g(D, K, Ik), g(D, V, Ik)) && bang(g(D, K, Ik), g(D, H, K)) && cungTron(Ck, A, H, Ik), 'd1 c15 bước trung gian')

  // ── khung: các đoạn của giả thiết; câu không dùng thì vẽ nhạt ──
  const DOAN = { MA: [M, A], MB: [M, B], BD: [B, D], MD: [M, D], MO: [M, O], AB: [A, B] }
  const nen = (ks, dung, them = []) => {
    const b = ve(sub(PT, ks), { them: [...vien(O, 1), ...them], rong: 300, cao: 300 }).tron(O, 1)
    for (const k of Object.keys(DOAN)) (dung.includes(k) ? b.doan : b.nhat).call(b, ...DOAN[k])
    return b
  }
  const TT = 'MA MB BD MD MO AB'.split(' ')

  // c1: MAOB nội tiếp (đường tròn tâm S đường kính MO), OM ∥ AD
  HINH_D['d1-c1'] = nen('O B D M H A Sm=S', ['MA', 'MB', 'AB', 'BD'], vien(Sm, dai(M, O) / 2))
    .tronNet(Sm, dai(M, O) / 2).doan(O, A).doan(O, B).do(M, O).do(A, D).vuong(A, M, O).vuong(B, M, O).vuong(H, M, A)
    .diem('A:60 B:200 D:-20 M:130 O:-90 H:200 S:100').xong()

  // c2: MB² = ME·MD = MH·MO, HEDO nội tiếp (đường tròn qua H, E, D, O: nét đứt đỏ)
  HINH_D['d1-c2'] = nen('O B D M H A E', ['MB', 'BD', 'MD', 'MO', 'AB'], vien(tam, dai(tam, D)))
    .tronNet(tam, dai(tam, D)).doan(O, B).net(B, E).do(H, E).vuong(H, M, A).vuong(B, M, O).vuong(E, B, D, DO, 7)
    .diem('A:60 B:200 D:-20 M:130 O:-90 H:200 E:100').xong()

  // c3: ∠MHE = ∠ODE, ∠HDO = ∠HBE
  HINH_D['d1-c3'] = nen('O B D M H A E', ['MB', 'BD', 'MD', 'MO', 'AB'])
    .net(H, E).net(H, D).net(B, E).goc(H, M, E, 1, DO, 14).goc(D, O, E, 1, DO, 20).goc(D, H, O, 2, DO, 16).goc(B, H, E, 2, DO, 18)
    .diem('A:60 B:200 D:-20 M:130 O:-90 H:230 E:90').xong()

  // c4: AK ⊥ BD, AK·OA = MA·KD
  HINH_D['d1-c4'] = nen('O B D M H A K', ['MA', 'MB', 'BD', 'MO'])
    .doan(O, A).net(A, D).do(A, K).do(K, D).vuong(K, A, D).vuong(B, M, D)
    .diem('A:80 B:200 D:-20 M:130 O:-90 K:-110').xong()

  // c5: I = MD ∩ AK trung điểm AK
  HINH_D['d1-c5'] = nen('O B D M A K I', ['MB', 'BD', 'MD'])
    .doan(M, A).doan(A, K).do(A, K).gach(A, I, 1, DO).gach(I, K, 1, DO).vuong(K, A, D).vuong(B, M, D)
    .diem('A:80 B:200 D:-20 M:130 O:-90 K:-100 I!:150').xong()

  // c6: HI ⊥ MB
  HINH_D['d1-c6'] = nen('O B D M H A K I', TT)
    .doan(A, K).do(H, I).gach(A, H, 1).gach(H, B, 1).gach(A, I, 2).gach(I, K, 2).vuong(B, M, D).vuong(H, M, A)
    .diem('A:80 B:200 D:-20 M:130 O:-90 K:-100 I:60 H:200').xong()

  // c7: N ∈ AD, ON ⊥ BD; MNDO hình bình hành
  HINH_D['d1-c7'] = nen('O B D M H A N', ['MA', 'MB', 'BD', 'MO'])
    .doan(D, N).net(O, N).do(M, N).do(N, D).do(D, O).do(O, M).gach(M, N, 1, DO).gach(O, D, 1, DO).vuong(O, N, D, DO, 8).vuong(B, M, D)
    .diem('A:-30 B:200 D:-20 M:130 O:-90 N:70').xong()

  // c8: A, O, X thẳng hàng
  HINH_D['d1-c8'] = nen('O B D M H A E X', ['MB', 'BD', 'MD', 'MO', 'AB'])
    .net(E, X).net(B, X).do(A, X).goc(H, M, E, 1, DO, 14).goc(H, O, X, 1, DO, 14).vuong(H, M, B)
    .diem('A:60 B:200 D:-20 M:130 O:-70 H:200 E:100 X!:-60').xong()

  // c9: PH·PO = PM·OH
  HINH_D['d1-c9'] = nen('O B D M H A P', ['MB', 'MO', 'AB'])
    .doan(O, B).do(H, Pt).do(Pt, M).do(O, H).vuong(H, M, B)
    .diem('A:60 B:200 D:-20 M:130 O:-90 H:230 P!:60').xong()

  // c10: BE đi qua trung điểm Y của SL
  HINH_D['d1-c10'] = nen('O B D M A E S L Y', ['MB', 'BD', 'MD'])
    .doan(B, S).doan(M, L).doan(S, L).do(B, Y).gach(S, Y, 1, DO).gach(Y, L, 1, DO).vuong(L, S, B).vuong(B, M, D)
    .diem('A:-30 B:200 D:-20 M:180 O:-90 E:-60 S:30 L:150 Y!:90').xong()

  // c11: BE ∩ MO = F, G hình chiếu của F trên BD
  HINH_D['d1-c11'] = nen('O B D M H A E F G', ['MB', 'BD', 'MD', 'MO', 'AB'])
    .doan(B, E).net(F, G).net(G, H).do(H, D).tronNet(tamF, dai(tamF, B)).goc(B, H, G, 1, DO, 14).goc(B, F, G, 1, DO, 14).vuong(G, F, B).vuong(H, G, D, DO, 8)
    .diem('A:60 B:200 D:-20 M:130 O:-90 H:200 E:80 F:100 G:-90').xong()

  // c12: OT ∥ ED, Q trung điểm JB
  HINH_D['d1-c12'] = nen('O B D M H A E J T Q', ['MB', 'BD', 'MD', 'AB'])
    .doan(B, E).do(O, Q).gach(J, Q, 1, DO).gach(Q, B, 1, DO).gach(E, T, 2).gach(T, B, 2).vuong(E, B, D)
    .diem('A:60 B:200 D:-20 M:130 O:-90 E:100 J:60 T:130 Q:-60').xong()

  // c13: F, Q, U thẳng hàng
  HINH_D['d1-c13'] = nen('O B D M H A E F J Q U', ['MB', 'BD', 'MD', 'AB', 'MO'])
    .doan(B, E).doan(J, U).net(F, J).do(F, U).gach(B, Q, 1, DO).gach(Q, J, 1, DO).vuong(E, B, D).vuong(J, M, U)
    .diem('A:60 B:200 D:-20 M:130 O:-90 E:100 F:150 J:60 Q:-60 U:-60').xong()

  // c14: DH ⊥ BZ
  HINH_D['d1-c14'] = nen('O B D M H A W Z Yd=Y', ['MB', 'BD', 'MO', 'AB'])
    .net(A, D).net(O, A).net(B, W).do(B, Z).do(D, H).doan(M, A).vuong(Yd, B, D, DO, 8)
    .diem('A:60 B:200 D:-20 M:130 O:-90 H:200 W:110 Z:-60 Y:150').xong()

  // c15: C, I, V thẳng hàng
  HINH_D['d1-c15'] = nen('O B D H A K V Ik=I Ck=C', ['BD', 'AB'])
    .doan(A, V).doan(D, A).doan(D, H).net(K, Ck).net(V, Ik).do(V, Ck).vuong(K, A, D).vuong(Ik, V, D, DO, 8)
    .diem('A:80 B:200 D:-20 O:-90 H:200 K:-110 V:-90 I:150 C:60').xong()
}

// ═════════ Bài toán D2 — nửa đường tròn (O) đường kính AB, tiếp tuyến Ax, By, tiếp tuyến tại M cắt Ax, By tại C, D, MH ⊥ AB ═════════
{
  const O = [0, 0], A = [-1, 0], B = [1, 0], th = 62 * Math.PI / 180
  const M = [Math.cos(th), Math.sin(th)], C = [-1, (1 + M[0]) / M[1]], D = [1, (1 - M[0]) / M[1]], H = [M[0], 0]
  const P = cat(C, D, A, B), E = cat(A, M, B, [1, 1]), F = cat(B, M, A, [-1, 1]), I = cat(B, C, M, H)
  const Nm = giua(O, C), Qm = giua(O, D)
  const PT = { O, A, B, M, C, D, H, P, E, F, I, N: Nm, Q: Qm }
  const g = (a, b, c) => goc(a, b, c)

  kiem(cungTron(A, C, M, O) && bang(dai(Nm, A), dai(Nm, M)), 'd2 c1 ACMO nội tiếp')
  kiem(cungTron(B, D, M, O) && bang(dai(Qm, B), dai(Qm, M)), 'd2 c1 BDMO nội tiếp')
  kiem(vuongGoc(C, O, D) && bang(dai(A, C) * dai(B, D), 1), 'd2 c2 ∠COD = 90°, AC·BD = R²')
  kiem(bang(g(C, A, M), g(O, D, M)) && bang(g(C, A, M), g(C, O, M)), 'd2 c3 ∠CAM = ∠ODM')
  kiem(bang(dai(P, A) * dai(P, O), dai(P, C) * dai(P, M)), 'd2 c4 PA·PO = PC·PM')
  kiem(thangHang(E, F, P) && thangHang(F, E, P), 'd2 c5 E, F, P thẳng hàng')
  kiem(bang(dai(C, A), dai(C, F)) && bang(dai(D, B), dai(D, E)) && thangHang(A, C, F) && thangHang(B, D, E), 'd2 c5 C, D trung điểm AF, BE')
  kiem(bang(dai(I, M), dai(I, H)) && thangHang(M, I, H), 'd2 c6 I trung điểm MH')

  const nen = (ks, them = []) => ve(sub(PT, ks), { them: [[-1, 0], [1, 0], [0, 1], ...them], rong: 300, cao: 300 }).cung(O, 1, 0, 180).doan(A, B)

  // c1: ACMO, BDMO nội tiếp — hai đường tròn tâm N, Q (trung điểm OC, OD)
  HINH_D['d2-c1'] = nen('A B O M C D N Q', [...vien(Nm, dai(O, C) / 2), ...vien(Qm, dai(O, D) / 2)])
    .doan(A, C).doan(B, D).doan(C, D).doan(O, M).net(O, C).net(O, D).tronNet(Nm, dai(O, C) / 2).tronNet(Qm, dai(O, D) / 2)
    .vuong(A, C, O).vuong(M, C, O).vuong(M, D, O).vuong(B, D, O)
    .diem('A:200 B:-20 O:-90 M:60 C:150 D:20 N:120 Q:60').xong()

  // c2: ∠COD = 90°, AC·BD = R²
  HINH_D['d2-c2'] = nen('A B O M C D')
    .doan(A, C).do(A, C).doan(B, D).do(B, D).doan(C, D).doan(O, M).do(O, C).do(O, D).vuong(O, C, D, DO, 9).vuong(M, C, O)
    .gach(A, C, 1).gach(C, M, 1).gach(M, D, 2).gach(D, B, 2)
    .diem('A:200 B:-20 O:-90 M:60 C:150 D:20').xong()

  // c3: ∠CAM = ∠ODM
  HINH_D['d2-c3'] = nen('A B O M C D')
    .doan(A, C).doan(B, D).doan(C, D).doan(O, M).net(A, M).net(O, C).net(O, D).goc(A, C, M, 1, DO, 18).goc(D, O, M, 1, DO, 18).vuong(M, C, O)
    .diem('A:200 B:-20 O:-90 M:60 C:150 D:20').xong()

  // c4: P = CD ∩ AB, PA·PO = PC·PM
  HINH_D['d2-c4'] = nen('A B O M C D P')
    .doan(A, C).doan(B, D).doan(C, P).doan(B, P).doan(O, M).do(P, A).do(P, C).vuong(A, P, C).vuong(M, P, O)
    .diem('A:-90 B:-60 O:-90 M:60 C:150 D:20 P!:-60').xong()

  // c5: E = AM ∩ By, F = BM ∩ Ax, E, F, P thẳng hàng
  HINH_D['d2-c5'] = nen('A B O M C D P E F')
    .doan(A, F).doan(B, E).doan(C, P).doan(B, P).doan(A, E).doan(B, F).do(F, P).gach(A, C, 1).gach(C, F, 1).gach(B, D, 2).gach(D, E, 2).vuong(M, A, B, XANH, 6)
    .diem('A:200 B:-60 O:-90 M:60 C:150 D:-30 P!:-60 E!:30 F!:150').xong()

  // c6: I = BC ∩ MH trung điểm MH
  HINH_D['d2-c6'] = nen('A B O M C D H I')
    .doan(A, C).doan(B, D).doan(C, D).doan(B, C).doan(M, H).do(M, H).gach(M, I, 1, DO).gach(I, H, 1, DO).vuong(H, M, B)
    .diem('A:200 B:-20 O:-90 M:60 C:150 D:20 H:-90 I!:150').xong()
}
