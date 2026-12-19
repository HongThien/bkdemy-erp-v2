// Phép thử máy cho PHẦN 3: đọc số liệu NGAY TRONG ĐỀ (chon-p3.json hoặc ung-vien-3.txt), tự đếm / cộng / quét rồi so với dap_an.
// Chạy: node kho-rules/dai/lo/k9-hk2-sach-bai-tap/thu-p3.mjs
import fs from 'node:fs'
const U = (f) => new URL(f, import.meta.url)
const J = JSON.parse(fs.readFileSync(U('chon-p3.json'), 'utf8'))
const UV = fs.readFileSync(U('ung-vien-3.txt'), 'utf8').split(/\r?\n/)
const goc = (ma) => { const i = UV.findIndex((l) => l.startsWith('@' + ma + ' ')); let j = i + 1; while (j < UV.length && !/^(@|====|####)/.test(UV[j])) j++; return UV.slice(i + 1, j).join('\n') }
const G = (ma) => J.de[ma] ?? goc(ma)
const DA = (ma) => J.dap_an[ma]
const norm = (s) => String(s).replace(/\$|\\|\{|\}|\s/g, '').replace(/\.$/, '')
const num = (s) => Number(String(s).replace(/\$/g, '').replace(/\{,\}/g, '.').replace(',', '.').trim())
const cells = (ma) => G(ma).split('\n').filter((l) => l.startsWith('|') && !/^\|[-| ]+\|$/.test(l)).flatMap((l) => l.split('|').slice(1, -1).map((s) => s.trim()))
const nums = (ma) => cells(ma).filter((s) => s !== '' && !isNaN(num(s))).map(num)
const tf = (a) => { const m = new Map(); for (const x of a) m.set(x, (m.get(x) || 0) + 1); return [...m].sort((p, q) => (p[0] > q[0]) - (p[0] < q[0])) }
const grp = (a, c) => c.slice(0, -1).map((x, i) => a.filter((v) => v >= x - 1e-9 && v < c[i + 1] - 1e-9).length)
const vn = (x, nd = 3) => String(+x.toFixed(nd)).replace('.', ',')
const pc = (x, nd = 3) => vn(x, nd) + '%'
const opts = (ma) => J.lua_chon[ma] ?? goc(ma).match(/⟦([\s\S]*?)⟧/)[1].split(' | ').map((s) => s.replace(/^[A-D]\.\s*/, ''))
// TN: đáp án phải là chữ cái, phương án đó phải chứa giá trị tính được
const tn = (ma, val) => { const L = 'ABCD'.indexOf(DA(ma)); const o = opts(ma); if (L < 0) return 'đáp án không phải chữ cái'; const dung = o.map((x) => norm(x).includes(norm(val))); if (dung.filter(Boolean).length !== 1) return `phương án chứa "${val}": ${dung.map((b, i) => (b ? 'ABCD'[i] : '')).join('')}`; return dung[L] ? null : `máy chọn ${'ABCD'[dung.indexOf(true)]}, ghi ${DA(ma)}` }
const tk = (ma, ...t) => { const d = norm(DA(ma)); const sai = t.filter((x) => !d.includes(norm(x))); return sai.length ? 'thiếu ' + sai.join(' | ') + ' trong "' + DA(ma) + '"' : null }
const tong = (a) => a.reduce((x, y) => x + y, 0)
const lietke = (...f) => f.join(';')

const T = {}
// ---------- 3.1.1
T['dc24.14'] = () => { const d = [...new Set(nums('dc24.14'))].sort((a, b) => a - b); return nums('dc24.14').length === 39 && tn('dc24.14', `${d.length} giá trị khác nhau là ${d.join('; ')}`) }
T['dc20.5'] = () => { const c = cells('dc20.5'); const f = (k) => pc(c.filter((x) => x === k).length / c.length * 100); return c.length === 40 && tn('dc20.5', `${f('C')}; ${f('Đ')}; ${f('T')}; ${f('S')}`) }
T['dc24.18'] = () => { const a = nums('dc24.18'); return a.length === 50 && tn('dc24.18', pc(a.filter((x) => x === 2200).length / 50 * 100)) }
T['dc20.6'] = () => { const a = G('dc20.6').match(/như sau: ([\d; ]+)\./)[1].split(';').map(Number); return tk('dc20.6', `a)${a.length}`, `b)${new Set(a).size}`) }
T['4068'] = () => { const a = nums('4068'); const k = a.filter((x) => x >= 1160 && x <= 1180).length; return a.length === 30 && k / 30 > 0.75 && tk('4068', `${k}bóng`, pc(k / 30 * 100), 'Đúng') }
T['2502'] = () => { const a = nums('2502'); return a.length === 30 && tk('2502', ...tf(a).map(([k, v]) => `${k}:${v}`), 'tổng30', pc(a.filter((x) => x === 1190).length / 30 * 100)) }
T['dc04.72'] = () => { const a = nums('dc04.72'); const f = tf(a); return tk('dc04.72', `a)${a.length}`, ...f.map(([k, v]) => `${k}:${v}`), `c)${f.filter(([, v]) => v > 4).length}giátrị`) }
T['dc10.53'] = () => { const a = nums('dc10.53'); const f = tf(a); return a.length === 26 && tk('dc10.53', `${f.length}giátrị`, ...f.map(([k, v]) => `${k}:${v}`), 'tổng26') }
T['dc19.1'] = () => { const a = nums('dc19.1'); const f = tf(a); return a.length === 40 && tk('dc19.1', f.map(([k]) => k).join(';'), f.map(([, v]) => v).join(';'), f.map(([, v]) => pc(v / 40 * 100)).join(';')) }
T['dc13.5'] = () => { const a = nums('dc13.5'); const f = tf(a); const top = a.sort((x, y) => y - x).slice(0, a.length / 4); return a.length === 32 && tk('dc13.5', ...f.map(([k, v]) => `${k}lỗi:${pc(v / 32 * 100)}`), `${a.length / 4}họcsinh`, `${[...new Set(top)].sort().join('hoặc')}lỗi`) }
T['dc04.76'] = () => { const a = nums('dc04.76'); return a.length === 60 && tk('dc04.76', tf(a).map(([, v]) => pc(v / 60 * 100, 1)).join(';')) }
T['dc20.7'] = () => { const a = nums('dc20.7'); const f = new Map(tf(a)); return a.length === 100 && tk('dc20.7', `a)${f.size}`, `b)${f.get(27)}`, `c)${pc(f.get(38))}`, `d)${pc(f.get(32))}`) }
// ---------- 3.1.2
T['dc20.3'] = () => (norm(opts('dc20.3')[1]) === 'f_i=dfracn_iN' && DA('dc20.3') === 'B' ? null : 'sai')
T['dc20.4'] = () => { const n = [147, 126, 84, 63]; return tong(n) === 420 && tn('dc20.4', n.map((x) => pc(x / 4.2)).join('; ')) }
T['dc20.15'] = () => { const p = [6.25, 50, 25, 6.25, 12.5]; const N = [72, 68, 88, 64].filter((n) => p.every((x) => Math.abs(n * x / 100 - Math.round(n * x / 100)) < 1e-9)); return N.length === 1 && tn('dc20.15', `N=${N[0]}`) }
T['dc24.16'] = () => { const n = [2, 3, 6, 8, 4, 1]; const x = [40, 45, 50, 55, 60, 65]; return tong(n) === 24 && tn('dc24.16', String(tong(n.filter((_, i) => x[i] > 50)))) }
T['dc24.17'] = () => { const n = [2, 3, 6, 8, 4, 1], x = [40, 45, 50, 55, 60, 65]; const top2 = [...n.keys()].sort((a, b) => n[b] - n[a]).slice(0, 2).map((i) => x[i]).sort(); const dung = [n.length === 6, top2.join() === '50,55', Math.max(...x) === 60, Math.min(...x) === 40]; return DA('dc24.17') === 'ABCD'[dung.indexOf(false)] && dung.filter((b) => !b).length === 1 ? null : 'sai' }
T['dc10.4'] = () => { const n = [6, 1, 10, 12, 3, 8], f = [15, 2.5, 25, 30, 7, 20]; const bad = n.map((v, i) => [v / 40 * 100, f[i], i + 1]).filter(([a, b]) => Math.abs(a - b) > 1e-9); return bad.length === 1 && tn('dc10.4', `${bad[0][2]}chấm`) || (bad.length === 1 && norm(opts('dc10.4')['ABCD'.indexOf(DA('dc10.4'))]).includes(`${bad[0][2]}chấmsaitầnsốtươngđối,sửalại:${pc(bad[0][0])}`) ? null : 'sai') }
T['3971'] = () => { const a = nums('3971'); return a.length === 16 && tn('3971', String(a.filter((x) => x === 39).length)) }
T['3970'] = () => (opts('3970').findIndex((o) => norm(o) === String(40 * 20 / 100)) === 'ABCD'.indexOf(DA('3970')) ? null : 'sai')
T['4191'] = () => { const x = 100 - tong([20, 15, 30, 12, 10]); const k = [1, 2, 3, 4, 5, 6].filter((v) => v % 2 === 1 && v % 3 === 0); return tk('4191', `x=${x}`, `dfrac${k.length === 1 ? x : '?'}{100}`.replace('{100}', '100')) }
T['4280'] = () => tk('4280', vn((90 - 54) / 90), `${Math.round(54 / 90 * 10)}viên`)
T['ks16947.1'] = () => { const n = [84, 64, 24, 16, 12]; return tk('ks16947.1', `a)${tong(n)}`, `b)${pc(64 / tong(n) * 100)}`) }
T['3828'] = () => tk('3828', pc(22 / (44 + 22 + 21 + 21 + 12) * 100, 1))
// ---------- 3.1.3
T['3805'] = () => tn('3805', '2715')
T['3918'] = () => (Math.abs(45.2 + 26.8 + 19 + 9 - 100) < 1e-9 ? tn('3918', '26,8%') : 'tổng khác 100')
const da = { nhan: [15, 16, 17, 18, 19, 20, 22, 25], n: [3, 3, 4, 5, 4, 3, 6, 2] }
T['3503'] = () => tong(da.n) === 30 && tk('3503', `${da.nhan[da.n.indexOf(Math.max(...da.n))]}tạ`)
T['3504'] = () => tk('3504', vn(da.nhan.reduce((s, x, i) => s + x * da.n[i], 0) / 30, 2))
T['dc10.54'] = () => { const x = [5, 6, 7, 8, 9], n = [12, 8, 5, 4, 2]; return tk('dc10.54', `b)${tong(n)}ngày`, `c)${tong(n.filter((_, i) => x[i] > 7))}ngày`, n.join(';')) }
T['dc20.2'] = () => tk('dc20.2', `a)${76 - 30}triệu`, 'phátbiểu(3)sai')
T['3777'] = () => { const x = [2, 3, 4, 5], n = [5, 11, 6, 8]; const k = tong(n.filter((_, i) => x[i] > 3)); return tong(n) === 30 && k / 30 < 0.5 && tk('3777', `a)${pc(n[2] / 30 * 100)}`, `${k}bạn`, pc(k / 30 * 100, 1)) }
T['4166'] = () => { const n = [0, 5, 11, 6, 8]; const k = n[3] + n[4]; return tong(n) === 30 && k / 30 < 0.5 && tk('4166', `a)${n[1]}ngày`, `${k}ngày`, pc(k / 30 * 100, 1)) }
T['dc10.19'] = () => { const w = [480, 490, 495, 500, 520], n = [2, 3, 40, 50, 5]; const dat = w.map((x) => Math.abs(x - 500) <= 10); const nd = tong(n.filter((_, i) => dat[i])), kd = 100 - nd; const b = w.filter((_, i) => dat[i]).join() === '495,500,520'; return tong(n) === 100 && tk('dc10.19', `a)${n[2] === 40 ? 'Đúng' : 'Sai'}`, `b)${b ? 'Đúng' : 'Sai'}`, `c)${nd === 95 ? 'Đúng' : 'Sai'}`, `d)${nd - kd === 86 ? 'Đúng' : 'Sai'}`, `${nd}gói`) }
T['3636'] = () => { const x = [0.5, 1, 2, 3, 4], n = [15, 36, 48, 39, 12]; return tong(n) === 150 && tk('3636', ...n.map((v, i) => String(x[i]).replace('.', ',') + 'giờ:' + v), `b)${pc(tong(n.filter((_, i) => x[i] < 2)) / 1.5)}`) }
T['3851'] = () => tong([40, 35, 15, 10]) === 100 && tk('3851', `a)${40}%và${15}%`, `b)${600 * 35 / 100}họcsinh`)
T['3844'] = () => { const a = [80, 90, 50, 80, 120, 100, 60], b = [70, 80, 70, 70, 100, 90, 50]; return tk('3844', `${tong(a)}phút`, `${tong(b)}phút`, `${tong(a) - tong(b)}phút`, pc(tong(b) / tong(a) * 100, 2)) }
// ---------- 3.2.1
T['dc24.15'] = () => { const a = nums('dc24.15'); const g = grp(a, [15000, 16000, 17000, 18000, 19000, 20000, 21000]); const m = g.indexOf(Math.max(...g)) + 1; return a.length === 19 && tn('dc24.15', `L_${m}`) }
T['dc20.11'] = () => { const a = nums('dc20.11'); return a.length === 32 && tn('dc20.11', String(a.filter((x) => x >= 50 && x < 80).length)) }
T['dc20.10'] = () => { const a = nums('dc20.10'); const f = a.filter((x) => x > 1.5 && x < 5.98).length / a.length * 100; const o = opts('dc20.10').map((s) => num(norm(s).replace('%', ''))); const best = o.indexOf(o.reduce((p, q) => (Math.abs(q - f) < Math.abs(p - f) ? q : p))); return a.length === 30 && DA('dc20.10') === 'ABCD'[best] ? null : 'sai' }
T['dc20.9'] = () => { const a = nums('dc20.9'); return a.length === 40 && tk('dc20.9', `a)${pc(a.filter((x) => x >= 300 && x < 700).length / 0.4)}`, `b)${pc(a.filter((x) => x >= 500).length / 0.4)}`) }
T['dc20.24'] = () => { const a = nums('dc20.24'); const g = grp(a, [3.5, 4, 4.5, 5, 5.5]); const nh = ['[3,5;4)', '[4;4,5)', '[4,5;5)', '[5;5,5)']; return a.length === 18 && tk('dc20.24', ...nh.map((x, i) => `${x}:${g[i]}`), 'tổng18', g.map((x) => pc(x / 18 * 100, 1)).join(';')) }
T['3480'] = () => { const a = nums('3480'); const g = grp(a, [70, 80, 90, 100, 110, 120]); return a.length === 30 && tk('3480', ...['[70;80)', '[80;90)', '[90;100)', '[100;110)', '[110;120)'].map((x, i) => `${x}:${g[i]}`)) }
T['dc20.20'] = () => { const a = nums('dc20.20'); return a.length === 40 && tk('dc20.20', `a)${new Set(a).size}`, `c)${grp(a, [150, 155])[0]}`) }
T['dc10.56'] = () => { const a = [0.939, 0.829, 0.803, 0.8, 0.705, 0.703, 0.699, 0.607, 0.607, 0.593, 0.585]; const g = grp(a, [0, 0.55, 0.7, 0.8, 1.0001]); return tong(g) === 11 && tk('dc10.56', ...['[0;0,55)', '[0,55;0,7)', '[0,7;0,8)', '[0,8;1,0]'].map((x, i) => `${x}:${g[i]}`), ...g.map((x) => pc(x / 11 * 100, 1))) }
T['2543'] = () => { const a = nums('2543'); const g = grp(a, [155, 158, 161, 164, 167]); return a.length === 40 && tk('2543', `a)${g.join(';')}`, `b)${pc(g[2] / 0.4)}`) }
T['dc13.9'] = () => { const a = nums('dc13.9'); const g = grp(a, [5, 6.5, 8, 9.5]); return a.length === 40 && tk('dc13.9', ...['[5;6,5)', '[6,5;8)', '[8;9,5)'].map((x, i) => `${x}:${g[i]}(${pc(g[i] / 0.4)})`)) }
T['4190'] = () => { const a = nums('4190'); const g = grp(a, [140, 150, 160, 170, 180]); return a.length === 50 && tk('4190', `a)${g.join(';')}`, `b)${pc(g[1] * 2)}`) }
T['2617'] = () => { const a = nums('2617'); const g = grp(a, [15, 18, 21, 24, 27, 30]); return a.length === 40 && tk('2617', g.join(';'), g.map((x) => pc(x / 0.4)).join(';')) }
// ---------- 3.2.2
T['3936'] = () => { const n = [5, 12, 15, 8]; return tong(n) === 40 && tn('3936', pc(n[1] / 0.4)) }
T['3957'] = () => { const n = [2, 4, 5, 8, 6, 7], g = ['[5;10)', '[10;15)', '[15;20)', '[20;25)', '[25;30)', '[30;35)']; const k = n.map((x) => x / tong(n) * 100).indexOf(25); return k >= 0 && tn('3957', g[k]) }
T['3673'] = () => { const n = [6, 6, 4, 1, 3]; return tn('3673', pc(n[4] / tong(n) * 100)) }
T['dc10.3'] = () => { const n = [5, 12, 13, 10]; return tong(n) === 40 && tn('dc10.3', pc(n[1] / 0.4)) }
T['dc20.13'] = () => { const n = [3, 8, 15, 18, 12, 6]; return tong(n) === 62 && tn('dc20.13', String(tong(n.slice(0, 4)))) }
T['dc24.23'] = () => { const n = [3, 2, 5, 12, 5, 13]; const N = tong(n); const v = [N === 30, Math.max(...n) === n[5], n[2] / N === 0.125, tong(n.slice(3)) / N === 0.75]; return tk('dc24.23', ...v.map((b, i) => `${'abcd'[i]})${b ? 'Đúng' : 'Sai'}`)) }
T['3495'] = () => { const x = 40 - (2 + 8 + 20 + 4); return tk('3495', `Tầnsố${x}`, pc(x / 40 * 100)) }
T['3469'] = () => { const x = 40 - (5 + 11 + 8 + 4); return tk('3469', `Tầnsố${x}`, pc(x / 40 * 100)) }
T['dc11.50'] = () => tk('dc11.50', `${2000 * 15 / 100}`, pc(100 - 15 - 27 - 23 - 18))
T['4098'] = () => { const n = [114, 86, 97, 61, 73, 69]; return tong(n) === 500 && tk('4098', `Tầnsố${n[1]}`, pc(n[1] / 5)) }
T['2631'] = () => { const n = [5, 15, 12, 8]; return tong(n) === 40 && tk('2631', n.map((x) => pc(x / 0.4)).join(';'), `${n[2] + n[3]}em`, pc((n[2] + n[3]) / 0.4)) }
T['ks19870.1'] = () => { const n = [5, 16, 9, 10]; return tong(n) === 40 && tk('ks19870.1', n.map((x) => pc(x / 0.4)).join(';'), `${n[0] + n[1]}em`, pc((n[0] + n[1]) / 0.4)) }
// ---------- 3.2.3
T['dc10.2'] = () => { const n = [3, 5, 15, 18, 8, 1]; return tong(n) === 50 && tn('dc10.2', String(n[0])) }
T['dc10.8'] = () => { const f = [5, 15, 35, 25, 20]; return tong(f) === 100 && tn('dc10.8', pc(Math.max(...f) - Math.min(...f))) }
T['dc20.16'] = () => { const a = nums('dc20.16'); const k = a.filter((x) => x >= 45.6 && x < 50.4).length; return a.length === 30 && tn('dc20.16', vn(k * 4.8, 1)) }
T['dc20.12'] = () => { const a = nums('dc20.12'); const g = grp(a, [159.5, 162.5, 165.5, 168.5, 171.5, 174.5]); return a.length === 36 && tn('dc20.12', `L_${g.indexOf(Math.max(...g)) + 1}`) }
T['dc11.29'] = () => { const n = [15, 10, 10, 5]; return tong(n) === 40 && tk('dc11.29', `Tầnsố${n[0]}`, pc(n[0] / 0.4)) }
T['dc21.5'] = () => { const n = [3, 6, 4, 2, 1]; return tk('dc21.5', `a)${n[0] + n[1]}`, `b)${tong(n)}`) }
T['2579'] = () => { const n = [5, 8, 18, 9]; return tong(n) === 40 && tk('2579', `Tầnsố${n[0]}`, pc(n[0] / 0.4)) }
T['dc11.2'] = () => { const f = [17.86, 50, 19.64, 12.5]; const n = f.map((x) => Math.round(x * 56 / 100)); return tong(n) === 56 && f.every((x, i) => Math.abs(n[i] / 56 * 100 - x) < 0.01) && tk('dc11.2', `a)${pc(f[1])}`, `${n[1]}tuyến`, n.join(';'), `c)${n[2] + n[3]}`) }
T['dc11.45'] = () => { const x = 200 - 36 - 42 - 10; return tk('dc11.45', `Tầnsố${x}`, pc(x / 2)) }
T['2561'] = () => { const n = [3, 5, 6, 7, 9, 10]; return tk('2561', `a)${n.join(';')}`, `${tong(n)}`, `b)${pc(n[3] / tong(n) * 100)}`, `c)${pc(n[5] / tong(n) * 100)}`, `d)${n[0] + n[1]}công`) }
T['3730'] = () => { const f = [12, 66, 14, 8]; return tong(f) === 100 && tk('3730', `[1;2)`, pc(Math.max(...f)), `${350 * Math.max(...f) / 100}`) }
T['3464'] = () => { const n = [10, 15, 17, 25, 8, 5]; return tong(n) === 80 && tk('3464', n.map((x, i) => `[${40 + 10 * i};${50 + 10 * i}):${x}`).join(';'), 'tổng80') }
// ---------- 3.2.4
T['dc21.6'] = () => { const N = 20 / 0.1; return tk('dc21.6', `${N * 0.25}`, `${N * 0.65}`, pc(100 - 10 - 25)) }
T['dc12.20'] = () => { const f = [10, 15, 20, 35, 20]; const N = 40 / 0.1; return tk('dc12.20', f.map((x) => `${x * 3.6}`).join('^\\circ;')) || tk('dc12.20', `${N}con`, `bò${N * 0.15}`, `lợn${N * 0.2}`, `gà${N * 0.35}`, `vịt${N * 0.2}`) }
T['dc10.26'] = () => tk('dc10.26', `${5 / 0.125}họcsinh`)
T['3589'] = () => { const f = [10, 20, 33, 25, 12]; return tong(f) === 100 && tk('3589', `a)${f[2]}%`, `b)${20 / (f[0] / 100)}người`) }
T['4045'] = () => { const f = [5, 15, 30, 25, 15, 10]; const N = 12 / 0.3; return tong(f) === 100 && tk('4045', `${N}họcsinh`, `${N * (f[3] + f[4] + f[5]) / 100}họcsinh`) }
T['dc10.58'] = () => { const f = [5, 10, 37.5, 27.5, 15, 5]; const N = 11 / 0.275; const n = f.map((x) => x * N / 100); const k = tong(n.slice(3)); return tong(f) === 100 && tk('dc10.58', n.join(';'), `tổng${N}`, `${k}em`, pc(k / N * 100)) && null || (k / N < 0.5 ? tk('dc10.58', n.join(';'), `${k}em`, pc(k / N * 100), 'Sai') : 'sai')}
// ---------- tổng hợp
T['4111'] = () => { const a = [15, 17, 16, 19], b = [18, 14, 16, 15]; return tk('4111', `a)Lớp9A:${a[1]};lớp9B:${b[1]}`, pc(tong(b) / tong(a) * 100, 2)) }
T['3837'] = () => { const n = [274, 280, 370, 516]; return tk('3837', `a)${tong(n)}`, pc(n[1] / tong(n) * 100, 2)) }
T['dc10.55'] = () => { const n = [5, 8, 12, 6, 4]; return tk('dc10.55', n.join(';'), `${tong(n)}họcsinh`) }
T['dc04.79'] = () => { const a = [54, 48, 32, 96], b = [60, 56, 60, 120]; const g = a.map((x, i) => (b[i] / x - 1) * 100); const hi = 'ABCD'[g.indexOf(Math.max(...g))], lo = 'ABCD'[g.indexOf(Math.min(...g))]; return tk('dc04.79', ...g.map((x) => pc(x, 1).replace('%', '')), `caonhất${hi},thấpnhất${lo}`) }
T['dc21.2'] = () => { const n = [8, 6, 5, 7.5], h = [7, 8, 9, 4]; return tk('dc21.2', vn(tong(n) / 4), vn(tong(h) / 4), 'Sai') }
T['dc04.78'] = () => { const n = [25, 56, 12, 9, 5, 3]; const N = tong(n); return tk('dc04.78', ...n.map((x) => pc(x / N * 100, 1)), ...n.map((x) => vn(x / N * 360, 1) + '^\\circ'), vn(n.reduce((s, x, i) => s + x * i, 0) / N, 2)) }
T['dc17.2'] = () => { const n = [40, 50, 55, 70]; return tk('dc17.2', `${tong(n) / 48 > 4.47 ? vn(tong(n) / 48, 2) : '?'}`, pc(40 / tong(n) * 100, 1), 'năm2023', 'năm2020') }
T['dc11.1'] = () => { const n = [8, 15, 12, 5]; const N = tong(n); return tk('dc11.1', `a)${N}`, n.map((x) => pc(x / N * 100)).join(';'), n.map((x) => `${x / N * 360}^\\circ`).join(';')) }
T['dc09.1'] = () => { const a = nums('dc09.1'); const f = tf(a); return a.length === 40 && tk('dc09.1', `a)${f.map(([k]) => k).join(';')}`, `b)${a.length}`, f.map(([, v]) => v).join(';'), f.map(([, v]) => pc(v / 0.4)).join(';')) }
T['3640'] = () => { const nu = 8 + 7 + 5, nam = 12 + 10 + 8; let x = -1; for (let k = 0; k < 200; k++) if ((nu + k) * (nu + nam) === nu * (nu + nam + 6 + k)) x = k; return tk('3640', `${x}họcsinh`) }

const chon = Object.values(J.chon).flat().concat(J.tong[1])
let dat = 0, hong = [], khong = []
for (const ma of chon) {
  if (!T[ma]) { khong.push(ma); continue }
  let r; try { r = T[ma]() } catch (e) { r = 'lỗi: ' + e.message }
  if (r === null || r === true || r === undefined) dat++; else hong.push(ma + ' → ' + (r === false ? 'sai' : r))
}
// mọi [[BĐ]] phải có hình
const { VE } = await import('./ve-p3.mjs')
const thieuHinh = chon.filter((m) => (J.de[m] ?? '').includes('[[BĐ]]') && !VE[m])
const thua = Object.keys(VE).filter((m) => !(J.de[m] ?? '').includes('[[BĐ]]'))
console.log(`Đạt ${dat}/${chon.length} câu chọn; có phép thử ${chon.length - khong.length}`)
if (hong.length) console.log('HỎNG:\n' + hong.join('\n'))
if (khong.length) console.log('Không có phép thử:', khong.join(', '))
if (thieuHinh.length) console.log('Thiếu hình:', thieuHinh.join(', '))
if (thua.length) console.log('Hình thừa:', thua.join(', '))
