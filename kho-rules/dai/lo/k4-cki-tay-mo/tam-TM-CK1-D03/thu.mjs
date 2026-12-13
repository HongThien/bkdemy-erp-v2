// Thử đáp số TM-CK1-D03 — viết từ đề
let pass = 0, fail = 0;
function ck(ten, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) pass++; else { fail++; console.log('FAIL', ten, 'got', got, 'want', want); }
}

// C1: 7 triệu, 4 trăm nghìn, 5 nghìn, 9 chục
ck('C1', 7 * 1000000 + 4 * 100000 + 5 * 1000 + 9 * 10, 7405090);
// C2 góc bẹt 180
// C4: 3 560 284, vị trí chữ số 5
{
  const s = '3560284';
  const i = s.indexOf('5');
  const hang = s.length - i; // 1 = đơn vị
  ck('C4 hàng thứ', hang, 6); // hàng thứ 6 từ phải = trăm nghìn
  ck('C4 lớp', Math.ceil(hang / 3), 2); // lớp thứ 2 = lớp nghìn
}
// C5
ck('C5', 70000 - 30000 + 5000, 45000);
// C6
ck('C6', 2026 - 1890, 136);
// C7: vét cạn số lẻ 4 chữ số khác nhau từ 0,3,5,8
{
  const ds = [0, 3, 5, 8];
  const ket = [];
  for (const a of ds) for (const b of ds) for (const c of ds) for (const d of ds) {
    if (new Set([a, b, c, d]).size !== 4) continue;
    if (a === 0) continue;
    const n = a * 1000 + b * 100 + c * 10 + d;
    if (n % 2 === 1) ket.push(n);
  }
  ket.sort((x, y) => x - y);
  ck('C7 bé nhất', ket[0], 3085);
  ck('C7 các số', ket.length, 8);
}
// C8
ck('C8', 2 * 60 + 15, 135);

// Bài 1
ck('1a', 435179 + 133318, 568497);
ck('1b', 707936 - 372293, 335643);
ck('1c', 11438 * 7, 80066);
ck('1d', [Math.floor(90984 / 4), 90984 % 4], [22746, 0]);
{
  let r = 0, q = '';
  for (const ch of '90984') { r = r * 10 + Number(ch); const d = Math.floor(r / 4); q += d; r -= d * 4; }
  ck('1d các lượt', [Number(q), r], [22746, 0]);
}
ck('1a thử', 568497 - 133318, 435179);
ck('1b thử', 335643 + 372293, 707936);
ck('1c thử', 80066 / 7, 11438);
ck('1d thử', 22746 * 4, 90984);

// Bài 2
{
  const a = 15680, b = 4320, c = 7500;
  ck('2a', a + b - c, 12500);
  ck('2a bước', a + b, 20000);
  const m = 1250, n = 750;
  ck('2b', (m + n) * 3, 6000);
  ck('2b bước', m + n, 2000);
}

// Bài 3: toạ độ lưới (cột, hàng; hàng tăng lên trên)
{
  const A = [0, 0], B = [4, 0], C = [5, 3];
  const D = [A[0] + (C[0] - B[0]), A[1] + (C[1] - B[1])];
  ck('3a D', D, [1, 3]);
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
  ck('3a AB // DC', sub(B, A), sub(C, D));
  ck('3a AD // BC', sub(D, A), sub(C, B));
  const len2 = v => v[0] * v[0] + v[1] * v[1];
  // hình thoi MNPQ: M(0,2) N(3,0) P(6,2)
  const M = [0, 2], N = [3, 0], P = [6, 2];
  const Q = [M[0] + (P[0] - N[0]), M[1] + (P[1] - N[1])];
  ck('3b Q', Q, [3, 4]);
  const cac = [len2(sub(N, M)), len2(sub(P, N)), len2(sub(Q, P)), len2(sub(M, Q))];
  ck('3b bốn cạnh bằng nhau', new Set(cac).size, 1);
  ck('3b MN // QP', sub(N, M), sub(P, Q));
  ck('3b NP // MQ', sub(P, N), sub(Q, M));
  // Q cùng cột với N, cách N 4 ô; cách M 3 ô sang phải, 2 ô lên
  ck('3b Q cùng cột N', Q[0], N[0]);
  ck('3b Q-N', Q[1] - N[1], 4);
}

// Bài 4
{
  const tong = 150, hieu = 30;
  const be = (tong - hieu) / 2, lon = (tong + hieu) / 2;
  ck('4a bé', be, 60);
  ck('4a lớn', lon, 90);
  ck('4a tổng', be + lon, 150);
  ck('4a hiệu', lon - be, 30);
  ck('4b', lon / 5, 18);
  // vét cạn
  const s = [];
  for (let x = 0; x <= 150; x++) if (x + (x + 30) === 150) s.push([x + 30, x]);
  ck('4 vét cạn', s, [[90, 60]]);
}

// Bài 5: hai số tròn nghìn liên tiếp, a < 49650 < b
{
  const s = [];
  for (let a = 0; a <= 100000; a += 1000) { const b = a + 1000; if (a < 49650 && 49650 < b) s.push([a, b]); }
  ck('5', s, [[49000, 50000]]);
}

console.log(`D03: ${pass} đạt, ${fail} FAIL`);
