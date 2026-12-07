// SỔ PHÂN DẠNG — BƯỚC 1 (gán CHỦ ĐỀ): xuất câu GỌN + bảng nhận biết chủ đề. Không đụng DB.
//   node scripts/kho/so-phan-dang/buoc1-xuat.mjs <khoi> <thư mục lô gốc (lo-NN.json)> <thư mục lượt mới> [cỡ lô=200]
// Ghi <lượt>/chu-de.md (mục A của mọi sổ) + <lượt>/b1-NN.json (ma_cau, loai, de, lua_chon, dap_an, moc = "Mấu chốt" của lời giải).
// Trạm bước 1 đọc chu-de.md + b1-NN.json, ghi b1-NN.out.json [{ma_cau, cd, ly_do}].
import fs from 'node:fs'
import path from 'node:path'
const [khoi, nguon, dich, coArg] = process.argv.slice(2)
if (!dich) { console.error('Dùng: node buoc1-xuat.mjs <khoi> <lô gốc> <lượt mới> [cỡ lô]'); process.exit(2) }
const co = +(coArg ?? 200)
const so = path.join('kho-rules', 'dai', 'so-phan-dang', 'k' + khoi)
const vt = JSON.parse(fs.readFileSync(path.join(so, 'van-tay.json'), 'utf8'))
fs.mkdirSync(dich, { recursive: true })

// bảng nhận biết chủ đề = mục A của từng sổ (kèm vân tay để biết sổ đọc lúc nào)
let cd = `# K${khoi} — nhận biết CHỦ ĐỀ (bước 1)\n> Ghép mục A của ${Object.keys(vt).length} sổ phân dạng (kho-rules/dai/so-phan-dang/k${khoi}/). Mã chủ đề hợp lệ: ${Object.keys(vt).join(' · ')} · HINH (hình học phẳng — kho Hình) · KHAC (ngoài mọi chủ đề trên).\n`
for (const k of Object.keys(vt)) {
  const s = fs.readFileSync(path.join(so, k + '.md'), 'utf8')
  const ten = s.match(/^# Sổ phân dạng K\d+ — (.*)$/m)?.[1] ?? k
  const A = s.split('## A.')[1].split('## B.')[0].replace(/^[^\n]*\n/, '').trim()
  cd += `\n## ${k} — ${ten.replace(/\s*\(NCD\d+\)\s*$/, '')}\n${A}\n`
}
fs.writeFileSync(path.join(dich, 'chu-de.md'), cd)

const cau = []
for (const f of fs.readdirSync(nguon).filter((x) => /^lo-\d+\.json$/.test(x)).sort()) cau.push(...JSON.parse(fs.readFileSync(path.join(nguon, f), 'utf8')))
const moc = (lg) => {
  const s = String(lg ?? '')
  const m = s.match(/\*\*Mấu chốt:\*\*\s*([^\n]*)/)
  return (m ? m[1] : s.replace(/\*\*Phần 1\. Hướng dẫn\*\*\s*/, '')).replace(/\s+/g, ' ').slice(0, 260)
}
let n = 0
for (let i = 0; i < cau.length; i += co) {
  const lo = cau.slice(i, i + co).map((c) => ({ ma_cau: c.ma_cau, loai: c.loai, de: c.de, ...(c.lua_chon ? { lua_chon: c.lua_chon } : {}), ...(c.menh_de ? { menh_de: c.menh_de } : {}), ...(c.dap_an ? { dap_an: c.dap_an } : {}), moc: moc(c.loi_giai), ...(c.co_hinh ? { co_hinh: true } : {}) }))
  fs.writeFileSync(path.join(dich, `b1-${String(++n).padStart(2, '0')}.json`), JSON.stringify(lo, null, 1))
}
const kb = (f) => (fs.statSync(path.join(dich, f)).size / 1024).toFixed(0)
console.log(`✔ ${dich}: chu-de.md ${kb('chu-de.md')} KB · ${cau.length} câu → ${n} lô b1 (${fs.readdirSync(dich).filter((f) => /^b1-\d+\.json$/.test(f)).map(kb).join(' · ')} KB)`)
