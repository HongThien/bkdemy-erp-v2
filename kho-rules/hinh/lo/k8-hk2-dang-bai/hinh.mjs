// Hình minh hoạ riêng của sổ tay dạng bài (db-*). Mã vẽ: xem ../k8-hk2-so-tay/cong-cu.mjs. Các hình lt-*, bd-*, so-*, th-*, vg-*, tu-* dùng lại của sổ tay mô hình.
import { tren, chan, giao, ss, pg } from '../k8-hk2-mo-hinh/hinh.mjs'
import { bai, tg } from '../k8-hk2-so-tay/cong-cu.mjs'
import '../k8-hk2-so-tay/hinh-nen.mjs'
const P = tg(6, 8.6, 9.6), { A, B, C } = P, T = '=AB =BC =CA', D = tren(A, B, 0.45), E = tren(A, C, 0.45)
const V = { A: [3.6, 4.8], B: [0, 0], C: [10, 0], H: [3.6, 0] }, pD = pg(V.B, V.A, V.C), I = giao(V.B, pD, V.A, V.H)
const M = chan(V.H, V.A, V.B), N = chan(V.H, V.A, V.C), aD = chan(A, B, C), aE = chan(B, A, C), aF = chan(C, A, B), H = giao(A, aD, B, aE)
const h = { A: [1.8, 4.2], B: [8.4, 4.2], C: [6.6, 0], D: [0, 0] }, F = tren(h.B, h.C, 0.6), Eh = giao(h.A, F, h.B, h.D), G = giao(h.A, F, h.D, h.C)
bai('db', P, T, [
  ['-DE -EF', { D, E, F: giao(E, ss(E, A, B), B, C) }, { d: 'D:150 E:40 F:-90' }],
  ['-BD -AH #ABC #HAC <BAI/30 <BIC/36 2<\'IAD/18 2<\'DIA/18', { ...V, D: pD, I }, { d: 'D:50 H:-90 I:215' }],
  ['-AH #ABC #HAC <\'ABH/24 <\'CAH/30', V, { d: 'H:-90' }],
  ['-AH -HM -HN #ABC #HAC #MHA #NHA', { ...V, M, N }, { d: 'H:-90 M:150 N:50' }],
  ['-AD -BE @IAE %IBD #DAC #EBC', { D: aD, E: aE, I: H }, { d: 'D:-90 E:40 I:20', ten: { D: 'H', E: 'K' } }],
  ['-AD -BE -CF #DAC #EBC #FCA', { D: aD, E: aE, F: aF, H }, { nen: T + ' .H', d: 'D:-90 E:40 F:150 H:20' }],
  ['-BE -CF -EF #EBC #FCA <\'EAF/22 <\'BAC/24', { E: aE, F: aF }, { d: 'E:40 F:150' }],
  ['-AD -BE -CF -DE -EF <\'EBF/30 <\'EBD/36 #DAC #EBC #FCA', { D: aD, E: aE, F: aF }, { d: 'D:-90 E:40 F:150' }],
  ['=AB =BC =CD =DA -BD -AG -CG', { ...h, F, E: Eh, G }, { nen: '.E .F', md: { A: 135, B: 60, C: -90, D: 225 }, d: 'E:100 F:35 G:-45', cao: 230 }],
  ['=BC !AH -AM #HAC', { A: [3, 3.4], B: [0, 0], C: [9, 0], H: [3, 0], M: [6.6, 0] }, { nen: '', md: { A: 90, B: 180, C: 0 }, d: 'H:-90 M:-90', cao: 200 }],
])
