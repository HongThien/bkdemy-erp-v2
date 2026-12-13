// Thử đáp số TM-CK1-D10 — viết từ đề, độc lập với lời giải
let n = 0, fail = 0;
function chk(ten, got, want) {
  n++;
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) fail++;
  console.log((ok ? 'OK   ' : 'FAIL ') + ten + ' got=' + JSON.stringify(got) + ' want=' + JSON.stringify(want));
}
function lamTron(x, b) { return Math.floor((x + b / 2) / b) * b; }

// Câu 1: 30 405 006 = ba mươi triệu + bốn trăm linh năm nghìn + sáu
chk('C1 phân tích', 30 * 1000000 + 405 * 1000 + 6, 30405006);
chk('C1 B ba mươi triệu bốn trăm linh năm nghìn không trăm linh sáu', 30 * 1000000 + 405 * 1000 + 6, 30405006);
chk('C1 A (3 triệu)', 3 * 1000000 + 405 * 1000 + 6 === 30405006, false);
chk('C1 C (45 nghìn)', 30 * 1000000 + 45 * 1000 + 6 === 30405006, false);
chk('C1 D (300 triệu)', 300 * 1000000 + 405 * 1000 + 6 === 30405006, false);
chk('C3 lớn nhất', Math.max(4563, 4653, 4635, 4536), 4653);
chk('C4 thế kỉ', Math.ceil(2000 / 100), 20);
const lt = { A: [120, 121, 123], B: [998, 999, 1001], C: [1000, 1002, 1004], D: [455, 456, 457] };
chk('C5 liên tiếp', Object.keys(lt).filter(k => lt[k][1] - lt[k][0] === 1 && lt[k][2] - lt[k][1] === 1), ['D']);
chk('C6 đổi', 3 * 1000 + 50, 3050);
chk('C6 dấu', 3050 < 3500, true);
// Câu 7: vét cạn
let c7 = []; for (let a = 0; a <= 100; a++) { const b = 100 - a; if (a - b === 20) c7.push(a); }
chk('C7', c7, [60]);
// Câu 8: vét cạn chiều rộng
let c8 = []; for (let w = 1; w <= 30; w++) if ((9 + w) * 2 === 30) c8.push(w);
chk('C8', c8, [6]);
chk('B1a', 635042 + 258271, 893313);
chk('B1b', 786894 - 358027, 428867);
chk('B1c', 16605 * 5, 83025);
chk('B1d thương', Math.floor(28249 / 9), 3138);
chk('B1d dư', 28249 % 9, 7);
chk('B2a', 637 + 98 + 363, 1098);
chk('B2a nhóm', (637 + 363) + 98, 1098);
chk('B2b', 1250 + 386 + 750 + 614, 3000);
chk('B2b nhóm', (1250 + 750) + (386 + 614), 3000);
// Bài 3: góc giữa kim giờ và kim phút lúc h giờ đúng
function goc(h, m) { const a = Math.abs(30 * (h % 12) + 0.5 * m - 6 * m); return a > 180 ? 360 - a : a; }
chk('B3 A 2h', goc(2, 0), 60);
chk('B3 B 6h', goc(6, 0), 180);
chk('B3 C 3h', goc(3, 0), 90);
chk('B3 D 4h', goc(4, 0), 120);
let vg = []; for (let h = 1; h <= 12; h++) if (goc(h, 0) === 90) vg.push(h);
chk('B3b giờ đúng góc vuông', vg, [3, 9]);
// Bài 4: đổi ra kg
const c1 = 2 * 1000 + 4 * 100; // 2 tấn 4 tạ
const c2 = c1 - 5 * 100;
const c3 = 2100;
chk('B4a kg', c2, 1900);
chk('B4a tạ', c2 / 100, 19);
chk('B4b kg', c1 + c2 + c3, 6400);
chk('B4b tạ', (c1 + c2 + c3) / 100, 64);
// Bài 5: vét cạn
let ds = []; for (let x = 0; x <= 100000; x++) if (lamTron(x, 1000) === 45000) ds.push(x);
chk('B5 bé nhất', ds[0], 44500);
chk('B5 lớn nhất', ds[ds.length - 1], 45499);
chk('B5 số lượng', ds.length, 1000);

console.log('TONG ' + n + ' phep thu, FAIL ' + fail);
