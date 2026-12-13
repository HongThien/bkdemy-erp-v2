// Thử đáp số TM-CK1-D08 — viết từ đề, độc lập với lời giải
let n = 0, fail = 0;
function chk(ten, got, want) {
  n++;
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) fail++;
  console.log((ok ? 'OK   ' : 'FAIL ') + ten + ' got=' + JSON.stringify(got) + ' want=' + JSON.stringify(want));
}
function lamTron(x, b) { return Math.floor((x + b / 2) / b) * b; }

chk('C1', 999999 + 1, 1000000);
chk('C2', 10 * 10, 100); // 1 m = 10 dm -> 1 m2 = 100 dm2
chk('C3', 4 * 100000 + 3 * 1000 + 7 * 10, 403070);
// Câu 4: 3 giờ đúng, góc kim giờ - kim phút
function goc(h, m) { const a = Math.abs(30 * (h % 12) + 0.5 * m - 6 * m); return a > 180 ? 360 - a : a; }
chk('C4 góc 3h', goc(3, 0), 90);
chk('C5 bé nhất', Math.min(98765, 98756, 98675, 98576), 98576);
chk('C6', 2 * 100 + 5, 205);
let s = 0; for (let i = 1; i <= 9; i++) s += i;
chk('C7', s, 45);
chk('C7 ghép cặp', (1 + 9) + (2 + 8) + (3 + 7) + (4 + 6) + 5, 45);
chk('C8a chu vi', 6 * 4, 24);
chk('C8b diện tích', 6 * 6, 36);
chk('B1a', 521113 + 211677, 732790);
chk('B1b', 947077 - 466226, 480851);
chk('B1c', 16871 * 3, 50613);
chk('B1d thương', Math.floor(66765 / 4), 16691);
chk('B1d dư', 66765 % 4, 1);
chk('B2a', lamTron(3472615, 1000), 3473000);
chk('B2b', lamTron(3472615, 10000), 3470000);
chk('B2c', lamTron(8956300, 100000), 9000000);
chk('B2d', lamTron(649850, 100), 649900);

// Bài 3: hình bình hành ABCD, M trên AB, N trên DC, MN // AD
const P = { A: [1, 3], B: [5, 3], D: [0, 0], C: [4, 0], M: [3, 3], N: [2, 0] };
const vec = (p, q) => [q[0] - p[0], q[1] - p[1]];
const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
chk('B3 MN // AD', cross(vec(P.M, P.N), vec(P.A, P.D)), 0);
// các đoạn thẳng đã vẽ (mỗi đoạn là một dãy điểm trên cùng một đường)
const duong = [['A', 'M', 'B'], ['D', 'N', 'C'], ['A', 'D'], ['B', 'C'], ['M', 'N']];
function trenMotDuong(p, q) { return duong.some(d => d.includes(p) && d.includes(q)); }
const ten = Object.keys(P);
let dem = [];
function hoanVi(arr) { if (arr.length <= 1) return [arr]; const r = []; arr.forEach((x, i) => { hoanVi([...arr.slice(0, i), ...arr.slice(i + 1)]).forEach(t => r.push([x, ...t])); }); return r; }
const seen = new Set();
for (let i = 0; i < ten.length; i++) for (let j = i + 1; j < ten.length; j++) for (let k = j + 1; k < ten.length; k++) for (let l = k + 1; l < ten.length; l++) {
  const bon = [ten[i], ten[j], ten[k], ten[l]];
  for (const o of hoanVi(bon.slice(1))) {
    const q = [bon[0], ...o]; // thứ tự quanh tứ giác
    let okCanh = true;
    for (let t = 0; t < 4; t++) if (!trenMotDuong(q[t], q[(t + 1) % 4])) okCanh = false;
    if (!okCanh) continue;
    // hình bình hành: AB = DC (vectơ) và không suy biến
    const v1 = vec(P[q[0]], P[q[1]]), v2 = vec(P[q[1]], P[q[2]]), v3 = vec(P[q[3]], P[q[2]]), v4 = vec(P[q[0]], P[q[3]]);
    const hbh = v1[0] === v3[0] && v1[1] === v3[1] && v2[0] === v4[0] && v2[1] === v4[1] && cross(v1, v2) !== 0;
    if (hbh) { const key = [...bon].sort().join(''); if (!seen.has(key)) { seen.add(key); dem.push(key); } }
  }
}
chk('B3 số hbh', dem.length, 3);
chk('B3 tên hbh', dem.sort(), ['ABCD', 'ADMN', 'BCMN'].sort());

chk('B4a rộng', 9 - 4, 5);
chk('B4b chu vi', (9 + 5) * 2, 28);
chk('B4b diện tích', 9 * 5, 45);
let cnt = 0; for (let x = 5; x <= 100; x += 5) cnt++;
chk('B5 vét cạn', cnt, 20);
chk('B5 công thức', (100 - 5) / 5 + 1, 20);

console.log('TONG ' + n + ' phep thu, FAIL ' + fail);
