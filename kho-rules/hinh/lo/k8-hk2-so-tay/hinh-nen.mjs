// Hình của Phần 1, 2, 4 (lt-*) và Phần 3 (bổ đề, bd-*). Mã vẽ: xem cong-cu.mjs.
import { mid, tren, dx, chan, giao, ss, pg } from '../k8-hk2-mo-hinh/hinh.mjs'
import { bai, tg } from './cong-cu.mjs'
const P = tg(6, 8.6, 9.6), { A, B, C } = P, T = '=AB =BC =CA', D = tren(A, B, 0.42), E = tren(A, C, 0.42), M = mid(B, C), V = { A: [3.6, 4.8], B: [0, 0], C: [10, 0] }
// Cặp △ABC ∽ △MNP đặt cạnh nhau, tỉ số 1,6
const X2 = (p) => [11.4 + p[0] / 1.6, p[1] / 1.6], Q = { ...P, M: X2(A), N: X2(B), P: X2(C) }, T2 = '=AB =BC =CA =MN =NP =PM', m2 = { A: 90, B: 225, C: -60, M: 90, N: 225, P: -45 }, S2 = { nen: T2, md: m2 }
const W = { ...V, M: X2(V.A), N: X2(V.B), P: X2(V.C) }
const F = chan(C, A, B), E1 = chan(B, A, C), H = giao(B, E1, C, F)
const h4 = { A: 135, B: 60, C: -45, D: 225 }, bh = { A: [1.8, 4.2], B: [8.4, 4.2], C: [6.6, 0], D: [0, 0], O: [4.2, 2.1] }, cn = { A: [0, 4.6], B: [7.6, 4.6], C: [7.6, 0], D: [0, 0], O: [3.8, 2.3] }
const G0 = [(A[0] + B[0] + C[0]) / 3, A[1] / 3]
bai('lt', { ...P, D, E, M }, T, [
  ['-AM -BN -CP |BM |MC 2|AN 2|NC 3|AP 3|PB', { N: mid(A, C), P: mid(A, B), G: G0 }, { nen: T + ' .G', d: 'M:-90 N:40 P:150 G:60' }],
  ['-AD -BE -CF #DAC #EBC #FCA', { D: chan(A, B, C), E: E1, F, H }, { nen: T + ' .H', d: 'D:-90 E:40 F:150 H:20' }],
  ['-AD -BN -DN !CG -GP |BD |DC 2|AN 2|NC 3|OD 3|ON', { D: M, N: mid(A, C), P: mid(A, B), G: G0, O: mid(M, mid(A, C)) }, { d: 'D:-90 N:40 P:150 G:100 O:60' }],
  ['-DE'], ['!DE'],
  ['-MN |AM |MB 2|AN 2|NC', { M: mid(A, B), N: mid(A, C) }, { d: 'M:150 N:40' }],
  ['-AD <ABD <ADC/21', { D: pg(A, B, C) }],
  ['<ABC <MNP 2<BAC 2<NMP 3<CAB 3<PMN', Q, S2],
  ['-DE @ADE <DAE <BAC'],
  ['-AD -AE -DE', { D: dx(tren(A, B, 0.55), A), E: dx(tren(A, C, 0.55), A) }, { d: 'A:0 D:60 E:120', cao: 290 }],
  ['', Q, S2], ['<\'ABC <\'MNP', Q, S2], ['<\'BAC 2<\'CAB <\'NMP 2<\'PMN', Q, S2],
  ['#ABC', V], ['#ABC #MNP', W, S2],
  ['-BE !CD #EBC #\'DBC', { D: F, E: E1 }, { d: 'D:150 E:40' }],
  ['-AH #HAC #\'ABC', { A: [9, 12], B: [0, 0], C: [25, 0], H: [9, 0] }, { d: 'H:-90' }],
  ['-DE !AM -AI |BM |MC 2|ID 2|IE <\'ABM/34', { I: mid(D, E) }, { d: 'I:35 M:-90 D:150 E:40' }],
])
const A2 = tren(A, B, 0.4), O10 = { I: [4.4, 3], A: [1.4, 5.2] }, K = mid(D, E), tp = (a, b, k) => tren(a, b, k), DH = chan(A, B, C)
// bd-10: I, A, C, B, D với IA·IC = IB·ID mà không có cặp cạnh nào song song
const I = [0, 0], a = [-3.2, 2.3], dA = Math.hypot(...a), c = [a[0] * -1.75, a[1] * -1.75], dC = dA * 1.75, hB = [2.2, 2.5], lB = Math.hypot(...hB), dB = 3.1, b = hB.map((x) => x / lB * dB), dd = hB.map((x) => -x / lB * (dA * dC / dB))
// bd-6, 7: mẹ con
const Mm = [A[0] ** 2 + A[1] ** 2].map((x) => [x / C[0], 0])[0]
const ht = { A: [2.4, 3], B: [6, 3], C: [9.4, 0], D: [0, 0] }, It = giao(ht.A, ht.D, ht.B, ht.C), Ot = giao(ht.A, ht.C, ht.B, ht.D)
const bB = tg(8, 7, 8.6), D9 = tren(bB.A, bB.B, 0.45), E9 = tren(bB.A, bB.C, 0.45 * 64 / 49)
const D11 = tren(V.A, V.C, 0.42), pD = pg(A, B, C)
bai('bd', { ...P, D, E, M, K }, T, [
  ['-AD -DE <ABD/24 <ADE/28 <\'DAE/24 |\'EA |\'ED', { D: pD, E: giao(pD, ss(pD, A, B), A, C) }, { d: 'D:-90 E:40' }],
  ['-AM ~MD ~BD ~CD #ABC |BM |MC 2|AM 2|MD', { ...V, M: [5, 0], D: dx(V.A, [5, 0]) }, { d: 'M:30 D:-90', cao: 300 }],
  ['-AM |BM |MC |AM <\'BAM/24 <\'AMB/24 2<\'CAM/30 2<\'ACM/20', { ...V, M: [5, 0] }, { d: 'M:-90' }],
  ['-AD <\'ABD/24 <\'ADC/28', { D: pD, K: pD }, { d: 'D:-90', ten: { D: "D ≡ D'" } }],
  ['-AM -DE |BM |MC 2|\'KD 2|\'KE', {}, { d: 'K:40 M:-90 D:150 E:40' }],
  ['!AM -DE |BM |MC 2|KD 2|KE', {}, { d: 'K:-35 M:-90 D:150 E:40', ten: { K: ["K ≡ K'", 5, 24] } }],
  ['=AB =BC =CD =DA -AC -BD -AI -BI -IN |\'AM |\'MB 2|\'ND 2|\'NC', { ...ht, I: It, O: Ot, M: mid(ht.A, ht.B), N: mid(ht.C, ht.D) }, { nen: '.O', md: { A: 160, B: 20, C: -45, D: 225 }, d: 'I:90 M:50 N:-90 O:0', cao: 300 }],
  ['-AM @BAM <ABM/24 <CAB/30 !BA', { M: Mm }, { d: 'M:-90' }],
  ['-AM @BAM <\'ABM/24 <\'CAB/30', { M: Mm }, { d: 'M:-90' }],
  ['-DE -BE -CD @ADE <\'BAE/30 <\'CAD/26', { ...bB, D: D9, E: E9 }],
  ['=AC =BD -AB -CD ~AD ~BC @IAB @ICD <\'ADI/26 <\'BCI/26', { I, A: a, B: b, C: c, D: dd }, { nen: '', md: {}, d: 'I:90' }],
  ['-AD -MH #DAC #HMP <BAD <NMH', { ...Q, D: DH, H: X2(DH) }, { ...S2, d: 'D:-90 H:-90' }],
  ['-AE -MK |BE |EC 2|NK 2|KP <BAE <NMK', { ...Q, E: M, K: X2(M) }, { ...S2, d: 'E:-90 K:-90' }],
  ['-AF -MI <ABF/20 <AFC/24 <MNI/20 <MIP/24', { ...Q, F: pD, I: X2(pD) }, { ...S2, d: 'F:-90 I:-90' }],
  ['~AD ~MH #\'DAC #\'HMP @ABC %MNP', { ...Q, D: DH, H: X2(DH) }, { ...S2, d: 'D:-90 H:-90' }],
  ['-DE #ABC #EDC @CED', { ...V, D: D11, E: chan(D11, V.B, V.C) }, { d: 'D:50 E:-90' }],
  ['-AH #ABC #HAC', { ...V, H: [3.6, 0] }, { d: 'H:-90' }],
])
// Hình nhỏ trong các bảng của Phần 1, 4: tu = tứ giác · th = thẳng hàng · vg = vuông góc · so = song song
const C4 = '=AB =BC =CD =DA -AC -BD', g4 = { md: h4, d: 'O:90', cao: 190 }, nho = (d, them = {}) => ({ nen: '', cao: 190, d, ...them })
const tc = { A: [2.2, 3.6], B: [6.2, 3.6], C: [8.4, 0], D: [0, 0] }, O1 = giao(tc.A, tc.C, tc.B, tc.D)
bai('tu', {}, '', [
  [C4 + ' |AD |BC', { ...tc, O: O1 }, g4], [C4 + ' |OA |OC 2|OB 2|OD', bh, g4], [C4 + ' #ABD #BAC #CBD #DAC .O', cn, g4],
  [C4 + ' |AB |BC |CD |DA #OAB', { A: [0, 2.6], B: [4.2, 0], C: [0, -2.6], D: [-4.2, 0], O: [0, 0] }, { md: { A: 90, B: 0, C: -90, D: 180 }, d: 'O:45', cao: 210 }],
  [C4 + ' |AB |BC |CD |DA #ABD #OAB', { A: [0, 5], B: [5, 5], C: [5, 0], D: [0, 0], O: [2.5, 2.5] }, { md: h4, d: 'O:0', cao: 190 }],
].map((x) => [x[0], x[1], { nen: '', ...x[2] }]))
const day = { B: [0, 0], C: [7, 0] }, t1 = { A: [2.4, 4.2], ...day }, t2 = { A: [3.5, 4], ...day }
bai('th', {}, '', [
  ['=BC -AB -AC -IB -IC -DB -DC !AD |AB |AC 2|IB 2|IC 3|DB 3|DC', { ...day, A: [3.5, 3.8], I: [3.5, 1.5], D: [3.5, -1.8] }, nho('I:60 D:-90')],
  ['=BC -AB -CD !AD <\'MAB/22 <\'MCD/22', { B: [0, 0], C: [7, 0], M: [3, 0], A: [1.6, 2.6], D: [3 + 1.4 * 4 / 3, -2.6 * 4 / 3] }, nho('M:50 D:-60 A:120')],
  ['=BC -AB -AC !DE', { ...day, A: [2.8, 3], D: [-0.4, 3], E: [7.2, 3] }, nho('D:90 E:90')],
  ['=AB =BC =CA -BN -CP !AM |AP |PB 2|AN 2|NC 3|BM 3|MC', { ...t1, N: mid(t1.A, t1.C), P: mid(t1.A, t1.B), M: [3.5, 0], G: [9.4 / 3, 1.4] }, { ...nho('N:40 P:150 M:-90 G:20'), nen: '.G' }],
  ['=AB =BC =CD =DA -AC !BD |OA |OC', bh, { ...nho('O:90'), md: h4 }],
  ['=AB -BI -BM !AM <\'ABM/30', { B: [0, 0], A: [1.2, 4], M: [7.4, 1.2], I: tren([1.2, 4], [7.4, 1.2], 0.5) }, nho('A:90 B:200 I:60 M:0')],
  ['=AB =BC =CA -DE !AM |BM |MC 2|ID 2|IE', { ...t1, D: tren(t1.A, t1.B, 0.5), E: tren(t1.A, t1.C, 0.5), I: mid(tren(t1.A, t1.B, 0.5), tren(t1.A, t1.C, 0.5)), M: [3.5, 0] }, nho('D:150 E:40 I:-35 M:-90', { ten: { I: ["I ≡ I'", 5, 25] } })],
])
const tE = chan(t1.B, t1.A, t1.C), tF = chan(t1.C, t1.A, t1.B), tH = giao(t1.B, tE, t1.C, tF), v3 = { A: [2.52, 3.36], ...day }, pM = [3, 0], gM = Math.atan2(3.6, -0.8) / 2, gN = (Math.atan2(3.6, -0.8) + Math.PI) / 2
bai('vg', {}, '', [
  ['=AB =BC =CA -BE -CF !AD #EBC #FCA #\'DAC .H', { ...t1, E: tE, F: tF, D: [2.4, 0], H: tH }, nho('D:-90 E:40 F:150 H:20')],
  ['=BC !AB !AC <BAC 2<CAB/24 #\'ABC', v3, nho('')],
  ['=BC !AB !AC #\'ABC =MN =NP =PM #MNP', { ...v3, M: [9 + 2.52 / 1.6, 2.1], N: [9, 0], P: [9 + 7 / 1.6, 0] }, { ...nho(''), md: { A: 90, B: 225, C: -45, M: 90, N: 225, P: -45 } }],
  ['=BC !AB !AC #\'ABC', v3, nho('')],
  ['=AB =CD !EF #HEB #\'KED', { A: [0, 2.6], B: [7, 2.6], C: [0, 0], D: [7, 0], E: [3.2, 4], F: [3.2, -1.2], H: [3.2, 2.6], K: [3.2, 0] }, { ...nho('A:180 B:0 C:180 D:0 E:0 F:0 H:135 K:135') }],
  ['=AB =BC =CA !AM |AB |AC 2|MB 2|MC #\'MAC', { ...t2, M: [3.5, 0] }, nho('M:-90')],
  ['=BC -AB -AC -DB -DC !AD |AB |AC 2|DB 2|DC #\'IAC', { ...t2, A: [3.5, 3], D: [3.5, -1.8], I: [3.5, 0] }, nho('D:-90 I:135')],
  ['=BC -AM !MD !ME <MBD/18 <MDA/22 2<MAE/18 2<MEC/22', { ...day, M: pM, A: [2.2, 3.6], E: [3 + 3.4 * Math.cos(gM), 3.4 * Math.sin(gM)], D: [3 + 3.4 * Math.cos(gN), 3.4 * Math.sin(gN)] }, nho('M:-90 D:150 E:30 A:90')],
  ['=BC !AB !AC -AM |AM |BM |MC #\'ABC', { ...v3, M: [3.5, 0] }, nho('M:-90')],
])
const ng = { A: [0, 3], B: [7, 3], C: [0, 0], D: [7, 0] }
bai('so', {}, '', [
  ['!AB !CD -EF <\'MBN/20 <\'NCM/20', { ...ng, M: [4.2, 3], N: [2.8, 0], E: [4.76, 4.2], F: [2.24, -1.2] }, nho('A:180 B:0 C:180 D:0 M:140 N:-40')],
  ['=AB =BC =CA !MN |AM |MB 2|AN 2|NC', { ...t1, M: mid(t1.A, t1.B), N: mid(t1.A, t1.C) }, nho('M:150 N:40')],
  ['=AB =BC =CA !DE', { ...t1, D: tren(t1.A, t1.B, 0.42), E: tren(t1.A, t1.C, 0.42) }, nho('D:150 E:40')],
  ['!AB !CD -EF #MEB #NFD', { ...ng, M: [3.2, 3], N: [3.2, 0], E: [3.2, 4.2], F: [3.2, -1.2] }, nho('A:180 B:0 C:180 D:0 M:135 N:-135 E:0 F:0')],
  ['!AB !CD =BC =DA -AC -BD |OA |OC 2|OB 2|OD', bh, { ...nho('O:90'), md: h4 }],
  ['=BC !MN !PQ', { B: [0, 1.5], C: [7, 1.5], M: [0.6, 3], N: [6, 3], P: [1, 0], Q: [6.6, 0] }, nho('B:180 C:0 M:180 N:0 P:180 Q:0')],
])
