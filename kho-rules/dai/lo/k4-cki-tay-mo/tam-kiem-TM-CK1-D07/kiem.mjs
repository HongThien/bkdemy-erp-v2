// Giai mu D07, D08, D10 — tinh tu de (anh trang), khong tu ban soan
const out = [];
const t = (ten, gt) => out.push(`${ten}: ${gt}`);
const lamTron = (n, h) => Math.round(n / h) * h; // so duong: round half up
// D07
t('D07 C5', lamTron(5649999, 1000));
t('D07 C6', 12405 * 7);
t('D07 C7 (kg)', 50 * 8);
t('D07 C8', (3 * 24 - 18) / 6);
t('D07 B1a', 481231 + 132721);
t('D07 B1b', 743986 - 316449);
t('D07 B1c', 10402 * 6);
t('D07 B1d', `${Math.floor(75864 / 6)} du ${75864 % 6}`);
const b2 = { '2 ta 5 kg': 205, '250 kg': 250, '2 ta': 200, '25 yen 3 kg': 253 };
t('D07 B2', Object.entries(b2).sort((a, b) => a[1] - b[1]).map(e => `${e[0]}=${e[1]}`).join(' < '));
{ const tong = 120, hieu = 20; const lon = (tong + hieu) / 2, be = tong - lon; t('D07 B4a', `${lon}; ${be}`); t('D07 B4b', be / 5); }
{ const r = []; for (let x = 2346; x < 2362; x++) if (x % 10 === 0) r.push(x); t('D07 B5', r.join('; ')); }
// D08
t('D08 C1', 999999 + 1);
t('D08 C3', 4 * 100000 + 3 * 1000 + 7 * 10);
t('D08 C5', Math.min(98765, 98756, 98675, 98576));
t('D08 C6', 2 * 100 + 5);
t('D08 C7', [1,2,3,4,5,6,7,8,9].reduce((a, b) => a + b, 0));
t('D08 C8', `P=${6 * 4} S=${6 * 6}`);
t('D08 B1a', 521113 + 211677);
t('D08 B1b', 947077 - 466226);
t('D08 B1c', 16871 * 3);
t('D08 B1d', `${Math.floor(66765 / 4)} du ${66765 % 4}`);
t('D08 B2', [lamTron(3472615, 1000), lamTron(3472615, 10000), lamTron(8956300, 100000), lamTron(649850, 100)].join('; '));
{ const d = 9, r = d - 4; t('D08 B4', `rong ${r}; P ${(d + r) * 2}; S ${d * r}`); }
{ let c = 0; for (let x = 5; x <= 100; x += 5) c++; t('D08 B5', c); }
// D10
t('D10 C3', Math.max(4563, 4653, 4635, 4536));
t('D10 C6', `${3000 + 50} vs 3500`);
t('D10 C7', (100 + 20) / 2);
t('D10 C8', 30 / 2 - 9);
t('D10 B1a', 635042 + 258271);
t('D10 B1b', 786894 - 358027);
t('D10 B1c', 16605 * 5);
t('D10 B1d', `${Math.floor(28249 / 9)} du ${28249 % 9}`);
t('D10 B2a', 637 + 98 + 363);
t('D10 B2b', 1250 + 386 + 750 + 614);
{ const c1 = 2400, c2 = c1 - 500, c3 = 2100; t('D10 B4', `chuyen2 ${c2 / 100} ta; tong ${c1 + c2 + c3} kg`); }
{ const r = []; for (let n = 40000; n < 50000; n++) if (lamTron(n, 1000) === 45000) r.push(n); t('D10 B5', `${r[0]} .. ${r[r.length - 1]}`); }
// goc kim gio - kim phut luc gio dung h: min(30h, 360-30h)
const goc = h => { const a = (30 * h) % 360; return Math.min(a, 360 - a); };
t('D10 B3', [2, 6, 3, 4].map(h => `${h}h=${goc(h)}`).join(' ') + ' | vuong: ' + [1,2,3,4,5,6,7,8,9,10,11,12].filter(h => goc(h) === 90).join(','));
t('D08 C4', `3h=${goc(3)}`);
console.log(out.join('\n'));
