import { mid, ch, gl, tren, song, dx } from '../may-lg.mjs'
const hbh = (a, x, y) => ({ A: [0, 0], B: [a, 0], D: [x, y], C: [a + x, y] })
const ht = (p, q, x, y) => ({ A: [x, y], B: [x + p, y], C: [q, 0], D: [0, 0] })
const tg = (c, b, a) => { const x = (c * c + a * a - b * b) / 2 / a; return { B: [0, 0], C: [a, 0], A: [x, Math.sqrt(c * c - x * x)] } }
const htTs = [[4, 9, 2, 5], [3, 10, -1, 4], [5, 7, 1, 6]]
const dFA = 'A:200 B:-40 C:40 D:130'
export const DUNG = {
  'd12-1': { ts: [[7, 2.4, Math.sqrt(36 - 2.4 ** 2)], [6, 1.2, 4], [8, -1.5, 5]], rieng: { b: [[7, 2.4, Math.sqrt(36 - 2.4 ** 2)]] },
    P: (a, x, y) => { const P = hbh(a, x, y), I = tren(P.D, P.C, 1.5); return { ...P, I, M: gl(P.A, I, P.B, P.C), N: gl(P.A, I, P.B, P.D) } }, huong: dFA + ' I:20 M:-20 N:80' },
  'q01-1': { ts: [[6, 2, 4.4, 0.62], [7, -1, 4, 0.4], [5, 1.5, 3, 0.75]],
    P: (a, x, y, t) => { const P = hbh(a, x, y), F = tren(P.B, P.C, t); return { ...P, F, G: gl(P.A, F, P.D, P.C), E: gl(P.A, F, P.B, P.D) } }, huong: dFA + ' F:-30 G:20 E:80' },
  'q02-9': { ts: [[6, 2, 4.4, 0.4], [7, -1, 4, 0.62], [5, 1.5, 3, 0.75], [6, 2, 4.4, 1.6]],
    P: (a, x, y, t) => { const P = hbh(a, x, y), F = tren(P.B, P.C, t); return { ...P, F, G: gl(P.A, F, P.D, P.C), E: gl(P.A, F, P.B, P.D) } }, huong: dFA + ' F:-30 G:20 E:80' },
  'q07-3': { ts: [[4, 1.74], [4, 1.4], [5, 2.5], [3, 3]],
    P: (a, k) => { const C = [0, 0], B = [a, 0], D = [a / 2, a * Math.sqrt(3) / 2], A = [3 * a / 2, a * Math.sqrt(3) / 2], M = tren(C, D, k), N = gl(A, M, C, B); return { A, B, C, D, M, N, O: gl(B, M, D, N) } }, huong: 'A:30 B:-90 C:200 D:160 M:90 N:-30 O:-60' },
  'q14-4': { ts: [[6, 2.6, 4.4], [7, 1.2, 3], [5, 3, 5]],
    P: (a, x, y) => { const P = hbh(a, x, y), { A, B, C, D } = P, H = ch(B, A, C); return { ...P, E: ch(C, A, B), F: ch(C, A, D), H, K: gl(B, H, A, D), Q: gl(B, H, C, D) } }, huong: 'A:200 B:-90 C:40 D:170 E:-40 F:120 H:-120 K:170 Q:-40' },
  'q02-2': { ts: [[8, 12, 11.2]],
    P: (a, ad, x) => { const P = hbh(a, x, Math.sqrt(ad * ad - x * x)), { A, B, C, D } = P, E = ch(C, A, B); return { ...P, E, F: ch(C, A, D), H: ch(B, A, C), I: gl(E, D, B, C) } }, huong: 'A:200 B:-90 C:20 D:130 E:-40 F:90 H:100 I:60' },
  'q11-5': { ts: [[7, 2.6, 4.6], [8, 3, 5], [6, 1.5, 4], [4, 1.8, 4.6]],
    P: (c, x, y) => { const B = [0, 0], C = [c, 0], A = [x, y], O = mid(A, C), D = dx(B, O); return { A, B, C, O, D, E: ch(A, B, D), F: ch(C, B, D), H: ch(D, A, B), K: ch(D, B, C) } }, huong: 'A:170 B:200 C:-90 D:20 O:-90 E:-80 F:90 H:100 K:-40' },
  'd10-1': { ts: [[4, 9, 2, 5], [3, 8, -1, 4], [8, 5, 1, 6]],
    P: (p, q, x, y) => { const T = ht(p, q, x, y), { A, B, C, D } = T, O = gl(A, C, B, D); return { ...T, O, I: gl(O, song(O, A, B), A, D) } }, huong: 'A:120 B:60 C:-30 D:210 O:60 I:170' },
  'd13-4': { ts: [[4, 9, 2, 5, 0.42], [3, 8, -1, 4, 0.6], [6, 5, 1, 6, 0.3]],
    P: (p, q, x, y, t) => { const T = ht(p, q, x, y), { A, B, C, D } = T, I = tren(A, D, t), m = song(I, D, C); return { ...T, I, O: gl(I, m, A, C), K: gl(I, m, B, C) } }, huong: 'A:120 B:60 C:-30 D:210 I:170 O:60 K:10' },
  'd03-6': { ts: [[]],
    P: () => { const A = [0, 6], B = [4, 6], C = [9, 0], D = [0, 0]; return { A, B, C, D, O: gl(A, C, B, D), K: gl(D, A, C, B) } }, huong: 'A:160 B:60 C:-30 D:210 O:90 K:90' },
  'q07-13': { ts: [[5], [4], [6]],
    P: (s) => ({ A: [0, s], B: [s, s], C: [2 * s, 0], D: [0, 0], H: [s, 0] }), huong: 'A:120 B:60 C:-30 D:210 H:-90' },
  'd15-2': { ts: htTs,
    P: (p, q, x, y) => { const T = ht(p, q, x, y), { A, B, C, D } = T, O = gl(A, C, B, D), m = song(O, A, B); return { ...T, O, M: gl(O, m, A, D), N: gl(O, m, B, C) } }, huong: 'A:120 B:60 C:-30 D:210 O:90 M:170 N:10' },
  'd10-2': { ts: htTs,
    P: (p, q, x, y) => { const T = ht(p, q, x, y), { A, B, C, D } = T, K = gl(A, song(A, B, C), D, C), I = gl(B, song(B, A, D), D, C); return { ...T, K, I, F: gl(B, I, A, C), E: gl(A, K, B, D) } }, huong: 'A:120 B:60 C:-30 D:210 K:-90 I:-90 F:40 E:130' },
}
