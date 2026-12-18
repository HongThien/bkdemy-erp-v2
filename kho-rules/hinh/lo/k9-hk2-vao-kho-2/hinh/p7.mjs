import { mid, ch, gl, tren, cung, dx, lai, tam, nt, cc, pg, song, vg, tia, d, p, s } from '../may.mjs'
// tam giác nội tiếp (O;1) kèm tâm nội tiếp I; điểm chính giữa cung BC không chứa A là [0, -1]
const N = (a, ta) => { const { O, A, B, C } = tam(a, ta); return { O, A, B, C, I: nt(A, B, C) } }, G = [0, -1]
const gan = (x, y) => Math.abs(x - y) < 1e-7
const b106 = (a, ta) => { const { O, A, B, C, I } = N(a, ta), M = G, F = dx(A, O), H = ch(A, B, C), D = lai(F, I); return { O, A, B, C, I, H, M, F, N: gl(M, F, A, H), K: gl(M, F, B, C), D, S: gl(A, D, B, C) } }
const hthang = (q) => { const M = mid(q.B, q.C), P = G, D = gl(q.A, P, q.B, q.C), E = dx(D, M), H = gl(q.A, q.O, D, vg(D, q.B, q.C)), F = gl(q.A, P, E, vg(E, q.B, q.C)), w = cc(q.B, H, q.C), T = dx(F, ch(w, q.A, P)), v = cc(M, T, P); return { M, P, D, E, H, F, T, Q: dx(T, ch(v, T, H)) } }
export const BAI = {
  t20106: [() => b106(62, 130), '(O:A) *ABC AM AF AN NK SB AS FD SI IN IK IC MC HI SM CK v:HAC',
    ['eq:INIF eq:MIMC nt:NHIK', () => { const a = 57, q = b106(a, 90 + 2 * Math.acos(2 * Math.sin(a * Math.PI / 360)) * 180 / Math.PI); return gan(d(q.A, q.B) + d(q.A, q.C), 2 * d(q.B, q.C)) && d(mid(q.S, q.K), mid(q.I, q.M)) < 1e-7 }], 'C:60 I:45>14,20 O:45>43,8 H:-45>-25,-10 B:>-28,31'],
  t20022: [() => { const { O, A, B, C, I } = N(64, 124), M = G, e = vg(I, A, I), S = gl(I, e, B, C), K = lai(M, S), H = gl(I, K, B, C); return { O, A, B, C, I, M, S, E: gl(I, e, A, B), F: gl(I, e, A, C), K, H, P: lai(M, H) } },
    '(O:A) *ABC AM BI CI SF SB SM OM MB IK MP PA PE PF v:IAF', 'vg:OMBC eq:MBMI ti:SISISBSC vg:SMIK nt:APEF', 'E:235 I:155'],
  t20020: [() => { const A = [0, 0], B = [-1.15, -2], C = [1.9, -2], I = nt(A, B, C), M = ch(I, A, B), Nn = ch(I, B, C), E = ch(I, A, C), e = vg(A, A, I), F = gl(Nn, E, A, e), D = gl(Nn, M, A, e), H = gl(A, I, M, E); return { A, B, C, I, M, N: Nn, E, K: gl(B, I, Nn, E), T: gl(B, I, A, C), F, D, H, O: gl(H, F, D, I) } },
    'i:ABC *ABC BT NF ND DF AI AK ME HF DI v:AIF', 'go:BIABNE vg:AKKB ti:KTBNKBET nt:AOIF', 'H:-40'],
  t20012: [() => { const { O, A, B, C, I } = N(54, 126), P = G, Q = gl(I, vg(I, A, I), B, C), M = mid(B, C), D = ch(I, B, C); return { O, A, B, C, I, P, Q, H: lai(P, Q), M, D, E: dx(D, M), K: dx(I, O) } },
    '(O:A) *ABC AP QI QB QP IH ID IK KE AE IM AQ PE v:IAQ v:DIC 1:BM,MC', 'ti:QIQIQBQC vg:IHPQ vg:KEBC nt:AQPE ss:IMAE'],
  t19827: [() => { const { O, A, B, C } = N(68, 132), q = hthang({ O, A, B, C }); return { O, A, B, C, M: q.M, D: q.D, E: q.P, T: q.E, H: q.F, N: q.H, K: gl(q.D, q.H, q.E, q.P), L: q.T, P: q.Q } },
    '(O:A) *ABC AH AO NK TH TK HK c:NBC c:MEL PL PA v:DNC v:THB 1:BM,MC', 'ss:HKBC nt:NBHC vg:PAAO nt:MELP', 'N:55'],
  t17184: [() => { const B = [0, 0], C = [5, 0], A = cung([2.5, 0], 2.5, 110), I = nt(A, B, C), D = ch(I, B, C), E = ch(I, A, C), F = ch(I, A, B), K = mid(A, B), H = ch(A, B, C); return { A, B, C, I, D, E, F, S: gl(A, I, D, E), K, O: mid(B, C), M: gl(K, I, A, C), H, N: gl(A, H, D, E) } },
    'i:ABC *ABC AS EN ID IE IF KM AN MN v:ABC v:HAB', 'nt:IECD th:KOS go:HNMEMN', 'I:25>4,4'],
  t17041: [() => { const { O, A, B, C, I } = N(62, 116), M = lai(B, I), Nn = lai(C, I), E = gl(B, I, A, C), F = gl(C, I, A, B), J = cc(B, F, Nn), K = cc(C, E, M), P = dx(B, ch(J, B, I)), Q = dx(C, ch(K, C, I)); return { O, A, B, C, I, E, M, F, N: Nn, J, K, P, Q, S: gl(Nn, P, M, Q) } },
    '(O:A) *ABC BM CN (J:B) (K:C) EF PQ NS MS MN IS', ['ti:IEPQEFIQ vg:ISBC', (P) => d(nt(P.S, P.M, P.N), P.I) < 1e-7], 'O:>-13,-10'],
  t17033: [() => { const { O, A, B, C, I } = N(62, 132), D = G, S = gl(I, vg(I, A, I), B, C), J = dx(I, O), M = mid(B, C), w = cc(O, M, S); return { O, A, B, C, I, D, S, J, P: ch(S, O, I), M, Q: dx(M, ch(w, M, I)) } },
    '(O:A) *ABC AD SI SB IB IC PJ SD DJ SP c:OMS MQ v:IAS v:PSO 1:BM,MC', 'eq:DIDB eq:DIDC vg:SDDJ th:APQ'],
  t16973: [() => { const { A, B, C } = N(74, 130), D = gl(A, G, B, C), M = mid(B, C), I = cc(A, D, M), E = dx(A, ch(I, A, B)), F = dx(A, ch(I, A, C)), Nn = mid(E, F), P = dx(M, ch(I, M, Nn)); return { A, B, C, D, M, I, E, F, N: Nn, J: cc(D, M, Nn), "B'": dx(B, Nn), P, K: gl(D, P, A, B), L: gl(D, P, A, C) } },
    "*ABC (I:A) (J:D) AD EF BB' B'C MP KL AK 1:EN,NF 2:BM,MC", "ti:BEBABDBM ti:CFCACMCD eq:BECF ss:B'CAD th:MAJ md:PKL"],
  t16421: [() => { const { O, A, B, C, I } = N(56, 126), D = G, T = gl(I, vg(I, A, I), B, C), Q = tia(I, T, O, 1), E = ch(I, A, C), F = ch(I, A, B); return { O, A, B, C, I, T, D, Q, P: gl(Q, D, B, C), E, F, N: mid(E, F) } },
    '(O:A) i:ABC *ABC AD TI TB QD IP EF BN NC IB IC v:IAT', ['ti:IPIPPBPC', (P) => { const w = cc(P.B, P.I, P.C); return d(w, G) < 1e-7 && (P.B[0] - P.N[0]) * (P.C[0] - P.N[0]) + (P.B[1] - P.N[1]) * (P.C[1] - P.N[1]) < 0 }], 'I:-45>28,-11 P:-75>11,-23'],
  t19980: [() => { const { O, A, B, C } = N(68, 126), D = p(B, s(C, A)), M = cung(O, 1, 294), P = gl(M, song(M, A, C), A, B), Q = gl(M, song(M, A, B), A, C), w = cc(A, P, Q); return { O, A, B, C, D, M, P, Q, F: dx(A, ch(w, A, D)) } },
    '(O:A) *ABC BD DC AD MP MQ AM MD MB MC MF c:APQ', ['go:MBCPMA go:BCMMAP', (P) => Math.abs((P.A[0] - P.M[0]) * (cc(P.M, P.D, P.F)[0] - P.M[0]) + (P.A[1] - P.M[1]) * (cc(P.M, P.D, P.F)[1] - P.M[1])) < 1e-7]],
  t19858: [() => { const { O, A, B, C } = N(58, 127), D = dx(A, O), M = gl(O, song(O, A, B), C, D), I = gl(O, M, B, C), K = lai(A, I); return { O, A, B, C, D, M, I, K, E: gl(B, K, A, C) } },
    '(O:A) *ABC AD CM BD OM AK BE ME AM OK KM CE', 'vg:MOBD eq:MBMD nt:AOKM vg:MEOM', 'I:40>8,6 K:-80>3,-4 O:20>-20,17'],
  t17009: [() => { const { O, A, B, C } = N(70, 106), T = gl(B, vg(B, B, O), C, vg(C, C, O)), n = d(B, C) / d(B, T), M = tren(B, T, n), Nn = tren(C, T, n), E = gl(M, Nn, A, C), F = gl(M, Nn, A, B), P = gl(B, E, C, T), Q = gl(C, F, B, T); return { O, A, B, C, T, M, N: Nn, E, F, P, Q, D: gl(A, G, B, C) } },
    '(O:A) *ABC AF AE FE BT CT BE CF AD QD DP AP AQ 1:BM,BC,CN', ['go:FBMACB ss:QDBF ti:CFBPBEFQ', (P) => gan(d(P.D, P.P) + d(P.A, P.P), d(P.D, P.Q) + d(P.A, P.Q))], 'O:20'],
  t14648: [() => { const { O, A, B, C } = N(74, 133), M = mid(B, C), D = lai(A, M), u = cc(M, D, C), v = cc(M, D, B), E = dx(C, ch(u, A, C)), F = dx(B, ch(v, A, B)), Nn = gl(E, F, A, G); return { O, A, B, C, M, D, E, F, N: Nn, P: gl(E, pg(C, E, Nn), C, Nn), Q: gl(F, pg(B, F, Nn), B, Nn) } },
    '(O:A) *ABC AD AF EF c:MDC c:MDB OA AN CN BN EP FQ PQ 1:BM,MC', 'th:EMF vg:OAEF ss:PQBC', 'M:60>-14,-45'],
  t20056: [() => { const A = [0, 2], B = [3.4, 2], C = [2.5, 0], D = [-0.9, 0], K = tren(A, B, 1 / 3); return { A, B, C, D, I: mid(A, C), K, M: tren(A, D, 1 / 3), N: tren(B, C, 2 / 3) } },
    '*ABCD AC BD KM KN MN', ['md:IMN ss:KMBD ss:KNAC', (P) => { const S = (a, b, c) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2; return gan(S(P.K, P.M, P.N), 2 / 9 * 2 * S(P.A, P.B, P.C)) }]],
  t17180: [() => { const A = [0, 0], B = [2, 0], C = [1, 1], D = [0, 1], O1 = [1, 0], O2 = [0.5, 1], E = [0.5, 0], F = [0.25, 1]; return { A, B, C, D, O1, O2, E, F, M: tia(E, F, O1, 1), N: tia(F, E, O2, 0.5), S: gl(A, D, B, C) } },
    '*ABCD SD SC EF O1O2 AM MB CN ND MC v:ABD v:DAC v:MAB v:NCD 1:AE,EO1 2:DF,FO2', 'nt:ABCM dq:BCEFO1O2 th:SEF th:SO1O2 nt:ADMN'],
  t16941: [() => { const A = [0, 1], B = [0, 0], C = [1, 0], D = [1, 1], E = [0.42, 0], F = gl(E, vg(E, A, E), C, D), G1 = gl(A, F, B, C), h = vg(A, A, E), H = gl(A, h, D, E), m = mid(E, G1), K = gl(E, vg(E, E, H), m, vg(m, B, C)); return { A, B, C, D, E, F, G: G1, H, K, m: tren(K, m, 1.35), a: tren(A, H, 0.5), b: tren(E, K, 0.5) } },
    '*ABCD c:AHE AE EF AG CG <AH> EH GH EK> KG -Km v:EAF v:AEH', ['ti:AEDEAFCD nt:AEGH', (P) => { const w = cc(P.A, P.H, P.E); return Math.abs((P.G[0] - w[0]) * (P.K[0] - P.G[0]) + (P.G[1] - w[1]) * (P.K[1] - P.G[1])) < 1e-7 }], 'm:90>0,-9000'],
  l186702: [() => { const B = [0, 0], C = [10, 0], A = [3.6, 4.8], M = [5, 0], N = p(M, [4.8, 1.4]); return { A, B, C, M, N, D: p(A, s(N, M)), F: gl(M, N, A, C) } },
    '*ABC *AMND CN v:ABC v:MAN 1:BM,MC', ['nt:ABCN vg:AMMN eq:AMMN', (P) => gan(d(P.A, P.B), 6) && gan(d(P.A, P.C), 8)]],
  v53: [() => { const A = [0, 1], B = [1, 1], C = [1, 0], D = [0, 0], E = [1, 0.45], F = gl(A, vg(A, A, E), C, D), I = mid(E, F); return { A, B, C, D, E, F, I, K: gl(A, I, C, D), L: gl(B, I, A, E) } },
    '*ABCD AE AF FD FE AK BI CI LC v:AEF 1:EI,IF', ['nt:AECF ti:FIFEFKFC', (P) => { const g = (a, o, b) => Math.acos(((a[0] - o[0]) * (b[0] - o[0]) + (a[1] - o[1]) * (b[1] - o[1])) / d(a, o) / d(b, o)); return gan(g(P.L, P.C, P.I), Math.PI / 4) }]],
  s84: [() => { const A = [0, 1], B = [1, 1], C = [1, 0], D = [0, 0], E = [1, 0.55], H = ch(B, D, E); return { A, B, C, D, E, H, K: gl(B, H, D, C), F: mid(D, C) } },
    '*ABCD AC BD DH BK CK CH v:HBD 1:DF,FC', ['nt:BHCD', (P) => gan(d(P.K, P.F) ** 2, d(P.K, P.H) * d(P.K, P.B) + d(P.A, P.C) ** 2 / 8) && gan((P.K[0] - P.H[0]) * (P.C[0] - P.H[0]) + (P.K[1] - P.H[1]) * (P.C[1] - P.H[1]), d(P.K, P.H) * d(P.C, P.H) * Math.SQRT1_2)]],
  t20110: [() => { const { A, B, C } = N(70, 126), M = mid(B, C), Nn = mid(A, C), P = mid(A, B), D = gl(A, M, P, vg(P, A, B)), w = cc(A, P, Nn), g = Math.acos(((M[0] - A[0]) * (C[0] - A[0]) + (M[1] - A[1]) * (C[1] - A[1])) / d(M, A) / d(C, A)), u = s(B, A), x = p(A, [u[0] * Math.cos(g) - u[1] * Math.sin(g), u[0] * Math.sin(g) + u[1] * Math.cos(g)]); return { A, B, C, M, N: Nn, P, D, F: dx(A, ch(w, A, x)) } },
    '*ABC c:APN AM AF PF PN PD v:PAD 1:BM,MC 2:CN,NA 3:BP,PA g1:APF g1:AMC', ['go:PAFMAC go:APFAMC go:AFPACM th:BFD', (P) => { const g = Math.acos(((P.N[0] - P.P[0]) * (P.F[0] - P.P[0]) + (P.N[1] - P.P[1]) * (P.F[1] - P.P[1])) / d(P.N, P.P) / d(P.F, P.P)); return gan(d(P.P, P.D), d(P.P, P.B) * Math.tan(g)) }]],
  s06: [() => { const O = [0, 0], A = [-1, 0], B = [1, 0], C = [0, 1], D = [1 - Math.SQRT2, 0], H = ch(D, A, C), E = cung(O, 1, 45), K = gl(A, E, D, H), M = gl(C, K, A, B), F = lai(C, K), Nn = gl(A, C, B, E)
    const L = lai(C, pg(B, C, F)), U = gl(C, L, B, F), S = cung(O, 1, 40), T = gl(S, L, B, F), I = gl(O, S, T, vg(T, B, F)), h = ch(I, C, L), r = d(I, S), R = tia(L, C, I, r), V = tia(C, L, I, r), P = lai(B, V), Q = lai(P, song(P, C, F))
    return { O, A, B, C, D, H, K, E, M, F, N: Nn, U, L, I, S, T, R, V, P, Q } },
    '(O:A) *ABC DH AE CF CN BN AF (I:S) FB CL BP PQ v:HDA', ['md:MAD go:ADKAFM th:BRQ ss:PQCF', (P) => gan(((P.A[0] - P.N[0]) * (P.B[0] - P.N[0]) + (P.A[1] - P.N[1]) * (P.B[1] - P.N[1])) / d(P.A, P.N) / d(P.B, P.N), Math.cos(67.5 * Math.PI / 180)), (P) => gan(d(P.I, P.S), d(P.I, P.T)) && gan(d(P.O, P.I) + d(P.I, P.S), 1)], 'H:150>-22,23 K:-15>29,-54 M:-70>7,-11'],
}
