// Trạm kiểm — tính độc lập từ đề (ảnh) cho D01, D02, D03
const out = [];
const t = (ten, got, exp) => out.push(`${got === exp ? 'OK  ' : 'FAIL'} ${ten}: ${got} (mong ${exp})`);
const round = (n, unit) => Math.round(n / unit) * unit;

// ===== D01 =====
t('D01 C1', 52008360, 52008360);
t('D01 C2 lam tron tram nghin', round(4368215, 100000), 4400000);
t('D01 C3 max', Math.max(735621, 753216, 735612, 753261), 753261);
t('D01 C4 gia tri chu so 7', 7 * 10 ** (String(47205318).length - 1 - String(47205318).indexOf('7')), 7000000);
t('D01 C5', (2345 + 1655) / 8, 500);
t('D01 C7 (ta)', 35 + (35 - 8), 62);
t('D01 B1a', 533380 + 117505, 650885);
t('D01 B1b', 716585 - 102147, 614438);
t('D01 B1c', 10436 * 9, 93924);
t('D01 B1d', 42980 / 7, 6140);
t('D01 B2a kg', 3 * 1000 + 25, 3025);
t('D01 B2b yen', 7 * 10, 70);
t('D01 B2c dm2', 5 * 100 + 8, 508);
t('D01 B2d nam', 2 * 100 + 15, 215);
{ const nua = 108 / 2, dai = (nua + 36) / 2, rong = nua - dai;
  t('D01 B4 dai', dai, 45); t('D01 B4 rong', rong, 9); t('D01 B4 S', dai * rong, 405);
  t('D01 B4 kiem chu vi', (dai + rong) * 2, 108); t('D01 B4 kiem hieu', dai - rong, 36); }
t('D01 B5', 2468 + 3579 + 7532 + 6421, 20000);
t('D01 B5 cap1', 2468 + 7532, 10000); t('D01 B5 cap2', 3579 + 6421, 10000);

// ===== D02 =====
t('D02 C1 chan', [4527, 6390, 8115, 2073].filter(x => x % 2 === 0).join(','), '6390');
t('D02 C2 lam tron chuc nghin', round(2846159, 10000), 2850000);
t('D02 C3 so luong 25..75', 75 - 25 + 1, 51);
t('D02 C4 giay', 3 * 60 + 20, 200);
t('D02 C5', 125 + 237 + 875 + 763, 2000);
t('D02 C6 dm2', 5 * 100, 500);
t('D02 C7 kg', 45 + (45 + 20), 110);
t('D02 C8a 4 tan = 40 ta', 4 * 10 === 40 ? 'D' : 'S', 'D');
t('D02 C8b 5 yen = 500 kg', 5 * 10 === 500 ? 'D' : 'S', 'S');
t('D02 B1a', 411475 + 158071, 569546);
t('D02 B1b', 873831 - 316327, 557504);
t('D02 B1c', 3059 * 5, 15295);
t('D02 B1d thuong', Math.floor(39371 / 7), 5624); t('D02 B1d du', 39371 % 7, 3);
t('D02 B2a', 46285 + 23470 - 18255, 51500);
t('D02 B2b', (12500 + 7500) / 4, 5000);
{ const con = 3 * 50 - 65 - (65 - 20); t('D02 B4 con kg', con, 40); t('D02 B4 yen', con / 10, 4); }
{ const be = (2026 - 2) / 2; t('D02 B5 be', be, 1012); t('D02 B5 lon', be + 2, 1014); t('D02 B5 tong', be + be + 2, 2026); }
// Bài 3 lưới: đếm trên ảnh 300 dpi: cột x = 0..12, hàng y = 0..5 (từ trên); AB nằm y=4, A x=2, B x=10; M (5,1)
{ const A = [2, 4], B = [10, 4], M = [5, 1]; const H = [M[0], A[1]];
  t('D02 B3 so o tu M xuong AB', H[1] - M[1], 3); t('D02 B3 H cach A (o)', H[0] - A[0], 3); t('D02 B3 H cach B (o)', B[0] - H[0], 5); }

// ===== D03 =====
t('D03 C1', 7 * 1e6 + 4 * 1e5 + 5 * 1e3 + 9 * 10, 7405090);
t('D03 C5', 70000 - 30000 + 5000, 45000);
t('D03 C6', 2026 - 1890, 136);
{ // so le be nhat 4 chu so khac nhau tu 0,3,5,8
  const ds = [0, 3, 5, 8]; let best = null;
  for (const a of ds) for (const b of ds) for (const c of ds) for (const d of ds) {
    if (new Set([a, b, c, d]).size < 4 || a === 0 || d % 2 === 0) continue;
    const n = a * 1000 + b * 100 + c * 10 + d; if (best === null || n < best) best = n; }
  t('D03 C7', best, 3085); }
t('D03 C8', 2 * 60 + 15, 135);
t('D03 B1a', 435179 + 133318, 568497);
t('D03 B1b', 707936 - 372293, 335643);
t('D03 B1c', 11438 * 7, 80066);
t('D03 B1d', 90984 / 4, 22746);
t('D03 B2a', 15680 + 4320 - 7500, 12500);
t('D03 B2b', (1250 + 750) * 3, 6000);
{ const t1 = (150 + 30) / 2, t2 = 150 - t1; t('D03 B4 thung 1', t1, 90); t('D03 B4 thung 2', t2, 60); t('D03 B4b can', t1 / 5, 18); }
{ const a = Math.floor(49650 / 1000) * 1000; t('D03 B5 a', a, 49000); t('D03 B5 b', a + 1000, 50000); }
// Bài 3 lưới (300 dpi): cột x 0..16, hàng y 0..6 từ trên. A(1,5) B(5,5) C(6,2); M(9,3) N(12,5) P(15,3)
{ const A = [1, 5], B = [5, 5], C = [6, 2]; const D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];
  t('D03 B3a D', D.join(','), '2,2');
  const M = [9, 3], N = [12, 5], P = [15, 3]; const Q = [M[0] + P[0] - N[0], M[1] + P[1] - N[1]];
  t('D03 B3b Q', Q.join(','), '12,1');
  const d2 = (u, v) => (u[0] - v[0]) ** 2 + (u[1] - v[1]) ** 2;
  t('D03 B3b MN=NP', d2(M, N) === d2(N, P) ? 'bang' : 'khac', 'bang');
  t('D03 B3b PQ=QM=MN', [d2(P, Q), d2(Q, M)].every(x => x === d2(M, N)) ? 'bang' : 'khac', 'bang'); }

console.log(out.join('\n'));
console.log(`\nTổng ${out.length} phép thử, FAIL ${out.filter(s => s.startsWith('FAIL')).length}`);
