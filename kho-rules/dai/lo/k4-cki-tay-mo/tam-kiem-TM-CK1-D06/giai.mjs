// Giải mù D06 — tính từ đề (ảnh p-11, p-12)
const out = [];
const t = (k, v) => out.push(`${k}: ${v}`);
const s = '3467205'; t('C1 hàng của 6 (số mũ 10)', s.length - 1 - s.indexOf('6'));
t('C2', 2 * 100);
t('C3', [4009999, 4090999, 4099990, 4100000].filter((x) => x > 4099999).join(','));
t('C5', Math.round(29870 / 10000) * 10000 + Math.round(40150 / 10000) * 10000);
t('C7', 2500 * 3 - 1500 * 2);
t('C8', 60 + 25);
t('B1a', 548615 + 248353);
t('B1b', 907392 - 461883);
t('B1c', 22702 * 3);
t('B1d', `${Math.floor(58661 / 4)} dư ${58661 % 4}`);
for (let x = 0; x < 200000; x++) { if (x + 36480 === 92150) t('B2a', x); if (x - 25375 === 48625) t('B2b', x); }
t('B4a', 2026 - 75);
t('B4b', `thế kỉ ${Math.ceil(1951 / 100)}, đến 2100: ${2100 - 1951}`);
// Bài 5: thẻ 5 0 8 3 — số chẵn lớn nhất, số lẻ bé nhất, bốn chữ số khác nhau (vét cạn)
const d = [5, 0, 8, 3]; let chanMax = -1, leMin = Infinity;
const perm = (a, cur) => { if (!a.length) { if (cur[0] !== 0) { const n = +cur.join(''); if (n % 2 === 0) chanMax = Math.max(chanMax, n); else leMin = Math.min(leMin, n); } return; } a.forEach((x, i) => perm(a.filter((_, j) => j !== i), [...cur, x])); };
perm(d, []);
t('B5', `chẵn lớn nhất ${chanMax}, lẻ bé nhất ${leMin}, tổng ${chanMax + leMin}`);
console.log(out.join('\n'));
