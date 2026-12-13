// Thử đáp số TM-CK1-D07 — viết từ đề, độc lập với lời giải
let n = 0, fail = 0;
function chk(ten, got, want) {
  n++;
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) fail++;
  console.log((ok ? 'OK   ' : 'FAIL ') + ten + ' got=' + JSON.stringify(got) + ' want=' + JSON.stringify(want));
}

// Câu 1: Bảy triệu không trăm hai mươi nghìn năm trăm
chk('C1 viết số', 7 * 1000000 + 0 * 100000 + 20 * 1000 + 500, 7020500);
// Câu 2: số lẻ
chk('C2 số lẻ', [3456, 7890, 1234, 9875].filter(x => x % 2 === 1), [9875]);
// Câu 5: làm tròn đến hàng nghìn (đủ 5xx -> lên)
function lamTron(x, b) { return Math.floor((x + b / 2) / b) * b; }
chk('C5 làm tròn nghìn', lamTron(5649999, 1000), 5650000);
// Câu 6
chk('C6 nhân', 12405 * 7, 86835);
const ph6 = { A: 86835, B: 84835, C: 86735, D: 8683 };
chk('C6 phương án đúng', Object.keys(ph6).filter(k => ph6[k] === 12405 * 7), ['A']);
// Câu 7
chk('C7 kg', 50 * 8, 400);
chk('C7 tạ', (50 * 8) / 100, 4);
// Câu 8
chk('C8', (3 * 24 - 18) / 6, 9);
// Bài 1
chk('B1a', 481231 + 132721, 613952);
chk('B1b', 743986 - 316449, 427537);
chk('B1c', 10402 * 6, 62412);
chk('B1d thương', Math.floor(75864 / 6), 12644);
chk('B1d dư', 75864 % 6, 0);
// Bài 2: đổi ra kg
const vals = { '2 tạ 5 kg': 205, '250 kg': 250, '2 tạ': 200, '25 yến 3 kg': 25 * 10 + 3 };
chk('B2 đổi 25 yến 3 kg', vals['25 yến 3 kg'], 253);
chk('B2 sắp xếp', Object.keys(vals).sort((a, b) => vals[a] - vals[b]), ['2 tạ', '2 tạ 5 kg', '250 kg', '25 yến 3 kg']);
// Bài 4: vét cạn
let sol = [];
for (let a = 0; a <= 120; a++) { const b = 120 - a; if (a - b === 20) sol.push([a, b]); }
chk('B4a vét cạn', sol, [[70, 50]]);
chk('B4b túi', 50 / 5, 10);
chk('B4b nguyên', 50 % 5, 0);
// Bài 5: số tròn chục trong (2345; 2362)
let xs = [];
for (let x = 2346; x < 2362; x++) if (x % 10 === 0) xs.push(x);
chk('B5', xs, [2350, 2360]);
// Bài 3: tính chất hình chữ nhật ABCD, M trên AB, N trên DC, MN vuông góc AB (hình vẽ)
const A = [0, 2], B = [4, 2], C = [4, 0], D = [0, 0], M = [2, 2], N = [2, 0];
const vec = (p, q) => [q[0] - p[0], q[1] - p[1]];
const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
const dot = (u, v) => u[0] * v[0] + u[1] * v[1];
const MN = vec(M, N);
chk('B3a MN // AD', cross(MN, vec(A, D)), 0);
chk('B3a MN // BC', cross(MN, vec(B, C)), 0);
chk('B3a MN không // AB', cross(MN, vec(A, B)) !== 0, true);
chk('B3b MN vuông AB', dot(MN, vec(A, B)), 0);
chk('B3b MN vuông DC', dot(MN, vec(D, C)), 0);
chk('B3b MN không vuông góc với AD (cùng phương)', dot(MN, vec(A, D)) !== 0, true);

console.log('TONG ' + n + ' phep thu, FAIL ' + fail);
