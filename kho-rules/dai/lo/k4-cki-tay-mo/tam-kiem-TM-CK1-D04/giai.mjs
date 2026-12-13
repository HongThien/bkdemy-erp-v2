// Giải mù D04 — tính từ đề (ảnh p-07, p-08)
const out = [];
const t = (k, v) => out.push(`${k}: ${v}`);
// Câu 2: số lẻ bé nhất có bốn chữ số
let c2 = 1000; while (c2 % 2 === 0) c2++; t('C2', c2);
// Câu 5
t('C5 min', Math.min(6750812, 6705821, 6750128, 6075182));
// Câu 6
t('C6', `${Math.floor(45816 / 6)} dư ${45816 % 6}`);
// Câu 7: n:m + n×m, m=6, n=2400
t('C7', 2400 / 6 + 2400 * 6);
// Câu 8: An 1 phút 5 giây, Bình 58 giây
t('C8', `An ${65}s, Bình 58s, hiệu ${65 - 58}`);
// Bài 1
t('B1a', 536515 + 238214);
t('B1b', 734772 - 243205);
t('B1c', 2668 * 9);
t('B1d', `${Math.floor(92580 / 9)} dư ${92580 % 9}`);
// Bài 2
const cmp = (a, b) => (a < b ? '<' : a > b ? '>' : '=');
t('B2a', `${4 * 100 + 5} ${cmp(405, 450)} 450`);
t('B2b', `${3 * 100} ${cmp(300, 300)} 300`);
t('B2c', `${2 * 60 + 10} ${cmp(130, 125)} 125`);
t('B2d', `${7 * 10} ${cmp(70, 700)} 700`);
// Bài 4
const thit = 3 * 125000, ca = 2 * 85000;
t('B4', `thịt ${thit}, cá ${ca}, tổng ${thit + ca}, trả lại ${600000 - thit - ca}`);
// Bài 5: ba số tự nhiên liên tiếp tổng 1503 (vét cạn)
for (let a = 0; a < 1503; a++) if (a + a + 1 + a + 2 === 1503) t('B5', `${a}; ${a + 1}; ${a + 2}`);
// Bài 3: góc tứ giác EGHK đo toạ độ trên p-08 (150 dpi): E(270,190) G(415,190) H(415,298) K(213,298)
const P = { E: [270, 190], G: [415, 190], H: [415, 298], K: [213, 298] };
const ang = (v, a, b) => {
  const A = [P[a][0] - P[v][0], P[a][1] - P[v][1]], B = [P[b][0] - P[v][0], P[b][1] - P[v][1]];
  return (Math.acos((A[0] * B[0] + A[1] * B[1]) / Math.hypot(...A) / Math.hypot(...B)) * 180 / Math.PI).toFixed(1);
};
t('B3', `E ${ang('E', 'K', 'G')} G ${ang('G', 'E', 'H')} H ${ang('H', 'G', 'K')} K ${ang('K', 'H', 'E')}`);
console.log(out.join('\n'));
