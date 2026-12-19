// In câu ứng viên cho từng dạng để chọn câu mẫu. node …/chon.mjs <số phần 1|2|3> [số dạng bắt đầu, vd 1.4] [đến]   Chỉ đọc tệp.
import fs from 'node:fs'
const D = 'kho-rules/dai/lo/', S = 'kho-rules/dai/so-phan-dang/k6/_nguon/', J = f => JSON.parse(fs.readFileSync(f, 'utf8'))
export const cay = () => ['NCD00288', 'NCD00292', 'NCD00293'].flatMap((cd, p) => { let cdTen = '', nhom = '', n = 0, d = 0; const o = []; for (const l of fs.readFileSync(S + cd + '.md', 'utf8').split(/\r?\n/)) { let m; if ((m = l.match(/^## (.+?) › (.+?)(?: — .*)?$/))) { cdTen = m[1]; nhom = m[2]; n++; d = 0 } else if ((m = l.match(/^### (NDB\d+) · (.+)$/))) o.push({ phan: p + 1, cd: cdTen, nhom, nso: `${p + 1}.${n}`, so: `${p + 1}.${n}.${++d}`, ma: m[1], ten: m[2] }) } return o })
const MA = J(D + 'k6-hk2-ban-do/ma-moi.json'), that = m => MA[m] || m
export const cau = () => J(D + 'k6-hk2-ban-do/ket-qua.json').map(q => ({ ...q, dangs: q.dangs.map(that) }))
if (process.argv[1]?.endsWith('chon.mjs')) {
  const [, , p, tu = '0.0', den = '9.99', so = '7'] = process.argv, kq = cau(), v = s => s.split('.').map(Number).reduce((a, x) => a * 100 + x, 0), dai = +(process.env.DAI || 380)
  for (const d of cay().filter(d => d.phan == p && v(d.nso) >= v(tu) && v(d.nso) <= v(den))) {
    const ds = kq.filter(q => q.dangs.includes(d.ma)), khuon = new Map(); console.log(`\n== ${d.so} ${d.ma} ${d.ten} · ${ds.length} câu`)
    for (const q of ds) { if (q.hinh || /\[\?\]|hình (vẽ|bên|dưới|sau)|như hình/i.test(q.de) || q.de.length > dai) continue; const k = q.de.replace(/\{,\}/g, ',').replace(/\d+(,\d+)?/g, '#').replace(/^[^$]*\$/, '$').replace(/\s+/g, ''); if (!khuon.has(k)) khuon.set(k, []); khuon.get(k).push(q) }
    const diem = q => (q.loai === 'DE' ? 4 : 0) + (q.dangs.length === 1 ? 3 : 0) + (q.chac === 'chac' ? 2 : 0) + (q.dap_an ? 1 : 0)
    const a = [...khuon.values()].map(g => ({ n: g.length, q: g.sort((x, y) => diem(y) - diem(x))[0] })).sort((x, y) => (diem(y.q) + Math.min(y.n, 6)) - (diem(x.q) + Math.min(x.n, 6)))
    a.slice(0, +so).forEach(({ n, q }) => console.log(`- ${q.id}${n > 1 ? ' ×' + n : ''}${q.dangs.length > 1 ? ' [nhiều dạng]' : ''}: ${q.de.replace(/\n/g, ' / ')}${q.dap_an ? ' ⟦' + q.dap_an.slice(0, 40) + '⟧' : ''}`))
  }
}
