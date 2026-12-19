// Nhóm F, G (tam giác nhọn), H (hình chữ nhật), I (hình bình hành, hình thang)
import { mid, tren, dx, chan, giao, ss, vg, pg, d } from '../k8-hk2-mo-hinh/hinh.mjs'
import { nhom, nangCao, B, CN, tg } from './cong-cu.mjs'
const T = '=AB =BC =CA'
const P = tg(6, 8, 8.2), { A, B: b, C } = P, H = chan(A, b, C), E = chan(H, A, b), F = chan(H, A, C), K = giao(E, F, b, C)
nhom('F1')
B('d13-8', 'F1.7|F1.7|F1.7', { ...P, H, E, F, M: dx(H, E), N: dx(H, F), I: mid(dx(H, E), dx(H, F)) }, T + ' -AH #HAC -HM -HN #EHA #FHA -EF -AM -AN -MN -AI |HE |EM 2|HF 2|FN', { d: 'H:-90 E:-160 F:-40 M:180 N:20 I:100' })
B('q14-2', 'F1.1|F1.3|F1.4|F1.5', { ...P, H, M: E, N: F, I: giao(A, H, E, F), S: K }, T + ' -AH #HAC -HM -HN #MHA #NHA -NS -SB', { d: 'H:-90 M:150 N:50 I:30 S:200' })
B('q11-7', 'F1.2|F1.2|F1.3|-*', { M: A, N: b, P: C, H, D: E, E: F }, '=MN =NP =PM -MH #HMP -HD -HE #DHM #EHM -DE -NE -DP', { d: 'M:90 N:200 P:-20 H:-90 D:160 E:50' })
nangCao()
{ const I = giao(C, ss(C, E, H), A, b); B('q04-2', 'F1.2|F1.3|F1.5|-*|~E2.6', { ...P, H, E, F, D: K, P: pg(A, b, C), I, K: giao(C, I, A, H) }, T + ' -AH #HAC -HE -HF #EHA #FHA -FD -DB -AP', { d: 'H:-90 E:150 F:50 D:200', h2: [[T + ' -AP <ABP/24 <APC/24', { d: 'P:-90' }, 'd'], [T + ' -AH #HAC -HE #EHA -CI #ICA', { d: 'H:-90 E:170 I:150 K:30' }, 'e']], sua: [['phân giác $AP$ của góc $\\widehat{BAC}$', 'phân giác $AP$ của $\\widehat{BAC}$']] }) }
{ const M = giao(A, vg(A, E, F), b, C); B('c18-1', 'F1.2|F1.2,F1.6|-*', { ...P, D: H, E, F, M, P: chan(M, A, b), Q: chan(M, A, C) }, T + ' -AD #DAC -DE -DF #EDA #FDA -EF -AM -MP -MQ #PMA #QMA -PQ', { d: 'D:-90 E:160 F:50 M:-90 P:150 Q:40' }) }
nhom('F2')
{ const t = tg(7, 7.8, 8), b = t.A, A = t.B, C = t.C, D = chan(b, A, C), E = chan(D, b, C), F = chan(D, A, b), G = chan(C, A, b), md = { A: 200, B: 90, C: -20 }
  B('d01-7', 'F1.2|F1.2|F1.3|F2.1,F2.2', { A, B: b, C, D, E, F, G, H: giao(E, F, G, D) }, T + ' -BD #DBC -DE -DF #EDB #FDB -EF -CG #GCB -GD', { md, d: 'D:-90 E:40 F:180 G:150 H:-160', sua: [['Vẽ $CG\\perp AB$', 'Vẽ $CG\\perp AB$']] })
  B('q04-9', 'F1.2|F1.3|F2.1|F2.3*', { A, B: b, C, D, E, F, M: G, I: giao(G, D, E, F), K: giao(G, C, E, F) }, T + ' -BD #DBC -DE -DF #EDB #FDB -EF -CM #MCB -MD', { md, d: 'D:-90 E:40 F:180 M:150 I:-160 K:100' }) }
nangCao()
{ const h = giao(A, H, b, vg(b, A, C)), k = giao(b, h, E, F); B('e03', 'F1.2|F1.2,F1.3|F1.5,-*', { ...P, D: H, E, F, I: K, H: h, K: k }, T + ' -AD #DAC -DE -DF #EDA #FDA -FI -IB -BH -DK', { d: 'D:-90 E:150 F:50 I:200 H:130 K:100' }) }
nhom('G1'); nangCao()
{ const P = tg(6, 8, 8.5), { A, B: b, C } = P, D = pg(A, b, C), E = chan(D, A, b), F = chan(D, A, C); B('c17-1', '-|-|-*', { ...P, H: chan(A, b, C), D, E, F, K: giao(A, D, E, F), J: giao(D, vg(D, b, C), E, F) }, T + ' -AH #HAC -AD -DE -DF #EDA #FDA -EF -DJ #DJC <ABD/24 <ADC/24', { d: 'H:-90 D:-90 E:160 F:50 K:170 J:60' }) }
nhom('G2'); nangCao()
{ const P = tg(6, 8, 8.5), { A, B: b, C } = P, D = pg(A, b, C), I = tren(A, D, 0.55), K = giao(C, ss(C, b, I), A, D), M = dx(b, I); B('d09-6', '-|-|-*', { ...P, D, I, K, M, E: giao(K, M, I, C) }, T + ' -AK -CK -BM -KM -IC -DE <ABD/24 <ADC/24 |BI |IM', { d: 'D:-150 I:170 K:-90 M:30 E:-10', cao: 330 }) }

// ═══ H — hình chữ nhật ═══
const Q = '=AB =BC =CD =DA', mh = { A: 110, B: 70, C: -60, D: -120 }
nhom('H1')
{ const R = CN(8, 6), { A, B: b, C, D } = R, H = chan(A, b, D), E = pg(D, A, b), M = mid(b, H), V = Q + ' -BD -AH #HAB'
  B('c13-1', 'H1.1|H1.2|H1.4', { ...R, H, E, I: giao(D, E, A, H) }, V + ' -DE <DAE/24 <DEB/24', { md: mh, d: 'H:-60 E:90 I:20' })
  B('t02-6', 'H1.1|H1.3|-*', { ...R, H, M, P: mid(C, D) }, V + ' -AM -MP |BM |MH 2|CP 2|PD', { md: mh, d: 'H:-60 M:-60 P:-90' })
  nangCao()
  { const E = [0, -2.6], M = chan(E, b, D), O = giao(E, M, A, b); B('t02-16', 'H1.1|H1.2|H1.5*', { ...R, H, E, M, O, K: chan(A, b, E), F: chan(A, O, D) }, Q + ' -BM -AH #HAB -DE -EO -OA -BE -AK #KAB -OD -AF #FAO #MEB', { md: { ...mh, D: -30 }, d: 'H:40 E:-90 M:200 O:120 K:-60 F:200', cao: 330 }) }
}
nhom('H2')
{ const R = CN(8, 6), { A, B: b, C, D } = R, H = chan(A, b, D), K = giao(A, H, C, D), E = giao(A, H, b, C), V = Q + ' -BD #HAB'
  B('q02-10', 'H1.2,H1.3|H2.3|~H2.2', { ...R, H, M: K }, V + ' -AM -BM', { md: mh, d: 'H:20 M:-90' })
  B('q07-14', 'H1.1|H2.1|H2.4', { ...R, H, K, E }, V + ' -AE -CE', { md: { ...mh, C: 20 }, d: 'H:20 K:-120 E:-90', cao: 330, sua: [['(có $AB>AD$)', '($AB>AD$)']] })
  { const h = chan(b, A, C), m = giao(b, h, C, D), k = chan(m, A, b); B('q11-4', '~H2.1|H2.2|~H2.5|H2.5', { ...R, H: h, M: m, K: k, I: giao(m, k, A, C) }, Q + ' -AC -BM #HAB -MK #KMB -BI -AM', { md: mh, d: 'H:10 M:-90 K:90 I:170' }) }
  nangCao()
  B('q07-4', 'H1.1|H1.2|-*', { ...R, H, I: K, K: E }, V + ' -AK -CK -CH -DK', { md: { ...mh, C: 20 }, d: 'H:60 I:-120 K:-90', cao: 330 }) }
nhom('H3')
{ const w = { B: [0, 0], D: [0, 6], E: [10, 0] }, t = tg(5.2, 7.2, Math.hypot(5.2, 7.2)), p = { D: t.A, B: t.B, E: t.C }, C = chan(p.D, p.B, p.E), H = chan(C, p.D, p.E), O = mid(p.B, p.D)
  B('d05-4', 'H3.1|H3.2|H3.3', { ...p, C, H, O, K: giao(O, p.E, C, H) }, '=BD =DE =EB #DBE -DC #CDE -CH #HCE -OE |BO |OD', { md: { D: 90, B: 200, E: -20, C: -90 }, d: 'H:50 O:160 K:60', sua: [['là đường cao, điểm', 'là đường cao. Điểm']] }) }
{ const R = CN(8, 6), { A, B: b, C, D } = R, O = mid(A, C), V = Q + ' -BD -AC'
  { const E = giao(D, vg(D, D, b), b, C), H = chan(C, D, E); B('q04-10', 'H3.1|H3.2|H3.3|H3.4', { ...R, O, E, H, K: giao(O, E, H, C) }, V + ' -DE -CE #DBE -CH #HCE -OE -BH', { md: { ...mh, C: 20, D: 200 }, d: 'O:90 E:-90 H:200 K:-60', cao: 330 }) }
  { const E = giao(b, vg(b, D, b), D, C), H = chan(C, b, E), I = giao(O, E, C, H)
    B('q07-15', '~H3.1|~H3.2|H3.3,H3.4', { ...R, O, E, H, I }, V + ' -BE -CE #BDE -CH #HCE -OE -DH', { md: mh, d: 'O:100 E:-40 H:50 I:90' })
    nangCao(); B('t02-14', '~H3.1|H3.1|~H3.3*', { ...R, O, E, F: H, I, K: giao(O, E, b, C) }, V + ' -BE -CE #BDE -CF #FCE -OE', { md: mh, d: 'O:100 E:-40 F:50 I:80 K:30', sua: [['$ABCD$, ($AB>AD$)', '$ABCD$ ($AB>AD$)']] }) } }

// ═══ I — hình bình hành, hình thang ═══
const mb = { A: 200, B: -40, C: 40, D: 130 }
nhom('I1')
{ const D = [2.4, Math.sqrt(36 - 2.4 ** 2)], b = [7, 0], A = [0, 0], C = [9.4, D[1]], I = [9.4 + 3.5, D[1]]
  B('d12-1', '~I1.1|I1.4|I1.2', { A, B: b, C, D, I, M: giao(A, I, b, C), N: giao(A, I, b, D) }, Q + ' -BD -AI -CI', { md: mb, d: 'I:20 M:-20 N:80' }) }
{ const A = [0, 0], b = [10, 0], D = [3, Math.sqrt(72)], C = [13, D[1]], M = [6, 0], N = giao(D, M, b, C)
  B('d03-2', 'I1.1|I1.2|I1.4', { A, B: b, C, D, M, N, K: giao(D, M, A, C) }, Q + ' -AC -DN -BN', { md: { ...mb, B: 0 }, d: 'M:-130 N:-90 K:100', cao: 300 }) }
{ const A = [0, 0], b = [6, 0], C = [8, 4.4], D = [2, 4.4], F = tren(b, C, 0.62), G = giao(A, F, D, C)
  B('q01-1', 'I1.1|I1.2|I1.3', { A, B: b, C, D, F, G, E: giao(A, F, b, D) }, Q + ' -BD -AG -CG', { md: mb, d: 'F:-30 G:20 E:80' })
  const F2 = tren(b, C, 0.4), G2 = giao(A, F2, D, C); B('q02-9', 'I1.1|I1.3|I1.2|I1.3', { A, B: b, C, D, F: F2, G: G2, E: giao(A, F2, b, D) }, Q + ' -BD -AG -CG', { md: mb, d: 'F:-30 G:20 E:80' }) }
nangCao()
{ const s = Math.sqrt(3) / 2, C = [0, 0], b = [4, 0], D = [2, 4 * s], A = [6, 4 * s], N = [9.4, 0], M = giao(N, A, C, D)
  B('q07-3', '-|-|-*', { A, B: b, C, D, M, N, O: giao(b, M, D, N) }, Q + ' -MN -DM -BN -BM -DN -BD', { md: { A: 30, B: -90, C: 200, D: 160 }, d: 'M:90 N:-30 O:-60', cao: 330 }) }
nhom('I2')
{ const A = [0, 0], b = [6, 0], C = [8.6, 4.4], D = [2.6, 4.4], E = chan(C, A, b), F = chan(C, A, D), H = chan(b, A, C), V = Q + ' -AC -CE -CF -BE -DF #ECA #FCA -BH #HBC'
  B('q14-4', 'I2.1|I2.2|I2.3|I2.5', { A, B: b, C, D, E, F, H, K: giao(b, H, A, D), Q: giao(b, H, C, D) }, V + ' -HK', { md: { ...mb, B: -90, D: 170 }, d: 'E:-40 F:120 H:-120 K:170 Q:-40', cao: 300, sua: [['$AC>DB$', '$AC>BD$']] }) }
{ const y = Math.sqrt(144 - 11.2 ** 2), A = [0, 0], b = [8, 0], C = [19.2, y], D = [11.2, y], E = [19.2, 0]
  B('q02-2', '~I1.4|I2.1,I2.2|I2.3', { A, B: b, C, D, E, F: chan(C, A, D), H: chan(b, A, C), I: giao(E, D, b, C) }, Q + ' -AC -CE -BE -DF -CF -BH -ED #ECA #FCA #HBC', { md: { A: 200, B: -90, C: 20, D: 130 }, d: 'E:-40 F:90 H:100 I:60' }) }
{ const b = [0, 0], C = [7, 0], A = [2.6, 4.6], O = mid(A, C), D = dx(b, O)
  B('q11-5', '=hình bình hành|=tam giác bằng nhau|I2.4|I2.3', { A, B: b, C, O, D, E: chan(A, b, D), F: chan(C, b, D), H: chan(D, A, b), K: chan(D, b, C) }, Q + ' -AC -BD -AE -CF #EAD #FCB -AH -DH #HDB -CK -DK #KDB', { md: { A: 170, B: 200, C: -90, D: 20 }, d: 'O:-90 E:-80 F:90 H:100 K:-40', cao: 300, sua: [[' ; kẻ $DK$', '; kẻ $DK$']] }) }
nhom('I3')
{ const ht = (p, q, x, y) => ({ A: [x, y], B: [x + p, y], C: [q, 0], D: [0, 0] }), mt = { A: 120, B: 60, C: -30, D: 210 }, P = ht(4, 9, 2, 5), { A, B: b, C, D } = P, O = giao(A, C, b, D), l = ss(O, A, b), M = giao(O, l, A, D), N = giao(O, l, b, C)
  B('d10-1', 'I3.1|I3.2|I3.2', { ...P, O, I: M }, Q + ' -AC -BD -OI', { md: mt, d: 'O:60 I:170' })
  { const I = tren(A, D, 0.42), m = ss(I, D, C); B('d13-4', 'I3.3|I3.3|I3.3', { ...P, I, O: giao(I, m, A, C), K: giao(I, m, b, C) }, Q + ' -AC -IK', { md: mt, d: 'I:170 O:60 K:10', sua: [['trên cạnh $AB$', 'trên cạnh $AD$']] }) }
  { const v = { A: [0, 6], B: [4, 6], C: [9, 0], D: [0, 0] }; B('d03-6', 'I3.4|I3.4|I3.4|~A1.1', { ...v, O: giao(v.A, v.C, v.B, v.D), K: giao(v.D, v.A, v.C, v.B) }, Q + ' -AC -BD #ABD #DAC', { md: { ...mt, A: 160 }, d: 'O:90', h2: [[Q + ' #ABD #DAC -AK -BK', { md: { ...mt, A: 160, B: 20 }, d: 'K:90', cao: 300 }, 'd']] }) }
  { const v = { A: [0, 5], B: [5, 5], C: [10, 0], D: [0, 0], H: [5, 0] }; B('q07-13', 'I3.5|I3.5|I3.5', v, Q + ' -BD -BH #ABD #DAC #HBC |AB |AD', { md: mt, d: 'H:-90' }) }
  B('d15-2', 'I3.1|I3.1|I3.2|-*', { ...P, O, M, N }, Q + ' -AC -BD -MN', { md: mt, d: 'O:90 M:170 N:10' })
  nangCao()
  { const K = giao(A, ss(A, b, C), D, C), I = giao(b, ss(b, A, D), D, C); B('d10-2', '~I3.1|-|-*', { ...P, K, I, F: giao(b, I, A, C), E: giao(A, K, b, D) }, Q + ' -AC -BD -AK -BI', { md: mt, d: 'K:-90 I:-90 F:40 E:130' }) } }
