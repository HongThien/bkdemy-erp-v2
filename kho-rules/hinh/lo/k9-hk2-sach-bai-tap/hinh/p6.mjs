import { mid, ch, gl, tren, cung, dx, dxd, lai, tam, tia, d, p, per, song } from '../../k9-hk2-vao-kho-2/may.mjs'
const O = [0, 0], A1 = [-1, 0], B1 = [1, 0], bang = (x, y) => Math.abs(x - y) < 1e-7
const tg = (M, x) => gl(M, p(M, per(M)), [x, 0], [x, 1])      // tiếp tuyến tại M cắt đường thẳng đứng x = ±1
// tam giác nhọn nội tiếp (O;1) với AH = √2: A trên, BC nằm ngang
const caoR2 = (g) => { const A = cung(O, 1, g), yb = A[1] - Math.SQRT2, xb = Math.sqrt(1 - yb * yb), B = [-xb, yb], C = [xb, yb], H = [A[0], yb]; return { O, A, B, C, H, M: ch(H, A, B), N: ch(H, A, C) } }
const tl = tam(62, 112), t2 = tam(70, 120), t3 = tam(75, 103)
export const BAI = {
  k13: [() => { const M = cung(O, 1, 115), C = tg(M, -1), D = tg(M, 1), P = gl(C, D, A1, B1); return { O, A: A1, B: B1, M, C, D, P, E: gl(A1, M, B1, D), F: gl(B1, M, A1, C) } },
    'n:AB:M AB AF BE PD AE BF OC OD OM v:AOF v:BOE v:MOC', ['nt:ACMO go:CAMODM ti:PAPOPCPM th:EFP']],
  b6: [() => { const C = A1, D = B1, E = cung(O, 1, 65), A = tg(E, -1), B = tg(E, 1); return { O, C, D, E, A, B, H: [E[0], 0], x: [-1, A[1] + 0.4] } },
    '(O:C) CD Cx AB DB AD BC OA OB EH v:CDA v:DCB v:HCE', ['vg:OEAB vg:OAOB', (P) => bang(d(P.A, P.C) + d(P.B, P.D), d(P.A, P.B)), (P) => d(gl(P.A, P.D, P.B, P.C), mid(P.E, P.H)) < 1e-7]],
  b54: [() => { const M = cung(O, 1, 120), D = tg(M, -1), E = tg(M, 1), N = gl(B1, M, A1, [-1, 1]), I = gl(B1, M, O, [0, 1]); return { O, A: A1, B: B1, M, D, E, N, I, K: gl(A1, I, B1, D) } },
    'n:AB:M AN BE DE BN OD OE OI AI BD v:AOD v:BOE v:MOD v:OAI', ['nt:ADMO vg:ODOE th:NKO', (P) => bang(d(P.A, P.D) * d(P.B, P.E), 1)]],
  k19: [() => { const A = cung(O, 1, 100), B = A1, C = B1, D = tg(A, -1), E = tg(A, 1), G = gl(B, E, A, C), K = gl(A, B, C, D); return { O, A, B, C, D, E, M: mid(A, B), N: mid(A, C), G, K, X: mid(B, G), Y: mid(C, K) } },
    '(O:A) *ABC DE BD CE BE CD MN CX BY v:ABC v:BCD v:CBE', ['dq:MNBECD go:XCBYBC', (P) => bang(d(P.G, P.A) / d(P.G, P.C), d(P.B, P.A) ** 2 / d(P.B, P.C) ** 2)], 'M:180 K:40'],
  b40: [() => { const M = cung(O, 1, 120), D = tg(M, -1), E = tg(M, 1); return { O, A: A1, B: B1, M, D, E, N: gl(B1, M, A1, [-1, 1]) } },
    'n:AB:M AN BE DE BN OD OM v:AOD v:BOE v:MOD', ['nt:ADMO md:DNA', (P) => bang(d(P.A, P.D) * d(P.B, P.E), 1)]],
  b9: [() => { const C = cung(O, 1, 65), K = mid(B1, C), D = gl(O, K, B1, [1, 1]), H = [C[0], 0], I = mid(C, H); return { O, A: A1, B: B1, C, K, D, H, I, E: gl(B1, I, A1, [-1, 1]) } },
    'n:AB:C AB BC CH OD AE BD BE v:HOC v:KOB v:BOD v:AOE 1:CI,IH', 'nt:OHCK vg:OCCD th:ECD', 'K:330'],
  b47: [() => { const C = [-1, 1.5], E = dxd(A1, O, C), K = tg(E, 1), H = [E[0], 0]; return { O, A: A1, B: B1, C, E, K, H, G: gl(E, H, C, B1), I: gl(A1, E, O, C) } },
    '(O:A) AB AC BK CK OC OK EH AE CB v:AOC v:BOK v:EOC v:HAE', ['nt:CAOE vg:OCOK ss:IGAB', (P) => bang(d(P.C, P.A) * d(P.K, P.B), 1)]],
  l49573b: [() => { const M = cung(O, 1, 120), C = tg(M, -1), D = tg(M, 1); return { O, A: A1, B: B1, M, C, D, K: gl(B1, M, A1, [-1, 1]) } },
    'n:AB:M AK BD CD BK AM OC OD OM KO AD v:AOC v:BOD v:MOC', ['vg:OCOD', (P) => bang(d(P.K, P.M) / d(P.A, P.M), d(P.M, P.O) / d(P.M, P.D)) && bang(d(P.K, P.O) / d(P.A, P.D), d(P.M, P.O) / d(P.M, P.D))]],
  k72: [() => { const D = [-1, 1.6], C = dxd(A1, O, D), H = [C[0], 0]; return { O, A: A1, B: B1, C, D, F: lai(B1, D), H, K: gl(B1, D, C, H), x: [-1, 2] } },
    'n:AB:C AB Ax DB DC OC CH CF CB v:AOD v:COD v:HAC', ['nt:AOCD ti:DADADFDB go:DCFDBC md:KCH']],
  k3: [() => { const M = [-1, 1.4], C = dxd(A1, O, M), H = [C[0], 0]; return { O, A: A1, B: B1, M, C, I: gl(O, M, A1, C), D: lai(B1, M), H, K: gl(B1, M, C, H), x: [-1, 1.8] } },
    'n:AB:C AB Ax MC OM AC BC MB CH v:AOM v:COM v:HAC', ['nt:AMCO ti:OIOMOAOA ss:OMBC md:KCH']],
  k112: [() => { const g = caoR2(100); return { O, A: g.A, B: g.B, C: g.C, H: g.H, M: g.M, N: g.N } },
    '(O:A) *ABC AH HM HN MN v:HAB v:MHA v:NHA', ['nt:AMHN ti:AHAHAMAB go:ANMABC th:MON', (P) => bang(d(P.A, P.H), Math.SQRT2)]],
  k147: [() => { const { A, B, C } = t2, H = t2.D, M = ch(H, A, B), N = ch(H, A, C), E = dx(A, O); return { O, A, B, C, H, M, N, E, I: gl(A, E, M, N), K: tia(M, N, O, 1) } },
    '(O:A) *ABC AH HM HN AE MK AK v:HAB v:MHA v:NHA', ['nt:AMHN ti:AMABANAC vg:AEMN eq:AHAK']],
  b49: [() => { const t = tam(60, 95), { A, B, C, E, F } = t; return { O, A, B, C, E, F, H: ch(E, A, B), K: ch(E, B, C), I: mid(E, F) } },
    '(O:A) *ABC BE CF EH EK EF v:EBA v:HEB v:KEB v:FCA', ['nt:BHEK ti:BHBABKBC th:HIK md:IEF']],
  k217: [() => { const { A, B, C } = tl, D = tl.D, N = ch(D, A, B), T = ch(D, A, C); return { A, B, C, D, N, T, E: gl(D, song(D, A, B), N, T) } },
    '*ABC AD DN DT NT DE CE v:DAB v:NDA v:TDA', ['nt:ANDT go:DNTDAT ti:DNDCDEDA vg:CEAB']],
  b58: [() => { const { A, B, C } = t3, H = t3.D, E = ch(H, A, B), F = ch(H, A, C); return { O, A, B, C, H, E, F, M: tia(F, E, O, 1), N: tia(E, F, O, 1) } },
    '(O:A) *ABC AH HE HF MN HM HN v:HAB v:EHA v:FHA', ['nt:AEHF go:AEFACB eq:AMAN eq:AMAH']],
  k11: [() => { const g = caoR2(80); return { O, A: g.A, B: g.B, C: g.C, H: g.H, M: g.M, N: g.N } },
    '(O:A) *ABC AH HM HN MN OA v:HAB v:MHA v:NHA', ['nt:AMHN go:ANMABC vg:OAMN th:MON', (P) => bang(d(P.A, P.H), Math.SQRT2)]],
  g42: [() => { const t = tam(66, 100), { A, B, C, E, F } = t, H = ch(E, A, B), K = ch(E, B, C); return { O, A, B, C, E, F, H, K, I: mid(E, F) } },
    '(O:A) *ABC BE CF EH EK EF HK v:EBA v:HEB v:KEB v:FCA', ['nt:BHEK ti:BHBABEBE go:BACBKH th:HIK md:IEF']],
}
