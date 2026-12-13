// Giải mù D05 — tính từ đề (ảnh p-09, p-10)
const out = [];
const t = (k, v) => out.push(`${k}: ${v}`);
// Câu 1: giá trị chữ số 4 trong 85417236
const s = '85417236'; t('C1', 4 * 10 ** (s.length - 1 - s.indexOf('4')));
// Câu 2: làm tròn đến hàng trăm nghìn
t('C2', Math.round(9762540 / 100000) * 100000);
t('C5 max', Math.max(999999, 1000000, 1000001, 989999));
t('C6', 48000 + 25000 - 13000);
t('C7', (1250 - 750) * 2 + 1250);
t('C8', 9 * 9);
t('B1a', 641021 + 286565);
t('B1b', 639978 - 187585);
t('B1c', 15087 * 5);
t('B1d', `${Math.floor(88524 / 9)} dư ${88524 % 9}`);
t('B2a', `${Math.floor(3006 / 1000)} tấn ${3006 % 1000} kg`);
t('B2b', `${Math.floor(435 / 100)} tạ ${435 % 100} kg`);
t('B2c', `${Math.floor(508 / 100)} m2 ${508 % 100} dm2`);
t('B2d', `${Math.floor(135 / 60)} phút ${135 % 60} giây`);
// Bài 4: tổng 64, Lan nhẹ hơn Hùng 6 (vét cạn)
for (let h = 0; h <= 64; h++) { const l = 64 - h; if (h - l === 6) t('B4a', `Hùng ${h}, Lan ${l}`); }
t('B4b', `bố ${35 * 2} kg = ${35 * 2 / 10} yến`);
// Bài 5: thẻ 4 0 7 2 9, số năm chữ số khác nhau lớn nhất / bé nhất (vét cạn hoán vị)
const d = [4, 0, 7, 2, 9]; let mx = 0, mn = Infinity;
const perm = (a, cur) => { if (!a.length) { if (cur[0] !== 0) { const n = +cur.join(''); mx = Math.max(mx, n); mn = Math.min(mn, n); } return; } a.forEach((x, i) => perm(a.filter((_, j) => j !== i), [...cur, x])); };
perm(d, []);
t('B5', `lớn ${mx}, bé ${mn}, hiệu ${mx - mn}`);
// Bài 3: hình bình hành A(205,232) B(388,232) C(340,320) D(158,320) đo trên p-10
const P = { A: [205, 232], B: [388, 232], C: [340, 320], D: [158, 320] };
const ang = (v, a, b) => { const A = [P[a][0] - P[v][0], P[a][1] - P[v][1]], B = [P[b][0] - P[v][0], P[b][1] - P[v][1]]; return (Math.acos((A[0] * B[0] + A[1] * B[1]) / Math.hypot(...A) / Math.hypot(...B)) * 180 / Math.PI).toFixed(1); };
t('B3', `A ${ang('A', 'D', 'B')} B ${ang('B', 'A', 'C')} C ${ang('C', 'B', 'D')} D ${ang('D', 'C', 'A')}`);
console.log(out.join('\n'));
