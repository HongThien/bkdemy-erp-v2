// In gọn các nhóm nghi trùng để đọc:  node kho-rules/dai/lo/k8-hk2-loc-trung/in-nghi.mjs [độ dài] [từ nhóm] [đến nhóm]
import { readFileSync } from 'node:fs'
const n = JSON.parse(readFileSync(new URL('nghi.json', import.meta.url), 'utf8')), [L = 300, tu = 1, den = 999] = process.argv.slice(2).map(Number)
const p = new Map(), f = (x) => { if (!p.has(x)) p.set(x, x); while (p.get(x) !== x) x = p.get(x); return x }, de = {}
for (const x of n) { de[x.a] = x.de_a + (x.pa_a ? ' ‖' + x.pa_a.join(';') : ''); de[x.b] = x.de_b + (x.pa_b ? ' ‖' + x.pa_b.join(';') : ''); p.set(f(x.b), f(x.a)) }
const g = {}; for (const k in de) (g[f(k)] ??= []).push(k)
let i = 0; for (const ds of Object.values(g)) { i++; if (i < tu || i > den) continue; console.log('#' + i); for (const k of ds) console.log(' ', k.replace('T10800000', '…'), de[k].replace(/\n/g, '⏎').replaceAll('\\dfrac', '\\f').slice(0, L)) }
