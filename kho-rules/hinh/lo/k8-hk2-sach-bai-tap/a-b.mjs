// Nhóm A (Thalès, đường trung bình, phân giác) và B (tam giác nghịch)
import { mid, tren, dx, chan, giao, ss, vg, pg, d } from '../k8-hk2-mo-hinh/hinh.mjs'
import { nhom, nangCao, B, R, tg, doi } from './cong-cu.mjs'
const T = '=AB =BC =CA'
nhom('A1')
{ const P = tg(9, 12, 13), { A, B: b, C } = P, M = tren(A, b, 1 / 3), N = tren(A, C, 1 / 3), K = chan(M, b, C), F = mid(N, C)
  B('e09', 'A1.1|A1.1|-*', { ...P, M, N, K, F }, T + ' -MN -MK -MF -FK #KMC |NF |FC', { d: 'M:170 N:20 K:-90 F:30' }) }
{ const P = R(5, 12), { A, B: b, C } = P, D = tren(A, b, 0.4), E = tren(A, C, 0.4), M = mid(b, C)
  B('d15-1', 'A1.2|A1.1|A1.3', { ...P, D, E, M, K: giao(D, E, A, M) }, T + ' -DE -AM #ABC |BM |MC', { d: 'M:-90 D:170 E:60' }) }
{ const P = tg(6, 8, 9), { A, B: b, C } = P, D = tren(A, b, 0.42), E = tren(A, C, 0.42), F = giao(E, ss(E, A, b), b, C)
  B('d12-2', 'A1.5|A1.5|A1.5', { ...P, D, E, F }, T + ' -DE -EF', { d: 'F:-90 D:170 E:30' }) }
{ const P = tg(6, 8, 9), { A, B: b, C } = P, M = mid(b, C), D = tren(A, b, 1 / 3), E = tren(A, C, 1 / 3)
  B('d12-3', 'A1.2|A1.3|-*', { ...P, M, D, E, K: giao(D, E, A, M), O: mid(A, M), N: mid(E, C) }, T + ' -AM -DE |BM |MC 2|EN 2|NC .O', { d: 'M:-90 D:170 E:40 N:40 O:-10' }) }
{ const P = tg(5, 7, 8), { A, B: b, C } = P, D = tren(A, b, 0.4), E = tren(A, C, 0.4), F = giao(D, E, C, ss(C, A, b))
  B('d06-2', 'A1.1|~A1.6|A1.6|~A1.6*', { ...P, D, E, F, I: giao(b, F, A, C), H: giao(b, E, A, F) }, T + ' -DF -CF -BF -BH -AF', { d: 'D:170 F:20 E:80 I:-90 H:90' }) }
{ const P = tg(5, 7.5, 8), { A, B: b, C } = P, D = mid(b, C), M = tren(A, D, 0.45)
  B('d16-8', 'A1.4|A1.4|A1.4', { ...P, D, M, E: giao(b, M, A, C), F: giao(C, M, A, b), N: dx(M, D) }, T + ' -AN -BE -CF -BN -CN -EF |BD |DC 2|MD 2|DN', { d: 'D:30 N:-90 F:170 E:30 M:20', cao: 330, sua: [[' (Hình 9)', '.'], ['nằm trên đoạn $AD$.', 'nằm trên đoạn $AD$.']] }) }
{ const P = tg(7, 8, 9), { A, B: b, C } = P, O = [3.9, 2], D = tren(O, A, 0.55)
  B('q10-5', 'A1.7|A1.7|A1.7', { ...P, O, D, E: giao(D, ss(D, A, b), O, b), F: giao(D, ss(D, A, C), O, C) }, T + ' -OA -OB -OC -DE -DF -EF', { d: 'O:-90 D:30' }) }
nangCao()
{ const P = tg(6, 7, 8), { A, B: b, C } = P, D = tren(A, b, 0.45), E = tren(A, C, 0.45), F = giao(D, E, C, ss(C, A, b))
  B('d01-10', '~A1.6|A1.6|-*', { ...P, D, E, F, H: giao(b, F, A, C), I: giao(E, ss(E, A, b), A, F) }, T + ' -DF -CF -BF -AF -EI', { d: 'D:170 F:20 H:-80 I:70 E:210' }) }

nhom('A2')
{ const M = [(8 * 4 + 45.5625 - 16 - 25 - 16 + 0) / 8, 0]; const x = 36.5625 / 8, y = Math.sqrt(45.5625 - x * x), P = { M: [x, y], N: [0, 0], P: [8, 0], Q: [4, 0] }
  B('e07', 'A2.1|A2.2,A2.3|-', { ...P, K: pg(P.Q, P.M, P.N), H: pg(P.Q, P.M, P.P) }, '=MN =NP =PM -MQ -QK -QH -KH <QMK <QKN 2<QMH 2<QHP |NQ |QP', { d: 'M:90 N:200 P:-20 Q:-90 K:160 H:30' }) }
{ const N = [-15, 0], P = [15, 0], I = [0, 0], M = [-4, Math.sqrt(84)], H = pg(I, M, N), K = pg(I, M, P)
  B('e13', 'A2.2,A2.3|A2.4|A2.5', { M, N, P, I, H, K, O: giao(M, I, H, K) }, '=MN =NP =PM -MI -IH -IK -HK <IMH <IHN 2<IMK 2<IKP |NI |IP', { d: 'M:90 N:200 P:-20 I:-90 H:150 K:40' }) }
nangCao()
{ const A = [1.28125, Math.sqrt(36 - 2.71875 ** 2)], b = [0, 0], C = [8, 0], M = [4, 0], D = pg(M, A, b), E = pg(M, A, C), F = giao(E, ss(E, A, b), b, C), G = giao(D, C, E, F), K = giao(A, F, D, E)
  B('g17-1', 'A2.2|A2.3,A2.4|-*', { A, B: b, C, M, D, E, I: giao(A, M, D, E), F, G, K }, T + ' -AM -MD -ME -DE -EF -DC -AF -KG <MAD <MDB 2<MAE 2<MEC |BM |MC', { d: 'M:-90 F:-90 D:170 E:40 I:100 K:60 G:20' }) }

nhom('A3')
{ const P = tg(5, 8, 10.4), { A, B: b, C } = P, D = pg(A, b, C), M = giao(D, ss(D, A, b), A, C), I = mid(A, b)
  B('e10', 'A3.1|A3.2|A3.3', { ...P, D, M, I, O: giao(C, I, D, A), K: giao(C, I, D, M) }, T + ' -AD -DM -CI <ABD <ADC |AI |IB', { d: 'D:-90 M:50 I:160 O:40 K:60' }) }
{ const P = R(21, 28), { A, B: b, C } = P, D = pg(A, b, C), F = chan(D, A, b), E = chan(D, A, C), M = mid(A, C)
  B('g11-1', 'A3.1|A3.2|A3.3', { ...P, D, E, F, M, Q: giao(b, M, D, F) }, T + ' -AD -DE -DF -BM #ABC #FDB #EDC <ABD/22 <ADC/22 |AM |MC', { d: 'D:-90 F:160 E:50 M:40 Q:-80' }) }
{ const t = tg(15, 19, 20), M = t.A, N = t.B, P = t.C, A = mid(M, P), b = mid(N, P), C = pg(P, M, N)
  B('w05', '=đường trung bình|~A3.5|A3.5*', { M, N, P, A, B: b, C, G: giao(C, ss(C, N, A), M, P), I: giao(N, A, C, P) }, '=MN =NP =PM -AB -PC -NA -CG <PMC/30 <PCN/34 |NB |BP 2|MA 2|AP', { d: 'M:90 N:200 P:-20 A:40 B:-90 C:160 G:40 I:80' }) }
nangCao()
{ const P = tg(6, 12, 9), { A, B: b, C } = P, D = pg(A, b, C), E = pg(b, A, C), F = pg(C, A, b), G = [(A[0] + C[0]) / 3, A[1] / 3]
  B('d15-6', '-*|-*|~A3.4', { ...P, D, E, F, I: giao(A, D, b, E), G }, T + ' -AD -BE -CF -IG <ABD <ADC 2<BAE 2<BEC 3<CBF/30 3<CFA/30', { d: 'D:-90 E:50 F:180 G:20 I:200' }) }

nhom('A4')
{ const P = tg(7, 8, 9), { A, B: b, C } = P, M = mid(A, C), N = mid(A, b), G = giao(b, M, C, N), D = mid(b, G), E = giao(D, ss(D, b, C), G, C)
  const a = 4, m = [-a / 2, 0], n = [a / 2, 0], g = [0, 2], A2 = [0.7, 0] // thử riêng ý c: dựng hai trung tuyến vuông góc
  const Gx = [0, 0], Bx = [-4, 0], Cx = [0, -6], Ax = [4, 6] // trọng tâm gốc toạ độ, BM trùng Ox, CN trùng Oy
  B('e11', '=đường trung bình|=đường trung bình|-*', { ...P, M, N, G, D, E }, T + ' -BM -CN -MN -DE -ND -EM |BD |DG 2|AM 2|MC 3|AN 3|NB', { sua: [['$NDME$', '$NDEM$']], d: 'M:40 N:150 G:90 D:200 E:-30', rieng: { c: { A: Ax, B: Bx, C: Cx, G: Gx, M: mid(Ax, Cx), N: mid(Ax, Bx) } } }) }
nangCao()
{ const P = tg(7, 8, 9), { A, B: b, C } = P, G = [(A[0] + C[0]) / 3, A[1] / 3]
  B('d12-4', '-|-|-*', { ...P, G, M: tren(A, b, 0.6), N: tren(A, C, 0.75) }, T + ' -MN .G', { d: 'M:170 N:40 G:80' }) }

nhom('A5')
{ const P = R(18, 24), { A, B: b, C } = P, D = mid(A, b), E = mid(A, C), I = mid(D, E)
  B('g01-1', '=đường trung bình|-|-', { ...P, D, E, I, F: giao(A, I, b, C) }, T + ' -DE -AF -DF -EF #ABC |AD |DB 2|AE 2|EC', { d: 'D:160 E:50 F:-90 I:60' }) }
{ const P = R(6, 8.5), { A, B: b, C } = P, M = mid(b, C), N = mid(A, C), D = giao(M, N, A, ss(A, b, C))
  B('e12', '=đường trung bình|-|-', { ...P, M, N, D, K: mid(A, M) }, T + ' -MD -AD -AM -CD #ABC |BM |MC 2|AN 2|NC 3|AK 3|KM', { d: 'M:-90 N:20 D:70 K:200' }) }

nhom('B1')
{ const k = 0.5625, s = Math.sqrt(1 - k * k), A = [0, 0], r = (t) => [t * k, t * s], b = [8, 0], C = [15, 0], D = r(10), E = r(12)
  B('d03-1', 'B1.2|B1.3|B1.4', { A, B: b, C, D, E, I: giao(b, E, C, D) }, '=AC =AE -BE -CD', { md: { A: 200, B: -90, C: -90 }, d: 'D:150 E:90 I:40' }) }
{ const P = tg(8, 6.5, 7.5), { A, B: b, C } = P, M = tren(A, b, 3.25 / 8), N = tren(A, C, 4 / 6.5)
  B('w08', 'B1.1|B1.2|B1.5', { ...P, M, N, O: giao(b, N, C, M) }, T + ' -MN -BN -CM <MAN <CAB', { d: 'M:150 N:20 O:-90' }) }
{ const t = tg(7, 8, 8.5), E = t.A, C = t.B, D = t.C, A = tren(E, D, 4 / 8), b = tren(E, C, 32 / 49)
  B('q07-11', 'B1.1|B1.2|B1.4', { E, C, D, A, B: b, O: giao(A, C, b, D) }, '=EC =ED =CD -AB -AC -BD <AEB <CED', { md: { A: 40, B: 160, C: 200 }, d: 'E:90 D:-20 O:-90' }) }
