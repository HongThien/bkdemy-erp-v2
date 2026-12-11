// dung-dau.mjs — dựng ĐẦU BRIEF bước 3 cho từng khối từ khuôn chung + phần riêng, rồi cắt luật (cat-luat.mjs).
//   node kho-rules/dai/lo/dot-1112-chi-de/giai/dung-dau.mjs            — cả 4 khối 3 · 6 · 7 · 9
//   ra: giai/dau-k<N>.md  +  giai/luat-k<N>/brief-soan.md, brief-soat.md
// Không đụng DB. Khối 5 (dau-k5.md, brief-soan.md ở gốc giai/) là của lượt K5 — không dựng lại ở đây.
import fs from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const D = dirname(fileURLToPath(import.meta.url))
const GOC = resolve(D, '../../../../..')
const doc = (f) => fs.readFileSync(join(D, f), 'utf8').replace(/\r\n/g, '\n')
const chung = doc('dau-chung.md'), hinh = doc('rieng-hinh-thcs.md').trim()
for (const k of ['3', '6', '7', '9']) {
  const r = {}
  let ten = null
  for (const d of doc(`rieng-k${k}.md`).split('\n')) {
    const m = d.match(/^@@([A-Z_]+)$/)
    if (m) { ten = m[1]; r[ten] = []; continue }
    if (ten) r[ten].push(d)
  }
  const lay = (t) => { if (!r[t]) throw new Error(`rieng-k${k}.md thiếu @@${t}`); return r[t].join('\n').trim().replace('{{HINH_THCS}}', () => hinh) }
  let s = chung.replaceAll('{KHOI}', k)
  for (const t of ['TEP', 'PHAM_VI', 'HINH', 'KIEM_DE', 'BAO']) s = s.replace(`{${t}}`, () => lay(t))
  if (/\{(KHOI|TEP|PHAM_VI|HINH|KIEM_DE|BAO)\}|HINH_THCS/.test(s)) throw new Error(`khối ${k}: còn chỗ chưa điền`)
  fs.writeFileSync(join(D, `dau-k${k}.md`), s)
  process.stdout.write(execFileSync('node', [join(GOC, 'scripts/kho/cat-luat.mjs'), k, '--ra', join(D, `luat-k${k}`), '--dau', join(D, `dau-k${k}.md`)], { cwd: GOC, encoding: 'utf8' }))
}
