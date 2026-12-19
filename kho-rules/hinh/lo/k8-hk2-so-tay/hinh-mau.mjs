// Hình của 24 câu soạn thử (C1, C4, E1). Mỗi câu một hình, toạ độ thật; mọi kết luận và mọi bước trung gian thử bằng số trước khi vẽ (sai ⇒ dừng).
import { XANH, DO, ve } from '../../../../scripts/so-tay/ve-hinh.mjs'
import { d, mid, tren, chan, giao, ss, vg, goc, dt, pg, dd, vuong, song, thang } from '../k8-hk2-mo-hinh/hinh.mjs'
const thu = (ten, ...cap) => { for (const [a, b] of cap.flat()) if (!(Math.abs(a - b) < 1e-9)) throw new Error(`${ten}: ${a} ≠ ${b}`) }
const LAM = '#cfe3f7', HONG = '#f9d5da'
export const MAU = {}

// ═══ C1 — AB = 6, AC = 8, BC = 10 ═══
const B = [0, 0], C = [10, 0], A = [3.6, 4.8], H = chan(A, B, C), V = { A, B, C, H }
const nenC = (P = {}, vung = []) => { const b = ve({ ...V, ...P }, { cao: 270 }); vung.forEach(([ds, m]) => b.vung(ds, m)); return b.dam(A, B).dam(B, C).dam(C, A).doan(A, H).vuong(A, B, C).vuong(H, A, C) }
{
  thu('C1.1', dd(H, B, A, A, B, C), dd(H, A, C, A, B, C), dd(H, B, A, H, A, C), [[goc(H, B, A), goc(H, A, C)]])
  thu('C1.2-4', [[36, d(B, H) * 10], [64, d(C, H) * 10], [48, d(A, H) * 10], [d(A, H) ** 2, d(H, B) * d(H, C)], [d(A, H), 4.8], [d(B, H), 3.6], [d(C, H), 6.4], [dt(A, H, C), 15.36]])
  thu('C1.5', [[1 / d(A, H) ** 2, 1 / 36 + 1 / 64]])
  MAU['c1-c1'] = nenC({}, [[[H, B, A], LAM], [[H, A, C], HONG]]).goc(B, H, A, 1, DO).goc(A, H, C, 1, DO, 19).diem('A:90 B:200 C:-20 H:-90').xong()
  MAU['c1-c2'] = nenC({}, [[[H, B, A], LAM]]).do(A, B).do(A, C).diem('A:90 B:200 C:-20 H:-90').xong()
  MAU['c1-c3'] = nenC({}, [[[H, B, A], LAM], [[H, A, C], HONG]]).do(A, H).diem('A:90 B:200 C:-20 H:-90').xong()
  MAU['c1-c4'] = nenC({}, [[[H, A, C], LAM]]).ten(mid(A, B), '6', 150).ten(mid(A, C), '8', 40).diem('A:90 B:200 C:-20 H:-90').xong()
  MAU['c1-c5'] = nenC().do(A, H).do(A, B).do(A, C).diem('A:90 B:200 C:-20 H:-90').xong()
  const M = mid(A, B), N = mid(B, C); thu('C1.6', [[d(C, H) * d(C, B), 4 * d(M, N) ** 2], [d(A, C), 2 * d(M, N)]])
  MAU['c1-c6'] = nenC({ M, N }).do(M, N).gach(A, M, 1).gach(M, B, 1).gach(B, N, 2).gach(N, C, 2).diem('A:90 B:200 C:-20 H:-90 M:150 N:-90').xong()
  const D = giao(B, ss(B, A, C), A, H)
  thu('C1.7', dd(H, B, D, H, C, A), dd(A, B, D, C, A, B), vuong(A, B, B, D), [[d(H, A) * d(H, B), d(H, C) * d(H, D)], [36, 8 * d(B, D)], [goc(B, A, D), goc(A, C, B)]])
  MAU['c1-c7'] = nenC({ D }, [[[H, B, D], LAM], [[H, C, A], LAM]]).net(H, D).net(B, D).vuong(B, A, D).goc(B, H, D, 1, DO).goc(C, H, A, 1, DO, 22).diem('A:90 B:180 C:-20 H:30 D:-90').xong()
  const M8 = tren(B, D, 1 / 3), N8 = tren(C, A, 1 / 3); thu('C1.8', dd(H, B, M8, H, C, N8), thang(M8, H, N8))
  MAU['c1-c8'] = nenC({ D, M: M8, N: N8 }, [[[H, B, M8], LAM], [[H, C, N8], LAM]]).net(H, D).net(B, D).do(M8, H).do(H, N8).diem('A:90 B:180 C:-20 H:100 D:-90 M:200 N:50').xong()
  const I = tren(A, C, -0.42), K = chan(A, B, I); thu('C1.9', dd(B, K, A, B, A, I), [[d(B, H) * d(B, C), d(B, K) * d(B, I)]])
  MAU['c1-c9'] = nenC({ I, K }, [[[B, K, A], LAM]]).net(A, I).net(B, I).net(A, K).vuong(K, A, B, DO).diem('A:60 B:200 C:-20 H:-90 I:90 K:180').xong()
}

// ═══ C4 — phân giác BD, I = BD ∩ AH ═══
{
  const D = pg(B, A, C), I = giao(B, D, A, H), E = mid(I, D), S = { ...V, D, I }
  const nen = (P = {}, vung = [], cao = 270) => { const b = ve({ ...S, ...P }, { cao }); vung.forEach(([ds, m]) => b.vung(ds, m)); return b.dam(A, B).dam(B, C).dam(C, A).doan(A, H).doan(B, D).vuong(A, B, C).vuong(H, A, C) }
  const pb = (b) => b.goc(B, C, I, 1, XANH, 20).goc(B, I, A, 1, XANH, 24), DIEM = 'A:90 B:200 C:-20 H:-90 D:40 I:-30'
  thu('C4.1', [[d(A, D), 3], [d(D, C), 5]]); thu('C4.2', dd(A, B, D, H, B, I), [[d(B, A) * d(B, I), d(B, D) * d(B, H)]])
  thu('C4.3-5', [[d(A, I), d(A, D)], [goc(A, D, B), goc(H, I, B)], [d(I, H) / d(I, A), d(D, A) / d(D, C)], [d(I, H) / d(I, A), d(B, H) / d(B, A)], [d(A, I) ** 2, d(I, H) * d(D, C)]])
  MAU['c4-c1'] = pb(nen()).do(A, D).do(D, C).ten(mid(A, B), '6', 150).diem(DIEM).xong()
  MAU['c4-c2'] = pb(nen({}, [[[A, B, D], HONG], [[H, B, I], LAM]])).diem(DIEM).xong()
  MAU['c4-c3'] = pb(nen({}, [[[A, I, D], LAM]])).do(A, I).do(A, D).goc(D, A, B, 2, DO, 12).goc(I, A, D, 2, DO, 12).goc(I, H, B, 2, DO, 12).diem('A:90 B:200 C:-20 H:-90 D:40 I:20').xong()
  MAU['c4-c4'] = pb(nen()).do(I, H).do(I, A).do(D, A).do(D, C).diem(DIEM).xong()
  MAU['c4-c5'] = pb(nen()).do(A, I).do(I, H).do(D, C).gach(A, D, 1).gach(A, I, 1, DO).diem(DIEM).xong()
  thu('C4.6', vuong(A, E, B, D), dd(I, A, E, I, B, H), dd(I, E, H, I, A, B), [[d(I, E) * d(I, B), d(I, H) * d(I, A)], [goc(B, E, H), goc(A, C, B)], [goc(B, A, H), goc(A, C, B)]])
  MAU['c4-c6'] = nen({ E }, [[[I, E, H], LAM], [[I, A, B], LAM]]).net(A, E).net(E, H).vuong(E, A, B, DO).gach(I, E, 1).gach(E, D, 1).goc(E, I, H, 1, DO, 20).goc(C, A, B, 1, DO, 24).goc(A, B, H, 1, DO, 18).diem('A:90 B:200 C:-20 H:-90 D:40 I:200 E:-30').xong()
  const M = pg(A, H, C); thu('C4.7', [[d(B, A), d(B, M)], [goc(B, A, M), goc(B, M, A)], [d(D, A), d(D, M)]], vuong(B, D, A, M), song(M, D, A, H))
  MAU['c4-c7'] = pb(nen({ M })).net(A, M).do(M, D).goc(A, H, M, 2, XANH, 14).goc(A, M, C, 2, XANH, 18).gach(B, A, 1, DO).gach(B, M, 1, DO).diem('A:90 B:200 C:-20 H:-90 D:40 I:160 M:-90').xong()
  thu('C4.8', [[dt(B, I, C), dt(A, B, D)], [d(I, H) / d(A, D), d(A, B) / d(B, C)]])
  MAU['c4-c8'] = pb(nen({}, [[[B, I, C], LAM], [[A, B, D], HONG]])).net(I, C).diem('A:90 B:200 C:-20 H:-90 D:40 I:20').xong()
  const D9 = pg(C, A, B), E9 = giao(C, D9, A, H); thu('C4.9', dd(A, C, D9, H, C, E9), [[dt(A, C, D9) / dt(H, C, E9), 25 / 16]])
  { const b = ve({ ...V, D: D9, E: E9 }, { cao: 270 }); MAU['c4-c9'] = b.vung([A, C, D9], HONG).vung([H, C, E9], LAM).dam(A, B).dam(B, C).dam(C, A).doan(A, H).doan(C, D9).vuong(A, B, C).vuong(H, A, C).goc(C, A, D9, 1, XANH, 30).goc(C, D9, B, 1, XANH, 34).diem('A:90 B:200 C:-20 H:-90 D:160 E:60').xong() }
  { // câu 10: tam giác khác (góc B = 63°) để P không nằm sát D
    const t = 63 * Math.PI / 180, A = [10 * Math.cos(t) ** 2, 10 * Math.cos(t) * Math.sin(t)], H = [A[0], 0], D = pg(B, A, C), I = giao(B, D, A, H), E = mid(I, D)
    const J = giao(B, ss(B, A, E), A, H), P = giao(H, ss(H, A, B), B, I), Q = giao(H, ss(H, A, B), B, J)
    thu('C4.10', vuong(B, J, B, D), vuong(A, B, A, C), vuong(A, E, B, D), [[d(H, P), d(H, B)], [d(H, Q), d(H, B)], [d(H, I) * d(A, J), d(A, I) * d(H, J)], [d(H, I) / d(A, I), d(H, P) / d(A, B)], [d(H, J) / d(A, J), d(H, Q) / d(A, B)]])
    MAU['c4-c10'] = ve({ A, B, C, H, D, I, E, J, P, Q }, { cao: 320 }).dam(A, B).dam(B, C).dam(C, A).doan(A, J).doan(B, D).doan(A, E).doan(B, J).net(P, Q).vuong(A, B, C).vuong(H, A, C).vuong(B, D, J, DO).gach(H, P, 1, DO).gach(H, Q, 1, DO).gach(H, B, 1, DO).diem('A:90 B:180 C:-20 H:-30 D:40 I:150 E:-40 J:-60 P:-20 Q:200').xong()
  }
}

// ═══ E1 — tam giác nhọn, hai đường cao ═══
{
  const a = [2.7, 6], b = [0, 0], c = [7.2, 0], E = chan(b, a, c), F = chan(c, a, b), h = giao(b, E, c, F), P = { A: a, B: b, C: c, E, F, H: h }
  const nen = (vung = []) => { const v = ve(P, { cao: 290 }); vung.forEach(([ds, m]) => v.vung(ds, m)); return v.dam(a, b).dam(b, c).dam(c, a).doan(b, E).doan(c, F).vuong(E, b, a).vuong(F, c, a) }, DIEM = 'A:90 B:200 C:-20 E:40 F:150 H:-90'
  thu('E1.1-4', dd(a, b, E, a, c, F), dd(a, E, F, a, b, c), dd(h, F, b, h, E, c), dd(h, E, F, h, c, b), [[d(a, E) * d(a, c), d(a, F) * d(a, b)], [d(a, b) * d(E, F), d(a, E) * d(b, c)], [d(h, E) * d(h, b), d(h, F) * d(h, c)], [goc(a, E, F), goc(a, b, c)], [goc(h, E, F), goc(h, c, b)]])
  MAU['e1-c1'] = nen([[[a, b, E], LAM], [[a, c, F], HONG]]).goc(a, b, c, 1, XANH, 18).diem(DIEM).xong()
  MAU['e1-c2'] = nen([[[a, E, F], LAM]]).net(E, F).goc(E, a, F, 1, DO, 16).goc(b, a, c, 1, DO, 18).diem(DIEM).xong()
  MAU['e1-c3'] = nen([[[h, F, b], LAM], [[h, E, c], LAM]]).goc(h, F, b, 1, DO, 12).goc(h, E, c, 1, DO, 12).diem(DIEM).xong()
  MAU['e1-c4'] = nen([[[h, E, F], LAM], [[h, c, b], LAM]]).net(E, F).goc(E, h, F, 1, DO, 20).goc(c, h, b, 1, DO, 26).diem(DIEM).xong()
  const g = Math.PI / 3, x = 6, y = 7.6, l = Math.sqrt(x * x + y * y - x * y), ax = (x * x + l * l - y * y) / 2 / l, A5 = [ax, Math.sqrt(x * x - ax * ax)], B5 = [0, 0], C5 = [l, 0]
  const E5 = chan(B5, A5, C5), F5 = chan(C5, A5, B5), K = chan(F5, A5, C5), M = mid(A5, B5)
  thu('E1.5', [[goc(B5, A5, C5), 60], [g, Math.PI / 3], [d(A5, E5), x / 2], [d(A5, F5), y / 2], [d(E5, M), x / 2], [dt(A5, E5, F5) * 4, dt(A5, B5, C5)], [d(F5, K) / d(B5, E5), d(A5, F5) / d(A5, B5)]])
  MAU['e1-c5'] = ve({ A: A5, B: B5, C: C5, E: E5, F: F5, K, P: M }, { cao: 290 }).vung([A5, E5, F5], LAM).dam(A5, B5).dam(B5, C5).dam(C5, A5).doan(B5, E5).doan(C5, F5).doan(E5, F5).net(F5, K).net(E5, M).vuong(E5, B5, C5).vuong(F5, C5, B5).vuong(K, F5, C5, DO).gach(A5, M, 1).gach(M, B5, 1).goc(A5, B5, C5, 1, DO, 16).diem('A:90 B:200 C:-20 E:40 F:170 K:40 P:150').xong()
}
