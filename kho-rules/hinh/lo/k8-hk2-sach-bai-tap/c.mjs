// Nhóm C — tam giác vuông và đường cao
import { mid, tren, dx, chan, giao, ss, vg, pg, d } from '../k8-hk2-mo-hinh/hinh.mjs'
import { nhom, nangCao, B, R, tg, doi } from './cong-cu.mjs'
const T = '=AB =BC =CA', V = T + ' -AH #ABC #HAC', P = R(6, 8), { A, B: b, C, H } = P
nhom('C1')
B('c03-1', 'C1.4|C1.1,C1.2|~C1.2*', P, V, { d: 'H:-90' })
B('t02-5', 'C1.1|C1.3|C1.5', { ...P, M: mid(A, b), N: mid(b, C) }, V + ' -MN |AM |MB 2|BN 2|NC', { d: 'H:-90 N:-90 M:160', sua: [['trung điểm của $AB$ và $AC$', 'trung điểm của $AB$ và $BC$']] })
{ const D = giao(A, H, b, ss(b, A, C)), M = tren(b, D, 1 / 3), N = tren(C, A, 1 / 3)
  B('t02-2', 'C1.1|C1.6|~C1.6*', { ...P, D, M, N }, V + ' -AD -BD', { d: 'H:40 D:-90 M:200 N:40', cao: 330 }) }
nhom('C2')
{ const D = chan(H, A, b), E = chan(H, A, C), O = mid(b, C), h = 'H:-90 O:-90 ', F = ' -HD -HE #DHB #EHC'
  const f = (s) => F.replace(/[DE]/g, (x) => ({ D: s[0], E: s[1] })[x])
  B('d05-2', 'C1.1,C1.2|C2.2|C2.3|C2.4', { ...P, M: D, N: E }, V + f('MN') + ' -MN', { d: h + 'M:160 N:50' })
  { const M = giao(H, ss(H, D, E), A, C); B('t01-12', 'C1.1|C1.4|C2.2|C2.6,C2.7', { ...P, E: D, F: E, O, M, K: giao(A, O, H, M) }, V + f('EF') + ' -EF -AO -HM |BO |OC', { d: h + 'E:160 F:60 M:40 K:20' }) }
  { const Q = R(9, 12), D1 = chan(Q.H, Q.A, Q.B), E1 = chan(Q.H, Q.A, Q.C); B('q14-1', 'C1.2|C2.1|C2.5|C2.6', { ...Q, D: D1, E: E1, I: giao(Q.A, vg(Q.A, D1, E1), Q.B, Q.C) }, V + F + ' -DE -AI', { d: 'H:-90 I:-90 D:160 E:50' }) }
  { const Q = R(12, 16), M = chan(Q.H, Q.A, Q.B), N = chan(Q.H, Q.A, Q.C), I = pg(Q.A, Q.B, Q.C); B('q15-1', 'C2.2|C2.2,C2.3|~A3.1|-*', { ...Q, M, N, I, E: chan(I, Q.A, Q.B), F: chan(I, Q.A, Q.C) }, V + f('MN') + ' -MN', { d: 'H:-90 M:160 N:50', h2: [[T + ' -AI -IE -IF #ABC #EIB #FIC <ABI/24 <AIC/24', { d: 'I:-90 E:160 F:50' }, 'cd']] }) }
  { const M = dx(A, D), N = giao(M, H, A, C), K = giao(A, O, H, N), q = R(5, 5 * Math.sqrt(3)), e = chan(q.H, q.A, q.B), m = dx(q.A, e), n = giao(m, q.H, q.A, q.C), o = mid(q.B, q.C)
    B('g18-2', 'C2.2|C2.3|C2.7|-*', { ...P, E: D, F: E, M, N, O, K }, V + f('EF') + ' -EF -BM -MN -AO |BO |OC 2|AE 2|EM', { d: 'H:-110 O:-90 E:170 F:60 M:200 N:40 K:10', sua: [['$AH\\perp BC=H$', '$AH\\perp BC$ tại $H$']], rieng: { d: { ...q, E: e, F: chan(q.H, q.A, q.C), M: m, N: n, O: o, K: giao(q.A, o, q.H, n) } } }) }
  nangCao()
  B('d11-5', 'C1.2|C2.5,C2.3|-*', { ...P, D, E, O: giao(A, vg(A, b, E), b, C) }, V + F + ' -DE -BE -AO', { d: h + 'D:160 E:50' })
  { const G = pg(A, b, C); B('q08-3', 'C1.1|C1.2|C1.4|C2.2|C2.4|~C2.4*|A3.4', { ...P, I: D, K: E, D: G, E: pg(G, A, b), F: pg(G, A, C) }, V + f('IK') + ' -IK', { d: h + 'I:160 K:50', sua: [['diện tích tứ giác $AIHK$', 'diện tích tứ giác $BIKC$']], h2: [[T + ' -AD -DE -DF #ABC <ABD/24 <ADC/24 2<DAE/16 2<DEB/16 3<DAF/20 3<DFC/20', { d: 'D:-90 E:160 F:50' }, 'g']] }) }
  B('t03-23', 'C2.1|C2.5|C2.6|-*', { ...P, D, E, M: O }, V + F + ' -DE -AM |BM |MC', { d: h + 'M:-90 D:160 E:50', rieng: { d: (() => { const q = R(6, 6); return { ...q, D: chan(q.H, q.A, q.B), E: chan(q.H, q.A, q.C), M: q.H } })() }, sua: [['$A$ ($AB<AC$), kẻ', '$A$, kẻ']] })
}
nhom('C3')
{ const M = mid(A, H), N = mid(H, C), h = 'H:-90 N:-90 '
  B('w10', 'C1.4|C3.1|C3.3', { ...P, M, N, K: giao(b, M, A, N) }, V + ' -MN -BK -AN |AM |MH 2|HN 2|NC', { d: h + 'M:170 K:40' })
  B('c07-2', 'C1.1|C1.3|C3.4', { ...P, M, N: mid(b, H) }, V + ' -AN -CM |AM |MH 2|BN 2|NH', { d: h + 'M:200' })
  { const D = chan(H, A, b), E = chan(H, A, C), q = { M: A, N: b, P: C, A: H, B: D, C: E }; B('c07-1', 'C1.1|C2.5|C3.2', { ...q, O: giao(A, H, D, E), I: mid(b, H) }, '=MN =NP =PM -MA #MNP #AMP -AB -AC #BAN #CAP -BC -PO -MI |NI |IA', { md: { A: -90, B: 160, C: 50 }, d: 'M:90 N:200 P:-20 O:30 I:-90' }) }
  B('q09-2', 'C1.1,C1.2|~C2.2|C3.2,C3.3', { ...P, D: chan(H, A, b), M: N, N: M, E: giao(b, M, A, N) }, V + ' -HD #DHB -MN -BE -AM |HM |MC', { d: 'H:-90 M:-90 N:170 D:160 E:40' })
  B('q09-5', 'C1.1|C1.4|~C3.1*', { ...P, P: N, Q: M, N: giao(N, M, A, b) }, V + ' -PN -AP -HN |AQ |QH 2|HP 2|PC', { d: 'H:-90 P:-90 Q:20 N:160' })
  nangCao()
  { const m = mid(b, H), K = chan(m, A, N), D = giao(N, ss(N, A, H), A, C); B('d11-4', 'C1.1|C1.2|C3.5|~C3.5*', { ...P, M: m, N, K, I: giao(A, H, m, K), D, E: mid(N, D) }, V + ' -AN -MK -ND -HK #KMA |BM |MH 2|HN 2|NC 3|NE 3|ED', { d: h + 'M:-90 K:40 I:150 D:50 E:0', sua: [['$\\triangle HAB\\backsim\\triangle ABC$', '$\\triangle HBA\\backsim\\triangle ABC$']] }) }
}
nhom('C4')
{ const q = (c, x) => { const Q = R(c, x), D = pg(Q.B, Q.A, Q.C); return { ...Q, D, I: giao(Q.A, Q.H, Q.B, D) } }, S = V + ' -BD <BAD <BDC', h = 'H:-90 D:40 I:-30 '
  B('q02-11', 'C1.1|C4.1|C4.2,C4.3|C4.4', q(30, 40), S, { d: h })
  { const Q = q(2 * Math.sqrt(13), 3 * Math.sqrt(13)); B('d01-2', 'C1.1,C1.2|C1.4|C4.4', { ...Q, E: Q.I }, S, { d: 'H:-90 D:40 E:-30' }) }
  { const Q = q(9, 12); B('t01-5', '=Pythagore|C1.1|C4.6|C4.6', { ...Q, E: Q.I, I: mid(Q.I, Q.D) }, S + ' -HI |EI |ID', { d: 'H:-90 D:40 E:170 I:-60' }) }
  { const Q = q(6, 8), I = mid(Q.A, Q.H), K = mid(Q.H, Q.C); B('e01', 'C1.1|C1.4|C4.5|C3.2', { ...Q, D: Q.I, E: Q.D, I, K }, S.replace('BD', 'BE').replace('<BAD <BDC', '<BAE <BEC') + ' -BI -AK |AI |IH 2|HK 2|KC', { d: 'H:-90 K:-90 E:40 D:-30 I:20' }) }
  { const Q = q(5, 12); B('q07-7', 'C1.1|C1.3|C4.1|C2.8', { ...Q, E: chan(Q.H, Q.A, Q.B), F: chan(Q.H, Q.A, Q.C) }, S + ' -HE -HF #EHB #FHC', { d: 'H:-90 D:60 E:160 F:60' }) }
  { const Q = q(6, 8); B('t01-13', 'C1.1,C1.2|C4.2,C4.3|C4.6', { ...Q, E: mid(Q.I, Q.D) }, S + ' -EH |IE |ED', { d: 'H:-90 D:40 I:170 E:-60' })
    B('q04-12', 'C1.1|C1.4|C4.8|C2.8', { ...P, D: pg(C, A, b), E: giao(A, H, C, pg(C, A, b)), M: chan(H, A, C), N: chan(H, A, b) }, V + ' -CD -HM -HN <CAD/30 <CDB/34 #MHC #NHB', { d: 'H:-90 D:160 E:20 M:50 N:170' })
    { const M = mid(Q.I, Q.D); B('q13-1', 'C1.1|C4.2|~C4.6*', { ...P, D: Q.D, K: Q.I, M, J: giao(b, ss(b, A, M), A, H) }, S + ' -AM -BJ -AJ |KM |MD', { d: 'H:40 D:40 K:170 M:-60 J:-90' }) }
    nangCao()
    { const M = pg(A, H, C), N = Q.I; B('q03-5', 'C1.1|C4.7|C4.7|-*', { ...P, M, N, Q: Q.D, P: giao(b, Q.D, A, M) }, V + ' -AM -BQ -MQ -NC <AHM/24 <AMC/24 2<BAQ 2<BQC', { d: 'H:-90 M:-90 N:170 Q:40 P:20', y: ['Chứng minh $\\triangle AHB\\backsim\\triangle CHA$.', 'Tia phân giác của $\\widehat{HAC}$ cắt $BC$ tại $M$; tia phân giác của $\\widehat{ABC}$ cắt $AH$ tại $N$, cắt $AM$ tại $P$, cắt $AC$ tại $Q$. Chứng minh $BP\\perp AM$.', 'Chứng minh $MQ\\parallel AH$.', 'Chứng minh $S_{BNC}=S_{ABQ}$.'] }) } }
}
nhom('C5')
{ const M = chan(H, A, C), I = mid(H, M), K = mid(A, b)
  B('w02', 'C5.1|C5.2|C5.3', { ...P, M, I, K, E: giao(C, I, A, H) }, V + ' -HM #MHC -CK |HI |IM', { d: 'H:-90 M:50 I:0 K:160 E:30' })
  B('c12-1', 'C1.1|C1.3|C5.2,C5.3', { ...P, M, P: K, Q: I, I: giao(C, K, A, H) }, V + ' -HM #MHC -CP |AP |PB', { d: 'H:-90 M:50 Q:0 P:160 I:30' })
  nangCao()
  { const m = mid(b, C), I1 = giao(m, K, b, vg(b, b, C)); B('c16-1', 'C1.1|C5.4|~C5.4*', { ...P, M: m, N: K, I: I1, O: giao(I1, C, A, H) }, V + ' -MI -BI -IC #BIC |BM |MC 2|BN 2|NA', { d: 'H:-90 M:-90 N:130 I:160 O:30' }) }
}
nhom('C6')
{ const f = (Q) => { const D = dx(Q.B, Q.H), E = chan(Q.C, Q.A, D), F = giao(Q.A, Q.H, Q.C, E); return { ...Q, D, E, F, K: giao(F, D, Q.A, Q.C) } }, q = f(P), S = V + ' -AE -CE #EAC |BH |HD'
  B('d01-8', 'C1.1|C6.1|C6.3', q, S + ' -HE', { d: 'H:-110 D:30 E:-90', sua: [['Cho tam giác, vuông tại $A$', 'Cho tam giác $ABC$ vuông tại $A$']] })
  B('g08-1', 'C1.1|C1.4,C6.1|C6.2,C6.4', f(R(3, 4)), S + ' -AF -CF -FK -HK -KE -HE', { d: 'H:160 D:110 E:-40 F:-90 K:50', cao: 330, sua: [['cắt $AD$ tại $E$', 'cắt $AD$ tại $E$']] })
  nangCao()
  B('e06', 'C1.2|C6.2|C6.3,-*', { ...P, M: q.D, K: q.E, I: q.F }, T + ' -AH #ABC #HAC -AK -CI -AI -HK #KAC |BH |HM', { d: 'H:160 M:30 K:-40 I:-90', cao: 330 })
}
nhom('C7')
{ const Q = R(3, 4), D = pg(Q.A, Q.B, Q.C)
  B('e15', '=Pythagore|C7.1|C7.3', { ...Q, M: D, E: chan(D, Q.A, Q.B) }, V + ' -AM -ME -HE #EMB <ABM/26 <AMC/26', { d: 'H:-90 M:-90 E:160' })
  { const P = R(5, 9), { A, B: b, C, H } = P, E = pg(A, b, C), G = pg(H, A, b), M = giao(H, ss(H, C, G), A, C); B('q04-8', 'C1.2|C7.2|~C7.3|-*', { ...P, E, D: G, M, N: giao(M, ss(M, A, b), b, C) }, V + ' -AE -HD -DE -CD -HM -MN -CM -CN <ABE/26 <AEC/26 2<HAD/16 2<HDB/16', { d: 'H:-120 E:40 D:160 M:-90 N:30' }) }
  nangCao()
  { const M = chan(D, Q.A, Q.B), N = chan(D, Q.A, Q.C), E = giao(Q.B, N, D, M), F = giao(Q.C, M, D, N), k = 0.35, { H: _, ...q } = Q
    B('t03-14', 'C7.1,C7.4|C7.5|-*', { ...q, D, M, N, E, F, H: giao(Q.B, N, Q.C, M), P: tren(Q.A, N, k), Q: tren(M, Q.A, k) }, T + ' -AD -DM -DN -BN -CM -EF #ABC #MDB #NDC <ABD/26 <ADC/26', { d: 'D:-90 M:160 N:50 E:200 F:-10 H:90', h2: [[T + ' -DM -DN -PQ -MQ -PN #ABC #MDB #NDC', { d: 'D:-90 M:160 N:50 Q:150 P:60' }, 'c']], sua: [['($AB<AC$) gọi', '($AB<AC$), gọi']] }) }
}
nhom('C8')
{ const D = tren(A, C, 0.42), E = giao(H, vg(H, H, D), A, b)
  B('d05-3', 'C1.1|C8.1|C8.2', { ...P, D, E }, V + ' -HD -HE -DE #HDE', { d: 'H:-90 D:50 E:160', bo: 'd', sua: [['$BAH=EDH$', '$\\widehat{BAH}=\\widehat{EDH}$']] })
  nangCao()
  const e = tren(b, A, 0.55); B('d01-6', 'C1.1|C8.1|C8.3*', { ...P, E: e, F: giao(H, vg(H, H, e), A, C) }, V + ' -HE -HF -EF #HEF', { d: 'H:-90 E:160 F:50' })
}
nhom('C9')
{ const D = mid(A, C), K = chan(A, b, D), I = chan(H, A, b), Q = giao(D, I, A, K)
  nangCao(); B('q04-6', '-|-|-|-*', { ...P, D, K, I, Q, E: giao(H, Q, A, C), T: giao(A, H, b, D) }, V + ' -BD -AK -HI -DI -HE -HK -CK #KAD #IHB |AD |DC', { d: 'H:-90 D:50 K:-60 I:160 Q:170 E:50 T:-150', sua: [['đường cao $AH$, trung tuyến $BD$ cắt nhau', 'có đường cao $AH$ và trung tuyến $BD$ cắt nhau'], ['=DBC$', '=\\widehat{DBC}$']] }) }
nhom('C10')
{ const D = tren(A, H, 0.62), E = chan(C, b, D), I = giao(E, ss(E, A, H), A, C), M = giao(D, ss(D, E, C), b, C)
  nangCao(); B('q04-1', '-|-|-|-*|-*', { ...P, D, E, I, M, N: giao(E, I, D, M) }, V + ' -BE -CE -EI #EBC -DN -EN -AE -NB', { d: 'H:-110 D:170 E:60 I:50 M:-60 N:-90', cao: 330, sua: [['$EH\\perp NB$', '$EM\\perp NB$']] }) }
