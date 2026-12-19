// Chia các bài của sách (trừ lô mẫu và bài kho đã có lời giải) thành trạm: de/<trạm>.md.  node chia.mjs [số trạm]
import fs from 'node:fs'
import { SACH } from './sach.mjs'
export const XONG = new Set('w05 w08 w02 c06-4 w09 q08-2 d01-7 c17-1 q07-15 d03-2 e09 d06-2 e07 e13 e10 e11 e12 e01 e06 e15 e08 e05 e04 d13-8 e03'.split(' '))
const TEP = ['a-b', 'c', 'd-e', 'f-i'].map((f) => [f, fs.readFileSync(new URL(`../k8-hk2-sach-bai-tap/${f}.mjs`, import.meta.url), 'utf8').split(/\r?\n/)])
const cho = (id) => { for (const [f, l] of TEP) { const i = l.findIndex((x) => x.includes(`B('${id}'`)); if (i >= 0) return `${f}.mjs:${i + 1}` } return '?' }
const ds = Object.values(SACH).filter((b) => !XONG.has(b.id)), N = +(process.argv[2] ?? 9), tong = ds.reduce((t, b) => t + b.y.length, 0), T = Array.from({ length: N }, () => []); let n = 0
for (const b of ds) { T[Math.min(N - 1, Math.floor((n + b.y.length / 2) / tong * N))].push(b); n += b.y.length }
const in1 = (b) => `## ${b.id} — mô hình ${b.nhom} — cách dựng hình trong sách: k8-hk2-sach-bai-tap/${cho(b.id)}\n${b.dan}\n${b.y.map((y, i) => `${'abcdefgh'[i]}) ${y}   ← ${b.nhan[i]}`).join('\n')}\n`
T.forEach((g, i) => { const t = 't' + (i + 1); fs.writeFileSync(new URL(`de/${t}.md`, import.meta.url), g.map(in1).join('\n')); console.log(t, g.length, 'bài', g.reduce((s, b) => s + b.y.length, 0), 'ý', [...new Set(g.map((b) => b.nhom))].join(' ')) })
