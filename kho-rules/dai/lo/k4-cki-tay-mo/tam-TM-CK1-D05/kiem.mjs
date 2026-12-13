// Thử đáp số TM-CK1-D05 — viết từ đề, độc lập với lời giải
let pass = 0, fail = 0;
function chk(ten, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) pass++; else fail++;
  console.log((ok ? 'OK   ' : 'FAIL ') + ten + ' -> ' + JSON.stringify(got) + (ok ? '' : ' (mong ' + JSON.stringify(want) + ')'));
}
// Câu 1: giá trị chữ số 4 trong 85 417 236
{
  const s = '85417236';
  const i = s.indexOf('4');
  chk('C1 giá trị chữ số 4', Number(s[i]) * Math.pow(10, s.length - 1 - i), 400000);
}
// Câu 2: làm tròn 9 762 540 đến hàng trăm nghìn
{
  const n = 9762540, q = 100000;
  chk('C2 làm tròn', Math.floor(n / q + 0.5) * q, 9800000);
}
// Câu 4: Hình 3 = hai đường thẳng song song. Hình 4: đoạn xiên + đoạn ngang -> hướng khác nhau, có cắt nhau khi kéo dài
{
  // toạ độ ước từ ảnh (y hướng lên): hình 3: (0,1)-(2,1) và (0,0)-(2,0); hình 4: (0,0.8)-(2,1.6) và (0,0)-(2,0)
  const song2 = (a, b, c, d) => (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]) === 0;
  chk('C4 hình 3 song song', song2([0, 1], [2, 1], [0, 0], [2, 0]), true);
  chk('C4 hình 4 song song', song2([0, 0.8], [2, 1.6], [0, 0], [2, 0]), false);
  chk('C4 hình 1 (cắt nhau) song song', song2([0, 1], [2, 0], [0, 0], [2, 1]), false);
  chk('C4 hình 2 (vuông góc) song song', song2([1, 0], [1, 2], [0, 1], [2, 1]), false);
}
// Câu 5
chk('C5 max', Math.max(999999, 1000000, 1000001, 989999), 1000001);
// Câu 6
chk('C6', 48000 + 25000 - 13000, 60000);
// Câu 7
{
  const a = 1250, b = 750, c = 2;
  chk('C7', (a - b) * c + a, 2250);
}
// Câu 8: cạnh 9 dm
chk('C8 diện tích', 9 * 9, 81);
// Bài 1
chk('B1a', 641021 + 286565, 927586);
chk('B1b', 639978 - 187585, 452393);
chk('B1c', 15087 * 5, 75435);
chk('B1d', [Math.floor(88524 / 9), 88524 % 9], [9836, 0]);
chk('B1d thử lại', 9836 * 9, 88524);
// Bài 2
chk('B2a 3006 kg', [Math.floor(3006 / 1000), 3006 % 1000], [3, 6]);
chk('B2b 435 kg', [Math.floor(435 / 100), 435 % 100], [4, 35]);
chk('B2c 508 dm2', [Math.floor(508 / 100), 508 % 100], [5, 8]);
chk('B2d 135 giây', [Math.floor(135 / 60), 135 % 60], [2, 15]);
// Bài 3: hình bình hành ABCD, toạ độ ước từ ảnh (y hướng lên): A(1,1) B(4,1) C(3,0) D(0,0)
{
  const P = { A: [1, 1], B: [4, 1], C: [3, 0], D: [0, 0] };
  const vec = (a, b) => [P[b][0] - P[a][0], P[b][1] - P[a][1]];
  const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
  const ss = (a, b, c, d) => cross(vec(a, b), vec(c, d)) === 0;
  chk('B3 AB//DC', ss('A', 'B', 'D', 'C'), true);
  chk('B3 AD//BC', ss('A', 'D', 'B', 'C'), true);
  chk('B3 AB//BC', ss('A', 'B', 'B', 'C'), false);
  const goc = (d, a, b) => {
    const u = vec(d, a), v = vec(d, b);
    return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180 / Math.PI;
  };
  const g = { A: goc('A', 'B', 'D'), B: goc('B', 'A', 'C'), C: goc('C', 'B', 'D'), D: goc('D', 'A', 'C') };
  const nhon = Object.entries(g).filter(([, v]) => v < 90 - 1e-9).map(([k]) => k).sort();
  chk('B3 góc nhọn', nhon, ['B', 'D']);
  chk('B3 tổng góc', Math.round(g.A + g.B + g.C + g.D), 360);
}
// Bài 4: tổng 64, Lan nhẹ hơn Hùng 6; bố Hùng gấp 2 lần Hùng
{
  const tong = 64, hieu = 6;
  const lan = (tong - hieu) / 2, hung = lan + hieu;
  chk('B4a Lan', lan, 29);
  chk('B4a Hùng', hung, 35);
  chk('B4a thử tổng', lan + hung, 64);
  chk('B4a thử hiệu', hung - lan, 6);
  chk('B4b bố (kg)', hung * 2, 70);
  chk('B4b bố (yến)', hung * 2 / 10, 7);
  // vét cạn
  const kq = [];
  for (let l = 0; l <= 64; l++) { const h = 64 - l; if (h - l === 6) kq.push([h, l]); }
  chk('B4 vét cạn', kq, [[35, 29]]);
}
// Bài 5: thẻ 4,0,7,2,9 — vét cạn mọi hoán vị 5 chữ số khác nhau
{
  const the = [4, 0, 7, 2, 9];
  const ds = [];
  const hv = (cur, con) => {
    if (cur.length === 5) { if (cur[0] !== 0) ds.push(Number(cur.join(''))); return; }
    con.forEach((x, i) => hv([...cur, x], con.filter((_, j) => j !== i)));
  };
  hv([], the);
  const mx = Math.max(...ds), mn = Math.min(...ds);
  chk('B5 lớn nhất', mx, 97420);
  chk('B5 bé nhất', mn, 20479);
  chk('B5 hiệu', mx - mn, 76941);
}
console.log(`\nTỔNG: ${pass + fail} phép thử, PASS ${pass}, FAIL ${fail}`);
