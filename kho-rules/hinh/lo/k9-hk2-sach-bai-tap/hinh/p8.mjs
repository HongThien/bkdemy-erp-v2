// Hình đề nhóm A7 (trực tâm, đường thẳng EF) của sách bài tập Hình 9 HK2
import { mid, ch, gl, tren, dx, lai, tam, tia, vg, cc, d, p, s, k } from '../../k9-hk2-vao-kho-2/may.mjs'
const G = (A, B, C) => k(p(p(A, B), C), 1 / 3), bang = (x, y) => Math.abs(x - y) < 1e-7
export const BAI = {
  t14021: [() => { const { A, B, C, D, E, H, O, K } = tam(58, 114); return { A, B, C, D, E, H, O, K, F: lai(A, D), G: G(A, B, C) } }, '(O:A) *ABC AF BE BF AK BH CH BK CK v:DCA v:EBA', 'th:HGO eq:BHBF ss:BHCK', 'G:100'],
  d011581: [() => { const { A, B, C, E: D, F: E, H, O, K, M: I } = tam(58, 114); return { A, B, C, D, E, H, M: mid(A, H), I, K, O, G: G(A, B, C) } }, '*ABC BD CE DE AH d:AH BK CK HI IK OI MI v:DBA v:ECA 1:BI,IC', 'th:HGO vg:KCAC vg:MIDE', 'G:100'],
  t12773: [() => { const { A, B, C, D, E, F, H, O, K, M } = tam(58, 114); return { A, B, C, D, E, F, H, O, K, M, T: dx(O, M) } }, '(O:A) *ABC AD BE CF AK BK CK OT TB TC v:DCA v:EBA v:FCA 1:BM,MC', [(P) => bang(d(P.T, P.H), 1) && bang(d(P.T, P.B), 1), (P) => bang(d(P.A, P.H) ** 2 + d(P.B, P.C) ** 2, 4)]],
  bk1: [() => { const { A: D, B: E, C: F, H, O, M } = tam(66, 106), x = vg(H, H, M); return { D, E, F, H, O, M, P: gl(H, x, D, E), Q: gl(H, x, D, F) } }, '(O:D) *DEF HE HF HM PQ -EP DH v:HMP 1:EM,MF', 'md:HPQ'],
  t13537: [() => { const { A, B, C, D: H, O, K: E } = tam(66, 106), M = ch(H, A, B), N = ch(H, A, C); return { A, B, C, H, O, E, M, N, I: gl(A, E, M, N), K: tia(M, N, O, 1) } }, '(O:A) *ABC AH HM HN AE MK AK v:HCA v:MHA v:NHA', 'vg:AEMN eq:AHAK'],
  bk2: [() => { const { A: M, B: N, C: P, D: Q, E: I, F: K, H, O } = tam(60, 114); return { M, N, P, Q, I, K, H, O, S: tia(I, K, O, 1), T: tia(K, I, O, 1) } }, '(O:M) *MNP MQ NI PK ST MS MT SH SQ v:QPM v:INM v:KPM', ['eq:MSMT ti:MSMSMKMN ti:MSMSMHMQ']],
  t1242: [() => { const { A: C, B: A, C: B, E: N, F: M, H, O, M: I } = tam(66, 106), x = vg(H, H, I); return { A, B, C, M, N, H, O, D: dx(A, O), I, P: gl(H, x, C, A), Q: gl(H, x, C, B) } }, '*CAB n:AB:C AN BM AD BD CH IH PQ -AP (O:A) v:HIP', 'md:HPQ eq:CHBD'],
  t7420b: [() => { const { A, B, C, D, E, F, H, M, T: I } = tam(58, 118), K = ch(A, I, H); return { A, B, C, D, E, F, H, I, K, M } }, '*ABC AD BE CF IE IB IK AM v:DCA v:EBA v:FCA v:KAI', 'nt:IFKC md:MBC'],
}
