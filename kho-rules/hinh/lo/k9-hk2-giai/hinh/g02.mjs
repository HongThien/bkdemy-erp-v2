// Hình lời giải trạm g02 (Hình 9 HK2, mô hình A1). Trạm kiểm vẽ lại toàn bộ 19/12.
import { mid, ch, gl, s, p, k, cc, tam, dx, lai, per, song } from '../may-lg.mjs'
const BC = ({ B, C }) => ({ I: mid(B, C) })
// dựng lại hình đề với dáng tam giác khác cho các điểm ở ý khó đỡ chồng nhau
const h19169 = () => { const t = tam(64, 58), { O, A, B, C, D, F: E, E: F, H } = t, q = p(O, s(D, A)), M = gl(O, q, B, C), N = gl(O, q, A, B), P = gl(O, q, A, C); return { O, A, B, C, D, E, F, H, M, N, P, I: mid(P, N) } }
const h20016 = () => { const { O, A, B, C, D, E, F, H, M: K } = tam(60, 115), M = gl(B, p(B, per(B)), C, p(C, per(C))); return { O, A, B, C, D, E, F, H, K, M, N: gl(E, F, B, M) } }
const h17017 = () => { const { O, A, B, C, D, E, F, H, K, M: Q } = tam(62, 56), M = gl(C, song(C, A, B), B, E); return { O, A, B, C, D, E, F, H, K, Q, M, N: gl(A, K, E, F), P: gl(E, F, Q, M) } }
const h32 = () => { const { O, A, B, C, D, E, F, H, M: I, K: M } = tam(62, 126), K = gl(A, I, E, F); return { O, A, B, C, D, E, F, H, I, K, M, N: ch(K, B, C), P: gl(A, M, C, F) } }
export const LG = {
  t19169a: ['*ABC AD CE v:DAC v:EAC !d:AC .K', ({ A, C }) => ({ K: mid(A, C) })],
  t19169b: ['*ABC AD CE ~BF MP AP ~AT !IA !MH ~HX v:DAB v:MIC g1:API,HBM g2:ANP,HCB OB OC', () => { const t = h19169(), { B, C, A, I, M, H } = t, T = gl(A, I, B, C); return { ...t, T, X: gl(M, H, I, T) } }],
  t17094a: ['*ABC AD BE EF IJ AM ~d:AJ .Q .F v:IAJ v:EAJ v:DAC !g1:AEF,AMB g1:AJI', ({ A, J }) => ({ Q: mid(A, J) })],
  t17094b: ['*ABC BE CF !LE !LC ~d:BC .N v:EBC v:FCB g1:LBF,LEC', ({ B, C }) => ({ N: mid(B, C) })],
  t17027a: ['(O:A) *ABC AD CF AK ~BH BK CK !TK .M v:DAB v:FCA 1:BM,MC'],
  t17027b: ['*ABC AD CF BE AM c:MDG d:AC ~MU ~FN !NE !BF v:DAC v:FCA v:EBM v:UMB .I', ({ A, B, G, M, N }) => ({ U: ch(M, A, B), I: mid(G, M), Z: N, S: N }), 'G:62 D:250', 'Z S'],
  t17027c: ['(O:A) *ABC AD CF BE AM AX OM TK d:AC ~FN !XY !TY !AY CX CY g1:BAM,CXY .Q .H .G', ({ A, M, X, O }) => ({ Q: mid(A, M), Y: lai(X, M, O) })],
  t20016a: ['(O:A) *ABC AD CF MN MC OB OC ~d:AC .Q v:DAC v:FCB v:BOM !BN !DF g1:BDF,MBD,BAC', ({ A, C }) => ({ Q: mid(A, C) })],
  t20016b: ['*ABC AD BE CF MC ~KM EN MN KE KF ~DI !KN !DE !HM v:DAC v:FCA .L .P 1:NB,NF', () => { const t = h20016(), { A, D, E, N, K, M } = t; return { ...t, L: gl(A, D, N, K), P: gl(D, E, N, K), I: gl(D, E, K, M), x: p(N, k(s(N, M), 0.12)), y: p(N, k(s(N, E), 0.12)) } }, 'L:180 D:250 P:40>0,-30 H:125>29,28 K:290 I:150'],
  t17017a: ['(O:A) *ABC AD BE CF EF !AK BK CK KD HN ~d:FK .I .G !v:NAF v:BAK !g1:AKD,AHN', ({ F, K, B, C }) => ({ G: mid(F, K), I: mid(B, C) })],
  t17017b: ['*ABC AD BM CF HK BK CK CM FP QM QF ~QV ~CV !BC !CP !v:CBP v:DAB v:FCA .T .E .U', () => { const t = h17017(), { A, B, C, E, F, M, P, Q } = t, z = p(Q, s(A, B)); return { ...t, T: gl(E, F, C, M), U: gl(E, F, Q, z), V: gl(P, C, Q, z) } }],
  t17017c: ['(O:A) *ABC AD BE CF !DE !EF !FD OA OC ~BW ~CW ~OL ~BL v:EBC v:DAC v:CBW .N', () => { const t = h17017(); return { ...t, L: mid(t.A, t.C), W: dx(t.B, t.O) } }],
  t16887a: ['*ABC AD BE CF v:DAC v:FCA !d:AC .I .H', ({ A, C }) => ({ I: mid(A, C) })],
  t16887b: ['(O:A) *ABC !AP !BQ !CT'],
  t13551a: ['*ABC AD CE !BH ~BF v:DHB v:EHB !d:BH .Q', ({ A, B, C, H }) => ({ Q: mid(B, H), F: ch(B, A, C) })],
  t13551b: ['(O:A) *ABC AK !CE BF KI !CI EF ~d:BC .Q .H v:DAC v:ECA v:FBC !g1:CIE,NEC', ({ B, C }) => ({ Q: mid(B, C) })],
  t13551c: ['(O:A) *ABC AK CE BF KI CI CK EF OM !MP c:AEF ME MF PE PF v:MOB v:DAB v:ECA 1:HD,DK .N'],
  l179544a: ['(O:A) *ABC BE CF !EF !AO ~OK ~CK !d:BC .I v:EBC v:FCB v:CAK !v:NAE g1:ABC,AEF,AKC', ({ A, O, B, C, E, F }) => ({ I: mid(B, C), K: dx(A, O), N: gl(A, O, E, F) })],
  l179544b: ['*ABC BE !BC v:EBC g1:BAC'],
  l179544c: ['!*ABC BE v:EBC g1:BAC', () => { const A = [0, 0], B = [3, 3 * Math.sqrt(3)], C = [8, 0]; const E = ch(B, A, C), F = ch(C, A, B), H = gl(B, E, C, F), O = cc(A, B, C); return { A, B, C, E, F, H, O } }, '', '', 4.163],
  l185532a: ['*ABC BE CF AH v:EBA v:FCA !d:AH .J', ({ A, H }) => ({ J: mid(A, H) })],
  l185532b: ['*ABC BE CF !AH !EF ~d:AH v:EBA v:FCA g1:IAE,IFH'],
  l185532c: ['d:BC *ABC BE AD AM HK !AK ~MK ~ME ~MY v:EBA v:DAB !v:KAM v:LHA .L', ({ A, H, M, K, B, C, E }) => ({ D: ch(A, B, C), L: gl(H, K, A, M), Y: mid(E, C) })],
  l188279a: ['*ABC BE CF v:EBC v:FCB !d:BC .I', BC],
  l188279b: ['*ABC BE CF v:EBA v:FCA !AC !AB'],
  l188279c: ['(O:A) *ABC BE CF !EF !HK OK OB OC ~AG ~BG ~CG ~HG .M v:EBA v:FCA v:NAE 1:OM,MK', ({ A, O, E, F, B, C }) => ({ G: dx(A, O), N: gl(A, O, E, F), M: mid(B, C) })],
  l194277a: ['*ABC AD BE BK KM BM v:EBA v:KBM !d:BM .I', ({ B, M }) => ({ I: mid(B, M) })],
  l194277b: ['*ABC AD BE BK KM BM KE ~d:BM v:DAC v:EBA v:KBM !g1:KMB,ACB g1:KEB ~KJ .H', ({ A, B, C, K }) => ({ J: gl(B, K, A, C) })],
  l194277c: ['(O:A) *ABC AD BE BK KM BM BN NC AN ~MN !OM v:DAB v:EBC v:KBM v:ABN g1:ABK,NBM 1:MN,MC .Y .H', ({ N, C }) => ({ Y: mid(N, C) }), '', 'Y'],
  l185733a: ['*ABC AD CF v:DAC v:FCA !d:AC .Q', ({ A, C }) => ({ Q: mid(A, C) })],
  l185733b: ['*ABC AD BE CF !*FHD !*FEC ~d:AC ~d:AH v:EBA g1:HFD,EFC g2:FDH,FCE'],
  l185733c: ['(O:A) *ABC AK BE CF KP CP CK EF !MI ME MF IE IF v:DAB v:EBA v:FCA 1:HD,DK .N'],
  l194493a: ['*ABC BE CF EF EJ FJ v:EBC v:FCB !d:BC .J'],
  l194493b: ['*ABC BE CF AH !EF !IJ ~JE ~JF ~IE ~IF v:EBA v:FCA 1:JE,JF 2:IE,IF'],
  l194345a: ['*ABC BE CF v:EBC v:FCB !d:BC .I', BC],
  l194345b: ['(O:A) *ABC BE CF EF AD AM BM CM GM !AG !NP v:DAC v:EBA v:GAM v:CAM !g1:BAH,MAC', ({ A, B, C }) => ({ D: ch(A, B, C) })],
  v32a: ['*ABC BE CF v:EBC v:FCB !d:BC .I'],
  v32b: ['(O:A) *ABC AD BE CF AM CM !AP !CP !BH !AH v:DAC v:EBA v:FCA v:CAM !g1:BAD,CAM'],
  v32c: ['*ABC AD AI EF KN ~AQ ~IG IE IF ~d:IK .S !AN v:DAC v:NKC v:GIE 1:FG,GE', () => { const t = h32(); return { ...t, G: mid(t.E, t.F), S: mid(t.I, t.K), Q: ch(t.A, t.E, t.F) } }, 'Q:20 K:120'],
  v35a: ['*ABC AD BE v:DAB v:EBA !d:AB .I', ({ A, B }) => ({ I: mid(A, B) })],
  v35b: ['(O:A) *ABC AM BN !CO !MN ~OM ~ON CM CN v:DAC v:EBC g1:MAC,NBC'],
  v42a: ['*ABC BE CF EF v:EBC v:FCB !d:BC !g1:AFE,ACB .I', BC],
  v42b: ['(O:A) *ABC !OB !OC !g1:BOC g2:BAC', () => { const T = tam(60, 112), o = {}; for (const [v, q] of Object.entries(T)) o[v] = Array.isArray(q) ? q.map((x) => 3 * x) : q; return o }, '', '', 3],
  v42c: ['*ABC BE CF AD EF AM ~FK !HK !MD v:DAC v:EBA v:FCA v:MAE g1:AFE,ACB'],
}
