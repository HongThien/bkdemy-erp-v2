// Trạm t4: 14 bài tam giác vuông + đường cao (mô hình C5–C10, D1). Dựng hình từ giả thiết, ts[0] là hình in.
import { mid, ch, gl, tren, song, vg, pg, dx, d } from '../may-lg.mjs'
const tg = (c, b, a) => { const x = (c * c + a * a - b * b) / 2 / a; return { B: [0, 0], C: [a, 0], A: [x, Math.sqrt(c * c - x * x)] } }
const vu = (c, b) => { const P = tg(c, b, Math.hypot(c, b)); return { ...P, H: ch(P.A, P.B, P.C) } }                      // vuông tại A, AB = c, AC = b
const phan = (a, b, c) => gl(b, pg(a, b, c), a, c)                                                                      // chân phân giác góc abc trên ac
const vu4 = [[6, 8], [5, 9], [8, 6], [4, 9]], lech = [[6, 8], [5, 9], [4, 9], [3, 4]]
export const DUNG = {
  'c16-1': { ts: vu4, P: (c, b) => { const { A, B, C, H } = vu(c, b), M = mid(B, C), N = mid(A, B), I = gl(M, N, B, vg(B, B, C)); return { A, B, C, H, M, N, I, O: gl(I, C, A, H) } }, huong: 'A:90 B:200 C:-20 H:-90 M:-90 N:130 I:160 O:30' },
  'd01-8': { ts: lech, P: (c, b) => { const { A, B, C, H } = vu(c, b), D = dx(B, H), E = ch(C, A, D); return { A, B, C, H, D, E } }, huong: 'A:90 B:200 C:-20 H:-110 D:30 E:-90' },
  'g08-1': { ts: [[3, 4], [5, 9], [6, 8], [4, 9]], P: (c, b) => { const { A, B, C, H } = vu(c, b), D = dx(B, H), E = ch(C, A, D), F = gl(A, H, C, E); return { A, B, C, H, D, E, F, K: gl(F, D, A, C) } }, huong: 'A:90 B:200 C:-20 H:160 D:110 E:-40 F:-90 K:50' },
  'q04-8': { ts: [[5, 6.5], [3, 4], [5, 9], [6, 8]], P: (c, b) => { const { A, B, C, H } = vu(c, b), E = phan(B, A, C), D = phan(A, H, B), M = gl(H, song(H, C, D), A, C); return { A, B, C, H, E, D, M, N: gl(M, song(M, A, B), B, C) } }, huong: 'A:90 B:200 C:-20 H:-120 E:40 D:160 M:-90 N:30' },
  't03-14': { ts: [[6, 8, 0.35], [5, 9, 0.6], [4, 9, 0.2], [3, 4, 0.5]], P: (c, b, t) => { const { A, B, C } = vu(c, b), D = phan(B, A, C), M = ch(D, A, B), N = ch(D, A, C); return { A, B, C, D, M, N, E: gl(B, N, D, M), F: gl(C, M, D, N), H: gl(B, N, C, M), P: tren(A, N, t), Q: tren(M, A, t) } }, huong: 'A:90 B:200 C:-20 D:-90 M:160 N:50 E:200 F:-10 H:90 P:60 Q:150' },
  'd05-3': { ts: [[6, 8, 0.42], [5, 9, 0.7], [8, 6, 0.3], [4, 9, 0.55]], P: (c, b, t) => { const { A, B, C, H } = vu(c, b), D = tren(A, C, t); return { A, B, C, H, D, E: gl(H, vg(H, H, D), A, B) } }, huong: 'A:90 B:200 C:-20 H:-90 D:50 E:160' },
  'd01-6': { ts: [[6, 8, 0.55], [5, 9, 0.3], [8, 6, 0.7], [4, 9, 0.45]], P: (c, b, t) => { const { A, B, C, H } = vu(c, b), E = tren(B, A, t); return { A, B, C, H, E, F: gl(H, vg(H, H, E), A, C) } }, huong: 'A:90 B:200 C:-20 H:-90 E:160 F:50' },
  'q04-6': { ts: lech, P: (c, b) => { const { A, B, C, H } = vu(c, b), D = mid(A, C), K = ch(A, B, D), I = ch(H, A, B), Q = gl(D, I, A, K); return { A, B, C, H, D, K, I, Q, E: gl(H, Q, A, C), T: gl(A, H, B, D) } }, huong: 'A:90 B:200 C:-20 H:-90 D:50 K:-60 I:160 Q:170 E:50 T:-150' },
  'q04-1': { ts: [[6, 8, 0.53], [5, 9, 0.4], [3, 4, 0.2], [4, 9, 0.8]], P: (c, b, t) => { const { A, B, C, H } = vu(c, b), D = tren(A, H, t), E = ch(C, B, D), I = gl(E, song(E, A, H), A, C), M = gl(D, song(D, E, C), B, C); return { A, B, C, H, D, E, I, M, N: gl(E, I, D, M) } }, huong: 'A:90 B:200 C:-20 H:-110 D:170 E:60 I:50 M:-60 N:-90' },
  'q02-8': { ts: [[8, 6, 0.6], [9, 5, 0.4], [7, 6, 0.8], [10, 4, 0.3]], P: (c, b, t) => { const { A, B, C } = vu(c, b), M = tren(C, B, t), I = gl(M, vg(M, B, C), A, B), D = gl(M, I, C, A); return { A, B, C, M, I, D, K: gl(C, I, B, D) } }, huong: 'A:90 B:200 C:-20 M:-90 I:200 D:90 K:150' },
  'q07-10': { ts: [[8, 6], [10, 5], [7, 6], [12, 5]], P: (c, b) => { const { A, B, C } = vu(c, b), I = mid(A, B); return { A, B, C, I, N: ch(I, B, C) } }, huong: 'A:90 B:200 C:-20 I:150 N:-90' },
  'q08-1': { ts: [[5.4, 7.2], [6, 8], [5, 9], [4, 9]], P: (c, b) => { const { A, B, C } = vu(c, b), M = mid(B, C), l = vg(M, B, C); return { A, B, C, M, H: gl(M, l, A, C), E: gl(M, l, A, B) } }, huong: 'A:170 B:200 C:-20 M:-90 H:-150 E:90' },
}
