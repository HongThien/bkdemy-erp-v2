// Nhóm D (tam giác vuông, điểm trên cạnh, phân giác) và E (ba đường cao)
import { mid, tren, dx, chan, giao, ss, vg, pg, d } from '../k8-hk2-mo-hinh/hinh.mjs'
import { nhom, nangCao, B, R, tg, doi } from './cong-cu.mjs'
const T = '=AB =BC =CA'
nhom('D1')
{ const P = R(8, 6), { A, B: b, C } = P, M = tren(C, b, 0.6), I = giao(M, vg(M, b, C), A, b), D = giao(M, I, C, A); delete P.H
  B('q02-8', 'D1.1|D1.3|D1.2|D1.5', { ...P, M, I, D, K: giao(C, I, b, D) }, T + ' #ABC -MD #MCD -AD -CK -BD', { d: 'M:-90 I:200 D:90 K:150', cao: 330 }) }
{ const P = R(8, 6), { A, B: b, C } = P, I = mid(A, b); delete P.H
  B('q07-10', 'D1.1,D1.2|D1.3|D1.6|D1.7', { ...P, I, N: chan(I, b, C) }, T + ' #ABC -IN #NIC -AN -CI |AI |IB', { d: 'N:-90 I:150' }) }
{ const { H: _, ...P } = R(5.4, 7.2), { A, B: b, C } = P, M = mid(b, C), l = vg(M, b, C), H = giao(M, l, A, C), E = giao(M, l, A, b)
  B('q08-1', '=Pythagore|D1.1|D1.3|D1.5|D1.4', { ...P, M, H, E }, T + ' #ABC -ME #MCE -AE -CE -BH |BM |MC', { d: 'M:-90 H:-150 E:90 A:170', cao: 330 }) }
{ const { H: _, ...P } = R(6, 8), { A, B: b, C } = P, H = tren(A, C, 0.45), E = chan(H, b, C)
  B('d01-9', 'D1.1|D1.6|D1.6', { ...P, H, E, I: giao(A, E, b, H) }, T + ' #ABC -HE #EHC -AE -BH', { d: 'H:40 E:-90 I:150', bo: 'd', sua: [['$ đồng dạng với tam giác.', '$.']] }) }
{ const P = R(6, 8), { A, b_, C } = P, I = mid(A, C)
  B('w11', 'C1.1|C1.3|D1.7', { ...P, I, N: chan(I, P.B, C) }, T + ' #ABC -AH #HAC -IN #NIC |AI |IC', { d: 'H:-90 N:-90 I:40' }) }
nangCao()
{ const P = R(6, 8), { A, B: b, C } = P, D = mid(b, C), E = giao(D, vg(D, b, C), A, C), F = giao(D, E, A, b), K = [13, 0], M = tren(C, F, 0.22), N = giao(K, M, F, b); delete P.H
  B('q15-2', 'D1.4|D1.4|~D1.2|-*', { ...P, D, E, F, K, M, N }, T + ' #ABC -DF #DCF -AF -AD -CF |BD |DC', { d: 'D:-90 E:-160 F:90', cao: 330, h2: [['=BC -BF -CF -DF #DCF -CK -KN |BD |DC', { d: 'B:200 C:-90 D:-90 F:90 K:-90 M:60 N:170' }, 'd']], sua: [['không phụ thuộc vị trí', 'không phụ thuộc vào vị trí']] }) }
nhom('D2')
{ const q = (c, x) => { const { H, ...Q } = R(c, x), D = pg(Q.B, Q.A, Q.C); return { ...Q, D, E: chan(Q.C, Q.B, D) } }, Q = q(6, 8), { A, B: b, C, D, E } = Q, F = mid(b, C), S = T + ' #ABC -BD <BAD/24 <BDC/24', S2 = T + ' #ABC -BE -CE #EBC <BAD/24 <BDC/24'
  B('t01-3', 'D2.1|D2.3|D2.6', { ...Q, H: chan(E, b, C) }, S2 + ' -EH #HEC', { d: 'D:-120 E:50 H:-90' })
  B('d11-2', 'D2.2|D2.4|D2.5', { A, B: b, C, D, H: E }, T + ' #ABC -BH -CH #HBC -AH <BAD/24 <BDC/24', { d: 'D:-120 H:50' })
  B('c06-4', 'D2.2|D2.2|D2.7', { A, B: b, C, D, K: E, I: giao(A, b, C, E) }, S2.replace('-BE -CE #EBC', '-BK -CI #KBC') + ' -AI', { d: 'D:-120 K:30 I:90 A:160', cao: 330 })
  { const { E: _, ...W } = q(12, 16), M = mid(W.B, W.D), N = mid(W.B, W.C); B('e08', 'D2.1|D2.9|D2.9', { ...W, M, N, H: giao(M, N, W.A, W.B) }, S + ' -NH |BM |MD 2|BN 2|NC', { d: 'D:40 M:-160 N:-90 H:160' }) }
  { const W = q(5, 12), U = R(5, 12); B('d14-14', 'C1.4|C1.1|C1.2|D2.6', { ...U, D: W.D, E: W.E, M: chan(W.E, W.B, W.C) }, S2 + ' -AH #HAC -EM #MEC', { d: 'H:-90 D:60 E:50 M:-90', sua: [['CM\\cdot MB', 'CM\\cdot CB']] }) }
  { const H = chan(D, b, C), E1 = chan(A, b, C), O = giao(b, D, A, H), N = giao(C, A, b, ss(b, A, H)); B('g17-4', 'D2.1|D2.10|-*', { A, B: b, C, D, H, E: E1, O, N, M: giao(C, O, b, N) }, S + ' -DH #HDC -AE #EAC', { d: 'D:40 H:-90 E:-90', h2: [[T + ' #ABC -BD <BAD/24 <BDC/24 -DH #HDC -AH -BN -AN -CM', { d: 'D:60 H:-90 O:-60 M:170 N:90' }, 'c']], sua: [['$CH.AB=HE.BC$', '$CH\\cdot AB=HE\\cdot BC$']] }) }
  { const U = R(6, 8); B('c15-1', 'C1.1|C4.3,C4.5|D2.8*', { ...U, D, I: giao(A, U.H, b, D), K: E, E: chan(E, A, C), F }, T + ' #ABC -AH #HAC -BK -CK #KBC -EK #EKC <BAD/24 <BDC/24 |BF |FC', { d: 'H:-90 D:-60 I:-30 K:60 E:-120 F:-90' }) }
  nangCao()
  { const t = R(3, 4), N = t.B, P = t.C, M = t.A, W = q(3, 4), K = t.H; B('q09-4', 'C1.4|C4.2|-*', { M, N, P, K, D: W.D, E: giao(M, K, N, W.D), F: W.E, H: giao(P, W.E, M, N) }, '=MN =NP =PM #MNP -MK #KMP -NF -PH #FNP -MH -MF <NMD/24 <NDP/24', { d: 'M:160 N:200 P:-20 K:-90 D:-60 E:-30 F:40 H:90', cao: 330 }) }
}
nhom('D3')
{ const f = (U, D) => ({ A: U.B, B: U.A, C: U.C, D, H: chan(U.C, U.B, D), E: chan(D, U.B, U.C) }), U = R(6, 8), D = tren(U.A, U.C, 0.45), t = Math.sqrt(3), U2 = R(t, 4)
  B('d01-5', 'D3.1|D3.2|D3.3|D3.4', f(U, D), T + ' #BAC -AH -CH #HAC -BH', { md: { A: 200, B: 100, C: -20 }, d: 'D:-120 H:50', h2: [[T + ' #BAC -AH -CH #HAC -DE #EDC', { md: { A: 200, B: 100, C: -20 }, d: 'D:-120 H:50 E:-90' }, 'c']], rieng: { d: f(U2, tren(U2.A, U2.C, 1 / 4)) } }) }
nangCao()
{ const U = R(8, 6), { A, B: b, C, H } = U, D = tren(A, b, 0.4), E = chan(b, C, D), be = d(b, E), ce = d(C, E), M = tren(C, E, (ce + Math.sqrt(64 - be * be)) / ce)
  B('e05', '=Pythagore|D3.1,D3.2|~D3.2*', { ...U, D, E, M, G: giao(A, H, b, E) }, T + ' #ABC -AH #HAC -CM -BG -AG #EBC -AE -BM -MG', { d: 'H:-90 D:60 E:60 G:90 M:170 A:20', cao: 330 }) }

// ═══ E — tam giác nhọn, ba đường cao ═══
const cao3 = (c, b_, a) => { const P = tg(c, b_, a), { A, B: b, C } = P, D = chan(A, b, C), E = chan(b, A, C), F = chan(C, A, b); return { ...P, D, E, F, H: giao(b, E, C, F), M: mid(b, C) } }
const N = cao3(6, 7.4, 8), { A, B: b, C, D, E, F, H, M } = N, S2 = T + ' -BE -CF #EBC #FCB', S3 = S2 + ' -AD #DAC', h = 'D:-90 E:50 F:160 '
const tu = (s, them) => s.replace(/(?<=[-#][A-Z]*)[A-Z]/g, (x) => them[x] ?? x) // đổi tên điểm trong bản vẽ
const S60 = cao3(5, 7, Math.sqrt(25 + 49 - 35))
nhom('E1')
{ const K = chan(F, A, C); B('d10-3', 'E1.1|E1.2|~E5.3|E5.3', { A, B: b, C, H: E, K: F, O: H, I: K }, T + ' -BH -CK #HBC #KCB -HK -KI #IKA', { d: 'H:50 K:160 O:-90 I:40' }) }
nhom('E2')
B('t01-2', 'E2.4|E2.2|E2.1', { A, B: b, C, H: D, K: E, I: H }, T + ' -AH -BK #HAC #KBC -CI', { d: 'H:-90 K:50 I:170' })
B('q14-10', 'E2.2|E2.2|E2.3|E1.2|E1.3,E1.4|E2.7|E2.5', N, S3 + ' -EF -DE -DF', { d: h + 'H:20' })
B('d10-4', 'E1.1,E1.2|E2.5|E2.9', { ...N, K: giao(A, D, E, F) }, S3 + ' -EF -DE -DF', { d: h + 'H:20 K:30' })
{ const Q = cao3(17, 25, 28), K = dx(Q.H, Q.D); B('e04', 'E2.3|E2.3|E2.8|-*', { ...Q, K, M: mid(Q.E, Q.D), N: mid(K, Q.C) }, S3 + ' -DK -CK |HD |DK', { d: 'D:-40 E:50 F:160 H:30 K:-90', h2: [[T + ' -BE -AK -CK -DE -BM -MN #EBC #DAC |HD |DK 2|EM 2|MD 3|KN 3|NC', { d: 'D:-40 E:50 H:180 K:-90 M:30 N:-60' }, 'd']], sua: [['$BM$ vuông góc với $MN$', '$BM\\perp MN$']] }) }
B('q13-2', 'E2.4|E2.4|E2.5|-*', { A, B: b, C, K: D, D: E, E: F, H }, T + ' -AK -BD -CE #KAC #DBC #ECB -KD -DE -EK', { d: 'K:-90 D:50 E:160 H:20', sua: [['Chứng $DB$', 'Chứng minh $DB$']] })
nangCao()
B('t03-22', 'E1.2|E2.6|E2.10*', N, S3 + ' -EF', { d: h + 'H:20' })
{ const Q = cao3(6, 8.6, 8.4), K = giao(Q.E, Q.F, Q.B, Q.C), l = ss(Q.B, Q.A, Q.C), m = ss(Q.F, Q.A, Q.C)
  B('t03-24', 'E1.2,E2.7|-*|E2.10*', { ...Q, K, P: giao(Q.B, l, Q.A, K), Q: giao(Q.B, l, Q.A, Q.D), M: giao(Q.F, m, Q.A, K), N: giao(Q.F, m, Q.A, Q.D) }, T + ' -BE -CF -AQ -KE -KB -AK -PQ -MN #EBC #FCB #DAC', { d: 'D:-50 E:50 F:-70 H:20 K:200 P:160 Q:-90 M:160 N:30', cao: 330 }) }
nhom('E3')
{ const K = giao(b, vg(b, A, b), C, vg(C, A, C)); B('q07-8', 'E1.1|E1.2|E3.1', { A, B: b, C, E, F, H, D: K, I: M }, T + ' -BE -CF #EBC #FCB -EF -BD -CD |BI |IC', { d: 'E:50 F:160 H:90 D:-90 I:-60', cao: 330 }) }
B('q12-1', 'E1.1|E2.2|~E1.4|E3.2,E3.3', { A, B: b, C, D: E, E: F, H, M: mid(A, H), N: M }, T + ' -BD -CE #DBC #ECB -AH -DE -MN |BN |NC 2|AM 2|MH', { d: 'D:50 E:160 H:-100 M:30 N:-90' })
{ const K = giao(b, vg(b, A, b), C, vg(C, A, C)); B('c09-1', 'E1.1|E1.3|E3.1,E3.5', { A, B: b, C, D: E, E: F, H, K, M }, T + ' -BD -CE #DBC #ECB -BK -CK #BAK #CAK |BM |MC', { d: 'D:50 E:160 H:90 K:-90 M:-60', cao: 330 }) }
B('q08-2', 'E1.1|E1.2|E3.2,E3.3|E2.6|E1.2,-*', { A, B: b, C, M: E, N: F, H, I: mid(A, H), K: M }, T + ' -BM -CN #MBC #NCB -AH -MN -IK |BK |KC 2|AI 2|IH', { d: 'M:50 N:160 H:-100 I:30 K:-90', rieng: { e: { A: S60.A, B: S60.B, C: S60.C, M: S60.E, N: S60.F, H: S60.H } } })
B('q04-3', 'E1.4|~E2.4|-*', { ...N, M: mid(b, E), N: mid(C, F) }, S3 + ' -EF -DM -DN -MN -DE -DF', { d: h + 'H:30 M:90 N:60' })
{ const K = giao(H, ss(H, E, F), M, E); B('c10-1', 'E1.1|E1.3,E1.4|-*', { A, B: b, C, D: E, E: F, H, M, K }, T + ' -BD -CE #DBC #ECB -DE -DM -HK |BM |MC', { d: 'D:50 E:160 H:-120 M:-90 K:20' }) }
nangCao()
{ const Q = cao3(6, 8.6, 8.4), q = dx(Q.H, Q.M); B('q04-5', '~E1.4|E3.4|-*', { A: Q.A, B: Q.B, C: Q.C, H: Q.D, M: Q.E, N: Q.F, T: Q.H, I: Q.M, Q: q, K: giao(Q.E, Q.F, Q.B, Q.C) }, T + ' -AH -BM -CN #HAC #MBC #NCB -MK -KB -TQ -AQ -KT -AI -MH |BI |IC 2|TI 2|IQ', { d: 'H:-110 M:50 N:150 T:20 I:-120 Q:-90 K:200', cao: 330 }) }
{ const n = giao(A, M, b, E), K = dx(n, M), s = giao(E, vg(E, A, M), C, F); B('c19-1', 'E1.1,-|-|-*', { A, B: b, C, E, F, H, M, N: n, K, S: s }, S2 + ' -AK -CN -AS -ES |BM |MC 2|NM 2|MK', { d: 'E:50 F:160 H:200 M:-50 N:40 K:-90 S:110', cao: 330 }) }
nhom('E4')
{ const a = 70 * Math.PI / 180, g = 52 * Math.PI / 180, x = 7 * Math.tan(g) / (Math.tan(a) + Math.tan(g)), B0 = [x, x * Math.tan(a)], A0 = [0, 0], C0 = [7, 0], H0 = chan(A0, B0, C0), K0 = chan(C0, A0, B0), D0 = pg(B0, A0, C0)
  B('q12-2', 'E1.1|E1.2|E4.1', { A: A0, B: B0, C: C0, H: H0, K: K0, D: D0, I: giao(K0, H0, B0, D0) }, T + ' -AH -CK #HAB #KCB -KH -BD <BAD/24 <BDC/24', { md: { A: 200, B: 90, C: -20 }, d: 'H:40 K:160 D:-90 I:30', sua: [['($H$ thuộc cạnh $BC$, $K$ thuộc cạnh $AB$.', '($H$ thuộc cạnh $BC$, $K$ thuộc cạnh $AB$).']] }) }
{ const { A, B: b, C, E, F, H } = cao3(6, 7.6, 7.6), p = tren(E, b, Math.sqrt(d(A, E) * d(E, C)) / d(E, b)), q = tren(F, C, Math.sqrt(d(A, F) * d(F, b)) / d(F, C)), x = pg(A, b, C)
  B('w09', 'E1.1|E4.1|E4.3', { A, B: b, C, M: E, N: F, H, E: pg(A, F, E), F: x, P: p, Q: q }, T + ' -BM -CN #MBC #NCB -MN -AF <ABF/24 <AFC/24', { d: 'M:50 N:160 H:-100 E:60 F:-90', h2: [[T + ' -BM -CN #MBC #NCB -AP -CP -AQ -BQ #PAC #QAB', { d: 'M:50 N:160 H:-90 P:200 Q:-20' }, 'c']] })
  { const D = chan(A, b, C), I = chan(A, E, F), K = giao(A, I, b, C), m = pg(A, D, K); B('c05-1', 'E1.1|E1.2|E4.2', { A, B: b, C, E, F, D, I, K, M: m, N: giao(A, m, E, F) }, T + ' -BE -CF #EBC #FCB -EF -AD #DAC -AK #IAF -AM <ADM/30 <AMK/34', { d: 'E:50 F:160 D:-110 K:-80 M:-90 I:10 N:200', cao: 330 }) }
  nangCao(); B('t03-8', 'E4.3|E4.3|-*', { A, B: b, C, E, F, H, I: p, K: q }, T + ' -BE -CF #EBC #FCB -AI -CI -AK -BK #IAC #KAB', { d: 'E:50 F:160 H:-90 I:200 K:-20' }) }
nhom('E5')
{ const ab = chan(D, A, b), ac = chan(D, A, C), be = chan(D, b, E), cf = chan(D, C, F)
  B('q06-3', 'E2.4|E2.4|E2.5,E2.9|E5.2', { ...N, G: giao(A, D, E, F), M: cf, N: be }, S3 + ' -EF -DE -DM -DN #MDC #NDB', { d: h + 'H:90 G:30 M:60 N:130' })
  B('q11-6', 'E2.1|~E1.1|E2.4|E2.2|~E2.2|E2.5|E5.1', { M: A, N: b, P: C, K: D, I: E, A: F, H, B: ab, C: ac }, '=MN =NP =PM -MK -NI -PA #KMP #INP -AI -KI -KA -KB -KC #BKM #CKM', { md: { A: 160, B: 170, C: 30 }, d: 'M:90 N:200 P:-20 K:-90 I:40 H:20' })
  B('q13-3', 'E1.1|E1.2|E2.3,E2.6|E5.1', { A, B: b, C, E: F, F: E, H, D, M: ab, N: ac }, T + ' -BF -CE #FBC #ECB -AD #DAC -EF -DM -DN #MDB #NDC', { d: 'D:-90 E:160 F:50 H:20 M:170 N:20' })
  nangCao()
  B('t03-15', '~E2.4|E2.6,E2.5|-*', { ...N, M: chan(H, E, F), N: chan(H, E, D), I: chan(F, A, C), J: chan(F, A, D), Q: chan(F, b, E), K: chan(F, b, C) }, S3 + ' -EF -DE -HM -HN #MHF #NHD', { d: h + 'H:-160 M:110 N:20', h2: [[S3 + ' -FI -FJ -FQ -FK #IFA #JFA #QFB #KFB', { d: 'D:-90 E:40 F:160 H:-20 I:40 J:20 Q:20 K:-90' }, 'c']] }) }
nhom('E6')
{ const { M: _, ...Q } = cao3(10, 10, 8); B('q14-9', '~E1.3|E1.3|E6.2|E6.2|E6.1', { A: Q.A, B: Q.B, C: Q.C, E: Q.E, F: Q.F, H: Q.H, K: Q.D }, T + ' -BE -CF #EBC #FCB -AK |AB |AC -EK -EF', { d: 'E:50 F:160 H:40 K:-90' }) }
{ const P = tg(7, 7, 8), H = mid(P.B, P.C), I = chan(H, P.A, P.C); B('q01-3', 'E6.3|E6.3|E6.3', { ...P, H, I, O: mid(H, I) }, T + ' -AH -HI #IHA -AO -BI |BH |HC 2|HO 2|OI', { d: 'H:-90 I:40 O:-30', sua: [['($H$ thuộc cạnh $AC$)', '($I$ thuộc cạnh $AC$)']] }) }
nangCao()
{ const P = tg(10, 10, 12), { A, B: b, C } = P, H = mid(b, C), O = pg(b, A, H), F = pg(C, A, b), E = giao(b, O, A, C), l = ss(O, b, C); B('g09-1', 'E6.1|~A3.1|-*', { ...P, H, O, F, E, G: giao(O, l, A, b), I: giao(O, l, A, C) }, T + ' -AH #HAC -BE -CF -GI <BAE <BEC 2<CBF 2<CFA', { d: 'H:-90 O:60 F:160 E:30 G:180 I:0' }) }
{ const P = tg(5, 5, 6), { A, B: b, C } = P, H = mid(b, C), I = chan(b, A, C), O = giao(A, H, b, I); B('q14-6', 'E6.1|-|-|-*', { ...P, H, I, O, M: giao(b, I, A, ss(A, b, C)), X: [A[0] - 1.6, A[1]] }, T + ' -AH #HAC -BM #IBC -XM', { d: 'H:-90 I:-60 O:-40 M:20', y: ['Giả sử $AB=5cm$, $BC=6cm$. Tính $AH$.', 'Chứng minh $AM^2=OM\\cdot IM$.', 'Chứng minh $\\triangle MAB\\backsim\\triangle AOB$.', 'Chứng minh $IA\\cdot MB=AB\\cdot IM$.'] }) }
