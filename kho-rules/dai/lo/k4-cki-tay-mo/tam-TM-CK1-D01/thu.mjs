// Thử đáp số TM-CK1-D01 — viết từ đề, không chép từ lời giải
let pass = 0, fail = 0;
function ck(ten, got, want) {
  const f = (v) => JSON.stringify(v, (k, x) => (typeof x === 'bigint' ? x.toString() + 'n' : x));
  const ok = f(got) === f(want);
  if (ok) pass++; else { fail++; console.log('FAIL', ten, 'got', got, 'want', want); }
}

// C1: 52 triệu, không trăm linh tám nghìn, ba trăm sáu mươi
const c1 = 52n * 1000000n + 0n * 100000n + 8n * 1000n + 360n;
const opts1 = { A: 52080360n, B: 5208360n, C: 52008360n, D: 52800360n };
ck('C1 giá trị', c1, 52008360n);
ck('C1 chữ cái', Object.keys(opts1).filter(k => opts1[k] === c1), ['C']);

// C2: làm tròn 4 368 215 đến hàng trăm nghìn
const n2 = 4368215;
const tron = (n, h) => { const q = Math.floor(n / h), r = n % h; return (r >= h / 2 ? q + 1 : q) * h; };
ck('C2 tròn', tron(n2, 100000), 4400000);
ck('C2 chữ số hàng chục nghìn', Math.floor((n2 % 100000) / 10000), 6);

// C3: lớn nhất
const l3 = [735621, 753216, 735612, 753261];
ck('C3 max', Math.max(...l3), 753261);
// phương án A = 753261, B=753216, C=735612, D=735621
const opt3 = { A: 753261, B: 753216, C: 735612, D: 735621 };
ck('C3 chữ cái', Object.keys(opt3).filter(k => opt3[k] === Math.max(...l3)), ['A']);

// C4: giá trị chữ số 7 trong 47 205 318
const s4 = '47205318';
ck('C4 số chữ số 7', [...s4].filter(c => c === '7').length, 1);
const idx = s4.indexOf('7');
ck('C4 giá trị', Number('7' + '0'.repeat(s4.length - 1 - idx)), 7000000);

// C5
ck('C5', (2345 + 1655) / 8, 500);

// C7: 3 tấn 5 tạ = 35 tạ ; xe 2 = 35-8
const x1 = 3 * 10 + 5, x2 = x1 - 8;
ck('C7 x2', x2, 27);
ck('C7 tổng', x1 + x2, 62);

// Bài 1
ck('1a', 533380 + 117505, 650885);
ck('1b', 716585 - 102147, 614438);
ck('1c', 10436 * 9, 93924);
ck('1d', [Math.floor(42980 / 7), 42980 % 7], [6140, 0]);
// lượt chia 42980 : 7 từng bước
{
  let r = 0, q = '';
  for (const ch of '42980') { r = r * 10 + Number(ch); const d = Math.floor(r / 7); q += d; r -= d * 7; }
  ck('1d các lượt', [Number(q), r], [6140, 0]);
}
// thử lại phép tính
ck('1a thử', 650885 - 117505, 533380);
ck('1b thử', 614438 + 102147, 716585);
ck('1c thử', 93924 / 9, 10436);
ck('1d thử', 6140 * 7, 42980);

// Bài 2
ck('2a', 3 * 1000 + 25, 3025);
ck('2b', 7 * 100 / 10, 70);
ck('2c', 5 * 100 + 8, 508);
ck('2d', 2 * 100 + 15, 215);

// Bài 4: vét cạn
const sol = [];
for (let w = 1; w < 60; w++) for (let l = w; l < 100; l++) if (2 * (l + w) === 108 && l - w === 36) sol.push([l, w]);
ck('4 nghiệm', sol, [[45, 9]]);
ck('4 nửa chu vi', 108 / 2, 54);
ck('4a rộng', (54 - 36) / 2, 9);
ck('4a dài', (54 + 36) / 2, 45);
ck('4b diện tích', 45 * 9, 405);

// Bài 5
ck('5 gốc', 2468 + 3579 + 7532 + 6421, 20000);
ck('5 nhóm', (2468 + 7532) + (3579 + 6421), 20000);
ck('5 tổng nhóm 1', 2468 + 7532, 10000);
ck('5 tổng nhóm 2', 3579 + 6421, 10000);

console.log(`D01: ${pass} đạt, ${fail} FAIL`);
