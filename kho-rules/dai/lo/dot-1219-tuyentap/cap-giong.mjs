// cap-giong.mjs — trong ds-de-k7.json, cặp đề GIỮ nào gần như một đề (chữ + số). Chỉ in.
import fs from 'node:fs'; import { execFileSync as x } from 'node:child_process'
const T = 'kho-rules/dai/lo/dot-1219-tuyentap/', F = {}; for (const y of JSON.parse(fs.readFileSync(T + 'bang.json', 'utf8'))) F[y.ng] = y.f
const P = {}; const tr = (ng) => P[ng] ??= x('pdftotext', ['-enc', 'UTF-8', '-layout', F[ng], '-'], { maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'ignore'] }).toString().normalize('NFC').split('\f')
const D = JSON.parse(fs.readFileSync(T + 'ds-de-k7.json', 'utf8')).filter((d) => !d.bo)
const sh = (t, so) => { const w = t.toLowerCase().replace(/website.*|tailieumontoan.*/g, ' ').match(so ? /[\p{L}]+|\d+/gu : /\p{L}{2,}/gu) ?? []; const s = new Set(); for (let i = 0; i + 4 < w.length; i++) s.add(w.slice(i, i + 5).join(' ')); return s }
for (const d of D) { const t = tr(d.ma.split('-')[0]).slice(d.trang[0] - 1, d.trang[1]).join('\n'); d.a = sh(t, 0); d.b = sh(t, 1); d.n = t.length }
const g = (a, b) => { let n = 0; for (const w of a) if (b.has(w)) n++; return n / Math.max(1, Math.min(a.size, b.size)) }
console.log('đề giữ', D.length, 'trang', D.reduce((s, d) => s + d.trang[1] - d.trang[0] + 1, 0), 'ít chữ:', D.filter((d) => d.a.size < 60).map((d) => d.ma + ':' + d.a.size).join(' '))
for (let i = 0; i < D.length; i++) for (let j = i + 1; j < D.length; j++) { const u = g(D[i].a, D[j].a); if (u > 0.5) console.log(D[i].ma, D[j].ma, 'chữ', u.toFixed(2), 'chữ+số', g(D[i].b, D[j].b).toFixed(2), '|', D[i].truong, '|', D[i].de_so, '/', D[j].de_so, '|', D[i].trang.join('-'), D[j].trang.join('-')) }
