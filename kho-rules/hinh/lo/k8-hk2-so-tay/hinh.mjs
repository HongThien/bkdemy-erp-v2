// Hình của mọi câu trong sổ tay Hình 8 HK2 (trừ C1, C4, E1 ở hinh-mau.mjs). Mã vẽ: xem cong-cu.mjs.
import { mid, tren, dx, chan, giao, ss, vg, pg } from '../k8-hk2-mo-hinh/hinh.mjs'
import { bai, tg } from './cong-cu.mjs'

// ═══ A ═══
{ const P = tg(5, 7.5, 8), { A, B, C } = P, D = tren(A, B, 0.4), E = tren(A, C, 0.4), M = mid(B, C), F = giao(E, ss(E, A, B), B, C), F6 = giao(C, ss(C, A, B), D, E)
  const Q = tg(9, 12, 13), I = tren(A, M, 0.45), O = [3.9, 1.5], D7 = tren(O, A, 0.55)
  bai('a1', { ...P, D, E, M }, '=AB =BC =CA -DE', [
    ['!AE !EC !DE'], ['!DE', { ...Q, D: tren(Q.A, Q.B, 2 / 3), E: tren(Q.A, Q.C, 2 / 3) }, { nen: '=AB =BC =CA' }],
    ['-AM |BM |MC !DK !KE', { K: giao(A, M, D, E) }],
    ['=AB =BC =CA -AN -BE -CD ~BN ~CN !DE |BM |MC 2|IM 2|MN', { I, N: dx(I, M), E: giao(B, I, A, C), D: giao(C, I, A, B) }, { nen: '', d: 'I:20 N:-90', cao: 330 }],
    ['-EF @BDEF', { F }], ['-EF -CF -BF !HE !HC @BDFC', { F: F6, H: giao(B, F6, A, C) }, { d: 'H:-60 E:60' }],
    ['=AB =BC =CA -OA -OB -OC -DE -DF !EF', { O, D: D7, E: giao(D7, ss(D7, A, B), O, B), F: giao(D7, ss(D7, A, C), O, C) }, { nen: '', d: 'O:-90 D:30' }]]) }
{ const A = [1.28125, Math.sqrt(36 - 2.71875 ** 2)], B = [0, 0], C = [8, 0], M = [4, 0], D = pg(M, A, B), E = pg(M, A, C)
  const n = '=AB =BC =CA -AM -MD -ME <MAD/20 <MDB/24 2<MAE/16 2<MEC/20 |BM |MC'
  bai('a2', { A, B, C, M, D, E, I: giao(A, M, D, E) }, n, [['!DB @AMB'], ['!AD !DB !AM !BM'], ['!DE'], ['-DE !DI !IE #MDE', {}, { nen: '=AB =BC =CA -AM -MD -ME |BM |MC', d: 'I:60' }], ['!DE']]) }
{ const P = tg(6, 9, 10), { A, B, C } = P, D = pg(A, B, C), E = giao(D, ss(D, A, B), A, C), F = giao(D, ss(D, A, C), A, B), I = mid(A, B), n = '=AB =BC =CA -AD <ABD <ADC/19'
  const F5 = pg(C, A, B), M5 = mid(A, C)
  bai('a3', { ...P, D, E, F }, n, [['!BD !DC'], ['@AEDF -DE -DF'], ['-DE -CI !BO !OE |AI |IB 2|\'DK 2|\'KE', { I, K: giao(C, I, D, E), O: giao(C, I, A, D) }, { nen: '=AB =BC =CA -AD', d: 'O:0 K:-60 I:150' }],
    ['-DM -DN <DAM/18 <DMB/22 2<DAN/15 2<DNC/19', { M: pg(D, A, B), N: pg(D, A, C) }, { nen: '=AB =BC =CA -AD' }],
    ['=AB =BC =CA -CF -BM -FG <CAF/26 <CFB/30 !AG !GM', { F: F5, M: M5, G: giao(F5, ss(F5, B, M5), A, C) }, { nen: '' }]]) }
// ═══ B ═══
{ const k = 31 / 64, A = [0, 0], c = 8, b = 6, a = Math.sqrt(64 + 36 - 96 * k), P = tg(c, b, a), D = tren(P.A, P.B, 3 / 8), E = tren(P.A, P.C, 4 / 6), I = giao(P.B, E, P.C, D)
  bai('b1', { ...P, D, E, I }, '=AB =BC =CA', [['-DE @ADE <DAE <CAB/18'], ['-BE -CD <\'BAE/22 <\'CAD/22'], ['-BE !CD'], ['-BE -CD @IBD @ICE <\'BDI/24 <\'CEI/24', {}, { d: 'I:-90' }], ['-BE -CD -DE @IDE %IBC', {}, { d: 'I:-90' }]]) }
// ═══ C — tam giác vuông 6, 8, 10 ═══
const V = { A: [3.6, 4.8], B: [0, 0], C: [10, 0], H: [3.6, 0] }, NV = '=AB =BC =CA -AH #ABC #HAC'
{ const { A, B, C, H } = V, D = chan(H, A, B), E = chan(H, A, C), O = mid(B, C), n = NV + ' -HD -HE #DHB #EHC', h = { d: 'H:-90 D:150 E:40 O:-90' }
  bai('c2', { ...V, D, E, O }, n, [['@ADHE !DE !AH', {}, h], ['!AH -HD -HE', {}, h], ['-DE @ADE <\'DAE/18 <\'CAB/24', {}, h], ['%ADE -DE', {}, h], ['-DE !AD !DB !AE !EC !AH', {}, h],
    ['-DE !AO |BO |OC <\'ACO/22 <\'COA/26', {}, { ...h, nen: '=AB =BC =CA -AH #ABC #HAC -HD -HE' }], ['-DE -AO !MH |\'AD |\'DM |\'EH', { M: dx(A, D) }, { nen: '=AB =BC =CA ~BM -AH -HD -HE #HAC', d: 'H:-90 E:40 D:160 O:-90 M:200' }], ['!BD !CE !AH', {}, h]]) }
{ const { A, B, C, H } = V, M = mid(A, H), N = mid(H, C), K = mid(B, H), n = NV, h = { d: 'H:-90 N:-90 M:160 K:-90 I:60 L:40' }, L = chan(K, A, N)
  bai('c3', { ...V, M, N, K }, n, [['@HMN -MN |AM |MH 2|HN 2|NC', {}, h], ['-AN !BM -MN |AM |MH 2|HN 2|NC', {}, { d: 'H:-90 N:-90 M:20' }], ['-AN -BM -MI @MHB @MIA #IAM |AM |MH', { I: giao(B, M, A, N) }, { d: 'H:-90 N:-90 M:170 I:40' }],
    ['@ABK @CAM -AK -CM |BK |KH 2|AM 2|MH', {}, { d: 'H:-90 K:-90 M:200' }], ['-AK -AN -KL ~HL #LAK @IHK @ILA |BK |KH 2|HN 2|NC', { L, I: giao(K, L, A, H) }, { d: 'H:-90 N:-90 K:-90 I:150 L:40' }]]) }
{ const { A, B, C, H } = V, M = chan(H, A, C), I = mid(H, M), K = giao(C, I, A, B), n = NV + ' -HM -CK #MHC', M4 = mid(B, C), N4 = mid(A, B)
  bai('c5', { ...V, M, I, K }, n, [['!AH @AMH', {}, { nen: NV + ' -HM #MHC', d: 'H:-90 M:40' }], ['|HI |IM 2|\'AK 2|\'KB', {}, { d: 'H:-90 M:40 K:150 I:30' }], ['!BE !EM |HI |IM 2|AK 2|KB', { E: giao(C, K, A, H) }, { d: 'H:-90 M:40 K:150 I:-50 E:60' }],
    ['=AB =BC =CA -BP -PM #ABC #BCP #NPB !PB |AN |NB 2|BM 2|MC', { M: M4, N: N4, P: giao(B, vg(B, B, C), M4, N4) }, { nen: '', d: 'N:60 M:-90 P:150 B:-120' }]]) }
{ const { A, B, C, H } = V, D = dx(B, H), E = chan(C, A, D), F = giao(A, H, C, E), n = NV + ' -AE -CE #EAC |BH |HD', h = { d: 'H:-90 D:60 E:-90' }
  bai('c6', { ...V, D, E }, n, [['@HDA @EDC', {}, h], ['@ABC @EDC <\'BAD/18 <\'DAB/18 <\'DEC/18', {}, h], ['@HDE %ADC ~HE', {}, h], ['=AB =BC =CA -AE -AF -CF -FK -HK -KE #ABC #HAC #EAC #KAF <\'KHD/24 <\'KDE/28', { F, K: giao(F, D, A, C) }, { nen: '', cao: 400, d: 'H:200 D:60 E:-30 F:-90 K:45' }]]) }
{ const { A, B, C, H } = V, D = pg(A, B, C), M = chan(D, A, B), N = chan(D, A, C), E = giao(B, N, D, M), F = giao(C, M, D, N), n = '=AB =BC =CA -DM -DN #ABC #MDB #NDC', h = { d: 'H:-110 D:-80 M:150 N:40' }
  bai('c7', { ...V, D, M, N }, n, [['-AH -AD @BMD <ABD/22 <ADC/26', {}, h], ['-AH -AD !HB !DB !DC <ABD/22 <ADC/26', {}, h], ['-AH -AD -HM <\'HAM/16 <\'HMB/20', {}, h], ['-BN -CM !EF', { E, F }, { d: 'D:-90 M:150 N:40 E:110 F:60' }], ['-BN -CM -AE -AF -EF .K', { E, F, K: giao(B, N, C, M) }, { d: 'D:-90 M:150 N:40 E:-60 F:-20 K:90' }]]) }
{ const { A, B, C, H } = V, E = tren(A, B, 0.38), F = giao(H, vg(H, H, E), A, C), D = chan(H, A, B), n = NV + ' -HE -HF #HEF', h = { d: 'H:-90 E:150 F:40' }
  bai('c8', { ...V, E, F }, n, [['@BHE @AHF', {}, h], ['@HFE ~EF <\'FEH/22 <\'AHB/22', {}, h], ['%EHF -EF ~HD #\'DHB', { D }, { d: 'H:-90 E:150 F:40 D:150' }]]) }
// ═══ D ═══
{ const A = [6.4, 4.8], B = [0, 0], C = [10, 0], M = [3.4, 0], I = giao(M, vg(M, B, C), A, B), D = giao(M, I, A, C), K = giao(C, I, B, D), J = giao(A, M, C, I), I7 = mid(A, B), M7 = chan(I7, B, C), D7 = giao(M7, I7, A, C)
  const n = '=AB =BC =CA -AD -DM #ABC #MDC', h = { d: 'A:20 M:-90 D:90 I:-40', cao: 300 }, h2 = { ...h, d: 'A:20 M:-90 D:90 I:-40 K:150 J:60' }
  bai('d1', { A, B, C, M, I, D, K, J }, n, [['@MBI', {}, h], ['!BI !CD @MBI', {}, h], ['!BI !CD !MD', {}, h], ['-AM -BD @IAD @IMB <\'MAI/24 <\'BID/24', {}, h], ['-BD -CK #\'KCB !BI !CI', {}, h2], ['-CI -AM .J <\'CBI/26 <\'ABM/26', {}, h2], ['-CI |BI |IA !MB !MC !AC', { M: M7, I: I7, D: D7 }, { d: 'A:20 M:-90 D:90 I:130' }]]) }
{ const { A, B, C } = V, D = pg(B, A, C), E = chan(C, B, D), M = mid(B, D), N = mid(B, C), I = giao(A, B, C, E), AA = chan(A, B, C)
  const n = '=AB =BC =CA -BE -CE #ABC #ECB <BAD/26 <BDC/34', h = { d: 'D:75 E:60' }
  bai('d2', { A, B, C, D, E, M, N }, n, [['!BC !AD !DC', { A: [5.4, 7.2], B: [0, 0], C: [15, 0], D: pg([0, 0], [5.4, 7.2], [15, 0]) }, { nen: '=AB =BC =CA -BD #ABC <BAD/26 <BDC/34', d: 'D:50' }], ['@ABD @ECD', {}, h], ['@ABD %EBC', {}, h], ['<\'CED/30', {}, h], ['!AE !EC', {}, h], ['-EH #HEC !CH !ED', { H: chan(E, B, C) }, { d: 'D:75 E:60 H:-90' }],
    ['-IA -IE -IK #KIC', { I, K: giao(I, D, B, C) }, { d: 'A:150 D:40 E:30 I:90 K:-90' }], ['-AE -AF -EF #PEC |EA |EC 2|FA 2|FC', { F: N, P: chan(E, A, C) }, { d: 'D:100 E:60 F:-90 P:215', nen: '=AB =BC =CA -BE -CE #ABC #ECB' }],
    ['-MN -SN |BM |MD 2|BN 2|NC', { S: giao(M, N, A, B) }, { nen: '=AB =BC =CA -BD #ABC <BAD/26 <BDC/34', d: 'D:50 N:-90 M:-60 S:150' }], ['-DK -AH #KDC #HAC !CK !KH', { K: chan(D, B, C), H: AA }, { nen: '=AB =BC =CA -BD #ABC <BAD/26 <BDC/34', d: 'D:50 K:-90 H:-90' }]]) }
{ const { A, B, C } = V, D = tren(A, C, 0.5), E = chan(C, B, D), D1 = tren(A, C, 0.46), E1 = chan(C, B, D1), n = '=AB =BC =CA -BE -CE #ABC #ECB', h = { d: 'D:70 E:40 F:-90' }, Dx = tren(A, C, 6 / Math.sqrt(3) / 8), Ex = chan(C, B, Dx)
  bai('d3', { A, B, C, D: D1, E: E1 }, n, [['@DAB @DEC', {}, h], ['-AE @DAE %DBC <\'ADE/24 <\'BDC/30', {}, h], ['-DF #FDC !BF !FC', { F: chan(D1, B, C) }, h], ['-AE ~AG ~AP #\'PAB @DAE %DBC |BG |GD', { D: Dx, E: Ex, G: mid(B, Dx), P: chan(A, B, Dx) }, { d: 'D:60 E:40 G:-60 P:-60' }]]) }
// ═══ E — tam giác nhọn ═══
const N0 = (() => { const A = [4.1, 7.6], B = [0, 0], C = [10, 0], D = chan(A, B, C), E = chan(B, A, C), F = chan(C, A, B); return { A, B, C, D, E, F, H: giao(B, E, C, F), M: mid(B, C) } })()
const HE = { d: 'D:-90 E:40 F:150 H:20 M:-90 K:-90', cao: 290 }
{ const { A, B, C, D, E, F, H } = N0, K = dx(H, D), K9 = giao(A, D, E, F), l = ss(H, A, C), P = giao(H, l, E, F), Q = giao(H, l, E, D), n = '=AB =BC =CA -AD -BE -CF #DAC #EBC #FCA', P10 = [C[0], 2 * A[1]]
  bai('e2', { ...N0, K }, n, [['=AB =BC =CA -BE -CF #EBC #FCA !AH ~HD #\'DAC', {}, { ...HE, nen: '' }], ['@AFH %AEH', {}, HE], ['@BDH @ADC <\'BHD/22 <\'ADC/22', {}, HE], ['-DE @CDE', {}, HE], ['-DE -EF <\'EBF/26 <\'EDB/32', {}, HE], ['@BDH @CDH !BH !CH', {}, HE], ['!BF !CE !BC', {}, HE],
    ['-BK -CK -DK |HD |DK @ABD @CKD', {}, { ...HE, cao: 330 }], ['-ED -EF ~PQ .K .H', { K: K9, P, Q }, { d: 'D:-90 E:40 F:150 H:-40 K:130 P:100 Q:-40', cao: 320 }], ['=AB =BC =CA -AD #DAC ~AP ~CP ~BP #\'CPB |\'AC |\'AP', { P: P10 }, { nen: '', d: 'D:-90 A:140 P:20 C:-20', cao: 330 }]]) }
{ const { A, B, C, E, F, H, M } = N0, K = dx(H, M), n = '=AB =BC =CA -BE -CF #EBC #FCA', I = mid(E, F), N = mid(A, H), O = mid(A, K), nk = n + ' -BK -CK #BAK #CAK', h = { ...HE, cao: 350, d: 'E:40 F:150 H:60 M:-60 K:-90 I:60 N:20 O:20' }
  bai('e3', { ...N0, K, I, N, O }, nk, [['@BHCK !HM !MK |BM |MC', {}, h], ['-EF !ME !MF ~MI |BM |MC 2|EI 2|IF', {}, { ...HE, nen: n, d: 'E:40 F:150 H:90 M:-90 I:100' }], ['-AH -EF !MN -ME -MF -NE -NF |AN |NH 2|BM 2|MC', {}, { ...HE, nen: n, d: 'E:40 F:150 H:-60 M:-90 N:30' }], ['-AH -EF !AK ~MN |AN |NH 2|HM 2|MK -HM -MK', {}, h], ['=AB =BC =CA -BK -CK #BAK #CAK -AK !OB !OC |OA |OK', {}, { ...h, nen: '' }]]) }
{ const { A, B, C, E, F } = N0, K = pg(A, B, C), I = giao(A, K, E, F), L2 = (() => { const A = [2.7, 7], E = chan(B, A, C), F = chan(C, A, B), P = giao(A, vg(A, E, F), B, C); return { A, D: chan(A, B, C), E, F, K: pg(A, B, C), P, X: giao(A, P, E, F) } })(), n = '=AB =BC =CA -BE -CF #EBC #FCA'
  const dP = Math.sqrt(E[0] * 0 + ((x) => x)((A[0] - E[0]) ** 2 + (A[1] - E[1]) ** 2) ** 0.5 * ((C[0] - E[0]) ** 2 + (C[1] - E[1]) ** 2) ** 0.5), BEd = Math.hypot(...E), P3 = [E[0] * (1 - dP / BEd), E[1] * (1 - dP / BEd)]
  const dQ = Math.sqrt(Math.hypot(A[0] - F[0], A[1] - F[1]) * Math.hypot(...F)), CFd = Math.hypot(C[0] - F[0], C[1] - F[1]), Q3 = tren(F, C, dQ / CFd)
  bai('e4', { ...N0, K, I }, n, [['-AK -EF <ABK/34 <AKC/38 !IE !IF !KB !KC', {}, { ...HE, d: 'E:40 F:150 H:-90 K:-90 I:35' }], ['=AB =BC =CA -EF -AD -AP -AK #DAC #XAE <\'ABD/30 <\'APC/34', L2, { ...HE, nen: '', d: 'E:40 F:150 D:-90 K:-90 P:-90' }], ['!AP !AQ -PC -QB #PAC #QAB', { P: P3, Q: Q3 }, { ...HE, d: 'E:40 F:150 H:90 P:-70 Q:-60' }]]) }
{ const { A, B, C, D, E, F, H } = N0, M = chan(D, A, B), N = chan(D, A, C), P = chan(D, B, E), Q = chan(D, C, F), n = '=AB =BC =CA -AD -BE -CF #DAC #EBC #FCA'
  bai('e5', { ...N0, M, N, P, Q }, n, [['-DM -DN !MN !EF .H #MDB #NDC', {}, { ...HE, d: 'E:40 F:150 H:90 D:-90 M:160 N:30' }], ['-DP -DQ !PQ !EF .H #PDB #QDC', {}, { ...HE, d: 'E:40 F:150 H:90 D:-90 P:140 Q:40' }], ['=AB =BC =CA -BE -CF -FI #EBC #FCA #IFC @FBH @ICF <\'BFH/24 <\'CFI/28', { I: chan(F, A, C) }, { ...HE, nen: '', d: 'E:30 F:150 H:60 I:50' }]]) }
{ const A = [0, 8], B = [-6, 0], C = [6, 0], D = [0, 0], E = chan(B, A, C), F = chan(C, A, B), H = giao(B, E, C, F), I = chan(D, A, C), O = mid(D, I), h = { d: 'D:-90 E:40 F:140 H:50 I:30 O:60 P:-90 S:-120 T:200', cao: 290 }, n = '=AB =BC =CA -AD -BE #DAC #EBC |BD |DC'
  bai('e6', { A, B, C, D, E, F, H, I, O, P: chan(E, B, C) }, n, [['-DE -EP @CDE #PEC', {}, h], ['-DE @CDE !CE !CA', {}, h], ['=AB =BC =CA -AD -DI !BI !AO #DAC #IDC 2|DO 2|OI .T .S |BD |DC', { T: giao(B, I, A, D), S: giao(A, O, B, I) }, { ...h, nen: '' }]]) }
// ═══ F ═══
{ const { A, B, C } = N0, H = N0.D, E = chan(H, A, B), F = chan(H, A, C), I = giao(A, H, E, F), S = giao(E, F, B, C), M6 = giao(A, vg(A, E, F), B, C), M8 = dx(H, E), N8 = dx(H, F), n = '=AB =BC =CA -AH -HE -HF #HAC #EHA #FHC', h = { d: 'H:-90 E:150 F:40 I:60 S:-90', cao: 290 }
  bai('f1', { A, B, C, H, E, F, I, S }, n, [['=AB =BC =CA -AH #HAC !AB !CH', {}, { ...h, nen: '' }], ['!AH !HF', {}, h], ['-EF @AEF <\'EAF/20 <\'CAB/30', {}, h], ['-EF @IAE @IFH <\'EAI/24 <\'HFI/28', {}, h], ['-FS -SB .I @SHE <\'HSE/30 <\'FSH/26', {}, { ...h, d: 'H:-90 E:120 F:40 S:-90 B:-90' }],
    ['-EF -AM #XAF <\'ABH/34 <\'AMC/38', { M: M6, X: giao(A, M6, E, F) }, { ...h, d: 'H:-110 E:150 F:40 M:-70 X:60' }], ['-EF -EM -FN !MN -AM -AN ~AI |HE |EM 2|HF 2|FN', { M: M8, N: N8, I: mid(M8, N8) }, { ...h, d: 'H:-90 E:230 F:-30 M:170 N:20 I:70' }]]) }
{ const { A, B, C } = N0, H = N0.D, K = N0.F, E = chan(H, A, B), F = chan(H, A, C), I = giao(E, F, H, K), J = giao(C, K, E, F), n = '=AB =BC =CA -AH -CK -HE -HF -EF -HK #HAC #KCA #EHB #FHC', h = { d: 'H:-90 E:160 F:40 K:150 I:-60 J:70', cao: 300 }
  bai('f2', { A, B, C, H, K, E, F, I, J }, n, [['.I <\'KHB/22 <\'EFA/18', {}, h], ['2|\'IH 2|\'IK', {}, h], ['@HEKJ ~HJ |IH |IK', {}, h]]) }
// ═══ H — hình chữ nhật 8 × 6 ═══
{ const A = [0, 6], B = [8, 6], C = [8, 0], D = [0, 0], H = chan(A, B, D), n = '=AB =BC =CD =DA -BD -AH #HAB', g = { A: 135, B: 45, C: -45, D: 225 }, E4 = pg(D, A, B)
  const N = [0, -3.6], E6 = chan(N, B, D), F6 = giao(N, E6, A, B), P6 = giao(F6, D, B, N), K = giao(A, H, C, D), E = giao(A, H, B, C), M = chan(K, A, B)
  bai('h1', { A, B, C, D, H }, n, [['@HAD %HBA', {}, { md: g, d: 'H:-60' }], ['!AH <\'AHD/22 <\'BAH/28', {}, { md: g, d: 'H:-60' }], ['!BD !AH', {}, { md: g, d: 'H:-60' }], ['-DE <DAE/30 <DEB/36 |\'AE |\'AI', { E: E4, I: giao(D, E4, A, H) }, { md: g, d: 'H:-60 E:90 I:-10' }],
    ['=AB =BC =CD =DA -BE -AH -AF -DN -NF -FP -BN -AI -AK #HAB #END #IAD #KAB ~IK ~EP', { N, E: E6, F: F6, P: P6, I: chan(A, D, F6), K: chan(A, B, N) }, { nen: '', md: { A: 90, B: 45, C: -20, D: 20 }, d: 'N:-90 F:135 E:-120 P:-60 I:220 H:70 K:-60', cao: 330 }]])
  const n2 = '=AB =BC =CD =DA -BD -AE -CE #HAB', g2 = { A: 135, B: 45, C: 0, D: 225 }
  bai('h2', { A, B, C, D, H, K, E }, n2, [['@AHD @EHB', {}, { md: g2, d: 'H:80 K:-120 E:-90', cao: 330 }], ['@DAK %CDB', {}, { md: g2, d: 'H:80 K:-120 E:-90', cao: 330 }], ['=AB =BC =CD =DA -BD -AK #HAB !KH !HA !KD !DC', {}, { nen: '', md: g, d: 'H:80 K:-90' }], ['@HAB %HBE', {}, { md: g2, d: 'H:-160 K:-120 E:-90', cao: 330 }],
    ['=AB =BC =CD =DA -BD -AK -KM -AI -BK #HAB #MAK @AIK %BKD <\'KAM/26 <\'DBK/26', { M, I: giao(K, M, B, D) }, { nen: '', md: g, d: 'H:200 K:-90 M:90 I:20' }]])
  const a = [0, 8], b = [0, 0], c = [6, 0], dd = [6, 8], e = giao(dd, vg(dd, b, dd), b, c), o = mid(b, dd), h = chan(c, dd, e), k = giao(o, e, c, h), g3 = { A: 135, B: 225, C: -90, D: 70 }, n3 = '=AB =BC =CD =DA -BD -CE -DE #DBE'
  bai('h3', { A: a, B: b, C: c, D: dd, E: e, O: o, H: h, K: k }, n3, [['%BDE @DCE', {}, { md: g3, d: 'E:-30' }], ['-CH #HCD @DCH <\'DBC/30 <\'CDH/24', {}, { md: g3, d: 'E:-30 H:50' }], ['-CH -OE -AC #HCD |OB |OD 2|\'CK 2|\'KH', {}, { md: g3, d: 'E:-30 H:50 O:110 K:-80' }], ['-CH !OE !BH !CD #HCD |OB |OD 2|CK 2|KH .J', { J: giao(c, dd, b, h) }, { md: g3, d: 'E:-30 H:50 O:110 K:-80 J:40' }]]) }
// ═══ I ═══
{ const y = Math.sqrt(25 - 4.84), A = [0, y], B = [6, y], C = [8.2, 0], D = [2.2, 0], G = [12.2, 0], F = giao(A, G, B, C), E = giao(A, G, B, D), n = '=AB =BC =CD =DA -BD -AG -CG', g = { A: 135, B: 60, C: -90, D: -100 }, h = { md: g, d: 'E:80 F:40 G:-60' }
  bai('i1', { A, B, C, D, E, F, G }, n, [['@EBF @EDA', {}, h], ['!AE !EF !EG', {}, h], ['@ABF %GDA <\'BAF/20 <\'DGA/20', {}, h], ['!CG !BF', {}, h]])
  const e = chan(C, A, B), f = chan(C, A, D), H = chan(B, A, C), n2 = '=AB =BC =CD =DA -AC -BE -CE -DF -CF -BH #ECA #FCA #HBC', h2 = { md: { A: 135, B: 90, C: -20, D: 200 }, d: 'E:60 F:-110 H:-110' }, K = giao(B, H, A, D), Q = giao(B, H, C, D)
  bai('i2', { A, B, C, D, E: e, F: f, H, K, Q }, n2, [['@ABH %ACE', {}, h2], ['@BHC %CFA', {}, h2], ['!AB !AF !AC', {}, h2], ['=AB =BC =CD =DA -BE -CE -DF -CF #ECA #FCA @CBE @CDF', {}, { ...h2, nen: '' }], ['=AB =BC =CD =DA -AC -BK -DK .Q #HBC !BH !HK', {}, { ...h2, nen: '', d: 'H:30 K:-90 Q:-40' }]]) }
{ const A = [2.2, 4.6], B = [6, 4.6], C = [9, 0], D = [0, 0], O = giao(A, C, B, D), l = ss(O, A, B), g = { A: 120, B: 60, C: -45, D: 225 }, I = tren(A, D, 0.4), l2 = ss(I, C, D), n = '=AB =BC =CD =DA -AC -BD'
  const s = { A: [0, 6], B: [4, 6], D: [0, 0], C: [9, 0] }, t = { A: [0, 4], B: [4, 4], D: [0, 0], C: [8, 0], H: [4, 0] }
  bai('i3', { A, B, C, D, O }, n, [['@OAB @OCD', {}, { md: g, d: 'O:-90' }], ['!MO !ON', { M: giao(O, l, A, D), N: giao(O, l, B, C) }, { md: g, d: 'O:-90 M:160 N:20' }], ['=AB =BC =CD =DA -AC -IK .P', { I, P: giao(I, l2, A, C), K: giao(I, l2, B, C) }, { nen: '', md: g, d: 'I:160 P:60 K:20' }],
    ['#ADB #DAC #\'OAB @OAB %OCD', { ...s, O: giao(s.A, s.C, s.B, s.D) }, { md: g, d: 'O:-10' }], ['=AB =BC =CD =DA -BD -BH #ADB #DAC #HBC |AB |AD |DH |HC', t, { nen: '', md: g, d: 'H:-90' }]]) }
