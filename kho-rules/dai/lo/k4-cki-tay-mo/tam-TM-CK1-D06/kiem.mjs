// Thử đáp số TM-CK1-D06 — viết từ đề, độc lập với lời giải
let pass = 0, fail = 0;
function chk(ten, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) pass++; else fail++;
  console.log((ok ? 'OK   ' : 'FAIL ') + ten + ' -> ' + JSON.stringify(got) + (ok ? '' : ' (mong ' + JSON.stringify(want) + ')'));
}
// Câu 1: chữ số 6 trong 3 467 205 — hàng nào (đếm từ phải, 0 = đơn vị)
{
  const s = '3467205';
  const vt = s.length - 1 - s.indexOf('6');
  const ten = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn', 'trăm nghìn', 'triệu'];
  chk('C1 hàng', ten[vt], 'chục nghìn');
}
// Câu 2
chk('C2 2 tạ = kg', 2 * 100, 200);
// Câu 3: số lớn hơn 4 099 999
chk('C3', [4009999, 4090999, 4099990, 4100000].filter((x) => x > 4099999), [4100000]);
// Câu 5: ước lượng 29 870 + 40 150 (làm tròn đến hàng nghìn)
{
  const r = (x) => Math.round(x / 1000) * 1000;
  chk('C5 ước lượng', r(29870) + r(40150), 70000);
  chk('C5 tổng thật', 29870 + 40150, 70020);
}
// Câu 6: thế kỉ XX — năm đầu, năm cuối. Thế kỉ k gồm năm (k-1)*100+1 .. k*100
{
  const k = 20;
  chk('C6 thế kỉ XX', [(k - 1) * 100 + 1, k * 100], [1901, 2000]);
}
// Câu 7
{
  const a = 2500, b = 3, c = 1500;
  chk('C7', a * b - c * 2, 4500);
}
// Câu 8
chk('C8 1 giờ 25 phút', 1 * 60 + 25, 85);
// Bài 1
chk('B1a', 548615 + 248353, 796968);
chk('B1b', 907392 - 461883, 445509);
chk('B1c', 22702 * 3, 68106);
chk('B1d', [Math.floor(58661 / 4), 58661 % 4], [14665, 1]);
chk('B1d thử lại', 14665 * 4 + 1, 58661);
// Bài 2: tìm ô trống — vét cạn
{
  let ka = [];
  for (let x = 0; x <= 92150; x++) if (x + 36480 === 92150) ka.push(x);
  chk('B2a vét cạn', ka, [55670]);
  chk('B2a trừ', 92150 - 36480, 55670);
  let kb = [];
  for (let x = 25375; x <= 100000; x++) if (x - 25375 === 48625) kb.push(x);
  chk('B2b vét cạn', kb, [74000]);
  chk('B2b cộng', 48625 + 25375, 74000);
}
// Bài 3: toạ độ ước từ ảnh 300 dpi (y xuống) — E(132,336) H(58,125) G(342,257); K(862,166) I(670,52) L(865,392)
{
  const ang = (d, a, b) => {
    const u = [a[0] - d[0], -(a[1] - d[1])], v = [b[0] - d[0], -(b[1] - d[1])];
    return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180 / Math.PI;
  };
  const gE = ang([132, 336], [58, 125], [342, 257]);
  const gK = ang([862, 166], [670, 52], [865, 392]);
  console.log('  (đo trên ảnh: góc E = ' + gE.toFixed(1) + ', góc K = ' + gK.toFixed(1) + ')');
  chk('B3 góc E làm tròn 5 độ', Math.round(gE / 5) * 5, 90);
  chk('B3 góc K làm tròn 5 độ', Math.round(gK / 5) * 5, 120);
  chk('B3 K tù', gK > 90 && gK < 180, true);
}
// Bài 4: 2026 - 75; thế kỉ; đến năm 2100
{
  const nam = 2026 - 75;
  chk('B4a năm thành lập', nam, 1951);
  chk('B4b thế kỉ', Math.floor((nam - 1) / 100) + 1, 20);
  chk('B4b đến 2100', 2100 - nam, 149);
  chk('B4a thử lại', nam + 75, 2026);
}
// Bài 5: thẻ 5,0,8,3 — vét cạn
{
  const the = [5, 0, 8, 3];
  const ds = [];
  const hv = (cur, con) => {
    if (cur.length === 4) { if (cur[0] !== 0) ds.push(Number(cur.join(''))); return; }
    con.forEach((x, i) => hv([...cur, x], con.filter((_, j) => j !== i)));
  };
  hv([], the);
  const chan = Math.max(...ds.filter((x) => x % 2 === 0));
  const le = Math.min(...ds.filter((x) => x % 2 === 1));
  chk('B5 chẵn lớn nhất', chan, 8530);
  chk('B5 lẻ bé nhất', le, 3085);
  chk('B5 tổng', chan + le, 11615);
}
console.log(`\nTỔNG: ${pass + fail} phép thử, PASS ${pass}, FAIL ${fail}`);
