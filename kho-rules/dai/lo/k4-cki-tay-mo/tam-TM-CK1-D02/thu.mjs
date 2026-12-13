// Thử đáp số TM-CK1-D02 — viết từ đề
let pass = 0, fail = 0;
function ck(ten, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) pass++; else { fail++; console.log('FAIL', ten, 'got', got, 'want', want); }
}
const tron = (n, h) => { const q = Math.floor(n / h), r = n % h; return (r >= h / 2 ? q + 1 : q) * h; };

// C1 số chẵn
ck('C1', [4527, 6390, 8115, 2073].filter(x => x % 2 === 0), [6390]);
// C2 làm tròn 2 846 159 đến hàng chục nghìn
ck('C2', tron(2846159, 10000), 2850000);
ck('C2 chữ số hàng nghìn', Math.floor((2846159 % 10000) / 1000), 6);
// C3 đếm 25..75, vét cạn
let cnt = 0; for (let i = 25; i <= 75; i++) cnt++;
ck('C3', cnt, 51);
ck('C3 công thức', (75 - 25) / 1 + 1, 51);
// C4
ck('C4', 3 * 60 + 20, 200);
// C5
ck('C5 gốc', 125 + 237 + 875 + 763, 2000);
ck('C5 nhóm', (125 + 875) + (237 + 763), 2000);
// C6
ck('C6', 5 * 100, 500);
// C7: 45 kg + (45 + 2 yến = 20 kg)
ck('C7 ngô', 45 + 2 * 10, 65);
ck('C7 tổng', 45 + 65, 110);
// C8
ck('C8a 4 tấn = 40 tạ', 4 * 10 === 40, true);
ck('C8b 5 yến = 500 kg', 5 * 10 === 500, false);
ck('C8b 5 yến', 5 * 10, 50);

// Bài 1
ck('1a', 411475 + 158071, 569546);
ck('1b', 873831 - 316327, 557504);
ck('1c', 3059 * 5, 15295);
ck('1d', [Math.floor(39371 / 7), 39371 % 7], [5624, 3]);
{
  let r = 0, q = '';
  for (const ch of '39371') { r = r * 10 + Number(ch); const d = Math.floor(r / 7); q += d; r -= d * 7; }
  ck('1d các lượt', [Number(q), r], [5624, 3]);
}
ck('1a thử', 569546 - 158071, 411475);
ck('1b thử', 557504 + 316327, 873831);
ck('1c thử', 15295 / 5, 3059);
ck('1d thử', 5624 * 7 + 3, 39371);

// Bài 2
ck('2a', 46285 + 23470 - 18255, 51500);
ck('2a bước', 46285 + 23470, 69755);
ck('2b', (12500 + 7500) / 4, 5000);
ck('2b bước', 12500 + 7500, 20000);

// Bài 4
const tong = 3 * 50;
const chieu = 65 - 20;
const ban = 65 + chieu;
const con = tong - ban;
ck('4 tổng', tong, 150);
ck('4 chiều', chieu, 45);
ck('4 đã bán', ban, 110);
ck('4 còn', con, 40);
ck('4 yến', con / 10, 4);

// Bài 5: hai số chẵn liên tiếp tổng 2026 — vét cạn
const sol = [];
for (let a = 0; a <= 2026; a += 2) if (a + (a + 2) === 2026) sol.push([a, a + 2]);
ck('5 vét cạn', sol, [[1012, 1014]]);
ck('5 công thức', (2026 - 2) / 2, 1012);

console.log(`D02: ${pass} đạt, ${fail} FAIL`);
