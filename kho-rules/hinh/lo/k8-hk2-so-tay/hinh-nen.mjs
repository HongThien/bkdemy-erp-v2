// Hình của Phần 1 (lý thuyết, lt-*) và Phần 2 (bổ đề, bd-*). Mã vẽ: xem cong-cu.mjs.
import { mid, tren, dx, chan, giao, ss, pg } from '../k8-hk2-mo-hinh/hinh.mjs'
import { bai, tg } from './cong-cu.mjs'
const P = tg(6, 8.6, 9.6), { A, B, C } = P, T = '=AB =BC =CA', D = tren(A, B, 0.42), E = tren(A, C, 0.42), M = mid(B, C), V = { A: [3.6, 4.8], B: [0, 0], C: [10, 0] }
// Cặp △ABC ∽ △MNP đặt cạnh nhau, tỉ số 1,6
const X2 = (p) => [11.4 + p[0] / 1.6, p[1] / 1.6], Q = { ...P, M: X2(A), N: X2(B), P: X2(C) }, T2 = '=AB =BC =CA =MN =NP =PM', m2 = { A: 90, B: 225, C: -60, M: 90, N: 225, P: -45 }, S2 = { nen: T2, md: m2 }
const W = { ...V, M: X2(V.A), N: X2(V.B), P: X2(V.C) }
const F = chan(C, A, B), E1 = chan(B, A, C), H = giao(B, E1, C, F)
const h4 = { A: 135, B: 60, C: -45, D: 225 }, bh = { A: [1.8, 4.2], B: [8.4, 4.2], C: [6.6, 0], D: [0, 0], O: [4.2, 2.1] }, cn = { A: [0, 4.6], B: [7.6, 4.6], C: [7.6, 0], D: [0, 0], O: [3.8, 2.3] }
bai('lt', { ...P, D, E, M }, T, [
  ['-AD -BE -CF #DAC #EBC #FCA', { D: chan(A, B, C), E: E1, F, H }, { nen: T + ' .H', d: 'D:-90 E:40 F:150 H:20' }],
  ['=AB =BC =CD =DA -AC -BD |OA |OC 2|OB 2|OD', bh, { nen: '', md: h4, d: 'O:90' }],
  ['=AB =BC =CD =DA -AC -BD #ABD #BAC #CBD #DAC', cn, { nen: '', md: h4 }],
  ['-DE'], ['!DE'], ['-DE'],
  ['-AD -AE -DE', { D: dx(tren(A, B, 0.55), A), E: dx(tren(A, C, 0.55), A) }, { d: 'A:0 D:60 E:120', cao: 290 }],
  ['-MN |AM |MB 2|AN 2|NC', { M: mid(A, B), N: mid(A, C) }, { d: 'M:150 N:40' }],
  ['-AD <ABD <ADC/21', { D: pg(A, B, C) }],
  ['<ABC <MNP 2<BAC 2<NMP 3<CAB 3<PMN', Q, S2],
  ['-DE @ADE <DAE <BAC'],
  ['', Q, S2], ['<\'ABC <\'MNP', Q, S2], ['<\'BAC 2<\'CAB <\'NMP 2<\'PMN', Q, S2],
  ['#ABC', V], ['#ABC #MNP', W, S2],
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
  ['-AM ~MD ~BD ~CD #ABC |BM |MC 2|AM 2|MD', { ...V, M: [5, 0], D: dx(V.A, [5, 0]) }, { d: 'M:30 D:-90', cao: 300 }],
  ['-AM |BM |MC |AM <\'BAM/24 <\'AMB/24 2<\'CAM/30 2<\'ACM/20', { ...V, M: [5, 0] }, { d: 'M:-90' }],
  ['-AM -DE |BM |MC 2|\'KD 2|\'KE', {}, { d: 'K:40 M:-90 D:150 E:40' }],
  ['!AM -DE |BM |MC 2|KD 2|KE', {}, { d: 'K:40 M:-90 D:150 E:40' }],
  ['=AB =BC =CD =DA -AC -BD -AI -BI -IN |\'AM |\'MB 2|\'ND 2|\'NC', { ...ht, I: It, O: Ot, M: mid(ht.A, ht.B), N: mid(ht.C, ht.D) }, { nen: '.O', md: { A: 160, B: 20, C: -45, D: 225 }, d: 'I:90 M:50 N:-90 O:0', cao: 300 }],
  ['-AM @BAM <ABM/24 <CAB/30 !BA', { M: Mm }, { d: 'M:-90' }], ['-AM @BAM <\'ABM/24 <\'CAB/30', { M: Mm }, { d: 'M:-90' }],
  ['-AH #ABC #HAC', { ...V, H: [3.6, 0] }, { d: 'H:-90' }],
  ['-DE -BE -CD @ADE <\'BAE/30 <\'CAD/26', { ...bB, D: D9, E: E9 }],
  ['=AC =BD -AB -CD ~AD ~BC @IAB @ICD <\'ADI/26 <\'BCI/26', { I, A: a, B: b, C: c, D: dd }, { nen: '', md: {}, d: 'I:90' }],
  ['-DE #ABC #EDC @CED', { ...V, D: D11, E: chan(D11, V.B, V.C) }, { d: 'D:50 E:-90' }],
  ['-AD -MH #DAC #HMP <BAD <NMH', { ...Q, D: DH, H: X2(DH) }, { ...S2, d: 'D:-90 H:-90' }],
  ['-AE -MK |BE |EC 2|NK 2|KP <BAE <NMK', { ...Q, E: M, K: X2(M) }, { ...S2, d: 'E:-90 K:-90' }],
  ['-AF -MI <ABF/20 <AFC/24 <MNI/20 <MIP/24', { ...Q, F: pD, I: X2(pD) }, { ...S2, d: 'F:-90 I:-90' }],
  ['~AD ~MH #\'DAC #\'HMP @ABC %MNP', { ...Q, D: DH, H: X2(DH) }, { ...S2, d: 'D:-90 H:-90' }],
  ['-AD ~DE ~CE <\'ABD/24 <\'ADC/28', { D: pD, E: giao(A, pD, C, ss(C, A, B)) }, { d: 'D:60 E:-90', cao: 300 }],
  ['-AD -DE <ABD/24 <ADE/28 <\'DAE/24 |\'EA |\'ED', { D: pD, E: giao(pD, ss(pD, A, B), A, C) }, { d: 'D:-90 E:40' }],
])
