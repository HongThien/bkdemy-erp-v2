import { mid, ch, gl, tren, song, vg, pg, dx, d } from '../may-lg.mjs'
const tg = (c, b, a) => { const x = (c * c + a * a - b * b) / 2 / a; return { B: [0, 0], C: [a, 0], A: [x, Math.sqrt(c * c - x * x)] } }   // AB = c, AC = b, BC = a
const cao = (c, b, a) => { const { A, B, C } = tg(c, b, a), D = ch(A, B, C), E = ch(B, A, C), F = ch(C, A, B); return { A, B, C, D, E, F, H: gl(A, D, B, E) } }
const goc = (a, b, bc) => { const r = Math.PI / 180, cc = 180 - a - b, c = bc * Math.sin(cc * r) / Math.sin(a * r), b2 = bc * Math.sin(b * r) / Math.sin(a * r); return [c, b2, bc] }   // góc A, góc B, cạnh BC
const nhon = [[6, 8.6, 8.4], [5.5, 7, 6.5], [7, 8.5, 9]]   // AB < AC
const nhon2 = [[6, 8.6, 8.4], [8, 6.5, 7], [7, 7.5, 8]]     // không đòi AB < AC
export const DUNG = {
  'd10-4': { ts: nhon2, P: (c, b, a) => { const Q = cao(c, b, a); return { ...Q, K: gl(Q.A, Q.D, Q.E, Q.F) } }, huong: 'A:90 B:200 C:-20 D:-90 E:50 F:160 H:-30 K:40' },
  'q13-2': { ts: nhon2, P: (c, b, a) => { const { A, B, C, D, E, F, H } = cao(c, b, a); return { A, B, C, K: D, D: E, E: F, H } }, huong: 'A:90 B:200 C:-20 K:-90 D:50 E:160 H:-30' },
  't03-22': { ts: nhon2, P: cao, huong: 'A:90 B:200 C:-20 D:-90 E:50 F:160 H:-30' },
  't03-24': { ts: nhon, P: (c, b, a) => { const Q = cao(c, b, a), { A, B, D, E, F } = Q, K = gl(E, F, B, Q.C), l = song(B, A, Q.C), m = song(F, A, Q.C); return { ...Q, K, P: gl(B, l, A, K), Q: gl(B, l, A, D), M: gl(F, m, A, K), N: gl(F, m, A, D) } }, huong: 'A:90 B:-20 C:-20 D:-90 E:50 F:160 H:-30 K:200 P:160 Q:-90 M:160 N:40' },
  'q07-8': { ts: nhon, P: (c, b, a) => { const { A, B, C, E, F, H } = cao(c, b, a); return { A, B, C, E, F, H, D: gl(B, song(B, C, F), C, song(C, B, E)), I: mid(B, C) } }, huong: 'A:90 B:200 C:-20 E:50 F:160 H:90 D:-90 I:-60' },
  'q12-1': { ts: nhon2, P: (c, b, a) => { const { A, B, C, E, F, H } = cao(c, b, a); return { A, B, C, D: E, E: F, H, M: mid(A, H), N: mid(B, C) } }, huong: 'A:90 B:200 C:-20 D:50 E:160 H:-100 M:30 N:-90' },
  'c09-1': { ts: nhon2, P: (c, b, a) => { const { A, B, C, E, F, H } = cao(c, b, a); return { A, B, C, D: E, E: F, H, K: gl(B, vg(B, A, B), C, vg(C, A, C)), M: mid(B, C) } }, huong: 'A:90 B:200 C:-20 D:50 E:160 H:90 K:-90 M:-60' },
  'q04-3': { ts: [[6.5, 7.5, 8.4], ...nhon.slice(1)], P: (c, b, a) => { const { A, B, C, D, E, F, H } = cao(c, b, a); return { A, B, C, D, E, F, H, M: mid(B, E), N: mid(C, F) } }, huong: 'A:90 B:200 C:-20 D:-90 E:50 F:160 H:-30 M:30 N:60' },
  'c10-1': { ts: nhon2, P: (c, b, a) => { const { A, B, C, E, F, H } = cao(c, b, a), M = mid(B, C), D = E, E2 = F; return { A, B, C, D, E: E2, H, M, K: gl(H, song(H, E2, D), M, D) } }, huong: 'A:90 B:200 C:-20 D:50 E:160 H:-120 M:-90 K:20' },
  'q04-5': { ts: nhon, P: (c, b, a) => { const { A, B, C, D, E, F, H } = cao(c, b, a), I = mid(B, C); return { A, B, C, H: D, M: E, N: F, T: H, I, Q: dx(H, I), K: gl(E, F, B, C) } }, huong: 'A:90 B:200 C:-20 H:-110 M:50 N:150 T:20 I:-120 Q:-90 K:200' },
  'c19-1': { ts: nhon, P: (c, b, a) => { const { A, B, C, E, F, H } = cao(c, b, a), M = mid(B, C), N = gl(A, M, B, E); return { A, B, C, E, F, H, M, N, K: dx(N, M), S: gl(E, vg(E, A, M), C, F) } }, huong: 'A:90 B:200 C:-20 E:50 F:160 H:200 M:-50 N:40 K:-90 S:110' },
  'q12-2': { ts: [goc(70, 62, 8), goc(70, 50, 8), goc(70, 75, 8)], P: (c, b, a) => { const { A, B, C } = tg(c, b, a), H = ch(A, B, C), K = ch(C, A, B), D = gl(B, pg(A, B, C), A, C); return { A, B, C, H, K, D, I: gl(B, D, K, H) } }, huong: 'A:90 B:200 C:-20 H:-90 K:160 D:50 I:-100' },
  'c05-1': { ts: nhon, P: (c, b, a) => { const { A, B, C, D, E, F } = cao(c, b, a), I = ch(A, E, F), K = gl(A, I, B, C), x = pg(D, A, K); return { A, B, C, E, F, I, K, D, M: gl(A, x, B, C), N: gl(A, x, E, F) } }, huong: 'A:90 B:200 C:-20 E:50 F:160 D:-90 I:40 K:-90 M:-90 N:30' },
  't03-8': { ts: [[7, 7.8, 8.2], ...nhon2.slice(1)], P: (c, b, a) => { const { A, B, C, E, F, H } = cao(c, b, a), I = tren(E, B, Math.sqrt(d(A, E) * d(E, C)) / d(E, B)), K = tren(F, C, Math.sqrt(d(A, F) * d(F, B)) / d(F, C)); return { A, B, C, E, F, H, I, K } }, huong: 'A:90 B:200 C:-20 E:50 F:160 H:-90 I:20 K:200' },
}
