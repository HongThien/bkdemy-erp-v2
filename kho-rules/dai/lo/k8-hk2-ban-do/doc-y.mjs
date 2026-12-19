// In ý để đọc lại: node doc-y.mjs mau <n> <hạt> | dang <mã trạm> | cau <mã…>
import { readFileSync } from 'node:fs'
const J = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8')), A = []
for (let i = 1; i <= 9; i++) { const a = new Map(J(`y/lo-${i}.json`).map((x) => [x.ma_cau, x])); for (const r of J(`y/lo-${i}.out.json`)) for (const y of r.y) { const s = a.get(r.ma_cau); A.push({ m: r.ma_cau, n: y.nhan, d: y.dang, dan: s.dan, hoi: s.y.find((q) => q.nhan === y.nhan).hoi }) } }
const [, , k, v, h] = process.argv; let l = A
if (k === 'mau') { let s = +h || 7; const r = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; l = A.map((x) => [r(), x]).sort((a, b) => a[0] - b[0]).slice(0, +v).map((x) => x[1]) }
if (k === 'dang') l = A.filter((x) => x.d === v)
if (k === 'cau') l = A.filter((x) => process.argv.slice(3).some((q) => x.m.endsWith(q)))
for (const x of l) console.log(`${x.m.slice(-6)}/${x.n} ${x.d} | ${x.dan.replace(/\n/g, ' ').slice(0, k === 'cau' ? 700 : 110)} → ${x.hoi.replace(/\n/g, ' ').slice(0, 150)}`)
