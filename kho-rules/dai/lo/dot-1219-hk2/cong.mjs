// cong.mjs <ds.json> — chạy cổng --chi-kiem song song 8 luồng cho cả danh sách
import fs from 'node:fs'; import { execFile } from 'node:child_process'
const V = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); let i = 0, ok = 0, loi = []
await Promise.all(Array.from({ length: 8 }, async () => { while (i < V.length) { const v = V[i++]; await new Promise((r) => execFile('node', ['scripts/kho/de-thi/dung-de-tu-soan.mjs', `kho-rules/dai/lo/dot-1219-hk2/soan/${v.ma}.soan.md`, '--lam-viec', v.L, '--khoi', v.k, '--chi-de', '--chi-kiem'], { env: { ...process.env, DANG_HINH_K9: 'HH00190' } }, (e, o, s) => { if (!e && /đạt cổng/.test(o)) ok++; else loi.push(v.ma + ': ' + (o + s).slice(0, 500)); r() })) } }))
console.log('đạt', ok, '/', V.length); for (const l of loi) console.log(l)
