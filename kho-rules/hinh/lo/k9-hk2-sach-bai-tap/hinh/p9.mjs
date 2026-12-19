// Vẽ lại hình đề của 15 bài phần trực tâm mà kho chỉ có ảnh chụp (để sách in cùng một kiểu nét)
import { mid, ch, gl, dx, lai, tam, song, d } from '../../k9-hk2-vao-kho-2/may.mjs'
const C3 = 'v:DCA v:EBA v:FCA'
export const BAI = {
  g25: [() => { const { A, B, C, E, F, H, O } = tam(); return { A, B, C, E, F, H, O, P: lai(B, E), Q: lai(C, F) } }, '(O:A) *ABC BP CQ EF PQ AH v:EBA v:FCA', 'ss:EFPQ'],
  g34: [() => { const { A, B, C, D, E, H, O, K } = tam(); return { A, B, C, D, E, H, O, K } }, '(O:A) *ABC AD BE AK CK BO v:DCA v:EBA', 'ti:ABACADAK'],
  g52: [() => { const { A: M, B: N, C: E, D: A, E: Q, F, H, O, K: D, M: B } = tam(); return { M, N, E, A, Q, F, H, O, D, B } }, '(O:M) *MNE MA NQ EF MD ND ED OB FQ AQ FA FB BQ v:AEM v:QNM v:FEM 1:NB,BE', 'eq:NHED ss:NHED'],
  g15: [() => { const { A, B, C, D, E, F, H, O, K, M: I } = tam(); return { A, B, C, D, E, F, H, O, K, I } }, `(O:A) *ABC AD BE CF AK HK ${C3}`, 'md:IBC'],
  g29: [() => { const { A, B, C, D, E, F, H, O, K: Q } = tam(); return { A, B, C, D, E, F, H, O, Q, P: gl(E, F, A, D), I: gl(A, Q, B, C) } }, `(O:A) *ABC AD BE CF EF AQ PI HQ QC ${C3}`, 'ss:PIHQ'],
  g40: [() => { const { A, B, C, D: M, E: N, F: P, H, O, K: Q } = tam(); return { A, B, C, M, N, P, H, O, Q, E: gl(N, P, A, M), I: gl(A, Q, B, C) } }, '(O:A) *ABC AM BN CP NP AQ EI HQ QC v:MCA v:NBA v:PCA', 'ss:EIHQ'],
  g65: [() => { const { A: B, B: A, C, D: I, E, F: N, H, O, K } = tam(60, 112); return { A, B, C, E, I, N, H, O, K, Q: gl(B, K, A, C), P: gl(B, I, E, N) } }, '(O:A) *BAC AE BI CN EN BK PQ HK AK v:EAB v:ICB v:NCB', 'ss:PQHK'],
  g4: [() => { const { A, B, C, D, E, F, H, O, K: I, M } = tam(); return { A, B, C, D, E, F, H, O, I, M, N: mid(E, F) } }, `(O:A) *ABC AD BE CF EF AI BI CI OM AM AN ${C3} 1:BM,MC 2:EN,NF`, [(P) => Math.abs(d(P.A, P.N) - d(P.A, P.M) * d(P.O, P.M)) < 1e-7]],
  g31: [() => { const { A, B, C, D, E, O, K } = tam(); return { A, B, C, D, E, O, K, F: ch(B, A, K) } }, '(O:A) *ABC AD BE AK BF DF CK v:DCA v:EBA v:FBA', 'vg:DFAC'],
  g27: [() => { const { A, B, C, D, E, O, K, M } = tam(); return { A, B, C, D, E, O, K, M, F: ch(B, A, K) } }, '(O:A) *ABC AD BE AK BF DF CK EM v:DCA v:EBA v:FBA 1:BM,MC', 'ss:DFBE th:EFM'],
  g2: [() => { const { A, B, C, D, E, H, O, K, M } = tam(); return { A, B, C, D, E, H, O, K, M, F: ch(B, A, K) } }, '(O:A) *ABC AD BE AK BF CK BO OM FM v:DCA v:EBA v:FBA 1:BM,MC', 'nt:BOFM th:EFM'],
  g21: [() => { const { A, B, C, E, F, H, O, T: K } = tam(60, 122); return { A, B, C, E, F, H, O, K, M: lai(A, K) } }, '(O:A) *ABC BE CF KE KB KA v:EBA v:FCA', 'ti:KBKCKEKF'],
  g43: [() => { const { A, B, C, D, E, F, H, O, M, T: K } = tam(60, 122); return { A, B, C, D, E, F, H, O, M, K } }, `(O:A) *ABC AD BE CF KE KB DF MF ${C3} 1:BM,MC`, 'ti:KDKMKEKF'],
  d021293: [() => { const { A, B, C, D, E, F, O, M: J, T: I } = tam(62, 122), x = song(D, E, F); return { A, B, C, D, E, F, O, I, J, M: gl(D, x, A, B), N: gl(D, x, A, C) } }, `(O:A) *ABC AD BE CF IE IB MN -BM DF IM IN JM JN ${C3} 1:BJ,JC`, 'eq:DFDM nt:MIJN'],
  g17: [() => { const { A, B, C, D, E, F, O, M: I, T: M } = tam(60, 122), G = lai(A, song(A, B, C)), H = lai(G, D); return { A, B, C, D, E, F, O, I, M, G, H, K: lai(H, M) } }, `(O:A) *ABC AD BE CF ME MB AG GH MK EI FI ${C3} 1:BI,IC`, 'th:AIK'],
}
