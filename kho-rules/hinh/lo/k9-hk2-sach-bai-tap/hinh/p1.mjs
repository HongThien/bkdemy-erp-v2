import { mid, ch, gl, tren, cung, dx, lai, d, p, s, k, cr, dot, cc, tia, hai, song, pg } from '../../k9-hk2-vao-kho-2/may.mjs'
const O = [0, 0], A1 = [-1, 0], B1 = [1, 0], bang = (x, y) => Math.abs(x - y) < 1e-7
const goc = (a, b, c) => Math.atan2(Math.abs(cr(s(a, b), s(c, b))), dot(s(a, b), s(c, b)))
const hx = (x) => Math.sqrt(1 - x * x)
export const BAI = {
  // B1: C trung điểm OA, MN vuông góc OA tại C, K trên cung nhỏ BM
  k1: [() => { const C = [-0.5, 0], M = [-0.5, hx(0.5)], N = [-0.5, -hx(0.5)], K = cung(O, 1, 85), H = gl(A1, K, M, N), P = gl(B1, K, M, N); return { O, A: A1, B: B1, C, M, N, K, H, P } },
    '(O:A) AB NP AK BP AM AN KM KN v:CAM 1:AC,CO', 'nt:BCHK go:MHKANK ti:AMAMAHAK ti:HMPNHNPM'],
  g38: [() => { const I = [-0.5, 0], C = [-0.5, hx(0.5)], D = [-0.5, -hx(0.5)], K = cung(O, 1, 100), H = gl(A1, K, C, D); return { O, A: A1, B: B1, I, C, D, K, H, N: ch(D, C, B1), M: ch(D, A1, C) } },
    '(O:A) AB CD AK BC AC -AM DN DM v:IAC v:NDC v:MDA 1:AI,IO', ['nt:BIHK dq:MNABCD', (P) => bang(d(P.A, P.H) * d(P.A, P.K), 1)]],
  k125: [() => { const C = [-0.5, 0], M = [-0.5, hx(0.5)], N = [-0.5, -hx(0.5)], E = cung(O, 1, 60), H = gl(A1, E, M, N); return { O, A: A1, B: B1, C, M, N, E, H } },
    '(O:A) AB MN AE BM BN EM EN EB v:CAM 1:AC,CO', ['nt:BCHE ti:AHAEABAC eq:BMMN eq:BMBN']],
  k139: [() => { const F = [-0.4, 0], C = [-0.4, hx(0.4)], D = [-0.4, -hx(0.4)], M = cung(O, 1, 60), E = gl(A1, M, C, D); return { O, A: A1, B: B1, C, D, F, M, E } },
    '(O:A) AB CD AM MC MD v:FAC', ['nt:BMEF ti:ACACAEAM go:CMAAMD']],
  b16: [() => { const A = A1, C = B1, B = [0.4, 0], M = mid(A, B), D = [M[0], hx(M[0])], E = [M[0], -hx(M[0])], F = ch(B, C, D), S = gl(B, D, M, F), H = gl(C, S, A, D), K = gl(C, S, D, E); return { O, A, B, C, D, E, F, M, S, H, K } },
    '(O:A) AC DE BD CD BF MF CH AD AE BE v:MAD v:FBC 1:AM,MB', ['nt:BMDF eq:ADAE md:MDE', (P) => bang(d(P.M, P.F) ** 2, d(P.M, P.B) * d(P.M, P.C)), (P) => bang(d(P.D, P.A) / d(P.D, P.H) + d(P.D, P.B) / d(P.D, P.S), d(P.D, P.E) / d(P.D, P.K))]],
  k174: [() => { const H = [-0.4, 0], C = [-0.4, hx(0.4)], D = [-0.4, -hx(0.4)], K = cung(O, 1, 40), I = gl(A1, K, C, D); return { O, A: A1, B: B1, C, D, H, K, I } },
    '(O:A) AB CD AK KC v:HAC', ['nt:HIKB ti:AIAKAHAB']],
  b55: [() => { const I = [-0.5, 0], C = [-0.5, hx(0.5)], D = [-0.5, -hx(0.5)], M = cung(O, 1, 60), H = gl(A1, M, C, D); return { O, A: A1, B: B1, I, C, D, M, H } },
    '(O:A) AB CD AM MB MC v:IAC 1:AI,IO', ['nt:BMHI ti:ACACAHAM']],
  // B2
  b28: [() => { const I = [-0.6, 0], C = [-0.6, 0.8], D = [-0.6, -0.8], E = cung(O, 1, 95), K = gl(A1, E, C, D), P = gl(B1, E, C, D), Q = gl(A1, P, B1, K); return { O, A: A1, B: B1, C, D, E, I, K, P, Q, T: mid(K, P) } },
    '(O:A) AB DP AE BP AP BK IE IQ -TE -TQ v:IAC 1:KT,TP', ['nt:KEBI ti:AKAEAIAB go:EIKKIQ']],
  k118: [() => { const E = [0.25, 0], M = [0.25, hx(0.25)], N = [0.25, -hx(0.25)], C = [0.25, 0.6], K = lai(B1, C), I = gl(A1, K, M, N), D = lai(A1, C); return { O, A: A1, B: B1, M, N, E, C, K, I, D: lai(B1, I) } },
    '(O:A) AB NI BK AI AD IB DK DE v:EAM', ['nt:AKCE ti:BMBMBCBK go:KDAADE', (P) => bang(d(P.O, P.D), 1)]],
  k166: [() => { const N = [0.4, 0], A = [0.4, hx(0.4)], B = [0.4, -hx(0.4)], I = [-1, 0], K = [1, 0], M = cung(O, 1, 95), D = gl(K, M, A, B), C = gl(I, M, A, B), E = gl(I, D, C, K); return { O, A, B, I, K, N, M, D, C, E } },
    '(O:I) IK BC IC KM IE CK v:NIA', ['nt:INDM ti:NDNCNINK', (P) => bang(d(P.O, P.E), 1)]],
  k44: [() => { const H = [0.4, 0], D = cung(O, 1, 100), C = gl(A1, D, H, [0.4, 1]), M = gl(B1, D, H, [0.4, 1]), K = [0.4, (1 - 0.4 * D[0]) / D[1]], E = lai(A1, M); return { O, A: A1, B: B1, H, D, C, M, K, E, d: p(C, [0, 0.22]) } },
    'n:AB:D AB AC BD AE DE DK HC> v:HAC', ['nt:ADMH th:BEC eq:KDKE'], 'M:340'],
  g26: [() => { const M = [-0.5, 0], C = [-0.5, hx(0.5)], I = [-0.5, 0.6], D = lai(A1, I), K = gl(B1, D, M, C); return { O, A: A1, B: B1, M, C, I, D, K } },
    'n:AB:C AB AD MK BK AK v:MAC 1:AM,MO', ['nt:BDIM', (P) => bang(d(P.M, P.I) * d(P.M, P.K), 0.75)]],
  k65: [() => { const I = [-0.6, 0], C = [-0.6, 0.8], D = [-0.6, -0.8], E = cung(O, 1, 95), K = gl(A1, E, C, D), P = gl(B1, E, C, D), Q = gl(A1, P, B1, K), J = mid(K, P), F = ch(P, E, Q), M = gl(J, O, E, Q); return { O, A: A1, B: B1, C, D, E, I, K, P, Q, J, F, M } },
    '(O:A) AB DP AE BP AP BK EQ PF JM OQ KM IF v:IAC v:FPE', ['nt:KEBI ti:PQPAPEPB ss:KMIF vg:OQJQ']],
  k76: [() => { const C = cung(O, 1, 115), H = tren(B1, C, 0.35), K = [H[0], 0], D = gl(A1, C, H, K), I = mid(D, H), S = cc(I, C, K); return { O, A: A1, B: B1, C, H, K, D, I, S, P: mid(A1, D), Q: mid(H, B1) } },
    'n:AB:C AB BC AD DK IC CK -SC v:KAD', ['nt:AKHC ti:KAKBKHKD vg:ICOC th:PQS']],
  k70: [() => { const P = A1, Q = B1, D = [0.4, 0], A = [0.4, hx(0.4)], B = [0.4, -hx(0.4)], C = [0.4, 1.9], I = lai(P, C), K = gl(I, Q, A, B); return { O, P, Q, D, A, B, C, I, K } },
    '(O:P) PQ BC CP IQ IA IB v:DPA', ['nt:PDKI ti:CICPCKCD eq:PAPB']],
  k171: [() => { const P = A1, Q = B1, D = [0.4, 0], A = [0.4, hx(0.4)], B = [0.4, -hx(0.4)], C = [0.4, 1.9], I = lai(P, C), K = gl(I, Q, A, B); return { O, P, Q, D, A, B, C, I, K, d: [0.4, -1.3] } },
    '(O:P) PQ <BC> CP IQ IA BQ BI v:DPA', ['nt:PDKI ti:KBIQBQBI go:AIKKIB', (P) => bang(d(P.A, P.C) / d(P.B, P.C), d(P.A, P.K) / d(P.B, P.K))]],
  // B3
  k26: [() => { const M = [0.5, 0], C = [0.5, hx(0.5)], D = [0.5, -hx(0.5)], E = cung(O, 1, 255), H = ch(C, A1, E), F = ch(A1, C, E), I = gl(M, F, D, E); return { O, A: A1, B: B1, M, C, D, E, H, F, I } },
    '(O:A) AB CD AE CE CH AF MI DI v:MAC v:HCA v:FAC', ['nt:CMFH ss:MFCH eq:EIEF', (P) => bang(d(P.M, P.C) * d(P.M, P.D), 0.75)]],
  g7: [() => { const C = cung(O, 1, 115), H = [C[0], 0], D = cung(O, 1, 50), K = ch(C, A1, D), I = gl(A1, D, C, H), P = gl(C, K, H, D); return { O, A: A1, B: B1, C, D, H, K, I, P } },
    'n:AB:C AB CH CD CB AD CP HD IP v:HAC v:KCA', ['nt:AHKC go:KCHDCB ti:AIADAHAB ss:IPCD']],
}
