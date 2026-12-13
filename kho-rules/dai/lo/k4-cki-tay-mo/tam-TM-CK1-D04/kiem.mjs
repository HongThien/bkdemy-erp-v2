// Thử đáp số TM-CK1-D04 — viết từ đề, độc lập với lời giải
let pass = 0, fail = 0;
function chk(ten, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) pass++; else fail++;
  console.log((ok ? 'OK   ' : 'FAIL ') + ten + ' -> ' + JSON.stringify(got) + (ok ? '' : ' (mong ' + JSON.stringify(want) + ')'));
}

// Câu 1: đọc số 30 508 240 (tách lớp)
{
  const n = 30508240;
  const trieu = Math.floor(n / 1e6), nghin = Math.floor((n % 1e6) / 1e3), don = n % 1e3;
  chk('C1 lớp', [trieu, nghin, don], [30, 508, 240]);
  // C: ba mươi triệu năm trăm linh tám nghìn hai trăm bốn mươi
}
// Câu 2: số lẻ bé nhất có 4 chữ số — vét cạn
{
  let m = null;
  for (let i = 1000; i <= 9999; i++) if (i % 2 === 1) { m = i; break; }
  chk('C2 số lẻ bé nhất 4 chữ số', m, 1001);
}
// Câu 3: 6 giờ đúng: góc giữa kim giờ và kim phút (độ)
{
  const kimGio = (6 % 12) * 30, kimPhut = 0;
  let g = Math.abs(kimGio - kimPhut); if (g > 180) g = 360 - g;
  chk('C3 góc 6 giờ', g, 180);
}
// Câu 4: MNPQ hcn, toạ độ M(0,1) N(2,1) P(2,0) Q(0,0); cạnh vuông góc với MN
{
  const P = { M: [0, 1], N: [2, 1], P: [2, 0], Q: [0, 0] };
  const cs = { MQ: ['M', 'Q'], NP: ['N', 'P'], PQ: ['P', 'Q'] };
  const vec = (a, b) => [P[b][0] - P[a][0], P[b][1] - P[a][1]];
  const mn = vec('M', 'N');
  const vg = Object.entries(cs).filter(([k, [a, b]]) => { const v = vec(a, b); return mn[0] * v[0] + mn[1] * v[1] === 0; }).map(([k]) => k);
  chk('C4 vuông góc MN', vg, ['MQ', 'NP']);
}
// Câu 5: bé nhất
chk('C5 min', Math.min(6750812, 6705821, 6750128, 6075182), 6075182);
// Câu 6: 45816:6
chk('C6 chia', [Math.floor(45816 / 6), 45816 % 6], [7636, 0]);
chk('C6 thử lại', 7636 * 6, 45816);
// Câu 7
{
  const m = 6, n = 2400;
  chk('C7 biểu thức', n / m + n * m, 14800);
}
// Câu 8
{
  const an = 1 * 60 + 5, binh = 58;
  chk('C8 An giây', an, 65);
  chk('C8 hơn', an - binh, 7);
  chk('C8 ai nhanh', binh < an ? 'Bình' : 'An', 'Bình');
}
// Bài 1
chk('B1a', 536515 + 238214, 774729);
chk('B1b', 734772 - 243205, 491567);
chk('B1c', 2668 * 9, 24012);
chk('B1d', [Math.floor(92580 / 9), 92580 % 9], [10286, 6]);
chk('B1d thử lại', 10286 * 9 + 6, 92580);
// Bài 2
const cmp = (a, b) => (a > b ? '>' : a < b ? '<' : '=');
chk('B2a 4 tạ 5 kg ? 450 kg', cmp(4 * 100 + 5, 450), '<');
chk('B2b 3 m2 ? 300 dm2', cmp(3 * 100, 300), '=');
chk('B2c 2 phút 10 giây ? 125 giây', cmp(2 * 60 + 10, 125), '>');
chk('B2d 7 yến ? 700 kg', cmp(7 * 10, 700), '<');
// Bài 3: hình EGHK, toạ độ ước từ ảnh (y hướng lên): E(1,2) G(3,2) H(3,0) K(0,0)
{
  const P = { E: [1, 2], G: [3, 2], H: [3, 0], K: [0, 0] };
  const goc = (d, a, b) => {
    const u = [P[a][0] - P[d][0], P[a][1] - P[d][1]], v = [P[b][0] - P[d][0], P[b][1] - P[d][1]];
    const c = (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v));
    return Math.round(Math.acos(c) * 180 / Math.PI * 100) / 100;
  };
  const loai = (x) => (x === 90 ? 'vuông' : x < 90 ? 'nhọn' : 'tù');
  const g = { E: goc('E', 'G', 'K'), G: goc('G', 'E', 'H'), H: goc('H', 'G', 'K'), K: goc('K', 'H', 'E') };
  chk('B3 tổng 4 góc', Math.round(g.E + g.G + g.H + g.K), 360);
  chk('B3 loại góc', [loai(g.E), loai(g.G), loai(g.H), loai(g.K)], ['tù', 'vuông', 'vuông', 'nhọn']);
}
// Bài 4
{
  const thit = 3 * 125000, ca = 2 * 85000, tong = thit + ca, tra = 600000 - tong;
  chk('B4 thịt', thit, 375000);
  chk('B4 cá', ca, 170000);
  chk('B4 tổng', tong, 545000);
  chk('B4 trả lại', tra, 55000);
}
// Bài 5: ba số tự nhiên liên tiếp có tổng 1503 — vét cạn
{
  const kq = [];
  for (let a = 0; a <= 1503; a++) if (a + (a + 1) + (a + 2) === 1503) kq.push([a, a + 1, a + 2]);
  chk('B5 vét cạn', kq, [[500, 501, 502]]);
  chk('B5 giữa = tổng:3', 1503 / 3, 501);
}
console.log(`\nTỔNG: ${pass + fail} phép thử, PASS ${pass}, FAIL ${fail}`);
