import { mid, ch, gl, tren, song, vg, pg, dx, d } from '../may-lg.mjs'
const tg = (c, b, a) => { const x = (c * c + a * a - b * b) / 2 / a; return { B: [0, 0], C: [a, 0], A: [x, Math.sqrt(c * c - x * x)] } }   // AB = c, AC = b, BC = a
const vu = (c, b) => tg(c, b, Math.hypot(c, b))                                    // vuông tại A
const phan = (a, b, c) => gl(b, pg(a, b, c), a, c)                                 // chân phân giác góc abc trên ac
const vu4 = [[6, 8], [5, 9], [4, 9], [5, 12]]
const nhon = [[6, 7.4, 8], [7, 6.4, 6.5], [5, 7.5, 6], [7, 8, 8.5]]
export const DUNG = {
  'd01-9': { ts: [[6, 8, 0.45], [4, 9, 0.7], [5, 12, 0.3], [7, 9, 0.55]], P: (c, b, t) => { const { A, B, C } = vu(c, b), H = tren(A, C, t), E = ch(H, B, C); return { A, B, C, H, E, I: gl(A, E, B, H) } }, huong: 'A:90 B:200 C:-20 H:50 E:-90 I:150' },
  'w11': { ts: vu4, P: (c, b) => { const { A, B, C } = vu(c, b), I = mid(A, C); return { A, B, C, H: ch(A, B, C), I, N: ch(I, B, C) } }, huong: 'A:90 B:200 C:-20 H:-90 I:50 N:-90' },
  'q15-2': { ts: [[6, 8, 1.2, 0.5], [5, 9, 1.2, 0.5], [4, 9, 1.15, 0.5], [5, 12, 1.2, 0.5]], P: (c, b, k, t) => { const { A, B, C } = vu(c, b), D = mid(B, C), E = gl(D, vg(D, B, C), A, C), F = gl(D, vg(D, B, C), A, B), K = tren(B, C, k), M = tren(C, F, t); return { A, B, C, D, E, F, K, M, N: gl(K, M, F, B) } }, huong: 'A:170 B:200 C:-20 D:-90 E:-30 F:90 K:-90 M:60 N:170' },
  't01-3': { ts: vu4, rieng: { a: [[6, 8]] }, P: (c, b) => { const { A, B, C } = vu(c, b), D = phan(A, B, C), E = ch(C, B, D); return { A, B, C, D, E, H: ch(E, B, C) } }, huong: 'A:160 B:200 C:-20 D:-120 E:50 H:-90' },
  'd11-2': { ts: vu4, P: (c, b) => { const { A, B, C } = vu(c, b), D = phan(A, B, C); return { A, B, C, D, H: ch(C, B, D) } }, huong: 'A:160 B:200 C:-20 D:-120 H:50' },
  'd14-14': { ts: [[5, 12], [3, 7], [6, 8], [4, 9]], rieng: { a: [[5, 12]] }, P: (c, b) => { const { A, B, C } = vu(c, b), D = phan(A, B, C), E = ch(C, B, D); return { A, B, C, H: ch(A, B, C), D, E, M: ch(E, B, C) } }, huong: 'A:160 B:200 C:-20 H:-90 D:60 E:50 M:-90' },
  'g17-4': { ts: [[6, 8], [5, 12], [4, 9], [9, 6]], rieng: { a: [[6, 8]] }, P: (c, b) => { const { A, B, C } = vu(c, b), D = phan(A, B, C), H = ch(D, B, C), O = gl(B, D, A, H), N = gl(B, song(B, A, H), C, A); return { A, B, C, D, H, E: ch(A, B, C), O, N, M: gl(C, O, B, N) } }, huong: 'A:160 B:200 C:-20 D:40 H:-90 E:-90 O:-60 N:90 M:170' },
  'c15-1': { ts: vu4, P: (c, b) => { const { A, B, C } = vu(c, b), H = ch(A, B, C), D = phan(A, B, C), K = ch(C, B, D); return { A, B, C, H, D, I: gl(A, H, B, D), K, E: ch(K, A, C), F: mid(B, C) } }, huong: 'A:160 B:200 C:-20 H:-90 D:-60 I:-30 K:60 E:-120 F:-90' },
  'q09-4': { ts: [[3, 4], [5, 9], [4, 9], [6, 8]], rieng: { a: [[3, 4]] }, P: (c, b) => { const { A: M, B: N, C: P } = vu(c, b), D = phan(M, N, P), F = ch(P, N, D); return { M, N, P, K: ch(M, N, P), D, E: gl(N, D, M, ch(M, N, P)), F, H: gl(P, F, M, N) } }, huong: 'M:160 N:200 P:-20 K:-90 D:-60 E:-30 F:40 H:90' },
  'd01-5': { ts: [[6, 8, 0.45], [5, 9, 0.3], [8, 6, 0.6]], rieng: { d: [[2 * Math.sqrt(3), 8, 0.25]] }, P: (h, a, t) => { const A = [0, h], B = [0, 0], C = [a, 0], D = [a * t, 0], H = ch(C, A, D); return { A, B, C, D, H, E: ch(D, A, C) } }, huong: 'A:90 B:200 C:-20 D:-120 H:-60 E:50' },
  'd10-3': { ts: nhon, P: (c, b, a) => { const { A, B, C } = tg(c, b, a), H = ch(B, A, C), K = ch(C, A, B); return { A, B, C, H, K, O: gl(B, H, C, K), I: ch(K, A, C) } }, huong: 'A:90 B:200 C:-20 H:50 K:160 O:-90 I:40' },
  't01-2': { ts: nhon, P: (c, b, a) => { const { A, B, C } = tg(c, b, a), H = ch(A, B, C), K = ch(B, A, C); return { A, B, C, H, K, I: gl(A, H, B, K) } }, huong: 'A:90 B:200 C:-20 H:-90 K:50 I:170' },
  'q14-10': { ts: nhon, P: (c, b, a) => { const { A, B, C } = tg(c, b, a), D = ch(A, B, C), E = ch(B, A, C), F = ch(C, A, B); return { A, B, C, D, E, F, H: gl(B, E, C, F) } }, huong: 'A:90 B:200 C:-20 D:-90 E:50 F:160 H:20' },
}
