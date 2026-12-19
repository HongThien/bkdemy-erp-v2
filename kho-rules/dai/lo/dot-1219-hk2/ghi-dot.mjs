// ghi-dot.mjs — ghi các đề CHỈ-ĐỀ của đợt 19/12 (Thùy: "cái gì dùng được thì lưu vào kho") vào Kho đề thi. Chạy TUẦN TỰ.
//   node --env-file=.env kho-rules/dai/lo/dot-1219-hk2/ghi-dot.mjs <danh-sach.json> [--ghi] [--chi MA1,MA2]
//   danh-sach.json: [{ ma, k, L }] — k = khối, L = thư mục làm việc (de.boc.json · img/ · goc.pdf). Đề ghi xong ⇒ L/da-ghi.txt; chạy lại thì bỏ qua.
import fs from 'node:fs'
import { spawnSync } from 'node:child_process'
const a = process.argv.slice(2), GHI = a.includes('--ghi'), i = a.indexOf('--chi'), CHI = i >= 0 ? a[i + 1].split(',') : null
const D = 'kho-rules/dai/lo/dot-1219-hk2/', so = D + 'da-ghi.jsonl'
const env = { ...process.env, DANG_HINH_K9: 'HH00190' }
let ok = 0, loi = 0
for (const v of JSON.parse(fs.readFileSync(a[0], 'utf8'))) {
  if (CHI && !CHI.includes(v.ma)) continue
  if (fs.existsSync(v.L + '/da-ghi.txt')) { console.log('· đã ghi', v.ma); continue }
  const c = spawnSync('node', ['scripts/kho/de-thi/dung-de-tu-soan.mjs', `${D}soan/${v.ma}.soan.md`, '--lam-viec', v.L, '--khoi', v.k, '--chi-de'], { encoding: 'utf8', env })
  if (c.status) { loi++; console.log('✘ cổng', v.ma, (c.stdout + c.stderr).slice(0, 400)); continue }
  const g = spawnSync('node', ['scripts/kho/de-thi/ghi.mjs', v.L, ...(GHI ? ['--ghi'] : [])], { encoding: 'utf8', env, timeout: 240000 })
  const o = (g.stdout ?? '') + (g.stderr ?? ''), id = o.match(/tai_lieu ([0-9a-f-]{36})/)?.[1], tk = o.match(/câu mới (\d+) · trùng câu đã có[^\d]*(\d+)/)
  if (g.status || !id || (GHI && !/✔ Đã ghi/.test(o))) { loi++; console.log('✘ ghi', v.ma, o.slice(-600)); continue }
  ok++; console.log('✔', v.ma, id, tk ? `mới ${tk[1]} trùng ${tk[2]}` : '')
  if (GHI) { fs.writeFileSync(v.L + '/da-ghi.txt', `tai_lieu ${id}`); fs.appendFileSync(so, JSON.stringify({ ma: v.ma, khoi: v.k, tai_lieu: id, moi: +tk?.[1], trung: +tk?.[2] }) + '\n') }
}
console.log(`XONG: ${ok} đề ${GHI ? 'đã ghi' : 'chạy thử'} · lỗi ${loi}`)
