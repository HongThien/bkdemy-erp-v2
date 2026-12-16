// Xuất đầu vào cho trạm soạn sổ tay: mỗi bài toán của đề xuất mô hình (../k9-hk2-mo-hinh/de-xuat.data.mjs) một file vao/<id>.md
// gồm giả thiết gốc, phần thêm của bài toán, các câu (cm · công cụ · nâng cao) và đề gốc của các nguồn câu đó. Chỉ đọc file.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const DAY = dirname(fileURLToPath(import.meta.url)), DX = join(DAY, '../k9-hk2-mo-hinh')
const doc = (f) => existsSync(join(DX, f)) ? JSON.parse(readFileSync(join(DX, f), 'utf8')) : []
const N = new Map()
doc('nguon-kho.json').forEach((x, i) => N.set(`g${i + 1}`, `${x.de}\n${x.nd}`))
doc('nguon-kho-may.json').forEach((x, i) => N.set(`k${i + 1}`, `${x.nguon} — ${x.vi_tri}\n${x.gia_thiet}\n${(x.y ?? []).join('\n')}`))
doc('nguon-bo-de-9.json').forEach((x, i) => N.set(`b${i + 1}`, `${x.nguon} — ${x.vi_tri}\n${x.gia_thiet}\n${(x.y ?? []).join('\n')}`))
doc('nguon-web.json').forEach((x, i) => N.set(`w${i + 1}`, `${x.nguon} — ${x.nam}\n${x.gia_thiet}\n${(x.y ?? []).join('\n')}`))
const { MO_HINH } = await import('file:///' + join(DX, 'de-xuat.data.mjs').replace(/\\/g, '/'))
for (const m of MO_HINH) for (const b of m.bt) {
  let s = `# Bài toán ${b.id} — ${b.ten}\n\nMÔ HÌNH ${m.id} — ${m.ten}\nGIẢ THIẾT GỐC: ${m.gt}\nBÀI TOÁN NÀY THÊM: ${b.them}\n\n## Các câu (theo thứ tự đề xuất)\n`
  b.cau.forEach((c, i) => { s += `\n${i + 1}. ${c.nc ? '[NÂNG CAO] ' : ''}${c.cm}\n   thêm: ${c.them ?? '—'} · công cụ: ${c.cc ?? '—'}${c.ghi ? ' · ghi: ' + c.ghi : ''}\n   nguồn: ${c.de.join(' ')}\n` })
  const ds = [...new Set(b.cau.flatMap((c) => c.de))].slice(0, 14)
  s += `\n## Đề gốc của một số nguồn (tối đa 14, để đối chiếu cách hỏi — KHÔNG chép nguyên)\n` + ds.map((k) => `\n### ${k}\n${(N.get(k) ?? '(không có)').slice(0, 1200)}`).join('\n')
  writeFileSync(join(DAY, 'vao', b.id + '.md'), s)
}
console.log('xong')
