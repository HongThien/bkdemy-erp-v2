import { mid, ch, gl, tren, cung, dx, lai, tam, ngoai, d, p, s, k, cr, dot, cc, tia, hai, song, pg, vg } from '../../k9-hk2-vao-kho-2/may.mjs'
const O = [0, 0], A1 = [-1, 0], B1 = [1, 0], bang = (x, y) => Math.abs(x - y) < 1e-7
// nửa đường tròn đường kính AB, C ở góc g: H, M, N hình chiếu
const nua = (g) => { const C = cung(O, 1, g), H = [C[0], 0], M = ch(H, A1, C), N = ch(H, B1, C), I = mid(A1, H), K = mid(H, B1); return { O, A: A1, B: B1, C, H, M, N, I, K, P: gl(I, N, K, M) } }
// tam giác vuông A ở gốc, C = [c, 0], B = [0, b]
const vuong = (c, b) => ({ A: [0, 0], B: [0, b], C: [c, 0] })
export const BAI = {
  k62: [() => nua(65), 'n:AB:C AB AC BC CH HM HN MN IN KM HP v:HAC v:MHC v:NHC', ['nt:CMHN', 'vg:HPMN', 'go:CMNABC']],
  k212: [() => nua(65), 'n:AB:C AB AC BC CH HM HN MN IN KM HP v:HAC v:MHC v:NHC', ['nt:CMHN', 'vg:HPMN', 'go:CMNABC']],
  k117: [() => { const B = A1, C = B1, A = cung(O, 1, 118), H = ch(A, B, C), I = mid(A, H), E = ch(H, A, B), F = ch(H, A, C), [S1, S2] = hai(O, 1, I, d(A, I)), S = d(S1, A) > d(S2, A) ? S1 : S2; return { O, B, C, A, H, I, E, F, S, K: gl(E, F, B, C) } },
    'n:BC:A BC AB AC AH d:AH EF -EK -BK AO v:HAB', ['nt:BEFC', 'vg:AOEF', 'th:ASK']],
  k107: [() => { const B = A1, C = B1, A = cung(O, 1, 70), H = ch(A, B, C), O1 = mid(B, H), O2 = mid(H, C), M = ch(H, A, B), N = ch(H, A, C); return { A, B, C, H, O: O1, "O'": O2, M, N } },
    'n:BH:A n:HC:A AB AC BC AH MN v:HAB v:ABC', ['nt:ANHM', 'ti:AMABANAC', 'ti:AMABMNMN', "vg:OMMN vg:O'NMN"]],
  g5: [() => { const { O, A, B, C, M } = tam(62, 72), E = ch(M, A, B), F = ch(M, A, C), K = lai(A, M), D = gl(A, O, B, C); return { O, A, B, C, M, E, F, K, D, S: mid(E, F) } },
    '(O:A) AB AC BC AD AK BK ME MF EF SM v:EMA v:FMA', ['nt:AEMF', 'go:KBCMEF', 'ti:BCMEEFBK', 'ss:ADSM']],
  b2: [() => { const { O, A, B, C } = tam(62, 112), M = cung(O, 1, -115), D = ch(M, B, C), E = ch(M, A, B), F = ch(M, A, C); return { O, A, B, C, M, D, E, F } },
    '(O:A) AB AC BC MB MC MD ME MF -BE v:DMB v:EMA v:FMA', ['nt:MDFC', 'ti:MEMCMFMB', 'th:DEF']],
  k170: [() => { const { O, A, B, C } = tam(62, 100), H = ch(A, B, C), I = ch(A, B, vg(B, O, B)), K = ch(A, C, vg(C, O, C)); return { O, A, B, C, H, I, K, M: mid(A, I), N: mid(A, K) } },
    '(O:A) AB AC BC AH AI AK HK <IB> <KC> v:HAB v:IAB v:KAC', ['nt:AHBI', 'nt:AHCK', 'go:AHKABC', 'ti:AHAHAIAK']],
  g45: [() => { const { O, A, B, C } = tam(62, 112), P = cung(O, 1, 50), D = ch(P, A, C), E = ch(P, B, C), I = mid(A, B), F = mid(D, E); return { O, A, B, C, P, D, E, I, F } },
    '(O:A) AB AC BC PA PB PD PE DE PF IF v:DPC v:EPC', ['nt:PDEC', 'go:DPEAPB', 'ti:PDABPADE', 'vg:PFIF']],
  b57: [() => { const { O, A, B, C } = tam(62, 100), D = cung(O, 1, -120), H = ch(D, A, B), K = ch(D, B, C), I = ch(D, A, C), E = ch(C, A, D); return { O, A, B, C, D, H, K, I, E } },
    '(O:A) AB AC BC AD BD CD DH DK DI CE EK -BH v:ECA', ['nt:BHDK', 'go:DCIDBH', 'th:HKI', 'ss:EKBH']],
  b51: [() => { const { O, A, B, C } = tam(70, 118), T1 = vg(B, O, B), T2 = vg(C, O, C), H = ch(A, B, C), I = ch(A, B, T1), K = ch(A, C, T2), S = gl(B, T1, C, T2), D = gl(S, A, B, C), E = lai(A, S); return { O, A, B, C, H, I, K, S, D, E } },
    '(O:A) AB AC BC AH IS KS SA AE v:HAB v:IAB v:KAC', ['nt:AIBH', 'nt:AHCK', 'go:AHIAKH', (P) => d(P.S, P.D) / d(P.S, P.A) + d(P.S, P.D) / d(P.S, P.E) > 1]],
  g49: [() => { const { A, B, C } = vuong(2.2, 2.4), M = [0.7, 0], Q = mid(M, C), D = lai(M, B, Q), E = lai(C, B, Q), N = lai(D, A, Q); return { A, B, C, M, D, E, N, K: gl(M, D, C, N), H: gl(M, N, C, D) } },
    'AB AC BC d:MC BD AN CN CD MK MN ME ED KH NE v:ABC', ['nt:ABCD', 'ss:KHNE', 'go:ABDMED']],
  k150: [() => { const { A, B, C } = vuong(3.6, 2.0), M = [1.6, 0], O = mid(M, C), D = lai(M, B, O), E = lai(C, B, O), S = lai(D, A, O); return { A, B, C, M, O, D, E, S } },
    'AB AC BC d:MC BD AS CD CS ME DE v:ABC', ['nt:ABCD', 'go:SCAACB', 'go:ADMMDE']],
  g47: [() => { const { A, B, C } = vuong(3, 3.2), O = mid(A, C), D = lai(C, B, O), E = ch(A, O, B), T = [3, 1], H = gl(A, D, C, T), K = gl(A, E, C, T); return { A, B, C, O, D, E, H, K } },
    'd:AC AB BC OB AH AK CH CK v:ABC v:EAO v:CAH', ['nt:ABDE', 'go:EADEBD', 'go:AHKBCO', 'md:KHC']],
  k197: [() => { const { A, B, C } = vuong(3, 2.2), M = [1.8, 0], Q = mid(M, C), D = lai(M, B, Q), N = lai(C, B, Q); return { A, B, C, M, D, N } },
    'AB AC BC d:MC BD MN CD v:ABC', ['nt:ABCD', 'ti:BMBDBNBC', 'dq:ABMNCD']],
  k20: [() => { const A = [0, 0], B = [0, 2], C = [1.5, 0], O = mid(A, B), D = lai(B, C, O), I = tia(O, C, O, 1), H = ch(A, O, C), M = gl(A, H, B, C); return { A, B, C, O, D, I, H, M, K: mid(B, D) } },
    'd:AB AB AC BC OC AM HD HB v:ABC v:HAO', ['nt:ACDH', 'go:CHDABC', 'ti:OHOCOBOB', 'go:BHMMHD', 'ti:MBMDMKMC', 'ti:MDBCMBCD']],
  k30: [() => { const A = [0, 0], B = [0, 2], C = [1.5, 0], O = mid(A, B), D = lai(B, C, O), H = ch(A, O, C), E = lai(A, H, O); return { A, B, C, O, D, H, E } },
    'd:AB AB AC BC OC AE OE CE DE DH v:ABC v:HAO', ['nt:ACEO', 'vg:OECE', 'ti:CACACHCO', 'ti:CHCOCDCB', 'go:CHDCBO', (P) => bang(d(P.E, P.H) ** 2, d(P.D, P.E) ** 2 + d(P.D, P.H) ** 2)]],
  k149: [() => { const A = [0, 0], B = [0, 2], C = [1.5, 0], O = mid(A, B), D = lai(B, C, O), H = ch(A, O, C), M = gl(A, H, B, C), K = ch(O, B, C); return { A, B, C, O, D, H, M, K } },
    'd:AB AB AC BC OC AM HD HB OK v:ABC v:HAO v:KOB', ['nt:ACDH', 'ti:OHOCOBOB', 'go:BHMMHD', 'ti:MBMDMKMC']],
}
