// Hình ĐỀ cho các bài của quyển trực tâm (../k9-hk2-quyen-bai-tap/a.md) chưa có trong ERP — mỗi bài một hình, gắn vào BÀI (hinh_hoc_bai_y.anh_de).
// Chỉ vẽ giả thiết + điểm, đoạn đề nhắc tên; KHÔNG nối ba điểm phải chứng minh thẳng hàng, không đánh dấu điều phải chứng minh (spec-giai-bai §A8, Hình › Vẽ hình).
// Mọi điểm dựng bằng toạ độ từ giả thiết; `thu` thử kết luận của bài bằng số — sai là dừng (điểm dựng nhầm thì kết luận không đúng).
//   node kho-rules/hinh/lo/k9-hk2-vao-kho/hinh.mjs   → anh/<mã>.png (đặt BANG=<thư mục> thì kèm bảng ảnh để soát mắt)
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { giua as mid, chan as ch, cat as gl, vien, ve } from '../../../../scripts/so-tay/ve-hinh.mjs'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
const DAY = dirname(fileURLToPath(import.meta.url))

// ---- dựng điểm
const s = (a, b) => [a[0] - b[0], a[1] - b[1]], p = (a, b) => [a[0] + b[0], a[1] + b[1]], k = (a, t) => [a[0] * t, a[1] * t]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1], cr = (a, b) => a[0] * b[1] - a[1] * b[0], d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), per = (a) => [-a[1], a[0]]
const cc = (a, b, c) => gl(mid(a, b), p(mid(a, b), per(s(b, a))), mid(a, c), p(mid(a, c), per(s(c, a))))
const lai = (a, b, o = [0, 0]) => s(k(ch(o, a, b), 2), a)                       // a trên đường tròn tâm o: đường ab cắt lại đường tròn tại
const dx = (a, o) => s(k(o, 2), a)                                              // đối xứng của a qua o
const tia = (a, b, o, r) => { const h = ch(o, a, b), u = k(s(b, a), 1 / d(a, b)); return p(h, k(u, Math.sqrt(r * r - d(h, o) ** 2))) }   // tia a→b gặp (o; r)
const song = (x, a, b) => p(x, s(b, a)), vg = (x, a, b) => p(x, per(s(b, a)))    // điểm thứ hai của đường qua x song song / vuông góc với ab
const pg = (a, b, c) => p(b, p(k(s(a, b), 1 / d(a, b)), k(s(c, b), 1 / d(c, b))))
const tt = (a, o, r) => { const n = d(a, o), u = k(s(a, o), 1 / n), g = p(o, k(u, r * r / n)), w = k(per(u), Math.sqrt(r * r - (r * r / n) ** 2)); return [p(g, w), s(g, w)] }   // hai tiếp điểm kẻ từ a
const RAD = Math.PI / 180
// (O;1), BC nằm ngang, góc A = a độ, A ở góc ta trên đường tròn (ta > 90 ⇒ AB < AC)
function tam(a = 62, ta = 112) {
  const O = [0, 0], B = [-Math.sin(a * RAD), -Math.cos(a * RAD)], C = [-B[0], B[1]], A = [Math.cos(ta * RAD), Math.sin(ta * RAD)]
  const D = ch(A, B, C), E = ch(B, A, C), F = ch(C, A, B), M = mid(B, C)
  return { O, A, B, C, D, E, F, H: gl(A, D, B, E), K: dx(A, O), M, T: gl(E, F, B, C), r: d(B, M) }
}
// ---- thử kết luận: nt = cùng một đường tròn · th = thẳng hàng · vg / ss = hai đường · eq = độ dài bằng nhau · md = trung điểm · o = nằm trên (O;1)
const E7 = 1e-7, THU = {
  nt: (a, b, c, ...r) => { const o = cc(a, b, c); return r.every((x) => Math.abs(d(o, x) - d(o, a)) < E7) },
  th: (a, b, c) => Math.abs(cr(s(b, a), s(c, a))) < E7, vg: (a, b, c, e) => Math.abs(dot(s(b, a), s(e, c))) < E7, ss: (a, b, c, e) => Math.abs(cr(s(b, a), s(e, c))) < E7,
  eq: (a, b, c, e) => Math.abs(d(a, b) - d(c, e)) < E7, md: (m, a, b) => d(m, mid(a, b)) < E7, o: (...r) => r.every((x) => Math.abs(Math.hypot(...x) - 1) < E7),
}

// BAI[mã] = [tham số tam(), t => { tên: điểm }, nét, thử]
// nét (cách nhau dấu cách): *ABC = tam giác đậm · AB = đoạn · -AB = đoạn kéo dài (nét đứt) · (O) = đường tròn (O;1) · d:BC = đường tròn đường kính BC · c:AEF = đường tròn qua ba điểm
//   v:DAB = dấu vuông tại D · 1:AM,MB = gạch bằng nhau · g1:HFM = dấu góc đỉnh H
const CAO3 = 'v:DCA v:EBA v:FCA', CAO2 = 'v:EBA v:FCA'
export const BAI = {
  // ---- A1
  k153: [[], ({ A, B, C, E, F, H }) => ({ A, B, C, D: E, E: F, H }), '*ABC BD CE v:DBA v:ECA', 'nt:ADHE nt:BCDE'],
  t16353: [[], ({ A, B, C, D, E, F, H, O }) => { const I = lai(A, D), K = lai(I, E); return { A, B, C, D, E, F, H, O, I, K, M: mid(E, F) } }, `(O) *ABC AI BE CF EF DE IK ${CAO3}`, 'th:BMK o:IK'],
  k96: [[], ({ A, B, C, D, E, F, H }) => { const x = song(D, E, F); return { A, B, C, M: E, N: F, H, D, I: gl(D, x, A, B), J: gl(D, x, C, F) } }, '*ABC BM CN AD MN DM DN IJ -BI v:MBA v:NCA', 'md:DIJ'],
  k69: [[], ({ A, B, C, D, E, F, H, O }) => ({ A, B, C, D, E, F, H, O, M: lai(A, D), N: lai(B, E) }), `(O) *ABC AM BN CF DE EF MN OC ${CAO3}`, 'ss:MNDE vg:OCMN'],
  t7279: [[], ({ A, B, C, D, E, F, H, M }) => ({ A, B, C, K: D, E, F, H, I: mid(A, H), N: M }), '*ABC AK BE CF d:AH NE IE CI v:KCA v:EBA v:FCA 1:AI,IH 2:BN,NC', 'vg:NEEI'],
  k216: [[65, 110], ({ A, B, C, D, E, F, H, O, M }) => { const K = lai(A, song(A, B, C)), I = mid(E, F), J = dx(I, ch(H, E, F)); return { A, B, C, D, E, F, H, O, M, K, N: dx(M, D), I, J, P: lai(A, D) } }, `(O) *ABC AP BE CF AK KM KN AN EF HI HJ AJ PB PC KB ${CAO3}`, 'ss:AKMN eq:AKMN'],
  k184: [[], ({ A, B, C, E, F, H, O }) => ({ A, B, C, E, F, H, O, M: lai(B, E), N: lai(C, F) }), `(O) *ABC BM CN EF MN OA ${CAO2}`, 'ss:EFMN vg:EFOA'],
  k190: [[58, 114], ({ A, B, C, E, F, H, O }) => { const x = pg(F, H, B), M = gl(H, x, A, B), N = gl(H, x, A, C); return { A, B, C, E, F, H, O, M, N, I: mid(M, N), J: mid(A, H) } }, `(O) *ABC BE CF EF AH AO MN AI IJ g1:HFM g1:HMB ${CAO2}`, 'nt:AFHI ss:IJAO'],
  k102: [[58, 114], ({ A, B, C, E, F, H, O, M: K }) => { const x = pg(F, H, B), M = gl(H, x, A, B), N = gl(H, x, A, C); return { A, B, C, E, F, H, O, K, M, N, I: mid(M, N), J: mid(A, H) } }, `(O) *ABC BE CF EF AH OA MN AI g1:HFM g1:HMB ${CAO2}`, 'nt:AFHI th:IJK'],
  t17049: [[], ({ A, B, C, D, E: M, F: N, H, O }) => { const E = dx(D, N), K = gl(A, D, N, M); return { A, B, C, D, M, N, H, O, E, K, P: gl(E, K, A, B) } }, '(O) *ABC BM CN AD MN DE EK KP HP v:MBA v:NCA v:DCA 1:EN,ND', 'ss:HPHP'],
  k110: [[], ({ A, B, C, E, F, H, O }) => ({ A, B, C, E, F, H, O, M: lai(B, E), N: lai(C, F) }), `(O) *ABC BM CN EF MN AH ${CAO2}`, 'ss:EFMN'],
  s51: [[62, 126], ({ A, B, C, E, F, O, M }) => { const K = mid(E, F), N = gl(A, M, E, F); return { A, B, C, E, F, O, M, K, I: lai(A, K), N, D: ch(N, B, C), Q: gl(A, per(A).map((v, i) => v + A[i]), B, C) } }, `(O) *ABC BE CF EF AM AI BI ND AQ QB 1:BM,MC ${CAO2} v:DNC`, 'o:I vg:OAAQ'],
  k68: [[], ({ A, B, C, D, E, H, O }) => { const K = mid(A, H); return { A, B, C, D, E, H, O, K, N: gl(K, vg(K, K, B), A, C), M: dx(B, O) } }, '(O) *ABC AD BE BK KN BN BM NM v:DCA v:EBA v:KBN 1:AK,KH', 'eq:NMNC'],
  v37: [[58, 106], ({ A, B, C, D, E, F, H, O, M: m }) => { const K = k(m, 1 / dot(m, m)), x = song(K, E, F); return { A, B, C, D, E, F, H, O, K, M: gl(K, x, A, B), N: gl(K, x, A, C) } }, `(O) *ABC AD BE CF EF DE DF BK CK BM CN MN BN ${CAO3}`, 'vg:AMBN vg:OBBK'],
  t17035: [[], ({ A, B, C, D, E, F, H, O }) => ({ A, B, C, D, E, F, H, O, I: mid(H, C) }), `(O) *ABC AD BE CF DE ID OC ${CAO3} 1:HI,IC`, 'vg:OCDE'],
  t17182: [[62, 114], ({ A, B, C, D, E, F, H, O }) => { const M = tia(E, F, O, 1); return { A, B, C, D, E, F, H, O, M, P: cc(B, M, F), Q: cc(C, M, E) } }, `(O) *ABC AD BE CF DE DF EM AM BM CM PQ ${CAO3}`, 'vg:AMPQ'],
  // ---- A2
  k160: [[], ({ A, B, C, D, E, F, H, O, K: M }) => ({ A, B, C, D, E, F, H, O, M, I: lai(B, E), J: lai(C, F) }), `(O) *ABC AD BI CJ EF AM BM CM IJ ${CAO3}`, 'ss:BHCM ss:IJEF'],
  k204: [[60, 112], ({ A, B, C, D, E, F, H, O, K }) => ({ A, B, C, D, E, F, H, O, K }), `(O) *ABC AD BE CF EF AK CK ${CAO3}`, 'vg:AKEF eq:AHOA'],
  k180: [[60, 112], ({ A, B, C, D, E, H, O, K: M, M: I }) => ({ A, B, C, D, E, H, O, M, I, F: lai(B, E) }), '(O) *ABC AD BF AF AM OI v:DCA v:EBA v:IOC', 'md:IHM eq:AFOA'],
  s55: [[], ({ A, B, C, D, E, F, H, O, M }) => ({ A, B, C, D, E, F, H, O, M, I: gl(B, E, D, F), P: tia(E, F, O, 1) }), `(O) *ABC AD BE CF DE DF EP AP OM ${CAO3} 1:BM,MC`, 'o:P vg:OMBC'],
  s71: [[58, 126], ({ A, B, C, D, E, F, H, O, K: M, M: I }) => { const K = gl(A, I, E, F); return { A, B, C, D, E, F, H, O, M, P: gl(A, M, C, F), I, K, N: ch(K, B, C) } }, `(O) *ABC AD BE CF EF AM CM AI KN AN ${CAO3} v:NKC 1:BI,IC`, 'vg:ACCM'],
  t19347: [[], ({ A, B, C, D, E, F, H, O, K, M }) => { const P = tia(E, F, O, 1), Q = tia(F, E, O, 1); return { A, B, C, D, E, F, H, O, K, M, P, Q, L: gl(K, Q, B, C) } }, `(O) *ABC AD BE CF AK PQ AP KQ AL HQ OM ${CAO3} 1:BM,MC`, 'o:PQK'],
  // ---- A3
  k146: [[], ({ A, B, C, D, E, F, H, O, K }) => ({ A, B, C, D, E, F, H, O, K, M: ch(C, A, K) }), `(O) *ABC AD BE CF AK BK CM MD ${CAO3} v:MCA`, 'ss:MDBK'],
  k210: [[115, 108], ({ A, B, C, D, O, K, M: I }) => ({ A, B, C, D, O, K, I, E: ch(B, A, K) }), '(O) *ABC AD AK BE DE KC ID IE v:DAC v:EBK 1:BI,IC', 'ss:DEKC eq:IDIE nt:ABDE'],
  k214: [[], ({ A, B, C, D, E, F, H, O, K: T, M }) => ({ A, B, C, D, E, F, H, O, T, M, I: ch(C, A, T) }), `(O) *ABC AD BE CF DE EF AT CT CI OC ${CAO3} v:ICA 1:BM,MC`, 'th:FIM'],
  k207: [[], ({ A, B, C, D: H, F, O, K, M: I }) => ({ A, B, C, H, F, O, K, I, M: ch(C, A, K) }), '(O) *ABC AH AK BK CM HM OI CF v:HAC v:MCA v:IOC v:FCA', 'th:FIM ss:HMBK'],
  k46: [[58, 106], ({ A, B, C, D, O, K, M }) => ({ A, B, C, D, O, K, M, E: ch(C, A, K), F: ch(B, A, K) }), '(O) *ABC AK AD CE BF OM DE DF ME v:ECA v:FBA v:DAC 1:BM,MC', 'eq:MDME eq:MDMF'],
  k18: [[58, 106], ({ A, B, C, D, O, K, M }) => ({ A, B, C, D, O, K, M, E: ch(B, A, K), F: ch(C, A, K) }), '(O) *ABC AK BK AD BE CF DE DF MF v:DAC v:EBA v:FCA 1:BM,MC', 'eq:MDMF ss:DFBK'],
  t16303: [[58, 110], ({ A, B, C, D, O, K, M }) => ({ A, B, C, D, O, K, M, E: ch(B, A, K), F: ch(C, A, K), N: mid(A, C) }), '(O) *ABC AD AK BE CF DE DF MN v:DAC v:EBA v:FCA 1:BM,MC 2:AN,NC', 'vg:MNDF eq:MEMD eq:MFMD'],
  t16932: [[58, 110], ({ A, B, C, D: H, O, K: D, M }) => { const E = ch(B, A, D), K = mid(A, B); return { A, B, C, H, O, D, M, E, K, I: gl(K, M, H, E) } }, '(O) *ABC AH AD BE HE HI CD KM v:HAC v:EBA 1:BM,MC 2:AK,KB', 'ss:HEDC'],
  t20026: [[58, 106], ({ A: C, B: A, C: B, D, O, K: I }) => ({ A, B, C, D, O, I, E: ch(B, C, I), F: ch(A, C, I) }), '(O) *ABC CD CI AI BE AF DE DF v:DCB v:EBC v:FAC', 'ss:DEAI nt:BCDE'],
  // ---- A4
  s59: [[74, 114], ({ A, B, C, D, E, F, H, O, T: K, M }) => ({ A, B, C, D, E, F, H, O, K, M, I: cc(D, F, K) }), `(O) *ABC AD BE CF EK KB DF c:DFK IF MF ${CAO3} 1:BM,MC`, 'vg:IFMF'],
  k187: [[58, 110], ({ A, B, C, D, E, F, H, O, T: M }) => { const x = song(B, C, A); return { A, B, C, D, E, F, H, O, M, P: gl(B, x, A, D), Q: gl(B, x, A, M) } }, `(O) *ABC BE CF AP EM MB AM PQ DF ${CAO2}`, 'md:BPQ'],
  k131: [[], ({ A, B, C, E, F, H, O, T: K }) => ({ A, B, C, E, F, H, O, K, I: dx(A, ch(O, A, K)) }), `(O) *ABC BE CF AH c:AEF EK KB IB IC IE IF ${CAO2}`, 'nt:AEFI o:I'],
  k45: [[62, 114], ({ A, B, C, D, E, F, H, O, K: S, T: K, M: N }) => ({ A, B, C, D, E, F, H, O, S, K, N, M: lai(A, K) }), `(O) *ABC AD BE CF EK KB AK AS MF AN ${CAO3} 1:BN,NC`, 'nt:AEFM vg:HNAK'],
  b22: [[74, 122], ({ A, B, C, D: N, F: K, H, O }) => { const I = mid(B, H), E = mid(A, C); return { A, B, C, N, K, H, O, I, E, M: dx(B, ch(O, B, p(B, per(s(O, I))))) } }, '(O) *ABC AN CK BH d:BH KE KI BM ME v:NAC v:KCA 1:AE,EC', 'o:M nt:BKHNM vg:BMME'],
  l194231: [[], ({ A, B, C, D: M, E: N, F: P, H, O }) => { const K = mid(A, B), I = mid(C, H); return { A, B, C, M, N, P, H, O, K, I, Q: dx(C, ch(O, C, p(C, per(s(O, I))))) } }, '(O) *ABC AM BN CP d:CH KM MI HQ v:MAC v:NBA v:PCA 1:AK,KB 2:CI,IH', 'o:Q nt:HMCNQ vg:KMMI'],
  k176: [[70, 106], ({ A, B, C, D, E, F, O, T: M, M: N }) => { const x = song(D, E, F); return { A, B, C, D, E, F, O, M, N, P: gl(D, x, A, B), Q: gl(D, x, A, C) } }, `(O) *ABC AD BE CF EM MB PQ BP DF ${CAO3} 1:BN,NC`, 'nt:MPQN'],
  t16901: [[74, 114], ({ A, B, C, D, E, F, H, O, M: I, T: S }) => { const K = lai(A, D), R = lai(K, S); return { A, B, C, D, E, F, H, O, I, S, K, R, L: lai(R, I) } }, `(O) *ABC AK BE CF ES SB IE IF SK RL AL BR CR ${CAO3} 1:BI,IC`, 'ss:ALBC'],
  t17096: [[54, 120], ({ A, B, C, D, E, F, H, M, T: S }) => { const N = mid(E, F); return { A, B, C, D, E, F, H, M, N, S, I: mid(A, H), J: gl(A, H, E, F), P: dx(N, ch(N, B, C)) } }, `*ABC AD BE CF ES SB IB IC IM IP ${CAO3} 1:BM,MC`, 'vg:BJIC vg:CJIB', 'I:170 N:30>-24.5,-26.5 J:200>-38.8,-34.6 H:200>1.8,-5'],
  // ---- A5
  k151: [[], ({ A: S, B: A, C: B, E: M, F: N, H, M: O }) => ({ S, A, B, N: M, M: N, H, O }), 'd:AB *SAB AN BM SH', 'vg:SHAB th:SAM th:SBN', 'O:270>0,3 A:180>-2,0 B:0>2,0'],
  b39: [[], ({ A, B, C, D: I, E: D, F: E, H, M: O }) => { const x = song(I, D, E); return { A, B, C, I, D, E, H, O, M: gl(I, x, A, B), N: gl(I, x, C, H) } }, 'd:BC *ABC BD CE AI DE MN BM', 'md:IMN', 'M:200>-5,3 O:270>0,3 C:0>3,0'],
  s37: [[], ({ A, B, C, D: F, E: D, F: E, H, M: O, r }) => { const [N, M] = tt(A, O, r); return { A, B, C, F, D, E, H, O, M, N } }, 'd:BC *ABC BD CE AF AM AN', 'th:MHN vg:AMMO', 'F:225>0,4 O:270>0,3'],
  k41: [[60, 112], ({ A, B, C, D, E, F, H, M: O }) => ({ A, B, C, D, E, F, H, O, I: mid(A, H) }), 'd:BC *ABC BE CF AD c:AEF IE IF', 'vg:IEEO vg:IFFO', 'D:225>0,4 O:270>0,3'],
  k185: [[], ({ A, B, C, E, F, H, O, M }) => ({ A, B, C, E, F, H, O, M, K: dx(A, ch(O, A, p(A, per(s(O, mid(A, H)))))) }), `(O) *ABC BE CF c:AEF AK ${CAO2} 1:BM,MC`, 'th:KHM o:K'],
  s89: [[58, 114], ({ A, B, C, E: D, F: E, H, M: I }) => { const O = mid(A, H); return { A, B, C, D, E, H, I, O, S: gl(O, vg(O, A, I), D, E) } }, '*ABC BD CE AH DS OE EI AI OS SA v:DBA v:ECA 1:AO,OH 2:BI,IC', 'ss:SABC'],
  k127: [[], ({ A, B, C, D: E, E: F, F: N, H, M: o }) => ({ A, B, C, E, F, N, H, M: lai(F, E, o) }), 'd:BC *ABC AE BF CN FM BM BN v:EAC v:FBA v:NCA', 'eq:BMBN'],
  k200: [[], ({ A, B, C, E: D, F: E, H, M: O, r }) => { const [N, M] = tt(A, O, r); return { A, B, C, D, E, H, O, M, N } }, 'd:BC *ABC BD CE AH AM AN', 'th:MHN vg:AMMO', 'O:270>0,3'],
  s92: [[], ({ A, B, C, E: D, F: E, H, M: I }) => ({ A, B, C, D, E, H, I, K: dx(H, I) }), '*ABC BD CE HK AK CK v:DBA v:ECA 1:BI,IC 2:HI,IK', 'vg:ACCK'],
  // ---- A6
  k172: [[60, 112], ({ A, B, C, D, E, H, O }) => ({ A, B, C, D, E, H, O, F: lai(B, E), M: gl(E, vg(E, E, cc(C, D, E)), A, B) }), '(O) *ABC AD BF AF c:CDE EM v:DAC v:EBA', 'md:MAB'],
  b37: [[], ({ A, B, C, D, E, H, O, M: N }) => ({ A, B, C, D, E, H, O, N, G: lai(A, D), M: mid(A, H) }), '(O) *ABC AG BE BG CH CG MO ON NG v:DAC v:EBA 1:AM,MH 2:BN,NC', 'ss:ONMG eq:MONG'],
  t16024: [[], ({ A, B, C, D, E, H, O, M }) => ({ A, B, C, D, E, H, O, M, N: ch(H, A, M), K: lai(B, E) }), '(O) *ABC AD BK AM HN CH CK v:DAC v:EBA v:NHM 1:BM,MC', 'nt:AHNE'],
  b7: [[58, 114], ({ A, B, C, D: F, E: D, F: E, H, O, M: K, T: N }) => ({ A, B, C, F, D, E, H, O, K, N, M: lai(B, D) }), '(O) *ABC AF BM CE DN NB CM OK v:DBA v:ECA 1:BK,KC', 'eq:CMCH'],
  b46: [[62, 70], ({ A, B, C, D, E, H, O }) => { const K = lai(A, D), N = lai(K, E), M = lai(N, song(N, B, E)); return { A, B, C, D, E, H, O, K, N, M, I: gl(M, N, A, B), J: gl(M, N, A, D) } }, '(O) *ABC AK BE BK KN MN AM DE v:DAC v:EBA', 'md:IMJ'],
  k25: [[58, 114], ({ A, B, C, D: H, O, K: D, M }) => { const E = ch(B, A, D), K = mid(A, B); return { A, B, C, H, O, D, M, E, K, G: lai(A, H), N: gl(H, E, A, C), F: [0, -1], I: gl(K, M, H, E) } }, '(O) *ABC AD AG BE HN GD AF OF KM v:HAC v:EBA 1:AK,KB', 'vg:HNAC ss:GDBC'],
  k87: [[58, 110], ({ A, B, C, D, H, O }) => { const E = lai(A, D); return { A, B, C, D, H, O, E, K: ch(E, A, B), S: gl(A, O, B, C), I: mid(A, B) } }, '(O) *ABC AE EK BK AS CE BE SI HK v:DAC v:KEA 1:AI,IB', 'vg:SIHK nt:EDBK'],
  t17064: [[], ({ A, B, C, D, E, F, H, O }) => { const K = lai(A, D), I = lai(C, A, cc(C, H, K)), J = lai(B, A, cc(B, H, K)); return { A, B, C, E, F, H, O, K, I, J, M: mid(A, I) } }, `(O) *ABC BE CF AK c:CHK c:BHK IJ EF ${CAO2}`, 'ss:IJEF nt:CMFK'],
  t17176: [[80, 114], ({ A, B, C, D: H, O, K: D }) => { const E = gl(A, D, B, C), F = lai(A, H), K = ch(D, B, C), I = lai(F, K); return { A, B, C, H, O, D, E, F, K, I, J: gl(A, K, E, I), S: gl(A, p(A, per(A)), B, C) } }, '(O) *ABC AD AF DK FI AK EI SA SB SD v:HAC v:KDB', 'eq:FHDK vg:OASA', 'J:165 E:240 K:300'],
  t19530: [[58, 114], ({ A, B, C, D, E, F, H, O, M }) => { const I = mid(A, H); return { A, B, C, D, E, F, H, O, M, I, P: lai(A, D), K: gl(A, D, E, F), S: gl(O, I, A, song(A, B, C)) } }, `(O) *ABC AP BE CF EF OS SA ${CAO3} 1:BM,MC 2:AI,IH`, 'nt:MDIEF th:SKM'],
}

// ---- vẽ
const MOC = /^([a-z]|[12]|g\d):/
export function veBai(ma) {
  const [ts, f, net, thu, dat = ''] = BAI[ma], P = f(tam(...ts)), L = (ten) => [...ten].map((c) => { if (!P[c]) throw new Error(`${ma}: chưa dựng điểm ${c} (${ten})`); return P[c] })
  for (const x of thu.split(' ')) { const [kieu, ten] = x.split(':'); if (!THU[kieu](...L(ten))) throw new Error(`${ma}: kết luận sai ${x}`) }
  const ds = net.split(' '), tron = []
  for (const x of ds) {
    if (x === '(O)') tron.push([P.O, 1])
    else if (x.startsWith('d:')) { const [a, b] = L(x.slice(2)); tron.push([mid(a, b), d(a, b) / 2, !ds.includes('(O)')]) }
    else if (x.startsWith('c:')) { const [a, b, c] = L(x.slice(2)), o = cc(a, b, c); tron.push([o, d(o, a)]) }
  }
  const b = ve(P, { rong: 470, cao: 380, le: 34, them: tron.flatMap(([o, r]) => vien(o, r)) })
  tron.forEach(([o, r], i) => b.tron(o, r, { day: i || !(ds.includes('(O)') || ds.some((x) => x.startsWith('d:'))) ? 1.2 : 1.6 }))
  for (const x of ds) {
    if (x[0] === '*') b.daGiac(L(x.slice(1)))
    else if (x[0] === '-') { const [u, v] = L(x.slice(1)); b.doan(u, v, { dut: true }) }
    else if (x === '(O)' || /^[dc]:/.test(x)) continue
    else if (x.startsWith('v:')) b.vuong(...L(x.slice(2)), undefined, 9)
    else if (/^g\d:/.test(x)) b.goc(...L(x.slice(3)), +x[1], undefined, 20)
    else if (/^[12]:/.test(x)) for (const q of x.slice(2).split(',')) b.gach(...L(q), +x[0])
    else if (MOC.test(x) || x.length !== 2) throw new Error(`${ma}: nét lạ ${x}`)
    else b.doan(...L(x))
  }
  b.diem(Object.keys(P).map((c) => dat.split(' ').find((y) => y.startsWith(c + ':'))?.split('>')[0] ?? c).join(' '))   // dat = 'H:200 …': hướng đặt tên (độ) khi để máy chọn dễ nhầm
  let svg = b.xong().replaceAll('#1f3a5f', '#222')
  for (const y of dat.split(' ').filter((y) => y.includes('>'))) {   // 'F:225>-2,5' = đẩy thêm tên F sang trái 2, xuống 5 đơn vị khi tên còn sát nét
    const [dx, dy] = y.split('>')[1].split(',').map(Number)
    svg = svg.replace(new RegExp(`<text x="([\\d.]+)" y="([\\d.]+)"([^>]*>${y[0]}</text>)`), (_, a, c, r) => `<text x="${+a + dx}" y="${+c + dy}"${r}`)
  }
  // chữ rộng (M, O, N, Q…) đặt ngang điểm hay chạm vào chấm của chính nó ⇒ đẩy ngang ra cho hở 1,5 đơn vị
  const cham = [...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)].map((m) => m.slice(1).map(Number)).filter((m) => m[2] < 5), RONG = { M: 13.5, I: 5.5, J: 7.5, S: 8 }
  return svg.replace(/<text x="([\d.]+)" y="([\d.]+)"([^>]*font-size="([\d.]+)"[^>]*>([A-Z])<)/g, (nguyen, tx, ty, sau, co, c) => {
    const w = (RONG[c] ?? 11) * co / 15.7, q = cham[Object.keys(P).indexOf(c)], h = q[2] + 1.5
    if (q[1] + h < +ty - 11 || q[1] - h > +ty || q[0] + h < +tx || q[0] - h > +tx + w) return nguyen
    if (q[1] < +ty - 10 || q[1] > +ty - 1) return nguyen   // chấm ở trên / dưới chữ: khoảng cách dọc do bộ giải lo
    return `<text x="${(q[0] > +tx + w / 2 ? q[0] - h - w : q[0] + h).toFixed(1)}" y="${ty}"${sau}`
  })
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1].replace(/\//g, '\\')) {
  const { default: puppeteer } = await import('puppeteer-core')
  const RA = join(DAY, 'anh'); fs.mkdirSync(RA, { recursive: true })
  const chon = process.argv.slice(2), ma = chon.length ? chon : Object.keys(BAI)
  const br = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--disable-gpu'] })
  let loi = 0
  try {
    // rasterise bằng canvas trong MỘT trang (chụp màn hình từng ô mất ~1,5 giây / hình)
    const svg = ma.map((m) => { const g = veBai(m), de = kiemSvg(g); if (de.length) { loi++; console.log(`⚠ ${m}: tên điểm đè nét`, JSON.stringify(de).slice(0, 160)) } const [, w, h] = g.match(/viewBox="0 0\.?0* (\S+) ([\d.]+)"/); return { m, g: g.replace(/width="\d+"/, `width="${+w * 2}" height="${+h * 2}"`), w: Math.ceil(+w), h: Math.ceil(+h) } })
    const t = await br.newPage()
    const ra = await t.evaluate(async (ds) => {
      const anh = async (g) => { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(g); await i.decode(); return i }
      const toan = async (w, h, ve) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); await ve(x); return c.toDataURL('image/png').split(',')[1] }
      const hinh = [], im = []
      for (const o of ds) { const i = await anh(o.g); im.push(i); hinh.push(await toan(o.w * 2, o.h * 2, (x) => x.drawImage(i, 0, 0, o.w * 2, o.h * 2))) }
      const bang = []
      for (let i = 0; i < ds.length; i += 12) bang.push(await toan(1600, 1260, (x) => { x.fillStyle = '#000'; x.font = 'bold 16px sans-serif'; ds.slice(i, i + 12).forEach((o, j) => { const cx = (j % 4) * 400, cy = Math.floor(j / 4) * 420, r = Math.min(385 / o.w, 385 / o.h); x.fillText(o.m, cx + 6, cy + 18); x.drawImage(im[i + j], cx + 6, cy + 24, o.w * r, o.h * r) }) }))
      return { hinh, bang }
    }, svg)
    ra.hinh.forEach((b64, i) => fs.writeFileSync(join(RA, svg[i].m + '.png'), Buffer.from(b64, 'base64')))
    if (process.env.BANG) ra.bang.forEach((b64, i) => fs.writeFileSync(join(process.env.BANG, `bang-${i + 1}.png`), Buffer.from(b64, 'base64')))
  } finally { await br.close() }
  console.log(`${ma.length} hình, ${loi} hình còn đè tên`)
}
