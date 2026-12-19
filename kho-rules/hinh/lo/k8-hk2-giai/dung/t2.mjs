// Trạm t2: nhóm C (tam giác vuông và đường cao). Mọi bài: tam giác ABC vuông tại A, AB = c, AC = b, đường cao AH.
import { mid, ch, gl, tren, song, vg, pg, dx, d } from '../may-lg.mjs'
const tg = (c, b, a) => { const x = (c * c + a * a - b * b) / 2 / a; return { B: [0, 0], C: [a, 0], A: [x, Math.sqrt(c * c - x * x)] } }
const vu = (c, b) => { const P = tg(c, b, Math.hypot(c, b)); return { ...P, H: ch(P.A, P.B, P.C) } }
const phan = (a, b, c) => gl(b, pg(a, b, c), a, c)                      // chân phân giác góc abc trên ac
const ts3 = [[6, 8], [5, 9], [9, 5]], ts4 = [[6, 8], [5, 9], [4, 9]]
export const DUNG = {
  't02-2': { ts: ts3, P: (c, b) => { const P = vu(c, b), { A, B, C, H } = P, D = gl(B, song(B, A, C), A, H); return { ...P, D, M: tren(B, D, 1 / 3), N: tren(C, A, 1 / 3) } }, huong: 'A:90 B:200 C:-20 H:-30 D:-90 M:200 N:40' },
  'd05-2': { ts: ts3, rieng: { d: [[6, 8], [8, 6]] }, P: (c, b) => { const P = vu(c, b), { A, H } = P; return { ...P, M: ch(H, A, P.B), N: ch(H, A, P.C) } }, huong: 'A:90 B:200 C:-20 H:-90 M:160 N:40' },
  't01-12': { ts: ts3, P: (c, b) => { const P = vu(c, b), { A, B, C, H } = P, E = ch(H, A, B), F = ch(H, A, C), M = gl(H, song(H, E, F), A, C), O = mid(B, C); return { ...P, E, F, O, M, K: gl(A, O, H, M) } }, huong: 'A:90 B:200 C:-20 H:-90 E:160 F:50 O:-90 M:20 K:-60' },
  'q14-1': { ts: [[9, 12], [5, 12], [12, 7]], P: (c, b) => { const P = vu(c, b), { A, B, C, H } = P, D = ch(H, A, B), E = ch(H, A, C); return { ...P, D, E, I: gl(A, vg(A, D, E), B, C) } }, huong: 'A:90 B:200 C:-20 H:-90 D:160 E:50 I:-90' },
  'q15-1': { ts: [[12, 16], [5, 12], [15, 8]], P: (c, b) => { const P = vu(c, b), { A, B, C, H } = P, I = phan(B, A, C); return { ...P, M: ch(H, A, B), N: ch(H, A, C), I, E: ch(I, A, B), F: ch(I, A, C) } }, huong: 'A:90 B:200 C:-20 H:-90 M:160 N:50 I:-90 E:160 F:50' },
  'g18-2': { ts: ts4, rieng: { d: [[5, 5 * Math.sqrt(3)]] }, P: (c, b) => { const P = vu(c, b), { A, B, C, H } = P, E = ch(H, A, B), F = ch(H, A, C), M = dx(A, E), N = gl(M, H, A, C), O = mid(B, C); return { ...P, E, F, M, N, O, K: gl(A, O, H, N) } }, huong: 'A:90 B:200 C:-20 H:-90 E:160 F:50 M:200 N:40 O:-90 K:60' },
  'd11-5': { ts: ts4, P: (c, b) => { const P = vu(c, b), { A, B, C, H } = P, D = ch(H, A, B), E = ch(H, A, C); return { ...P, D, E, O: gl(A, vg(A, B, E), B, C) } }, huong: 'A:90 B:200 C:-20 H:-90 D:160 E:50 O:-90' },
  'q08-3': { ts: ts3, P: (c, b) => { const P = vu(c, b), { A, B, C, H } = P, D = phan(B, A, C); return { ...P, I: ch(H, A, B), K: ch(H, A, C), D, E: phan(A, D, B), F: phan(A, D, C) } }, huong: 'A:90 B:200 C:-20 H:-90 I:160 K:50 D:-90 E:160 F:50' },
  't03-23': { ts: ts3, rieng: { d: [[6, 6], [9, 9]] }, P: (c, b) => { const P = vu(c, b), { A, B, C, H } = P; return { ...P, M: mid(B, C), D: ch(H, A, B), E: ch(H, A, C) } }, huong: 'A:90 B:200 C:-20 H:-90 M:-90 D:160 E:50' },
  w10: { ts: ts3, P: (c, b) => { const P = vu(c, b), { A, B, C, H } = P, M = mid(A, H), N = mid(H, C); return { ...P, M, N, K: gl(B, M, A, N) } }, huong: 'A:90 B:200 C:-20 H:-90 M:170 N:-90 K:40' },
  'c07-2': { ts: ts3, P: (c, b) => { const P = vu(c, b), { A, B, H } = P; return { ...P, M: mid(A, H), N: mid(B, H) } }, huong: 'A:90 B:200 C:-20 H:-90 M:200 N:-90' },
}
