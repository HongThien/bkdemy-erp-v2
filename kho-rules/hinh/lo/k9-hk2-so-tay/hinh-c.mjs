// Hình vẽ bằng code cho SỔ TAY HÌNH HỌC KÌ 2 — TOÁN 9, MÔ HÌNH C (hai tiếp tuyến và một cát tuyến): C1–C5.
// Mỗi ##VD một hình riêng, id `c<bài>-c<câu>` (khớp dòng [HÌNH: …] trong c.md). Bộ vẽ chung: scripts/so-tay/ve-hinh.mjs.
// Mỗi bài toán có khối kiem(…) thử bằng số MỌI điều phải chứng minh — sai là throw.
import { XANH, DO, giua, chan, cat, vuongGoc, thangHang, kiem, ve, vien } from '../../../../scripts/so-tay/ve-hinh.mjs'

const NHAT = '#9db4cc', LAM = '#cfe3f7', HONG = '#f9d5da'
const dai = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1])
const bang = (x, y, e = 1e-9) => Math.abs(x - y) < e
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], mul = (a, t) => [a[0] * t, a[1] * t]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1]
const songSong = (a, b, c, d) => bang((b[0] - a[0]) * (d[1] - c[1]), (b[1] - a[1]) * (d[0] - c[0]))
const goc = (p, q, r) => Math.acos(dot(sub(p, q), sub(r, q)) / dai(p, q) / dai(r, q))      // góc pqr (radian)
// Hai tiếp điểm kẻ từ M tới đường tròn (o, r): [trên, dưới].
function tiep(m, o, r) {
  const d = dai(m, o), x = o[0] + (m[0] - o[0]) * r * r / d / d, h = r * Math.sqrt(1 - r * r / d / d)
  const e = mul(sub(m, o), 1 / d), n = [-e[1], e[0]]
  const p = add([x, o[1] + (m[1] - o[1]) * r * r / d / d], mul(n, h)), q = add([x, o[1] + (m[1] - o[1]) * r * r / d / d], mul(n, -h))
  return p[1] >= q[1] ? [p, q] : [q, p]
}
// Giao điểm của tia p + t·u (u đơn vị) với đường tròn (o, r): [gần p, xa p].
function giaoTron(p, u, o, r) {
  const w = sub(p, o), b = 2 * dot(w, u), c = dot(w, w) - r * r, s = Math.sqrt(b * b - 4 * c)
  return [add(p, mul(u, (-b - s) / 2)), add(p, mul(u, (-b + s) / 2))]
}
// Tâm đường tròn qua ba điểm.
function tam3(p, q, r) {
  const d = 2 * (p[0] * (q[1] - r[1]) + q[0] * (r[1] - p[1]) + r[0] * (p[1] - q[1]))
  return [(dot(p, p) * (q[1] - r[1]) + dot(q, q) * (r[1] - p[1]) + dot(r, r) * (p[1] - q[1])) / d,
    (dot(p, p) * (r[0] - q[0]) + dot(q, q) * (p[0] - r[0]) + dot(r, r) * (q[0] - p[0])) / d]
}
const cungTron = (a, b, c, d) => { const o = tam3(a, b, c), r = dai(o, a); return bang(dai(o, d), r, 1e-7) }   // d cùng đường tròn qua a, b, c?
const R = 1, O = [0, 0]
const nen = (P, them = []) => ve(P, { them: [...vien(O, R), ...them] }).tron(O, R)

// ───────── Cấu hình chung của mô hình C: M ngoài (O;1), tiếp tuyến MA, MB, cát tuyến MCD nằm giữa MA và MO ─────────
function cauHinh(dd) {
  const M = [dd, 0], [A, B] = tiep(M, O, R), H = cat(A, B, O, M)
  const th = Math.asin(R / dd), ph = th * 0.55, u = [-Math.cos(ph), Math.sin(ph)]
  const [C, D] = giaoTron(M, u, O, R)
  const I = giua(C, D), E = cat(A, B, C, D)
  return { M, A, B, H, C, D, I, E, u }
}
const G = cauHinh(2.5)
const { M, A, B, H, C, D, I, E, u } = G
const Jtr = [1, 0], Jx = [-1, 0]
kiem(dai(M, A) > 0 && vuongGoc(O, A, M) && vuongGoc(O, B, M) && vuongGoc(A, H, O) && thangHang(A, H, B), 'C nền: tiếp tuyến, H')
kiem(dai(C, M) < dai(D, M) && C[0] > H[0] && D[0] < H[0] && E[0] === E[0], 'C nền: C gần M, C.x > H.x > D.x')
kiem(A[1] > 0 && C[1] > 0 && D[1] > 0 && C[1] < A[1], 'C nền: cát tuyến nằm giữa MA và MO')

const HC = {}

// ═════════ BÀI TOÁN C1 — chuỗi MA² = MC·MD = MH·MO ═════════
{
  const Jj = Jtr
  const T = tam3(C, H, O), rT = dai(T, C)
  const Ip = giua(A, H), N1 = O
  // câu 7: đường thẳng qua I vuông góc OI cắt tia MA, MB tại P, Q
  const w = [-Ip[1], Ip[0]]                                   // phương vuông góc OI
  const dMA = sub(A, M), dMB = sub(B, M)
  const tt = (d) => { // giao của đường qua Ip phương w với đường qua M phương d
    const P = cat(Ip, add(Ip, w), M, add(M, d)); return P
  }
  const P7 = tt(dMA), Q7 = tt(dMB), K7 = giua(M, B), X7 = giua(H, B)
  const S = (x) => x * x
  // ----- kiểm bằng số -----
  kiem(cungTron(M, A, O, B) && bang(dai(M, A) ** 2, dai(M, C) * dai(M, D), 1e-9), 'C1: MAOB nội tiếp, MA² = MC·MD')
  kiem(bang(dai(M, H) * dai(M, O), dai(M, C) * dai(M, D), 1e-9) && cungTron(C, H, O, D), 'C1: MH·MO = MC·MD, CHOD nội tiếp')
  kiem(bang(goc(M, H, C), goc(O, D, C), 1e-9) && bang(goc(C, H, A), goc(A, H, D), 1e-9), 'C1: ∠MHC = ∠ODC, HA phân giác CHD')
  kiem(bang(dai(Jj, A), dai(Jj, B)) && bang(goc(M, A, Jj), goc(Jj, A, B), 1e-9) && bang(goc(A, M, Jj), goc(Jj, M, B), 1e-9), 'C1: J tâm nội tiếp △MAB')
  kiem(bang(dai(O, H) * dai(O, M) + dai(M, C) * dai(M, D), S(dai(M, O)), 1e-9), 'C1: OH·OM + MC·MD = MO²')
  kiem(bang(dai(O, P7), dai(O, Q7), 1e-9) && thangHang(M, B, Q7) && bang(dai(M, Q7), dai(Q7, B), 1e-9) && vuongGoc(O, Ip, P7), 'C1: △OPQ cân, Q trung điểm MB')
  kiem(vuongGoc(O, Ip, K7) && bang(dai(Ip, P7), dai(Ip, Q7), 1e-9) && bang(dai(Q7, K7), 0, 1e-9), 'C1: IK ⊥ OI')

  kiem(bang(goc(O, A, C), Math.PI / 2 - goc(A, O, C) / 2) && bang(goc(M, A, C), goc(A, O, C) / 2) && bang(goc(A, D, C), goc(A, O, C) / 2), 'C1.2: ∠MAC = ½∠AOC = ∠ADC')
  kiem(bang(goc(M, A, Jj), Math.PI / 2 - goc(O, A, Jj)) && bang(goc(Jj, A, B), Math.PI / 2 - goc(O, Jj, A)) && bang(dai(O, H) * dai(M, H), dai(A, H) ** 2), 'C1.5, C1.7: các góc tại J, OH·MH = AH²')
  const co = (P, them) => nen(P, them)
  HC['c1-c1'] = co({ M, A, B, O, C, D })
    .doan(M, A).doan(M, B).doan(O, A).doan(O, B).nhat(M, D).vuong(A, M, O).vuong(B, M, O)
    .tronNet(giua(M, O), dai(M, O) / 2)
    .diem('M:0 A:100 B:-100 O:180 C:45 D:135').xong()

  HC['c1-c2'] = co({ M, A, C, D, O })
    .doan(M, A).doan(M, D).doan(A, C).doan(A, D).net(O, A).net(O, C).vuong(A, M, O, DO).do(M, A).do(M, C).goc(A, M, C, 1, XANH, 20).goc(D, A, M, 1, XANH, 20)
    .diem('M:0 A:100 C:45 D:150 O:-90').xong()

  HC['c1-c3'] = co({ M, A, B, O, H, C, D }, [])
    .doan(M, A).doan(M, B).doan(M, O).doan(A, B).doan(M, D).net(C, H).net(O, D).vuong(H, M, A)
    .tronNet(T, rT).do(M, H).do(M, C)
    .diem('M:0 A:100 B:-100 O:180 H:-60 C:45 D:135').xong()

  HC['c1-c4'] = co({ M, A, B, O, H, C, D })
    .doan(M, A).doan(M, B).doan(M, O).doan(A, B).doan(M, D).net(C, H).net(H, D).net(O, D).net(O, C)
    .goc(H, M, C, 1, DO, 17).goc(D, O, C, 1, DO, 20).goc(H, C, A, 2, DO, 24).goc(H, A, D, 2, DO, 24)
    .diem('M:0 A:100 B:-100 O:180 H:-70 C:45 D:135').xong()

  HC['c1-c5'] = co({ M, A, B, O, J: Jj })
    .doan(M, A).doan(M, B).doan(M, O).doan(A, B).net(A, Jj).net(B, Jj).nhat(O, A).nhat(O, B)
    .goc(A, M, Jj, 2, DO, 20).goc(A, Jj, B, 2, DO, 16).goc(M, A, Jj, 1, DO, 17).goc(M, B, Jj, 1, DO, 17)
    .diem('M:0 A:100 B:-100 O:180 J!:-10').xong()

  HC['c1-c6'] = co({ M, A, O, H, D })
    .doan(M, A).doan(O, A).doan(M, O).doan(A, H).vuong(A, M, O).vuong(H, M, A).do(M, O).nhat(M, D)
    .diem('M:0 A:100 O:180 H:-70 D:150').xong()

  HC['c1-c7'] = nen({ M, A, B, O, H, I: Ip, P: P7, Q: Q7 })
    .doan(M, A).doan(M, B).doan(A, B).doan(A, P7).doan(O, A).doan(O, B).net(P7, Q7).net(O, Ip).net(O, P7).net(O, Q7)
    .vuong(Ip, O, P7, XANH, 7).gach(A, Ip, 1).gach(H, Ip, 1).gach(O, P7, 2, DO).gach(O, Q7, 2, DO).gach(M, Q7, 3, DO).gach(Q7, B, 3, DO)
    .diem('M:0 A:100 B:-100 O:180 H:-60 I:60 P:150 Q!:0').xong()
}

// ═════════ BÀI TOÁN C2 — I là trung điểm CD, E = AB ∩ CD ═════════
{
  const Xx = chan(A, M, D)
  const Y = giua(M, B)
  // câu 6: đường tròn (AIC) cắt AB tại N
  const cc = tam3(A, I, C), f = chan(cc, A, B), N = sub(mul(f, 2), A), rr = dai(cc, A)
  // câu 2: MO = 2R
  const M2 = [2, 0], [A2, B2] = tiep(M2, O, R), H2 = cat(A2, B2, O, M2)
  // câu 7: ba điểm M, C, D cố định, (O) thay đổi qua C, D
  const O2 = add(I, mul(sub(O, I), 0.4)), r2 = dai(O2, C)
  const [A3, B3] = tiep(M, O2, r2), E3 = cat(A3, B3, C, D)

  kiem(cungTron(M, A, O, B) && cungTron(M, A, O, I) && vuongGoc(M, I, O) && bang(goc(A, I, M), goc(M, I, B), 1e-9), 'C2.1: MAIOB, IM phân giác AIB')
  kiem(bang(dai(M2, A2), Math.sqrt(3), 1e-9) && bang(goc(M2, A2, B2), Math.PI / 3, 1e-9), 'C2.2: MA = R√3, ∠MAB = 60°')
  kiem(bang(dai(M, E) * dai(M, I), dai(M, C) * dai(M, D), 1e-9) && bang(dai(M, C) * dai(M, D), dai(M, H) * dai(M, O), 1e-9), 'C2.3: ME·MI = MC·MD = MH·MO')
  kiem(bang(1 / dai(M, C) + 1 / dai(M, D), 2 / dai(M, E), 1e-9), 'C2.4: 1/MC + 1/MD = 2/ME')
  kiem(bang(goc(O, A, H), goc(I, A, Xx), 1e-9) && dot(sub(Xx, I), sub(M, I)) > 0, 'C2.5: ∠OAH = ∠IAX, X thuộc tia IM')
  kiem(thangHang(D, N, Y) && cungTron(A, I, C, N) && songSong(C, N, M, B) && dai(A, N) > 1e-6 && thangHang(A, N, B), 'C2.6: DN qua trung điểm MB')
  kiem(bang(dai(M, E3) * dai(M, I), dai(M, C) * dai(M, D), 1e-9) && bang(dai(E3, E), 0, 1e-9) && thangHang(A3, B3, E), 'C2.7: AB đi qua điểm cố định E')

  HC['c2-c1'] = nen({ M, A, B, O, I, C, D })
    .doan(M, A).doan(M, B).doan(M, D).doan(O, I).nhat(O, A).nhat(O, B).vuong(I, M, O).vuong(A, M, O).vuong(B, M, O)
    .tronNet(giua(M, O), dai(M, O) / 2).goc(I, A, M, 1, DO, 17).goc(I, M, B, 1, DO, 17)
    .doan(I, A).doan(I, B).diem('M:0 A:100 B:-100 O:180 I:-90 C:45 D:135').xong()

  HC['c2-c2'] = ve({ M: M2, A: A2, B: B2, O, H: H2 }, { them: vien(O, R) }).tron(O, R)
    .doan(M2, A2).doan(M2, B2).doan(A2, B2).doan(M2, O).doan(O, A2).nhat(O, B2)
    .vuong(A2, M2, O).vuong(H2, M2, A2).do(M2, A2).goc(A2, M2, B2, 1, DO, 22).goc(A2, B2, M2, 1, DO, 17)
    .diem('M:0 A:100 B:-100 O:180 H:-135').xong()

  HC['c2-c3'] = nen({ M, A, B, O, H, I, E, C, D })
    .doan(M, A).doan(M, B).doan(M, O).doan(A, B).doan(M, D).net(O, I).vuong(I, M, O).vuong(H, M, A)
    .do(M, E).do(M, I).do(M, C).do(M, D).do(M, H)
    .diem('M:0 A:100 B:-100 O:180 H:-60 I:120 E:-20 C:45 D:150').xong()

  HC['c2-c4'] = nen({ M, A, B, O, E, I, C, D })
    .doan(M, A).doan(M, B).nhat(M, O).doan(A, B).doan(M, D).do(M, E).gach(C, I, 1).gach(I, D, 1)
    .diem('M:0 A:100 B:-100 O:180 E:-20 I:120 C:45 D:150').xong()

  HC['c2-c5'] = nen({ M, A, B, O, H, I, X: Xx, C, D })
    .doan(M, A).nhat(M, B).doan(M, D).doan(M, O).doan(O, A).doan(A, B).net(A, I).net(A, Xx)
    .vuong(H, M, A).vuong(Xx, M, A).goc(A, O, H, 1, DO, 17).goc(A, I, Xx, 1, DO, 20)
    .diem('M:0 A:100 B:-100 O:180 H:-60 I:130 X:-45 C:30 D:150').xong()

  HC['c2-c6'] = nen({ M, A, B, O, I, C, D, N, Y }, [])
    .doan(M, A).doan(M, B).doan(A, B).doan(M, D).nhat(M, O).net(A, I).net(A, C).net(N, C)
    .tronNet(cc, rr).do(D, Y).gach(M, Y, 2, DO).gach(Y, B, 2, DO)
    .diem('M:0 A:100 B:-100 O:180 I:100 C:45 D:150 N:-20 Y!:-30').xong()

  HC['c2-c7'] = ve({ M, C, D, I, E, A: A3, B: B3, O: O2 }, { them: [...vien(O2, r2), ...vien(O, R)] })
    .tron(O2, r2).tron(O, R, { mau: NHAT, day: 1.1 }).doan(M, D).doan(M, A3).doan(M, B3).doan(A3, B3).do(M, E)
    .nhat(A, B).nhat(M, A).nhat(M, B).net(O2, I)
    .diem('M:0 A:100 B:-100 O:180 I:120 E!:-20 C:45 D:150').xong()
}

// ═════════ BÀI TOÁN C3 — AN ∥ MCD ═════════
{
  const N = giaoTron(A, u, O, R).find((p) => dai(p, A) > 1e-6)
  const Ku = I     // K = CD ∩ BN trùng I
  const Jp = Jx
  // câu 4: D xa nhất đối với AB khi cát tuyến qua O
  kiem(songSong(A, N, C, D) && thangHang(B, I, N), 'C3 nền: AN ∥ CD, N, I, B thẳng hàng')
  kiem(bang(dai(E, A) * dai(E, B), dai(E, C) * dai(E, D), 1e-9) && bang(dai(E, A) / dai(E, D), dai(E, C) / dai(E, B), 1e-9), 'C3.1: △EAC ∽ △EDB')
  kiem(bang(goc(M, O, B), goc(M, I, B), 1e-9) && bang(goc(A, N, B), goc(M, I, B), 1e-9), 'C3.2: ∠MOB = ∠MIB = ∠ANB')
  kiem(bang(dai(E, C) / dai(E, M), dai(E, Ku) / dai(E, D), 1e-9) && bang(goc(M, A, B), goc(M, I, B)) && bang(dai(E, A) * dai(E, B), dai(E, M) * dai(E, I)), 'C3.3: EC/EM = EI/ED')
  // hình phương án của câu 4: cát tuyến qua O
  const M4 = M, C4 = Jtr, D4 = Jx
  const aire = (D_) => 0.5 * dai(A, B) * Math.abs(D_[0] - H[0])
  kiem(aire(Jx) > aire(D) && aire(Jx) > aire([Math.cos(2), Math.sin(2)]) && bang(aire(Jx), 0.5 * dai(A, B) * (R + dai(O, H)), 1e-9), 'C3.4: S(ABD) lớn nhất khi cát tuyến qua O')

  HC['c3-c1'] = nen({ M, A, B, C, D, E })
    .vung([E, A, C], LAM).vung([E, D, B], HONG)
    .doan(M, A).doan(M, B).nhat(M, O).doan(M, D).doan(A, B).net(A, C).net(B, D)
    .goc(A, C, B, 1, DO, 20).goc(D, C, B, 1, DO, 20).goc(E, A, C, 2, DO, 17).goc(E, D, B, 2, DO, 17)
    .diem('M:0 A:100 B:-100 C:45 D:150 E:-60').xong()

  HC['c3-c2'] = nen({ M, A, B, O, I, C, D, N, E })
    .doan(M, A).doan(M, B).doan(M, D).doan(O, B).doan(O, M).doan(A, N).net(B, N).net(I, O).do(B, N)
    .nhat(A, B).goc(O, M, B, 1, DO, 20).goc(I, M, B, 1, DO, 20).goc(N, A, B, 1, DO, 17)
    .diem('M:0 A:100 B:-100 O:180 I:-100 C:45 D:150 N:100').xong()

  HC['c3-c3'] = nen({ M, A, B, O, I, C, D, E })
    .doan(M, A).doan(M, B).doan(M, D).doan(A, B).nhat(M, O).net(I, B).net(A, C).net(B, D).tronNet(giua(M, O), dai(M, O) / 2).do(E, C).do(E, M).do(E, I).do(E, D)
    .diem('M:0 A:100 B:-100 O:180 I:120 C:45 D:150 E:-30').xong()

  const T4 = [H[0], 0]
  HC['c3-c4'] = nen({ M, A, B, O, C: Jtr, D: Jx, H })
    .doan(M, A).doan(M, B).doan(M, Jx).doan(A, B).do(A, Jx).do(B, Jx).vuong(H, M, A)
    .diem('M:0 A:100 B:-100 O:90 H:50 C:25 D:180').xong()
}

// ═════════ BÀI TOÁN C4 — qua C kẻ đường song song với MA ═════════
{
  const dMA = sub(A, M), dMB = sub(B, M)
  const N = cat(C, add(C, dMA), A, B), P = cat(C, add(C, dMA), A, D)
  const S = giua(M, A), Xp = cat(C, add(C, dMB), A, B), Y = giua(M, B)
  const T = tam3(B, C, I)
  const T2 = tam3(A, C, I)
  kiem(cungTron(B, C, I, N), 'C4.1: B, C, I, N cùng đường tròn')
  kiem(songSong(I, N, A, D), 'C4.2: IN ∥ AD')
  kiem(bang(dai(C, N), dai(N, P), 1e-9), 'C4.3: N trung điểm CP')
  kiem(thangHang(D, N, S), 'C4.4: DN qua trung điểm MA')
  kiem(thangHang(D, Xp, Y) && cungTron(A, C, I, Xp), 'C4.5: DX qua trung điểm MB')

  HC['c4-c1'] = nen({ M, A, B, C, D, I, N })
    .doan(M, A).doan(M, B).doan(M, D).doan(A, B).net(C, N).net(N, I).net(B, C).net(B, I).nhat(M, O)
    .tronNet(T, dai(T, B)).goc(N, C, B, 1, DO, 16).goc(I, C, B, 1, DO, 16).goc(A, M, B, 1, XANH, 18)
    .diem('M:0 A:100 B:-100 C:45 D:150 I:120 N:-30').xong()

  HC['c4-c2'] = nen({ M, A, B, C, D, I, N, P })
    .doan(M, A).doan(M, B).doan(M, D).doan(A, B).doan(A, D).net(C, P).do(I, N).nhat(B, C).nhat(B, I)
    .goc(C, I, N, 1, DO, 16).goc(C, D, A, 1, DO, 16)
    .diem('M:0 A:100 B:-100 C:45 D:150 I:120 N:-30 P:110').xong()

  HC['c4-c3'] = nen({ M, A, B, C, D, I, N, P })
    .doan(M, A).doan(M, B).doan(M, D).doan(A, B).doan(A, D).doan(C, P).nhat(I, N).gach(C, N, 1, DO).gach(N, P, 1, DO).do(C, P)
    .diem('M:0 A:100 B:-100 C:45 D:150 I:120 N:-30 P:110').xong()

  HC['c4-c4'] = nen({ M, A, B, C, D, N, P, S })
    .doan(M, A).doan(M, B).doan(M, D).doan(A, B).doan(A, D).doan(C, P).do(D, S).gach(M, S, 1, DO).gach(S, A, 1, DO)
    .diem('M:0 A:100 B:-100 C:45 D:150 N:-30 P:110 S!:40').xong()

  HC['c4-c5'] = nen({ M, A, B, C, D, I, X: Xp, Y })
    .doan(M, A).doan(M, B).doan(M, D).doan(A, B).net(C, Xp).do(D, Y).gach(M, Y, 2, DO).gach(Y, B, 2, DO)
    .diem('M:0 A:100 B:-100 C:45 D:150 I:120 X:-30 Y!:-30').xong()
}

// ═════════ BÀI TOÁN C5 — M chạy trên đường thẳng d ⊥ OF tại F ═════════
{
  const F = [2, 0], Mm = [2, 1.5], [Aa, Bb] = tiep(Mm, O, R), Hh = cat(Aa, Bb, O, Mm), Kk = cat(Aa, Bb, O, F)
  const Tm = giua(O, Mm), rTm = dai(O, Mm) / 2
  const d1 = [2, -1.5], d2 = [2, 2.0]
  kiem(vuongGoc(O, F, Mm) && cungTron(F, Aa, Bb, O) && cungTron(F, Aa, Bb, Mm), 'C5.1: F, A, B, O, M cùng đường tròn')
  kiem(bang(dai(O, Hh) * dai(O, Mm), R * R, 1e-9), 'C5.2: OH·OM = R²')
  kiem(bang(dai(O, Kk) * dai(O, F), R * R, 1e-9) && bang(Kk[0], R * R / 2, 1e-9), 'C5.3: OK·OF = R², K cố định')
  // M khác: chạy trên d, AB luôn qua K
  for (const y of [0.4, 1, 2.3, -1.2]) {
    const m = [2, y], [a, b] = tiep(m, O, R)
    kiem(thangHang(a, b, Kk), 'C5.3: AB qua K với M = (2, ' + y + ')')
  }
  // câu 4
  const M4 = [2, 2], [A4, B4] = tiep(M4, O, R), H4 = cat(A4, B4, O, M4), K4 = cat(A4, B4, O, F)
  const sOHK = (m) => { const [a, b] = tiep(m, O, R), h = cat(a, b, O, m); return 0.5 * dai(O, h) * dai(h, Kk) }
  kiem(bang(dai(H4, O), dai(H4, K4), 1e-9) && vuongGoc(O, H4, K4), 'C5.4: △OHK vuông cân khi FM = OF')
  kiem([0.3, 1, 1.7, 2.5, 3, 5].every((y) => sOHK([2, y]) <= sOHK(M4) + 1e-12) && bang(sOHK(M4), dai(O, Kk) ** 2 / 4, 1e-9), 'C5.4: S(OHK) ≤ OK²/4')
  const dl = (b) => b.doan(d1, d2)
  const tm = [...vien(O, R), d1, d2]

  HC['c5-c1'] = ve({ M: Mm, A: Aa, B: Bb, O, F }, { them: tm }).tron(O, R)
    .doan(d1, d2).doan(O, F).doan(Mm, Aa).doan(Mm, Bb).doan(O, Aa).doan(O, Bb).vuong(F, O, Mm).vuong(Aa, Mm, O).vuong(Bb, Mm, O)
    .tronNet(Tm, rTm).diem('M:30 A:120 B:-120 O:180 F:-45').xong()

  HC['c5-c2'] = ve({ M: Mm, A: Aa, B: Bb, O, H: Hh }, { them: tm }).tron(O, R)
    .nhat(d1, d2).doan(Mm, Aa).doan(Mm, Bb).doan(Aa, Bb).doan(O, Mm).doan(O, Aa).vuong(Aa, Mm, O).vuong(Hh, O, Aa)
    .do(O, Hh).do(O, Mm).diem('M:30 A:120 B:-120 O:180 H:-60').xong()

  HC['c5-c3'] = ve({ M: Mm, A: Aa, B: Bb, O, H: Hh, F, K: Kk }, { them: tm }).tron(O, R)
    .doan(d1, d2).doan(O, F).doan(Mm, Aa).doan(Mm, Bb).doan(O, Mm).do(Aa, Bb).vuong(F, O, Mm).vuong(Hh, O, Kk)
    .diem('M:30 A:120 B:-120 O:180 H:60 F:-45 K!:-90').xong()

  HC['c5-c4'] = ve({ M: M4, A: A4, B: B4, O, H: H4, F, K: K4 }, { them: [...vien(O, R), [2, -1.5], [2, 2.2]] }).tron(O, R)
    .doan([2, -1.5], [2, 2.2]).doan(O, F).doan(M4, A4).doan(M4, B4).doan(O, M4).doan(A4, B4).vung([O, H4, K4], LAM)
    .tronNet(giua(O, K4), dai(O, K4) / 2).do(O, H4).do(H4, K4).do(O, K4).vuong(F, O, M4).vuong(H4, O, K4).goc(O, F, M4, 1, DO, 17)
    .gach(H4, O, 1, DO).gach(H4, K4, 1, DO)
    .diem('M:30 A:120 B:-120 O:180 H:100 F:-45 K:-90').xong()
}

export const HINH_C = HC
