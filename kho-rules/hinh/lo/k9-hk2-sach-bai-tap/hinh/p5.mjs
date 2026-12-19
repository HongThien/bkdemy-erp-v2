import { mid, ch, gl, tren, cung, dx, lai, tam, ngoai, d, p, s, k, cr, dot, cc, tia, hai, song, pg, vg, tt } from '../../k9-hk2-vao-kho-2/may.mjs'
const O = [0, 0], A1 = [-1, 0], B1 = [1, 0], bang = (x, y) => Math.abs(x - y) < 1e-7
const goc = (a, b, c) => Math.atan2(Math.abs(cr(s(a, b), s(c, b))), dot(s(a, b), s(c, b)))
const tiep = (c) => p(c, [-c[1], c[0]])   // điểm thứ hai trên tiếp tuyến tại c của (O;1)
export const BAI = {
  w7: [() => { const { A, B, C, H } = ngoai(2.3), D = dx(B, O), E = lai(D, A), M = tren(B, C, 1.7), N = ch(M, A, B); return { O, A, B, C, D, E, H, M, N } },
    '(O:B) AB AC BM BD AD AO MN BE v:NAM', ['nt:ABOC', 'ti:ABABAEAD ti:ABABAHAO go:HDOHBE', (P) => d(gl(P.B, P.E, P.M, P.N), mid(P.M, P.N)) < 1e-7]],
  g69: [() => { const C = cung(O, 1, 68), H = mid(A1, C), D = gl(O, H, A1, [-1, 1]), E = lai(B1, D), K = ch(C, A1, B1), M = dx(C, K), I = ch(M, B1, H), F = ch(K, B1, C); return { O, A: A1, B: B1, C, D, E, H, K, M, I, F } },
    '(O:A) AB AC OD DA DB CM BI BC KF v:HOA v:KCA v:IMH v:FKB', ['nt:ADCO', 'ti:DHDODEDB go:DHEOBE', 'th:FIM']],
  g48: [() => { const { A: S, B: A, C: B } = ngoai(1.55), D = dx(B, O), E = lai(D, S), J = gl(S, D, A, B), T = mid(E, B), Q = gl(O, T, A, B), M = gl(J, vg(J, E, D), B, D), I = gl(E, B, S, O); return { O, S, A, B, D, E, J, T, Q, M, I } },
    '(O:B) SA SB AB SD SO BD OQ EB JM v:JME 1:ET,TB', ['nt:SAOB', 'ss:OTED', 'md:QJB', 'th:IQM']],
  k78: [() => { const C = cung(O, 1, 62), D = gl(A1, [-1, 1], C, tiep(C)), H = ch(C, A1, B1), M = gl(B1, D, C, H), E = gl(A1, C, O, D); return { O, A: A1, B: B1, C, D, H, M, E } },
    '(O:A) AB DA DC OD OC BC CH BD AC v:HCA v:ADO v:CDO', ['nt:OADC', 'ss:ODBC', (P) => bang(2 * goc(P.A, P.C, P.H), goc(P.A, P.O, P.C)), (P) => bang(d(P.O, P.C) / d(P.E, P.M) - d(P.E, P.O) / d(P.E, P.D), 1)]],
  k121: [() => { const { A: S, B: A, C: B } = ngoai(2.1), D = dx(B, O), C = lai(D, S), I = mid(A, B), M = lai(C, I); return { O, S, A, B, D, C, I, M } },
    '(O:A) SA SB AB SO BD SD CM', ['nt:SAOB', 'ti:SASBSCSD', 'th:AOM'], 'C:240'],
  k196: [() => { const D = cung(O, 1, 128), C = gl(D, tiep(D), B1, [1, 1]), M = lai(A1, C), K = gl(O, C, B1, D), E = mid(C, K), H = lai(B1, E); return { O, A: A1, B: B1, C, D, M, K, E, H } },
    'n:AB:D AB BC DC OC BD AC BH AK v:BAC v:DOC', ['nt:OCDB', 'ti:AMACABAB', 'vg:AKBE']],
  g9: [() => { const C = cung(O, 1, 52), M = gl(A1, [-1, 1], C, tiep(C)), H = gl(O, M, A1, C), E = lai(B1, M), F = gl(A1, E, O, M), K = ch(F, A1, B1); return { O, A: A1, B: B1, C, M, H, E, F, K } },
    'n:AB:C AB MA MC MB OM AC AF FK HK HB v:AMO v:KFA', ['nt:MAOC', 'ti:OBOBOHOM', 'go:AHKAFK', 'vg:HKHB']],
  d003257: [() => { const { A, B, C, H } = ngoai(2.3), M = [-1, 0], N = [1, 0], D = dx(B, O), E = ch(C, B, D), K = gl(A, D, C, E); return { O, A, B, C, H, M, N, D, E, K } },
    '(O:B) AB AC BC AN BD CE AD v:ECB', ['nt:ABOC', 'vg:OABC ti:OAOHOBOB ti:AMANAHAO', 'md:KCE']],
  k157: [() => { const { A: M, B: A, C: B, H } = ngoai(2.2), I = [-1, 0], D = dx(A, O), C = lai(D, M); return { O, M, A, B, H, I, D, C } },
    '(O:A) MA MB AB MO AD MD', ['nt:MABO', 'ti:MAMAMHMO ti:MAMAMCMD', 'ti:IHIOIMOH']],
  k162: [() => { const C = [2, 0], D = tt(C, O, 1).sort((a, b) => b[1] - a[1])[0], E = gl(C, D, A1, [-1, 1]), H = gl(A1, D, O, E), K = lai(B1, E), M = gl(O, [0, 1], C, E); return { O, A: A1, B: B1, C, D, E, H, K, M } },
    '(O:A) AC CE EA AD OE BE OM v:OMA v:DOC', ['nt:AEDO', 'ti:EHEOEKEB', (P) => bang(d(P.A, P.E) / d(P.E, P.M) - d(P.E, P.M) / d(P.C, P.M), 1)], 'H:200'],
  g67: [() => { const { A, B, C, H } = ngoai(2.3), D = dx(B, O), K = ch(C, B, D), I = gl(A, D, C, K); return { O, A, B, C, H, D, K, I } },
    '(O:B) AB AC BC AO BD AD CI HI CD v:KCB', ['nt:ABOC', 'ss:HOCD', 'ti:CKOCACKD', 'vg:HIAB']],
  k23: [() => { const M = [-1, 1.7], N = tt(M, O, 1).find((q) => d(q, A1) > 0.01), C = lai(B1, M), u = p(O, s(C, A1)), I = gl(O, u, B1, C), E = gl(O, u, A1, N), F = gl(A1, C, N, B1); return { O, A: A1, B: B1, M, N, C, I, E, F } },
    '(O:A) AB MA MN MB AF BF AE IE EB', ['nt:AMNO', 'vg:EBAB', 'th:MEF', 'go:AICCIN']],
}
