import { mid, ch, gl, tren, song, vg, pg, dx, d } from '../may-lg.mjs'
const tg = (c, b, a) => { const x = (c * c + a * a - b * b) / 2 / a; return { B: [0, 0], C: [a, 0], A: [x, Math.sqrt(c * c - x * x)] } }   // AB = c, AC = b, BC = a
const vu = (c, b) => { const P = tg(c, b, Math.hypot(c, b)); return { ...P, H: ch(P.A, P.B, P.C) } }                                          // vuông tại A
const phanB = (A, B, C) => gl(B, pg(A, B, C), A, C)                                                                                         // chân phân giác góc B trên AC
const vu3 = [[6, 8], [5, 9], [4, 9], [8, 6]], vu3k = [[6, 8], [5, 9], [4, 9]]                                                                // vu3k: AB < AC
const r13 = Math.sqrt(13)
export const DUNG = {
  'c07-1': { ts: vu3, P: (c, b) => { const { A: M, B: N, C: P, H: A } = vu(c, b), B = ch(A, M, N), C = ch(A, M, P); return { M, N, P, A, B, C, O: gl(M, A, B, C), I: mid(N, A) } }, huong: 'M:90 N:200 P:-20 A:-90 B:160 C:50 O:30 I:-90' },
  'q09-2': { ts: vu3, P: (c, b) => { const { A, B, C, H } = vu(c, b), D = ch(H, A, B), M = mid(H, C), N = gl(M, song(M, H, D), A, H); return { A, B, C, H, D, M, N, E: gl(B, N, A, M) } }, huong: 'A:90 B:200 C:-20 H:-90 M:-90 N:170 D:160 E:40' },
  'q09-5': { ts: vu3, rieng: { b: [[6, 8]] }, P: (c, b) => { const { A, B, C, H } = vu(c, b), P = mid(H, C), Q = mid(A, H); return { A, B, C, H, P, Q, N: gl(P, Q, A, B) } }, huong: 'A:90 B:200 C:-20 H:-90 P:-90 Q:20 N:160' },
  'd11-4': { ts: vu3, P: (c, b) => { const { A, B, C, H } = vu(c, b), M = mid(B, H), N = mid(H, C), K = ch(M, A, N), D = gl(N, song(N, A, H), A, C); return { A, B, C, H, M, N, K, I: gl(A, H, M, K), D, E: mid(N, D) } }, huong: 'A:90 B:200 C:-20 H:-90 M:-90 N:-90 K:40 I:150 D:50 E:0' },
  'q02-11': { ts: [[30, 40], [5, 9], [4, 9], [8, 6]], rieng: { b: [[30, 40]] }, P: (c, b) => { const { A, B, C, H } = vu(c, b), D = phanB(A, B, C); return { A, B, C, H, D, I: gl(A, H, B, D) } }, huong: 'A:90 B:200 C:-20 H:-90 D:40 I:-30' },
  'd01-2': { ts: [[2 * r13, 3 * r13], [5, 9], [4, 9]], rieng: { b: [[2 * r13, 3 * r13]] }, P: (c, b) => { const { A, B, C, H } = vu(c, b), D = phanB(A, B, C); return { A, B, C, H, D, E: gl(A, H, B, D) } }, huong: 'A:90 B:200 C:-20 H:-90 D:40 E:-30' },
  't01-5': { ts: [[9, 12], [5, 9], [4, 9], [8, 6]], rieng: { a: [[9, 12]] }, P: (c, b) => { const { A, B, C, H } = vu(c, b), D = phanB(A, B, C), E = gl(A, H, B, D); return { A, B, C, H, D, E, I: mid(E, D) } }, huong: 'A:90 B:200 C:-20 H:-90 D:40 E:170 I:-60' },
  'q07-7': { ts: [[5, 12], [5, 9], [6, 8]], rieng: { c: [[5, 12]], d: [[5, 12]] }, P: (c, b) => { const { A, B, C, H } = vu(c, b), D = phanB(A, B, C); return { A, B, C, H, D, E: ch(H, A, B), F: ch(H, A, C) } }, huong: 'A:90 B:200 C:-20 H:-90 D:60 E:160 F:60' },
  't01-13': { ts: vu3, P: (c, b) => { const { A, B, C, H } = vu(c, b), D = phanB(A, B, C), I = gl(A, H, B, D); return { A, B, C, H, D, I, E: mid(I, D) } }, huong: 'A:90 B:200 C:-20 H:-90 D:40 I:170 E:-60' },
  'q04-12': { ts: [[6, 8], [5, 9], [4, 9], [8, 6]], rieng: { b: [[6, 8]], c: [[6, 8]] }, P: (c, b) => { const { A, B, C, H } = vu(c, b), D = gl(C, pg(A, C, B), A, B); return { A, B, C, H, D, E: gl(A, H, C, D), M: ch(H, A, C), N: ch(H, A, B) } }, huong: 'A:90 B:200 C:-20 H:-90 D:160 E:20 M:50 N:170' },
  'q13-1': { ts: vu3k, P: (c, b) => { const { A, B, C, H } = vu(c, b), D = phanB(A, B, C), K = gl(A, H, B, D), M = mid(K, D); return { A, B, C, H, D, K, M, J: gl(B, song(B, A, M), A, H) } }, huong: 'A:90 B:200 C:-20 H:-40 D:40 K:20 M:50 J:-90' },
  'q03-5': { ts: vu3k, P: (c, b) => { const { A, B, C, H } = vu(c, b), Q = phanB(A, B, C), M = gl(A, pg(H, A, C), B, C); return { A, B, C, H, M, N: gl(A, H, B, Q), Q, P: gl(A, M, B, Q) } }, huong: 'A:90 B:200 C:-20 H:-90 M:-90 N:170 Q:40 P:20' },
  'c12-1': { ts: vu3k, P: (c, b) => { const { A, B, C, H } = vu(c, b), M = ch(H, A, C), P = mid(A, B); return { A, B, C, H, M, P, Q: gl(C, P, H, M), I: gl(C, P, A, H) } }, huong: 'A:90 B:200 C:-20 H:-90 M:50 P:160 Q:0 I:30' },
}
