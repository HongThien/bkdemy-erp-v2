// Đo: bài lặp NGAY TRONG kho Hình 9 trên ERP (mọi bài, cả kì 1) — chỉ bước máy, ngưỡng cao; không đọc DB (dùng bai.json).
import fs from 'node:fs'
const R = 'kho-rules/hinh/lo/k9-hk2-loc-trung/'
const bai = JSON.parse(fs.readFileSync(R + 'bai.json', 'utf8')).filter((b) => b.ma && !b.rut)
const ch = (b) => [b.gt, ...b.y].join(' ').normalize('NFC').toLowerCase().replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\\widehat|\\triangle|\\cdot|\\,|\\ |[${}\\]/g, ' ').split(/[^\p{L}\p{N}]+/u).filter(Boolean)
for (const b of bai) { const t = ch(b); b.S = new Set(t.slice(0, -2).map((_, i) => t.slice(i, i + 3).join(' '))) ; b.k = t.join(' ') }
const cha = new Map(bai.map((b) => [b.id, b.id])), tim = (x) => { while (cha.get(x) !== x) x = cha.get(x); return x }
let y = 0, gan = []
for (let i = 0; i < bai.length; i++) for (let j = i + 1; j < bai.length; j++) { const a = bai[i], b = bai[j]; if (a.S.size < 8 || b.S.size < 8) continue
  if (Math.min(a.S.size, b.S.size) / Math.max(a.S.size, b.S.size) < 0.7) continue
  let g = 0; for (const v of a.S) if (b.S.has(v)) g++; const s = g / (a.S.size + b.S.size - g)
  if (a.k === b.k) y++; if (s >= 0.8) { cha.set(tim(a.id), tim(b.id)); gan.push([s.toFixed(2), a.id, b.id, a.dang, b.dang]) } }
const nh = {}; for (const b of bai) (nh[tim(b.id)] ??= []).push(b)
const n = Object.values(nh).filter((x) => x.length > 1)
console.log('bài kho', bai.length, '· cặp giống y chữ', y, '· cặp ≥0,8', gan.length, '· nhóm', n.length, '· bài dư', n.reduce((s, x) => s + x.length - 1, 0), '· nhóm có ≥2 bài đã duyệt', n.filter((x) => x.filter((b) => b.duyet).length > 1).length)
const g2 = new Set(bai.filter((b) => b.id[0] === 'g').map((b) => b.id)); console.log('nhóm dính bài kì 2 (g):', n.filter((x) => x.some((b) => g2.has(b.id))).map((x) => x.map((b) => b.id).join('=')).join(' · '))
