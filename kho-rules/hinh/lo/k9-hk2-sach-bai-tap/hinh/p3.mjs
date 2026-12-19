import { mid, ch, gl, tren, cung, dx, lai, tam, ngoai, d, p, s, k, cr, dot, cc, tia, pg } from '../../k9-hk2-vao-kho-2/may.mjs'
const O = [0, 0], A1 = [-1, 0], B1 = [1, 0], bang = (x, y) => Math.abs(x - y) < 1e-7
const goc = (a, b, c) => Math.atan2(Math.abs(cr(s(a, b), s(c, b))), dot(s(a, b), s(c, b)))
const dtg = (P, ...q) => bang(0, cr(s(q[1], q[0]), s(q[2], q[0])))          // ba điểm thẳng hàng
export const BAI = {
  k209: [() => { const { O, A, B, C, M } = tam(68, 140), K = [0, -1], S = [0, 1], D = gl(A, K, B, C), Q = gl(O, pg(A, O, C), A, S); return { O, A, B, C, M, S, K, D, Q, T: mid(A, D) } },
    '(O:A) *ABC SK AK SQ AS OA OC OQ CT QK v:MOB', ['nt:ADMS ti:KBKBKDKA vg:CTQK', (P) => bang(d(P.A, P.O) / d(P.D, P.B), d(P.O, P.Q) / d(P.B, P.A)) && bang(d(P.O, P.Q) / d(P.B, P.A), d(P.A, P.Q) / d(P.D, P.A))]],
  b38: [() => { const { O, A, B, C, M } = tam(60, 130), Q = [0, -1], P = [0, 1], D = gl(A, Q, B, C); return { O, A, B, C, M, D, Q, P, I: mid(P, D) } },
    '(O:A) *ABC AQ PQ AP PD OI 1:BM,MC', ['nt:APMD ti:QMQPQDQA ss:OIAD', (P) => bang(d(P.I, P.A), d(P.I, P.M)) && bang(d(P.I, P.P), d(P.I, P.M))]],
  k122: [() => { const { O, A, B, C } = tam(62, 125), E = ch(A, B, C), F = ch(C, A, B), D = dx(A, O), N = ch(C, A, D), Q = [0, -1]; return { O, A, B, C, D, E, F, N, P: gl(A, Q, B, C), Q } },
    '(O:A) *ABC AD AE CF CN EN BD NF AQ v:EAB v:FCB v:NCA', ['nt:AENC ss:ENBD ti:ABACAPAQ'], 'P:270'],
  k177: [() => { const A = [-0.8, 0.6], B = [0.8, 0.6], M = [0, 1], C = [-0.3, 0.6], D = [0.35, 0.6], E = lai(M, C), F = lai(M, D); return { O, A, B, C, D, E, F, M, N: [0, -1], I: cc(A, C, E) } },
    '(O:M) AB MN ME MF EF c:ACE CI IN NB MA', ['nt:CDFE ti:MAMAMCME go:MCDDFE vg:AIMA']],
  k173: [() => { const A = A1, B = B1, M = cung(O, 1, 125), D = [0, -1], C = tren(M, B, d(M, A) / d(M, B)); return { O, A, B, M, C, D, I: tren(D, M, d(D, A) / d(D, M)) } },
    '(O:A) AB OD MA MB MD AC c:ABC 1:MA,MC v:OAD', ['vg:MDAC eq:DADB eq:DADC go:IAMIAB go:IBMIBA']],
  k175: [() => { const B = cung(O, 1, 160), C = cung(O, 1, 20), A = [0, 1], M = cung(O, 1, 50), I = ch(B, M, A), D = gl(B, I, C, M); return { O, A, B, C, M, I, D, E: gl(D, A, B, C), F: lai(A, D) } },
    '(O:A) AB BC CD BD MA BM DF BF 1:AB,AC v:IBM', ['eq:ABAD', (P) => bang(goc(P.A, P.M, P.D), goc(P.A, P.B, P.C)) && bang(goc(P.B, P.M, P.A), goc(P.D, P.M, P.A)), (P) => bang(dot(s(cc(P.B, P.E, P.F), P.B), s(P.A, P.B)), 0)]],
  k54: [() => { const { O, A, B, C } = tam(62, 125), I = [0, -1], D = gl(A, I, B, C); return { O, A, B, C, D, I, H: ch(A, B, C), M: ch(D, A, B), N: ch(C, A, I) } },
    '(O:A) *ABC AI AH DM CN BI CI v:HAB v:MDA v:NCA g1:ABD g1:ADC', ['ti:IBIBIDIA th:MHN']],
  k140: [() => { const { O, A: M, B: A, C: B } = ngoai(2.2), tg = [0, 0.5], D = tia(M, tg, O, 1), C = tia(tg, M, O, 1); return { O, M, A, B, C, D, H: gl(M, O, A, B), I: [-1, 0], E: mid(C, D) } },
    '(O:A) MA MB AB MD MO OA OB OD OE EA HC v:AMO v:BMO 1:CE,ED', ['nt:MAEOB ti:MCMDMAMA go:MHCMDO', (P) => bang(d(P.O, P.H) * d(P.O, P.M) + d(P.M, P.C) * d(P.M, P.D), d(P.M, P.O) ** 2)]],
  k21: [() => { const { O, A: I, B: A, C: B } = ngoai(2.4), tg = [0.1, 0.35], M = tia(I, tg, O, 1), N = tia(tg, I, O, 1), H = mid(M, N); return { O, I, A, B, M, N, H, D: lai(A, H), J: [-1, 0] } },
    '(O:A) IA IB AB IM IO AD BD ID MD', ['nt:AIBHO ss:MNBD go:IAJJAB go:IBJJBA']],
  g53: [() => { const { O, A: S, B: A, C: B, H } = ngoai(2.2), C = cung(O, 1, 195), D = tia(S, C, O, 1), M = ch(O, C, D); return { O, S, A, B, H, C, D, M, K: lai(A, B, cc(A, M, C)) } },
    '(O:A) SA SB AB SO OA OB SD OM AM AC c:AMC DK v:ASO v:BSO v:MOD', ['nt:SAOB ti:SHSOSASA ti:SASASCSD', (P) => bang(0, cr(s(P.K, P.D), s(mid(P.S, P.B), P.D)))]],
  g12: [() => { const { O, A, B, C, H } = ngoai(2.4), tg = [0, 0.45], N = tia(A, tg, O, 1), M = tia(tg, A, O, 1); return { O, A, B, C, M, N, H, E: gl(B, C, M, N) } },
    '(O:B) AB AC BC AN OB OC AO v:BAO v:CAO', ['nt:ABOC', (P) => cr(s(P.N, P.M), s(P.B, P.M)) * cr(s(P.N, P.M), s(P.O, P.M)) < 0, (P) => bang(1 / d(P.A, P.M) + 1 / d(P.A, P.N), 2 / d(P.A, P.E))]],
  k116: [() => { const { O, A, B, C } = ngoai(2.4), tg = [0, 0.3], N = tia(A, tg, O, 1), M = tia(tg, A, O, 1), P = gl(M, p(M, s(C, A)), B, C); return { O, A, B, C, M, N, H: mid(M, N), P, I: gl(N, P, A, C) } },
    '(O:B) AB AC BC AN OA OB OH BH BM PM NI 1:MH,HN', ['nt:ABOHC ti:ABABAMAN go:BHMBPM md:IAC']],
  b41: [() => { const { O, A, B, C, H: E } = ngoai(2.4), I = mid(B, E), u = p(I, per2(s(O, I))); return { O, A, B, C, E, I, D: gl(I, u, A, B), F: gl(I, u, A, C) } },
    '(O:B) AB AC BC AO OB OC OI OD OF DF AD AF 1:BI,IE v:BAO v:CAO', ['nt:ABOC eq:ODOF md:FAC', (P) => bang(d(P.B, P.A) * d(P.B, P.E) / d(P.A, P.E), 1)]],
  k82: [() => { const { O, A, B, C, H: I } = ngoai(1.9), tg = [0, 0.5], N = tia(A, tg, O, 1), M = tia(tg, A, O, 1), H = ch(O, M, N), D = lai(B, H), K = gl(M, N, B, C), E = lai(D, A); return { O, A, B, C, M, N, I, H, D, K, E } },
    '(O:B) AB AC BC AN AO OB OC OH BD DI OD AD CE CD v:HON v:BAO v:CAO', ['nt:ABHOC ti:OBOBOIOA go:ODIOAD', (P) => dtg(P, P.C, P.E, mid(P.K, P.A))]],
  b1: [() => { const { O, A, B, C, H } = ngoai(2.4), tg = [0, 0.65], E = tia(A, tg, O, 1), D = tia(tg, A, O, 1); return { O, A, B, C, H, D, E, X: ch(D, A, O), Y: ch(D, H, E), Z: ch(D, O, E) } },
    '(O:B) AB AC BC AE AO OB OC EO> EH> HD DX DY DZ v:BAO', ['nt:DHOE ti:AHAOADAE th:XYZ'], 'D:120 H:300>2,2 X:240'],
}
function per2(a) { return [-a[1], a[0]] }
