// Công cụ toạ độ để thử mọi khẳng định trong de-xuat-*.mjs (điểm = [x, y]).
export const tru = (P, Q) => [P[0] - Q[0], P[1] - Q[1]], cong = (P, Q) => [P[0] + Q[0], P[1] + Q[1]], nhan = (P, t) => [P[0] * t, P[1] * t]
export const d = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]), mid = (P, Q) => nhan(cong(P, Q), 0.5), tren = (P, Q, t) => cong(P, nhan(tru(Q, P), t)), dx = (P, M) => tru(nhan(M, 2), P)
const dot = (u, v) => u[0] * v[0] + u[1] * v[1], cr = (u, v) => u[0] * v[1] - u[1] * v[0]
export const chan = (P, A, B) => tren(A, B, dot(tru(P, A), tru(B, A)) / dot(tru(B, A), tru(B, A)))
export const giao = (A, B, C, D) => { const u = tru(B, A), v = tru(D, C); return cong(A, nhan(u, cr(tru(C, A), v) / cr(u, v))) }
export const ss = (P, A, B) => cong(P, tru(B, A)), vg = (P, A, B) => { const u = tru(B, A); return cong(P, [-u[1], u[0]]) } // điểm thứ hai của đường qua P song song / vuông góc AB
export const goc = (A, B, C) => Math.acos(Math.max(-1, Math.min(1, dot(tru(A, B), tru(C, B)) / d(A, B) / d(C, B)))) * 180 / Math.PI
export const dt = (...P) => Math.abs(P.reduce((s, p, i) => s + cr(p, P[(i + 1) % P.length]), 0)) / 2
export const pg = (A, B, C) => tren(B, C, d(A, B) / (d(A, B) + d(A, C))) // chân phân giác góc A trên BC
// phép thử: trả danh sách [vế trái, vế phải]
export const dd = (A, B, C, X, Y, Z) => [[d(A, B) / d(X, Y), d(B, C) / d(Y, Z)], [d(A, B) / d(X, Y), d(A, C) / d(X, Z)]] // △ABC ∽ △XYZ đúng thứ tự đỉnh
export const vuong = (A, B, C, D) => [[dot(tru(B, A), tru(D, C)) / d(A, B) / d(C, D), 0]], song = (A, B, C, D) => [[cr(tru(B, A), tru(D, C)) / d(A, B) / d(C, D), 0]]
export const thang = (A, B, C) => [[cr(tru(B, A), tru(C, A)) / d(A, B) / d(A, C), 0]], trung = (P, Q) => [[d(P, Q), 0]]
// hình ngẫu nhiên
export const tgv = (r) => { const b = 3 + 2 * r(), c = b * (1.15 + 0.7 * r()); return { A: [0, 0], B: [0, b], C: [c, 0] } } // vuông tại A, AB < AC
export const nhon = (r) => { for (;;) { const a = 5 + 3 * r(), B = [0, 0], C = [a, 0], A = [a * (0.25 + 0.2 * r()), a * (0.7 + 0.5 * r())]; if ([goc(B, A, C), goc(A, B, C), goc(A, C, B)].every((x) => x < 84)) return { A, B, C } } }
export const cn = (r) => { const b = 3 + 2 * r(), a = b * (1.2 + 0.6 * r()); return { A: [0, b], B: [a, b], C: [a, 0], D: [0, 0] } } // hình chữ nhật, AB > AD
export const vuongH = (r) => { const o = tgv(r); return { ...o, H: chan(o.A, o.B, o.C) } }
export const nhonH = (r) => { const o = nhon(r), { A, B, C } = o, D = chan(A, B, C), E = chan(B, A, C), F = chan(C, A, B); return { ...o, D, E, F, H: giao(B, E, C, F), M: mid(B, C) } }
export const T = (s) => s.trim().split(/\s+/)
