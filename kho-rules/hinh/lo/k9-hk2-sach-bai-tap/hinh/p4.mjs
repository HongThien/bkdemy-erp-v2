import { mid, ch, gl, tren, cung, dx, lai, tam, ngoai, d, p, s, k, cr, dot, per, cc, tia, tt, song, vg, hai, pg } from '../../k9-hk2-vao-kho-2/may.mjs'
const R = Math.PI / 180, O = [0, 0], huong = (A, g) => p(A, [Math.cos(g * R), Math.sin(g * R)]), bang = (x, y) => Math.abs(x - y) < 1e-7
// M chạy trên d vuông góc OA tại A (A bên trái O)
const c5 = (n, y) => { const A = [-n, 0], M = [-n, y], [B, C] = tt(M, O, 1); return { A, M, B, C, H: gl(B, C, O, M), K: gl(B, C, O, A) } }
const c5pq = (ten) => [() => { const { A: H, M, B: A, C: B, H: I, K } = c5(2, 1.8), P = gl(O, p(O, per(s(M, O))), M, A), Q = gl(O, p(O, per(s(M, O))), M, B); return { O, H, M, A, B, I, K, P, Q, d: tren(H, M, 1.3) } },
  '(O:A) MA MB AB OM OA OB OH HM> PQ MP MQ v:HOM v:OMP', ['nt:MHOA ti:OIOMOAOA ti:OHOKOAOA vg:OMPQ vg:OMAB']]
export const BAI = {
  k163: [() => { const { O, A, B: N, C: M } = ngoai(2.1), X = huong(A, 14), B = tia(X, A, O, 1), C = tia(A, X, O, 1), H = mid(B, C), I = gl(M, N, O, A), D = lai(M, H); return { O, A, M, N, B, C, H, I, D } },
    '(O:M) AM AN MN AO AC MD ND 1:BH,HC', ['nt:AMOH ti:AIAOAMAM ss:NDBC']],
  k128: [() => { const { O, A, B: M, C: N } = ngoai(2.1), X = huong(A, 14), P = tia(X, A, O, 1), Q = tia(A, X, O, 1), I = mid(P, Q), J = gl(A, Q, M, N); return { O, A, M, N, P, Q, I, J } },
    '(O:M) AM AN MN AQ AO IM IN 1:PI,IQ', ['nt:AMOIN go:JIMJIN', 'ti:APAQAMAM ti:APAQAIAJ']],
  k119: [() => { const { O, A, B, C, M: I } = tam(64, 130), S = gl(A, p(A, per(A)), B, C), H = ch(A, S, O), D = ch(A, B, C), E = ch(C, A, B), Q = mid(B, E), K = gl(Q, D, A, H); return { O, A, B, C, S, I, H, D, E, Q, K } },
    '(O:A) *ABC SA SB SO OI OA AK AD CE QK v:AOS v:DAB v:ECA v:HAO 1:BQ,QE', ['nt:SAOI go:OAHIAD ti:BQBABDBI'], 'E:110 Q:210'],
  k192: [() => { const { O, A, B, C, M } = tam(64, 130), E = gl(A, p(A, per(A)), B, C), D = ch(A, B, C), F = ch(B, A, C), H = ch(A, E, O), I = mid(C, F), P = ch(B, A, H); return { O, A, B, C, E, M, D, F, H, I, P } },
    '(O:A) *ABC EA EB EO OM OA AP AD BF BP v:AOE v:DAB v:FBA v:HAO v:MOB', ['nt:AOME go:OAMHAD ti:CACICDCM th:IDP'], 'H:200 P:320'],
  k142: [() => { const { O, A: M, B: A, C: B } = ngoai(2.1), X = huong(M, 14), D = tia(X, M, O, 1), E = tia(M, X, O, 1), I = gl(M, X, A, B), C = lai(A, p(A, s(X, M))), K = gl(M, X, C, B); return { O, M, A, B, C, D, E, I, K, d: tren(M, E, 1.12) } },
    '(O:A) MA MB AB OA OB AC CB ME> v:AMO v:BMO', ['nt:MAOB go:MAIBKI ti:IDIEIMIK']],
  k159: [() => { const { O, A, B, C } = tam(62, 125), M = [0, -1 / Math.cos(62 * R)], Y = song(M, B, A), D = tia(Y, M, O, 1), E = tia(M, Y, O, 1), F = gl(M, Y, B, C), I = gl(M, Y, A, C), u = k(I, 1 / d(I, O)), P = d(u, mid(A, B)) < d(k(u, -1), mid(A, B)) ? u : k(u, -1), Q = k(P, -1); return { O, A, B, C, M, D, E, F, I, P, Q } },
    '(O:A) *ABC MB MC ME PQ', ['nt:BOICM ti:FIFMFDFE vg:MFPQ vg:PFMQ vg:QFMP']],
  k6: [() => { const { O, A, B, C } = ngoai(2.1), X = huong(A, 8), E = tia(X, A, O, 1), F = tia(A, X, O, 1), I = mid(E, F), K = lai(C, I); return { O, A, B, C, E, F, I, K } },
    '(O:B) AB AC AF OB OC BK CK KF AK v:BAO v:CAO', ['nt:ABIOC go:AOCBKC ss:BKEF']],
  w1: [() => { const { O, A: S, B: C, C: D } = ngoai(2), X = huong(S, 14), A = tia(X, S, O, 1), B = tia(S, X, O, 1), H = mid(A, B), K = gl(A, p(A, s(C, S)), C, D), E = mid(B, D), F = ch(E, A, D); return { O, S, A, B, C, D, H, K, E, F } },
    '(O:A) SC SD SB SO OH CD AK BK BD AD EF 1:AH,HB 2:BE,ED v:HOB v:FEA', ['nt:ADHK nt:CDHOS', (P) => bang(d(P.S, P.D) ** 2, 3), (P) => Math.abs(cr(s(P.K, P.B), s(mid(P.S, P.C), P.B))) < 1e-7]],
  w14: [() => { const { O, A: M, B: A } = ngoai(2.1), X = huong(M, 14), B = tia(X, M, O, 1), C = tia(M, X, O, 1), H = ch(A, M, O), K = mid(B, C), Y = p(B, s(A, M)), N = gl(B, Y, A, H), P = gl(B, Y, A, C); return { O, M, A, B, C, H, K, N, P } },
    '(O:A) MA MC OM OK AH AC BP HB HC v:HAM v:KOM 1:BK,KC', ['nt:MOKA ti:MBMCMAMA ti:MBMCMHMO go:BHAAHC md:NBP'], 'K:300 P:70'],
  w18: [() => { const { O, A: M, B: A, C: B } = ngoai(2.1), X = huong(M, 14), D = tia(X, M, O, 1), C = tia(M, X, O, 1), H = mid(C, D), K = gl(D, p(D, s(A, M)), A, B); return { O, M, A, B, C, D, H, K, d: tren(M, C, 1.12) } },
    '(O:A) MA MB MC> AB OM AC AH BH DK HK 1:CH,HD', ['nt:ABMOH ti:MAMAMCMD go:AHMMHB ss:HKAC']],
  k108: [() => { const { A, M, B, C, H, K } = c5(2, 1.3); return { O, A, M, B, C, H, K, d: tren(A, M, 1.3) } },
    '(O:B) MB MC BC OM OA AM> v:AOM', ['nt:ABOCM ti:OHOMOBOB ti:OKOAOHOM']],
  k206: c5pq(),
  b26: [() => { const H = [-2, 0], M = [-2, 1.4], [P, Q] = tt(M, O, 1), N = gl(M, P, O, p(O, per(Q))), I = gl(P, Q, O, H), K = gl(P, Q, O, M); return { O, H, M, P, Q, N, I, K, d: tren(H, M, 1.3) } },
    '(O:P) MP MQ PQ OM OH HM> OQ ON v:OQN v:HOM', ['nt:MPOQ eq:ONMN ti:IOOHOKOM']],
  k138: [() => { const { A, M, B: E, C: F, H, K: B } = c5(2, 1.3); return { O, A, M, E, F, B, H, d: tren(A, M, 1.3) } },
    '(O:E) ME MF EF OM OA AM> v:AOM', ['nt:MEOF vg:OMEF ti:OAOBOHOM']],
  b13: c5pq(),
}
