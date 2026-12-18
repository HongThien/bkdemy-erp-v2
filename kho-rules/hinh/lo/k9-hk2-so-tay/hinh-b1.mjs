// Hình vẽ bằng code — Sổ tay Hình học kì 2 Toán 9, Phần 3 (Mô hình B), nhóm b1: Bài toán B1, B2, B3.
// Mỗi ##VD một hình riêng (id = <mã bài toán>-c<số thứ tự ##VD trong bài toán>). Luật hình: spec-so-tay-kien-thuc.md §4.
// Mỗi bài toán có khối kiem(…) thử bằng số mọi điều phải chứng minh — sai dữ kiện là dừng.
import { XANH, DO, giua, doiXung, cat, chan, vuongGoc, thangHang, kiem, ve, vien } from '../../../../scripts/so-tay/ve-hinh.mjs'

const dai = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1])
const bang = (x, y, e = 1e-9) => Math.abs(x - y) < e
const song = (a, b, c, d) => bang((b[0] - a[0]) * (d[1] - c[1]), (b[1] - a[1]) * (d[0] - c[0]))
// Góc pqr (độ).
const goc = (p, q, r) => {
  const u = [p[0] - q[0], p[1] - q[1]], v = [r[0] - q[0], r[1] - q[1]]
  return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180 / Math.PI
}
// Tâm đường tròn qua ba điểm.
const tam3 = (a, b, c) => {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]))
  const sa = a[0] ** 2 + a[1] ** 2, sb = b[0] ** 2 + b[1] ** 2, sc = c[0] ** 2 + c[1] ** 2
  return [(sa * (b[1] - c[1]) + sb * (c[1] - a[1]) + sc * (a[1] - b[1])) / d, (sa * (c[0] - b[0]) + sb * (a[0] - c[0]) + sc * (b[0] - a[0])) / d]
}
const dongTron = (a, b, c, d) => { const z = tam3(a, b, c); return bang(dai(z, a), dai(z, d), 1e-7) }
const dg = (x) => x * Math.PI / 180
const tren = (t) => [Math.cos(dg(t)), Math.sin(dg(t))]
// Khung chứa trọn đường tròn tâm z bán kính r.
const khung = (z, r) => vien(z, r)

// Bộ điểm chung của mô hình B: (O;1) đường kính AB, dây CD ⊥ AB tại H (hoành độ h), E trên cung nhỏ BC (góc t độ), K = AE ∩ CD.
function mohinh(h, t) {
  const O = [0, 0], A = [-1, 0], B = [1, 0], s = Math.sqrt(1 - h * h)
  const H = [h, 0], C = [h, s], D = [h, -s], E = tren(t), K = cat(A, E, C, D)
  return { O, A, B, H, C, D, E, K }
}
const HB = {}

// ═════════ B1 — chuỗi gốc ═════════
{
  const { O, A, B, H, C, D, E, K } = mohinh(-0.4, 32)
  const goiY = (P, o = {}) => ve(P, { them: vien(O, 1), ...o }).tron(O, 1)
  const nen = (P, o) => goiY(P, o).dam(A, B).dam(C, D).doan(A, E)
  // thử bằng số
  const zKB = giua(K, B)
  kiem(dongTron(H, K, E, B) && vuongGoc(K, H, B) && vuongGoc(K, E, B), 'b1 c1 HKEB nội tiếp')
  kiem(bang(dai(A, K) * dai(A, E), dai(A, H) * dai(A, B)) && bang(dai(A, H) * dai(A, B), dai(A, C) ** 2), 'b1 c2 AK·AE = AH·AB = AC²')
  kiem(bang(goc(C, E, A), goc(A, E, D), 1e-7), 'b1 c3 EA phân giác CED')
  const Z = tam3(C, K, E), L = doiXung(C, Z)
  kiem(bang(goc(C, L, K), goc(A, C, K), 1e-7) && bang(goc(C, K, L), 90, 1e-7) && bang(goc(A, C, K) + goc(K, C, L), 90, 1e-7), 'b1 c4 ∠CLK = ∠ACK, AC ⊥ CL')
  kiem(bang(goc(A, C, K), goc(A, E, C), 1e-7) && bang(dai(A, C) / dai(A, E), dai(A, K) / dai(A, C)), 'b1 c4 △ACK ∽ △AEC')
  kiem(Math.abs((Z[0] - C[0]) * (A[0] - C[0]) + (Z[1] - C[1]) * (A[1] - C[1])) < 1e-9, 'b1 c4 AC ⊥ ZC (tiếp tuyến của (CKE))')

  HB['b1-c1'] = nen({ O, A, B, C, D, H, E, K }, { them: vien(O, 1) })
    .doan(E, B).tronNet(zKB, dai(K, B) / 2).vuong(H, K, B, DO, 8).vuong(E, K, B, DO, 8)
    .diem('A:180 B:0 C:100 D:260 H:-70 O:-110 K!:140 E!:60').xong()
  // (lưu ý: H, B tên đỏ thêm ở bên dưới bằng ten() nếu bộ giải đặt trùng; ở đây H và B đã có trong nhãn thường)

  HB['b1-c2'] = nen({ O, A, B, C, D, H, E, K }, { them: vien(O, 1) })
    .doan(E, B).doan(C, B).do(A, C).vuong(H, K, A, DO, 8).vuong(E, A, B, DO, 8).vuong(C, A, B, DO, 8)
    .diem('A:180 B:0 C:100 D:260 H:-70 O:-110 K:140 E:60').xong()

  HB['b1-c3'] = nen({ O, A, B, C, D, H, E, K }, { them: vien(O, 1) })
    .doan(E, C).doan(E, D).do(A, E).net(A, C).net(A, D).gach(A, C, 2, DO).gach(A, D, 2, DO)
    .goc(E, C, A, 1, DO, 22).goc(E, A, D, 1, DO, 22)
    .diem('A:180 B:0 C:100 D:260 H:-70 O:-110 K:140 E:60').xong()

  HB['b1-c4'] = nen({ O, A, B, C, D, H, E, K, L }, { them: [...vien(O, 1), ...khung(Z, dai(Z, C))] })
    .doan(E, C).do(A, C).tronNet(Z, dai(Z, C)).net(C, L).net(L, K).vuong(K, C, L, DO, 7)
    .goc(C, A, K, 1, DO, 17).goc(E, C, K, 1, DO, 20).goc(L, C, K, 1, DO, 20)
    .diem('A:180 B:0 C:100 D:260 H:-70 O:-110 K:-110 E:20 L:60').xong()
}
{
  const { O, A, B, H, C, D, E, K } = mohinh(-0.5, 40)
  const HC = dai(H, C)
  kiem(bang(dai(A, K) * dai(A, E), 1) && bang(goc(C, B, D), 60, 1e-7), 'b1 c5 AK·AE = R², CBD = 60°')
  // c6: △BCD đều, ED = EB + EC, X ∈ ED, EX = EC
  kiem(bang(dai(B, C), dai(C, D)) && bang(dai(B, D), dai(C, D)), 'b1 c6 △BCD đều')
  kiem(bang(dai(E, D), dai(E, B) + dai(E, C)), 'b1 c6 ED = EB + EC')
  const X = giua(E, D, dai(E, C) / dai(E, D))
  kiem(bang(dai(X, D), dai(E, B)) && bang(goc(E, C, X), 60, 1e-7), 'b1 c6 XD = EB, △ECX đều')
  for (const t of [5, 20, 40, 60, 80, 100, 115]) { const e = tren(t); if (dai(e, B) + dai(e, C) + dai(e, D) > 4 + 1e-9) throw new Error('b1 c6 vượt 4R') }
  const eMax = doiXung(D, O)
  kiem(bang(dai(eMax, B) + dai(eMax, C) + dai(eMax, D), 4) && bang(goc(B, O, eMax), goc(eMax, O, C)), 'b1 c6 E đối xứng D qua O: tổng = 4R, E chính giữa cung BC')
  void HC

  HB['b1-c5'] = ve({ O, A, B, C, D, H, E, K }, { them: vien(O, 1) }).tron(O, 1)
    .dam(A, B).dam(C, D).doan(A, E).do(A, E).doan(B, C).do(B, C).do(B, D)
    .net(O, C).net(A, C).gach(O, H).gach(H, A).gach(C, O, 2, DO).gach(C, A, 2, DO).vuong(H, K, A, XANH, 8)
    .goc(B, C, D, 1, DO, 20)
    .diem('A:180 B:0 C:100 D:260 H:-70 O:-110 K:140 E:60').xong()

  HB['b1-c6'] = ve({ O, A, B, C, D, H, E, K, X }, { them: vien(O, 1) }).tron(O, 1)
    .dam(A, B).dam(C, D).dam(B, C).dam(B, D).doan(E, B).doan(E, C).do(E, D).net(C, X)
    .gach(E, C, 1, DO).gach(E, X, 1, DO).goc(B, C, D, 1, XANH, 16).goc(E, C, X, 1, DO, 17)
    .diem('A:180 B:0 C:100 D:260 H:-70 O:-110 E:60 X:-20').xong()
}

// ═════════ B2 — trực tâm ẩn ═════════
{
  const { O, A, B, H, C, D, E, K } = mohinh(-0.4, 85)
  const P = cat(B, E, C, D), Q = cat(A, P, B, K), I = giua(K, P)
  const F = doiXung(B, H)
  // thử bằng số
  kiem(dongTron(A, H, E, P) && bang(dai(H, A) * dai(H, B), dai(H, K) * dai(H, P)), 'b2 c1 AHEP nội tiếp, HA·HB = HK·HP')
  kiem(Math.abs((B[0] - K[0]) * (P[0] - A[0]) + (B[1] - K[1]) * (P[1] - A[1])) < 1e-9 && thangHang(A, Q, P) && thangHang(B, K, Q), 'b2 c2 BK ⊥ AP')
  kiem(bang(dai(O, Q), 1) && bang(dai(P, Q) * dai(P, A), dai(P, E) * dai(P, B)), 'b2 c3 Q ∈ (O), PQ·PA = PE·PB')
  kiem(bang(goc(E, H, K), goc(K, H, Q), 1e-7), 'b2 c4 HK phân giác EHQ')
  kiem(bang(goc(K, A, C), goc(K, D, E), 1e-7) && bang(goc(H, F, K), goc(H, P, A), 1e-7) && bang(goc(O, E, A), goc(O, A, E), 1e-7), 'b2 c7, c8, c9 các cặp góc')
  kiem(vuongGoc(I, E, O) && vuongGoc(I, Q, O) && bang(dai(I, E), dai(I, K)) && bang(dai(I, Q), dai(I, P)), 'b2 c5 IE, IQ tiếp tuyến')
  kiem(bang(dai(K, C) * dai(P, D), dai(K, D) * dai(P, C)) && bang(dai(H, C) ** 2, dai(H, K) * dai(H, P)) && bang(goc(H, A, C), goc(H, C, B), 1e-7) && bang(dai(K, C) * dai(P, D), dai(H, C) * (dai(H, P) - dai(H, K))), 'b2 c6 KC·PD = KD·PC, HC² = HK·HP')
  kiem(bang(dai(K, A) * dai(K, E), dai(K, C) * dai(K, D)) && bang(dai(K, C) * dai(K, D), dai(H, C) ** 2 - dai(H, K) ** 2), 'b2 c7 KA·KE = HC² − HK²')
  for (const t of [-60, -20, 5, 40, 100]) { const e = tren(t), k = cat(A, e, C, D); kiem(dai(k, A) * dai(k, e) < dai(H, C) ** 2 - 1e-9, 'b2 c7 KA·KE < HC² khi E ≠ B, t=' + t) }
  kiem(bang(dai(H, A) * dai(H, B), dai(H, C) ** 2), 'b2 c7 E ≡ B: KA·KE = HA·HB = HC²')
  // c8: (AKP) luôn qua F = đối xứng của B qua H, tâm trên đường trung trực của AF (x = hoành độ trung điểm AF)
  for (const t of [20, 45, 70, 85, 100]) {
    const e = tren(t), k = cat(A, e, C, D), p = cat(B, e, C, D), z = tam3(A, k, p)
    kiem(dongTron(A, k, p, F) && bang(z[0], giua(A, F)[0], 1e-7), 'b2 c8 (AKP) qua F, tâm trên trung trực AF, t=' + t)
  }
  // c9: tiếp tuyến tại E cắt CD tại X: XE = XK (và X trùng I)
  const X = cat(E, [E[0] - E[1], E[1] + E[0]], C, D)
  kiem(bang(dai(X, E), dai(X, K)) && bang(dai(X, I), 0, 1e-9), 'b2 c9 XE = XK')
  // c10: C, D, P cố định, (O) thay đổi qua C, D: K cố định
  {
    const s = C[1], Pc = [C[0], 1.55]
    const Kref = []
    for (const u of [0, 0.35, -0.7, 1.4]) {
      const Oc = [u, 0], r = Math.hypot(C[0] - u, s), Bc = [u + r, 0], Ac = [u - r, 0]
      const d = [Pc[0] - Bc[0], Pc[1] - Bc[1]], tt = -2 * ((Bc[0] - Oc[0]) * d[0] + (Bc[1] - Oc[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2)
      const Ec = [Bc[0] + tt * d[0], Bc[1] + tt * d[1]], Kc = cat(Ac, Ec, C, D)
      Kref.push(Kc[1])
      kiem(bang(dai(Kc, C) * dai(Pc, D), dai(Kc, D) * dai(Pc, C), 1e-7), 'b2 c10 KC·PD = KD·PC, u=' + u)
    }
    kiem(Kref.every((y) => bang(y, Kref[0], 1e-7)), 'b2 c10 K cố định')
  }

  const them = vien(O, 1)
  const goiY = (P_, th = them) => ve(P_, { them: th }).tron(O, 1)
  const co = (P_, th) => goiY(P_, th).dam(A, B).doan(C, D)
  const T = 'A:180 B:0 C:110 D:260 H:-60 O:-110 K:140 E:50 P:90 Q:200 I:20'

  const tamAP = giua(A, P)
  HB['b2-c1'] = co({ O, A, B, C, D, H, E, K, P }, [...them, ...vien(tamAP, dai(A, P) / 2)])
    .doan(C, P).doan(A, E).doan(E, P).doan(B, E).doan(A, P).tronNet(tamAP, dai(A, P) / 2)
    .vuong(H, A, P, DO, 8).vuong(E, A, P, DO, 8).do(H, K).do(H, P)
    .diem('A:180 B:0 C:110 D:260 H!:-60 O:-110 K:140 E!:50 P!:90').xong()

  HB['b2-c2'] = co({ O, A, B, C, D, H, E, K, P, Q }, them)
    .doan(C, P).doan(A, E).doan(E, P).doan(B, E).doan(A, P).doan(H, P).do(B, Q)
    .vuong(E, A, P, XANH, 8).vuong(H, A, P, XANH, 8).vuong(Q, B, P, DO, 8)
    .diem('A:180 B:0 C:110 D:260 H:-60 O:-110 K!:140 E:50 P:90 Q:200').xong()

  HB['b2-c3'] = co({ O, A, B, C, D, H, E, K, P, Q }, them)
    .doan(C, P).doan(E, P).doan(B, E).doan(A, P).doan(B, Q).do(P, Q).do(P, E).vuong(Q, B, A, DO, 8)
    .diem('A:180 B:0 C:110 D:260 H:-60 O:-110 K:140 E!:50 P:90 Q!:200').xong()

  HB['b2-c4'] = co({ O, A, B, C, D, H, E, K, P, Q }, them)
    .doan(C, P).doan(A, E).doan(E, P).doan(B, E).doan(A, P).doan(B, Q).doan(H, E).doan(H, Q)
    .do(H, K).goc(H, E, K, 1, DO, 18).goc(H, K, Q, 1, DO, 18)
    .diem('A:180 B:0 C:110 D:260 H:-60 O:-110 K!:140 E:50 P:90 Q:200').xong()

  HB['b2-c5'] = co({ O, A, B, C, D, H, E, K, P, Q, I }, them)
    .doan(C, P).doan(A, E).doan(E, P).doan(B, E).doan(A, P).doan(B, Q).doan(O, E).doan(O, Q)
    .do(I, E).do(I, Q).vuong(E, I, O, DO, 8).vuong(Q, I, O, DO, 8)
    .gach(I, E, 2, DO).gach(I, Q, 2, DO).gach(I, K, 2, DO).gach(I, P, 2, DO)
    .diem('A:180 B:0 C:110 D:260 H:-60 O:-110 K:-30 E:50 P:90 Q:200 I:10').xong()

  HB['b2-c6'] = co({ O, A, B, C, D, H, E, K, P }, them)
    .doan(C, P).doan(E, P).doan(B, E).doan(A, E).net(A, C).net(C, B).do(P, D).gach(H, C, 1).gach(H, D, 1)
    .goc(A, C, H, 1, XANH, 18).goc(C, H, B, 1, XANH, 22).vuong(E, K, P, XANH, 8).vuong(H, C, B, XANH, 7)
    .diem('A:180 B:0 C!:110 D!:260 H:-60 O:-110 K!:140 E:50 P!:90').xong()

  HB['b2-c7'] = co({ O, A, B, C, D, H, E, K }, them)
    .doan(A, E).net(A, C).net(D, E).do(K, A).do(K, E).gach(H, C).gach(H, D).goc(A, C, K, 1, XANH, 18).goc(D, K, E, 1, XANH, 22)
    .diem('A!:180 B:0 C:110 D:260 H:-60 O:-110 K!:140 E!:50').xong()

  const Z = tam3(A, K, P), rZ = dai(Z, A)
  const tr = [(A[0] + F[0]) / 2, Z[1] + 1.6], tr2 = [(A[0] + F[0]) / 2, Z[1] - 1.6]
  HB['b2-c8'] = ve({ O, A, B, C, D, H, E, K, P, F, Z }, { them: [...them, ...khung(Z, rZ)] }).tron(O, 1)
    .dam(A, B).doan(C, P).doan(D, H).doan(A, E).doan(B, E).doan(A, P).doan(P, E)
    .tronNet(Z, rZ).net(F, B).net(F, K).net(tr, tr2).gach(H, B).gach(H, F, 1, DO).do(F, A)
    .diem('A:150 B:0 C:110 D:260 H:-50 O:-110 K:30 E:50 P:90 F!:200 Z!:-20').xong()

  HB['b2-c9'] = ve({ O, A, B, C, D, H, E, K, P, X }, { them }).tron(O, 1)
    .dam(A, B).doan(C, X).doan(D, H).doan(A, E).doan(B, E).doan(E, P).net(O, E).vuong(E, X, O, DO, 7).do(X, E).do(X, K)
    .gach(X, E, 2, DO).gach(X, K, 2, DO).goc(E, X, K, 1, DO, 16).goc(K, X, E, 1, DO, 16)
    .diem('A:180 B:0 C:110 D:260 H:-60 O:-110 K:-30 E:30 X:100').xong()

  HB['b2-c10'] = co({ O, A, B, C, D, H, E, K, P }, them)
    .doan(C, P).doan(B, E).doan(E, P).do(A, E).gach(C, K).gach(K, D, 2)
    .diem('A:180 B:0 C!:110 D!:260 H:-60 O:-110 K!:140 E:50 P!:90').xong()
}

// ═════════ B3 — hạ vuông góc từ C ═════════
{
  const { O, A, B, H, C, D, E, K } = mohinh(0.3, 55)
  const N = chan(C, A, E), S = cat(C, N, H, E), P = cat(B, E, C, D)
  const tAC = giua(A, C)
  kiem(dongTron(A, H, N, C) && vuongGoc(A, H, C) && vuongGoc(A, N, C), 'b3 c1 AHNC nội tiếp')
  kiem(bang(goc(N, C, H), goc(E, C, B), 1e-7), 'b3 c1 ∠NCH = ∠ECB')
  kiem(song(C, S, B, E) && bang(dai(H, S) / dai(H, E), dai(H, C) / dai(H, P)) && song(K, S, C, E), 'b3 c2 CS ∥ BE, KS ∥ CE')
  const M = chan(D, A, C), L = chan(D, B, C)
  kiem(thangHang(M, H, L) && vuongGoc(M, C, L) && bang(dai(M, H), dai(L, H)), 'b3 c3 ML qua H')

  const them = vien(O, 1)
  const co = (P_, th = them) => ve(P_, { them: th }).tron(O, 1).dam(A, B).dam(C, D)
  const T = 'A:180 B:0 C:100 D:260 H:-60 O:-110 K:150 E:50'
  HB['b3-c1'] = co({ O, A, B, C, D, H, E, K, N }, [...them, ...khung(tAC, dai(A, C) / 2)])
    .doan(A, E).doan(C, N).doan(A, C).doan(C, E).doan(C, B).doan(H, N).tronNet(tAC, dai(A, C) / 2)
    .vuong(H, A, C, XANH, 8).vuong(N, A, C, XANH, 8).goc(C, N, H, 1, DO, 17).goc(C, E, B, 1, DO, 17)
    .diem('A:180 B:0 C:100 D:260 H!:-60 O:-110 K:150 E:50 N!:130').xong()

  HB['b3-c2'] = co({ O, A, B, C, D, H, E, K, N, S, P }, them)
    .doan(C, P).doan(A, E).doan(B, E).doan(C, N).doan(H, E).doan(C, S).net(E, P).do(K, S).do(C, E)
    .diem('A:180 B:0 C!:100 D:260 H:-60 O:-110 K!:150 E!:50 N:130 S!:20 P:90').xong()

  HB['b3-c3'] = co({ O, A, B, C, D, H, M, L }, them)
    .doan(A, C).doan(B, C).doan(D, M).doan(D, L).doan(C, M).doan(C, L).do(M, L)
    .vuong(M, D, C, XANH, 8).vuong(L, D, C, XANH, 8).vuong(C, M, L, XANH, 8)
    .diem('A:180 B:0 C:100 D:260 H!:-60 O:-110 M:200 L:-20').xong()
  void T
}

export const HINH_B1 = HB
